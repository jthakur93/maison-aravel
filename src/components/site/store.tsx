import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { loadShopper, saveShopper } from "@/lib/shopper.functions";
import { getProduct, type Product } from "@/lib/catalog";

export type BagLine = { slug: string; finish: string; qty: number };
type Store = {
  bag: BagLine[];
  wishlist: string[];
  bagOpen: boolean;
  setBagOpen: (v: boolean) => void;
  add: (p: Product, finish?: string) => void;
  setQty: (slug: string, finish: string, qty: number) => void;
  clear: () => void;
  toggleWish: (slug: string) => void;
  count: number;
  total: number;
};
const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<BagLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const load = useServerFn(loadShopper);
  const save = useServerFn(saveShopper);
  const tokenRef = useRef<string | null>(null);
  const [ready, setReady] = useState(false);

  // Restore this browser's saved bag and wishlist from Lovable Cloud.
  useEffect(() => {
    let t = localStorage.getItem("aravel-shopper");
    if (!t) { t = crypto.randomUUID(); localStorage.setItem("aravel-shopper", t); }
    tokenRef.current = t;
    load({ data: { token: t } })
      .then((r) => {
        setBag((b) => (b.length ? b : r.bag.filter((l) => getProduct(l.slug))));
        setWishlist((w) => (w.length ? w : r.wishlist.filter((s) => getProduct(s))));
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, [load]);

  useEffect(() => {
    if (!ready || !tokenRef.current) return;
    const token = tokenRef.current;
    const id = setTimeout(() => { save({ data: { token, bag, wishlist } }).catch(() => {}); }, 600);
    return () => clearTimeout(id);
  }, [bag, wishlist, ready, save]);
  const value = useMemo<Store>(() => {
    const total = bag.reduce((s, l) => s + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
    return {
      bag, wishlist, bagOpen, setBagOpen, total,
      count: bag.reduce((s, l) => s + l.qty, 0),
      add: (p, finish) => {
        const f = finish ?? p.finishes[0]?.name ?? "";
        setBag((b) => {
          const hit = b.find((l) => l.slug === p.slug && l.finish === f);
          return hit ? b.map((l) => (l === hit ? { ...l, qty: l.qty + 1 } : l)) : [...b, { slug: p.slug, finish: f, qty: 1 }];
        });
        setBagOpen(true);
      },
      setQty: (slug, finish, qty) =>
        setBag((b) => (qty <= 0 ? b.filter((l) => !(l.slug === slug && l.finish === finish)) : b.map((l) => (l.slug === slug && l.finish === finish ? { ...l, qty: Math.min(qty, 10) } : l)))),
      clear: () => setBag([]),
      toggleWish: (slug) => setWishlist((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug])),
    };
  }, [bag, wishlist, bagOpen]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside provider");
  return s;
}

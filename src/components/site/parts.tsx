import { useState, type FormEvent } from "react";
import { Heart, Search, ShoppingBag, Menu, Minus, Plus, X } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { COLLECTIONS, PRODUCTS, ROOMS, deliveryEstimate, formatINR, getProduct, roomName, type Product } from "@/lib/catalog";
import { useStore } from "./store";
import { useLead } from "./leads";
import { cn } from "@/lib/utils";

export const btnPrimary = "inline-flex items-center justify-center gap-2 bg-primary px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-primary-foreground transition-colors duration-500 hover:bg-secondary disabled:opacity-50";
export const btnGhost = "inline-flex items-center justify-center gap-2 border border-current px-7 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors duration-500 hover:bg-foreground hover:text-background";

const MENU: { label: string; href: string; items: { label: string; href: string }[] }[] = [
  ...ROOMS.map((r) => ({
    label: r.name,
    href: "#curated",
    items: PRODUCTS.filter((p) => p.room === r.id).slice(0, 4).map((p) => ({ label: p.name, href: `#product-${p.slug}` })),
  })),
  { label: "Collections", href: "#collections", items: COLLECTIONS.map((c) => ({ label: c.name, href: "#collections" })) },
];

export function Header({ onQuickView }: { onQuickView: (p: Product) => void }) {
  const { count, wishlist, setBagOpen } = useStore();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [wish, setWish] = useState(false);
  const active = MENU.find((m) => m.label === open);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm" onMouseLeave={() => setOpen(null)}>
      <p className="bg-primary px-4 py-2 text-center text-[0.68rem] uppercase tracking-[0.22em] text-primary-foreground">
        Complimentary white-glove delivery &amp; installation across India
      </p>
      <div className="mx-auto grid max-w-[1440px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 lg:px-10">
        <div className="flex items-center gap-3">
          <button className="xl:hidden" aria-label="Open menu" onClick={() => setMobile(true)}><Menu className="size-5" strokeWidth={1.25} /></button>
          <a href="#top" className="font-serif text-2xl tracking-[0.12em] md:text-[1.7rem]">MAISON ARAVEL</a>
        </div>
        <nav aria-label="Main" className="hidden justify-center xl:flex">
          <ul className="flex gap-5">
            {MENU.map((m) => (
              <li key={m.label}>
                <button
                  className={cn("eyebrow border-b py-1 transition-colors", open === m.label ? "border-foreground" : "border-transparent")}
                  aria-expanded={open === m.label}
                  onMouseEnter={() => setOpen(m.label)}
                  onClick={() => setOpen(open === m.label ? null : m.label)}
                >{m.label}</button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center justify-end gap-4">
          <button aria-label="Search" onClick={() => setSearch(true)}><Search className="size-5" strokeWidth={1.25} /></button>
          <button aria-label={`Wishlist, ${wishlist.length} items`} className="relative" onClick={() => setWish(true)}>
            <Heart className="size-5" strokeWidth={1.25} />
            {wishlist.length > 0 && <span className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-accent text-[0.6rem] text-accent-foreground">{wishlist.length}</span>}
          </button>
          <button aria-label={`Bag, ${count} items`} className="relative" onClick={() => setBagOpen(true)}>
            <ShoppingBag className="size-5" strokeWidth={1.25} />
            {count > 0 && <span className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-accent text-[0.6rem] text-accent-foreground">{count}</span>}
          </button>
          <a href="#consultation" className={cn(btnPrimary, "hidden px-5 py-3 2xl:inline-flex")}>Book a Design Consultation</a>
        </div>
      </div>
      {active && (
        <div className="absolute inset-x-0 top-full hidden border-b border-border bg-background xl:block">
          <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_2fr] gap-10 px-10 py-10">
            <div>
              <p className="eyebrow text-muted-foreground">{active.label}</p>
              <a href={active.href} onClick={() => setOpen(null)} className="mt-3 block font-serif text-4xl hover:text-secondary">Discover {active.label} →</a>
            </div>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3">
              {active.items.map((i) => (
                <li key={i.label}><a href={i.href} onClick={() => setOpen(null)} className="border-b border-transparent text-sm hover:border-foreground">{i.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <Sheet open={mobile} onOpenChange={setMobile}>
        <SheetContent side="left" className="w-[88vw] max-w-sm bg-background">
          <SheetHeader><SheetTitle className="font-serif text-2xl tracking-[0.12em]">MAISON ARAVEL</SheetTitle><SheetDescription className="sr-only">Site menu</SheetDescription></SheetHeader>
          <ul className="mt-4 divide-y divide-border border-y border-border px-4">
            {MENU.map((m) => <li key={m.label}><a href={m.href} onClick={() => setMobile(false)} className="block py-4 font-serif text-2xl">{m.label}</a></li>)}
          </ul>
          <a href="#consultation" onClick={() => setMobile(false)} className={cn(btnPrimary, "mx-4 mt-6")}>Book a Design Consultation</a>
        </SheetContent>
      </Sheet>
      <SearchSheet open={search} onOpenChange={setSearch} onPick={(p) => { setSearch(false); onQuickView(p); }} />
      <WishlistSheet open={wish} onOpenChange={setWish} onPick={(p) => { setWish(false); onQuickView(p); }} />
    </header>
  );
}

function SearchSheet({ open, onOpenChange, onPick }: { open: boolean; onOpenChange: (v: boolean) => void; onPick: (p: Product) => void }) {
  const [q, setQ] = useState("");
  const t = q.trim().toLowerCase();
  const results = t ? PRODUCTS.filter((p) => `${p.name} ${p.type} ${p.material} ${roomName(p.room)} ${p.collection ?? ""}`.toLowerCase().includes(t)) : [];
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="top" className="bg-background">
        <div className="mx-auto w-full max-w-3xl px-5 py-8">
          <SheetTitle className="eyebrow text-muted-foreground">Search the atelier</SheetTitle>
          <SheetDescription className="sr-only">Search pieces by name, room or material</SheetDescription>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Teak, sofa, Kyoto…" aria-label="Search pieces"
            className="mt-3 w-full border-b border-foreground bg-transparent py-3 font-serif text-3xl outline-hidden placeholder:text-muted-foreground" />
          <ul className="mt-4 max-h-[50vh] divide-y divide-border overflow-auto">
            {results.map((p) => (
              <li key={p.slug}><button onClick={() => onPick(p)} className="flex w-full items-center gap-4 py-3 text-left">
                <img src={p.image} alt="" className="size-14 object-cover" /><span className="min-w-0 flex-1"><span className="block font-serif text-xl">{p.name}</span><span className="text-xs text-muted-foreground">{p.material}</span></span><span className="text-sm">{formatINR(p.price)}</span>
              </button></li>
            ))}
            {t && results.length === 0 && <li className="py-4 text-sm text-muted-foreground">No pieces match “{q}”.</li>}
          </ul>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function WishlistSheet({ open, onOpenChange, onPick }: { open: boolean; onOpenChange: (v: boolean) => void; onPick: (p: Product) => void }) {
  const { wishlist, toggleWish, add } = useStore();
  const items = wishlist.map(getProduct).filter((p): p is Product => !!p);
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full bg-background sm:max-w-md">
        <SheetHeader><SheetTitle className="font-serif text-3xl">Wishlist</SheetTitle><SheetDescription>Pieces you've saved during this visit.</SheetDescription></SheetHeader>
        <ul className="divide-y divide-border overflow-auto px-4">
          {items.length === 0 && <li className="py-6 text-sm text-muted-foreground">Nothing saved yet — tap the heart on any piece.</li>}
          {items.map((p) => (
            <li key={p.slug} className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-3 py-4">
              <button onClick={() => onPick(p)}><img src={p.image} alt={p.alt} className="size-16 object-cover" /></button>
              <div className="min-w-0"><p className="truncate font-serif text-lg">{p.name}</p><p className="text-xs text-muted-foreground">{formatINR(p.price)}</p>
                <button onClick={() => add(p)} className="mt-1 text-xs uppercase tracking-[0.18em] underline underline-offset-4">Add to bag</button></div>
              <button aria-label={`Remove ${p.name} from wishlist`} onClick={() => toggleWish(p.slug)}><X className="size-4" /></button>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  );
}

export function BagDrawer() {
  const { bag, bagOpen, setBagOpen, setQty, total, clear } = useStore();
  const openLead = useLead();
  return (
    <Sheet open={bagOpen} onOpenChange={setBagOpen}>
      <SheetContent className="flex w-full flex-col bg-background sm:max-w-md">
        <SheetHeader><SheetTitle className="font-serif text-3xl">Your Bag</SheetTitle>
          <SheetDescription>White-glove delivery is complimentary.</SheetDescription></SheetHeader>
        {(
          <>
            <ul className="flex-1 divide-y divide-border overflow-auto px-4">
              {bag.length === 0 && <li className="py-6 text-sm text-muted-foreground">Your bag is empty.</li>}
              {bag.map((l) => {
                const p = getProduct(l.slug);
                if (!p) return null;
                return (
                  <li key={l.slug + l.finish} className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 py-4">
                    <img src={p.image} alt={p.alt} className="size-[72px] object-cover" />
                    <div className="min-w-0">
                      <div className="flex justify-between gap-2"><p className="truncate font-serif text-lg">{p.name}</p><p className="shrink-0 text-sm">{formatINR(p.price * l.qty)}</p></div>
                      <p className="text-xs text-muted-foreground">{l.finish}</p>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="flex items-center border border-border">
                          <button aria-label={`Decrease quantity of ${p.name}`} className="p-2" onClick={() => setQty(l.slug, l.finish, l.qty - 1)}><Minus className="size-3" /></button>
                          <span className="w-6 text-center text-sm" aria-live="polite">{l.qty}</span>
                          <button aria-label={`Increase quantity of ${p.name}`} className="p-2" onClick={() => setQty(l.slug, l.finish, l.qty + 1)}><Plus className="size-3" /></button>
                        </div>
                        <button className="text-xs underline underline-offset-4" onClick={() => setQty(l.slug, l.finish, 0)}>Remove</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            {bag.length > 0 && (
              <div className="border-t border-border p-4">
                <div className="flex justify-between font-serif text-xl"><span>Subtotal</span><span>{formatINR(total)}</span></div>
                <p className="mt-1 text-xs text-muted-foreground">Prices include GST. Delivery and installation complimentary.</p>
                <button className={cn(btnPrimary, "mt-4 w-full")} onClick={() => {
                  const items = bag.map((l) => ({ ...l, name: getProduct(l.slug)?.name }));
                  setBagOpen(false);
                  openLead({ kind: "order", details: { items, total }, onDone: clear });
                }}>Reserve with a designer</button>
                <p className="mt-2 text-center text-xs text-muted-foreground">No payment now — your designer confirms finishes, delivery and payment personally.</p>
              </div>
            )}
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

export function ProductCard({ p, onQuickView }: { p: Product; onQuickView: (p: Product) => void }) {
  const { wishlist, toggleWish } = useStore();
  const saved = wishlist.includes(p.slug);
  return (
    <article id={`product-${p.slug}`} className="group scroll-mt-32">
      <div className="relative overflow-hidden bg-muted">
        <button onClick={() => onQuickView(p)} className="block w-full" aria-label={`Quick view ${p.name}`}>
          <img src={p.image} alt={p.alt} loading="lazy" className="zoom-img aspect-[4/5] w-full object-cover group-hover:scale-105" />
        </button>
        <button aria-label={saved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`} aria-pressed={saved}
          onClick={() => toggleWish(p.slug)} className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-background/85">
          <Heart className={cn("size-4", saved && "fill-foreground")} strokeWidth={1.25} />
        </button>
        <button onClick={() => onQuickView(p)} className="absolute inset-x-3 bottom-3 bg-background/90 py-2.5 text-[0.68rem] uppercase tracking-[0.2em] opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100">Quick view</button>
      </div>
      <p className="eyebrow mt-4 text-muted-foreground">{p.material}</p>
      <h3 className="mt-1 text-2xl">{p.name}</h3>
      <p className="text-sm">{formatINR(p.price)}</p>
    </article>
  );
}

export function QuickView({ p, onClose }: { p: Product | null; onClose: () => void }) {
  const { add, wishlist, toggleWish } = useStore();
  const [finish, setFinish] = useState<string | null>(null);
  const [fabric, setFabric] = useState<string | null>(null);
  const [pin, setPin] = useState("");
  const [est, setEst] = useState<string | null>(null);
  if (!p) return null;
  const f = finish ?? p.finishes[0]?.name ?? "";
  const fb = fabric ?? p.fabrics?.[0]?.name;
  const check = (e: FormEvent) => {
    e.preventDefault();
    const r = deliveryEstimate(pin, p.leadWeeks);
    setEst(r ? `Estimated delivery to ${pin.trim()}: ${r.min}–${r.max} weeks.` : "Please enter a valid 6-digit pincode.");
  };
  return (
    <Dialog open onOpenChange={(v) => { if (!v) { onClose(); setFinish(null); setFabric(null); setEst(null); setPin(""); } }}>
      <DialogContent className="max-h-[92vh] max-w-5xl overflow-auto rounded-none bg-background p-0 sm:rounded-none">
        <div className="grid md:grid-cols-2">
          <img src={p.image} alt={p.alt} className="aspect-[4/5] w-full object-cover" />
          <div className="p-6 md:p-10">
            <p className="eyebrow text-muted-foreground">{p.collection ? `${p.collection === "mysore" ? "Mysore Teak" : p.collection[0]!.toUpperCase() + p.collection.slice(1)} · ` : ""}{roomName(p.room)}</p>
            <DialogTitle className="mt-2 font-serif text-4xl font-normal">{p.name}</DialogTitle>
            <p className="mt-1 text-lg">{formatINR(p.price)}</p>
            <DialogDescription className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.description}</DialogDescription>
            <SwatchRow label="Finish" items={p.finishes} value={f} onChange={setFinish} />
            {p.fabrics && fb && <SwatchRow label="Fabric" items={p.fabrics} value={fb} onChange={setFabric} />}
            <dl className="mt-6 grid grid-cols-4 border-y border-border py-3 text-sm">
              <dt className="eyebrow col-span-4 mb-1 text-muted-foreground">Dimensions (cm)</dt>
              <dd>W {p.dimensions.w}</dd><dd>D {p.dimensions.d}</dd><dd>H {p.dimensions.h}</dd><dd className="text-muted-foreground">{p.material}</dd>
            </dl>
            <form onSubmit={check} className="mt-5 flex gap-2">
              <label className="sr-only" htmlFor="pin">Pincode</label>
              <input id="pin" inputMode="numeric" maxLength={6} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} placeholder="Pincode for delivery estimate"
                className="min-w-0 flex-1 border-b border-input bg-transparent py-2 text-sm outline-hidden focus:border-foreground" />
              <button className="text-xs uppercase tracking-[0.18em] underline underline-offset-4">Check</button>
            </form>
            {est && <p className="mt-2 text-sm" aria-live="polite">{est}</p>}
            <div className="mt-6 flex gap-3">
              <button className={cn(btnPrimary, "flex-1")} onClick={() => { add(p, fb ? `${f} · ${fb}` : f); onClose(); }}>Add to bag</button>
              <button aria-label="Save to wishlist" aria-pressed={wishlist.includes(p.slug)} onClick={() => toggleWish(p.slug)} className="border border-foreground px-4">
                <Heart className={cn("size-4", wishlist.includes(p.slug) && "fill-foreground")} strokeWidth={1.25} />
              </button>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Made to order in {p.leadWeeks} weeks · Complimentary white-glove delivery</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function SwatchRow({ label, items, value, onChange }: { label: string; items: { name: string; color: string }[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="mt-6">
      <legend className="eyebrow text-muted-foreground">{label}: <span className="normal-case tracking-normal text-foreground">{value}</span></legend>
      <div className="mt-2 flex gap-2">
        {items.map((s) => (
          <button key={s.name} type="button" aria-label={s.name} aria-pressed={s.name === value} onClick={() => onChange(s.name)}
            className={cn("size-8 rounded-full border p-0.5", s.name === value ? "border-foreground" : "border-transparent")}>
            <span className="block size-full rounded-full border border-border" style={{ background: s.color }} />
          </button>
        ))}
      </div>
    </fieldset>
  );
}

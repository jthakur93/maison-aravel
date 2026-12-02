import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { recommendPieces } from "@/lib/recommend.functions";
import { COLLECTIONS, ROOMS, formatINR, getProduct, type Product, type RoomId } from "@/lib/catalog";
import { useStore } from "./store";
import { btnPrimary } from "./parts";
import { cn } from "@/lib/utils";

const sel = "w-full border-b border-input bg-transparent py-2.5 text-sm outline-hidden focus:border-foreground";

export function Adviser({ onQuickView }: { onQuickView: (p: Product) => void }) {
  const recommend = useServerFn(recommendPieces);
  const { add } = useStore();
  const [room, setRoom] = useState<RoomId>("living");
  const [style, setStyle] = useState<"milano" | "kyoto" | "mysore" | "any">("any");
  const [budget, setBudget] = useState(400000);
  const [notes, setNotes] = useState("");
  const m = useMutation({ mutationFn: recommend });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    m.mutate({ data: { room, style, budget, notes } });
  };
  const picks = (m.data?.picks ?? []).map((x) => ({ p: getProduct(x.slug), reason: x.reason })).filter((x): x is { p: Product; reason: string } => !!x.p);
  const total = picks.reduce((s, x) => s + x.p.price, 0);

  return (
    <aside aria-labelledby="adviser-title" className="border border-border bg-card p-6 lg:sticky lg:top-32">
      <p className="eyebrow text-brass-deep">Design Adviser</p>
      <h3 id="adviser-title" className="mt-2 text-3xl">Pieces for your room</h3>
      <p className="mt-2 text-xs text-muted-foreground">Tell us a little and our AI adviser will suggest pieces from the collection.</p>
      <form onSubmit={submit} className="mt-5 space-y-4">
        <label className="block"><span className="eyebrow text-muted-foreground">Room</span>
          <select className={sel} value={room} onChange={(e) => setRoom(e.target.value as RoomId)}>
            {ROOMS.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select></label>
        <label className="block"><span className="eyebrow text-muted-foreground">Style</span>
          <select className={sel} value={style} onChange={(e) => setStyle(e.target.value as typeof style)}>
            <option value="any">Open to all</option>
            {COLLECTIONS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select></label>
        <label className="block"><span className="eyebrow text-muted-foreground">Budget: <span className="normal-case tracking-normal text-foreground">{formatINR(budget)}</span></span>
          <input type="range" min={50000} max={1500000} step={25000} value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="mt-2 w-full accent-foreground" /></label>
        <label className="block"><span className="eyebrow text-muted-foreground">Anything else? (optional)</span>
          <input className={sel} maxLength={300} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. small apartment, warm tones" /></label>
        <button disabled={m.isPending} className={cn(btnPrimary, "w-full")}>{m.isPending ? "Considering…" : "Suggest pieces"}</button>
      </form>
      <div aria-live="polite" className="mt-6">
        {m.isError && <p className="text-sm">Something went wrong. Please try again.</p>}
        {m.data?.error && <p className="text-sm">{m.data.error}</p>}
        {m.data && !m.data.error && (
          <div className="border-t border-border pt-5">
            {m.data.intro && <p className="font-serif text-lg leading-snug">{m.data.intro}</p>}
            {picks.length === 0 && <p className="text-sm text-muted-foreground">No pieces fit those choices — try a higher budget.</p>}
            <ul className="mt-4 space-y-4">
              {picks.map(({ p, reason }) => (
                <li key={p.slug} className="grid grid-cols-[56px_minmax(0,1fr)] gap-3">
                  <button onClick={() => onQuickView(p)} aria-label={`Quick view ${p.name}`}><img src={p.image} alt={p.alt} className="aspect-[4/5] w-14 object-cover" /></button>
                  <div className="min-w-0">
                    <p className="font-serif text-lg leading-tight">{p.name} <span className="font-sans text-xs text-muted-foreground">{formatINR(p.price)}</span></p>
                    <p className="mt-1 text-xs text-muted-foreground">{reason}</p>
                    <button onClick={() => add(p)} className="mt-1 text-[0.68rem] uppercase tracking-[0.18em] underline underline-offset-4">Add to bag</button>
                  </div>
                </li>
              ))}
            </ul>
            {picks.length > 0 && <p className="mt-4 text-xs text-muted-foreground">Together {formatINR(total)}. Suggestions are AI-generated; please confirm details with a designer.</p>}
          </div>
        )}
      </div>
    </aside>
  );
}

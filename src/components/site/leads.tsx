import { createContext, useContext, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import ReactMarkdown from "react-markdown";
import { MessageCircle, Phone, Sparkles, X, Send, Download } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { submitLead } from "@/lib/leads.functions";
import { askConcierge } from "@/lib/chat.functions";
import { PHONE_TEL, PHONE_DISPLAY, whatsappLink } from "@/lib/contact";
import { COLLECTIONS, type CollectionId } from "@/lib/catalog";
import { btnPrimary } from "./parts";
import { cn } from "@/lib/utils";

type Kind = "consultation" | "quote" | "brochure" | "callback" | "order";
type LeadReq = { kind: Kind; collection?: CollectionId; details?: Record<string, unknown>; onDone?: () => void };
const Ctx = createContext<(r: LeadReq) => void>(() => {});
export const useLead = () => useContext(Ctx);

const COPY: Record<Kind, { title: string; sub: string; cta: string }> = {
  quote: { title: "Request a tailored quote", sub: "Share a few details and a designer will call you with pricing for sizes, finishes and fabrics.", cta: "Get my quote" },
  brochure: { title: "Download the brochure", sub: "Pieces, materials, dimensions and starting prices — yours instantly.", cta: "Get the brochure" },
  callback: { title: "Request a call back", sub: "A Maison Aravel designer will call you, usually within one working day.", cta: "Call me back" },
  consultation: { title: "Book a design consultation", sub: "Complimentary — at an atelier, at home, or by video.", cta: "Book consultation" },
  order: { title: "Reserve your pieces", sub: "Your designer will confirm finishes, delivery date and payment with you personally.", cta: "Send order request" },
};

export const field = "w-full border-b border-current/40 bg-transparent py-3 text-sm text-current outline-hidden placeholder:text-current placeholder:opacity-60 focus:border-current";

export function LeadProvider({ children }: { children: ReactNode }) {
  const [req, setReq] = useState<LeadReq | null>(null);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const send = useServerFn(submitLead);
  const m = useMutation({ mutationFn: send });
  const close = () => { setReq(null); setDone(false); setErr(null); m.reset(); };
  const c = req ? COPY[req.kind] : null;
  const col = req?.collection ? COLLECTIONS.find((x) => x.id === req.collection) : undefined;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!req) return;
    const d = new FormData(e.currentTarget);
    const g = (k: string) => String(d.get(k) ?? "").trim();
    if (!g("name")) return setErr("Please enter your name.");
    if (!/^[+\d][\d\s-]{6,17}$/.test(g("phone"))) return setErr("Please enter a valid phone number.");
    if (g("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g("email"))) return setErr("Please check your email address.");
    setErr(null);
    m.mutate(
      { data: { kind: req.kind, name: g("name"), phone: g("phone"), email: g("email"), city: g("city"), message: g("message"), ...(req.collection ? { collection: req.collection } : {}), ...(req.details ? { details: req.details } : {}) } },
      { onSuccess: () => { setDone(true); req.onDone?.(); }, onError: () => setErr("We couldn't send that. Please try again or call us.") },
    );
  };

  return (
    <Ctx.Provider value={(r) => { setDone(false); setErr(null); setReq(r); }}>
      {children}
      <Dialog open={!!req} onOpenChange={(v) => !v && close()}>
        <DialogContent className="max-w-lg rounded-none bg-background p-8 sm:rounded-none">
          {c && (done ? (
            <div role="status">
              <DialogTitle className="font-serif text-4xl font-normal">Thank you.</DialogTitle>
              <DialogDescription className="mt-3 text-sm text-muted-foreground">
                {req?.kind === "brochure" ? "Your brochure is ready below. A designer may follow up to help with your selection." : "Your request has reached our design team. We'll be in touch shortly."}
              </DialogDescription>
              {req?.kind === "brochure" && req.collection && (
                <a href={`/brochures/maison-aravel-${req.collection}.pdf`} download className={cn(btnPrimary, "mt-6")}><Download className="size-4" />Download {col?.name} brochure</a>
              )}
              <a href={whatsappLink(`Hello Maison Aravel, I just submitted a ${req?.kind} request${col ? ` for the ${col.name} collection` : ""}.`)} target="_blank" rel="noopener noreferrer" className="mt-4 block text-xs uppercase tracking-[0.18em] underline underline-offset-4">Continue on WhatsApp</a>
            </div>
          ) : (
            <>
              <p className="eyebrow text-brass-deep">{col ? `${col.name} Collection` : "Maison Aravel"}</p>
              <DialogTitle className="mt-2 font-serif text-4xl font-normal">{c.title}</DialogTitle>
              <DialogDescription className="mt-2 text-sm text-muted-foreground">{c.sub}</DialogDescription>
              <form onSubmit={submit} noValidate className="mt-6 grid gap-4 sm:grid-cols-2">
                <label><span className="sr-only">Full name</span><input name="name" maxLength={100} placeholder="Full name*" className={field} autoComplete="name" /></label>
                <label><span className="sr-only">Phone</span><input name="phone" type="tel" maxLength={18} placeholder="Phone / WhatsApp*" className={field} autoComplete="tel" /></label>
                <label><span className="sr-only">Email</span><input name="email" type="email" maxLength={255} placeholder="Email" className={field} autoComplete="email" /></label>
                <label><span className="sr-only">City</span><input name="city" maxLength={80} placeholder="City" className={field} /></label>
                {req?.kind !== "brochure" && <label className="sm:col-span-2"><span className="sr-only">Message</span><textarea name="message" rows={2} maxLength={2000} placeholder="Room, sizes or pieces you have in mind" className={field} /></label>}
                {err && <p className="text-sm text-destructive sm:col-span-2" role="alert">{err}</p>}
                <button disabled={m.isPending} className={cn(btnPrimary, "sm:col-span-2")}>{m.isPending ? "Sending…" : c.cta}</button>
                <p className="text-xs text-muted-foreground sm:col-span-2">Prefer to talk? Call <a className="underline" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>.</p>
              </form>
            </>
          ))}
        </DialogContent>
      </Dialog>
    </Ctx.Provider>
  );
}

type Msg = { role: "user" | "assistant"; content: string };
const GREETING: Msg = { role: "assistant", content: "Welcome to Maison Aravel. I can help you choose pieces, compare collections or plan a room. What are you furnishing?" };

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [text, setText] = useState("");
  const ask = useServerFn(askConcierge);
  const openLead = useLead();
  const endRef = useRef<HTMLDivElement>(null);
  const m = useMutation({ mutationFn: ask });

  const send = (e: FormEvent) => {
    e.preventDefault();
    const t = text.trim().slice(0, 2000);
    if (!t || m.isPending) return;
    const next = [...msgs, { role: "user" as const, content: t }];
    setMsgs(next); setText("");
    m.mutate({ data: { messages: next.filter((x) => x !== GREETING).slice(-30) } }, {
      onSuccess: (r) => setMsgs((s) => [...s, { role: "assistant", content: r.reply || r.error || "Sorry, please try again." }]),
      onError: () => setMsgs((s) => [...s, { role: "assistant", content: "Sorry, I couldn't reply. Please request a call back." }]),
      onSettled: () => setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50),
    });
  };

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        {!open && (
          <>
            <a href={whatsappLink("Hello Maison Aravel, I'd like to know more about your furniture.")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
              className="grid size-12 place-items-center rounded-full bg-secondary text-secondary-foreground shadow-lg transition-transform duration-500 hover:scale-105"><MessageCircle className="size-5" strokeWidth={1.5} /></a>
            <a href={`tel:${PHONE_TEL}`} aria-label={`Call ${PHONE_DISPLAY}`}
              className="grid size-12 place-items-center rounded-full bg-background text-foreground shadow-lg ring-1 ring-border transition-transform duration-500 hover:scale-105"><Phone className="size-5" strokeWidth={1.5} /></a>
          </>
        )}
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close design concierge" : "Ask our design concierge"}
          className="flex items-center gap-2 rounded-full bg-primary px-5 py-3.5 text-xs uppercase tracking-[0.18em] text-primary-foreground shadow-lg">
          {open ? <X className="size-4" /> : <Sparkles className="size-4" strokeWidth={1.5} />}<span className="hidden sm:inline">{open ? "Close" : "Ask a designer"}</span>
        </button>
      </div>
      {open && (
        <section aria-label="Design concierge chat" className="fixed bottom-24 right-5 z-50 flex h-[min(560px,70vh)] w-[min(380px,calc(100vw-2.5rem))] flex-col border border-border bg-background shadow-2xl">
          <header className="border-b border-border px-5 py-4">
            <p className="font-serif text-2xl">Design Concierge</p>
            <p className="text-xs text-muted-foreground">AI assistant · a designer can call you any time</p>
          </header>
          <div className="flex-1 space-y-3 overflow-auto px-5 py-4" aria-live="polite">
            {msgs.map((x, i) => (
              <div key={i} className={cn("max-w-[85%] text-sm leading-relaxed", x.role === "user" ? "ml-auto bg-primary px-3 py-2 text-primary-foreground" : "bg-muted px-3 py-2")}>
                {x.role === "assistant" ? <div className="[&_ul]:list-disc [&_ul]:pl-4 [&_p+p]:mt-2 [&_strong]:font-medium"><ReactMarkdown>{x.content}</ReactMarkdown></div> : x.content}
              </div>
            ))}
            {m.isPending && <p className="text-xs text-muted-foreground">Concierge is typing…</p>}
            <div ref={endRef} />
          </div>
          <div className="flex gap-2 border-t border-border px-5 py-2">
            <button onClick={() => openLead({ kind: "callback", details: { chat: msgs.filter((x) => x !== GREETING).slice(-12) } })} className="text-[0.68rem] uppercase tracking-[0.16em] underline underline-offset-4">Request a call back</button>
            <span className="text-muted-foreground">·</span>
            <a href={whatsappLink("Hello Maison Aravel, I was chatting with your concierge and would like help.")} target="_blank" rel="noopener noreferrer" className="text-[0.68rem] uppercase tracking-[0.16em] underline underline-offset-4">WhatsApp</a>
          </div>
          <form onSubmit={send} className="flex border-t border-border">
            <label className="flex-1"><span className="sr-only">Your message</span>
              <input value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} placeholder="Ask about pieces, sizes, delivery…" className="w-full bg-transparent px-5 py-4 text-sm outline-hidden" /></label>
            <button aria-label="Send" disabled={m.isPending} className="px-4"><Send className="size-4" strokeWidth={1.5} /></button>
          </form>
        </section>
      )}
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import hero from "@/assets/hero.jpg";
import look from "@/assets/look.jpg";
import craft from "@/assets/craft.jpg";
import bespoke from "@/assets/bespoke.jpg";
import { COLLECTIONS, PRODUCTS, ROOMS, formatINR, getProduct, type Product } from "@/lib/catalog";
import { StoreProvider, useStore } from "@/components/site/store";
import { BagDrawer, Header, ProductCard, QuickView, btnGhost, btnPrimary } from "@/components/site/parts";
import { cn } from "@/lib/utils";
import { Adviser } from "@/components/site/adviser";
import { LeadProvider, FloatingContact, useLead, field } from "@/components/site/leads";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { submitLead } from "@/lib/leads.functions";
import { PHONE_DISPLAY, PHONE_TEL, EMAIL, whatsappLink } from "@/lib/contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Aravel — Luxury Furniture Atelier, India" },
      { name: "description", content: "Heirloom furniture in solid teak, Italian leather, marble and bouclé. Milano, Kyoto and Mysore Teak collections with white-glove delivery." },
      { property: "og:title", content: "Maison Aravel — Luxury Furniture Atelier" },
      { property: "og:description", content: "Heirloom furniture in solid teak, Italian leather, marble and bouclé, made to order in India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FurnitureStore",
          name: "Maison Aravel",
          description: "Luxury made-to-order furniture in solid teak, Italian leather, marble and bouclé, with complimentary white-glove delivery across India.",
          telephone: "+91-0000000000",
          email: "hello@maisonaravel.example",
          areaServed: "IN",
          currenciesAccepted: "INR",
          address: { "@type": "PostalAddress", addressCountry: "IN" },
          makesOffer: PRODUCTS.map((p) => ({ "@type": "Offer", priceCurrency: "INR", price: p.price, itemOffered: { "@type": "Product", name: p.name, material: p.material, category: p.type } })),
        }),
      },
    ],
  }),
  component: () => (
    <StoreProvider>
      <LeadProvider>
        <Page />
      </LeadProvider>
    </StoreProvider>
  ),
});

const HOTSPOTS: { slug: string; x: number; y: number }[] = [
  { slug: "arc-floor-lamp", x: 24, y: 16 },
  { slug: "mysore-sideboard", x: 72, y: 40 },
  { slug: "arno-sofa", x: 50, y: 55 },
  { slug: "carrara-coffee-table", x: 42, y: 76 },
  { slug: "vela-lounge-chair", x: 88, y: 66 },
];

const CURATED = ["arno-sofa", "vela-lounge-chair", "carrara-coffee-table", "hana-bed", "tavola-dining-table", "scrivano-writing-desk", "mysore-sideboard", "arc-floor-lamp"];

function Page() {
  const openLead = useLead();
  const [qv, setQv] = useState<Product | null>(null);
  const [showAll, setShowAll] = useState(false);
  const curated = showAll ? PRODUCTS : CURATED.map(getProduct).filter((p): p is Product => !!p);
  return (
    <div id="top">
      <Header onQuickView={setQv} />
      <main>
        {/* Hero */}
        <section className="relative h-[calc(100svh-6rem)] min-h-[560px] overflow-hidden">
          <img src={hero} alt="Sunlit living room with a low cognac leather sofa, travertine table and brass floor lamp" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-primary/75 via-primary/20 to-transparent" />
          <div className="fade-up relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-16 text-primary-foreground lg:px-10 lg:pb-24">
            <p className="eyebrow">Autumn Collection · Made to order in India</p>
            <h1 className="mt-4 max-w-4xl text-5xl leading-[1.02] md:text-7xl lg:text-8xl">Furniture composed<br /><em>to be inherited.</em></h1>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#collections" className={cn(btnPrimary, "bg-background text-foreground hover:bg-accent")}>Explore the Collection</a>
              <a href="#showrooms" className={btnGhost}>Visit an Atelier</a>
              <a href={`tel:${PHONE_TEL}`} className={cn(btnGhost, "border-transparent underline underline-offset-4")}>Call {PHONE_DISPLAY}</a>
            </div>
          </div>
        </section>

        {/* Rooms */}
        <Section id="rooms" eyebrow="Shop by Room" title="Rooms, considered">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-[300px_300px] md:gap-4">
            {ROOMS.map((r, i) => (
              <a key={r.id} href="#curated" className={cn("group relative block overflow-hidden",
                i === 0 && "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto",
                i === 1 && "aspect-[3/4] md:aspect-auto md:row-span-2", i > 1 && "aspect-square md:aspect-auto")}>
                <img src={r.image} alt={r.alt} loading="lazy" className="zoom-img absolute inset-0 size-full object-cover group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-primary/60 to-transparent" />
                <span className="absolute bottom-4 left-4 font-serif text-2xl text-primary-foreground md:text-3xl">{r.name}</span>
              </a>
            ))}
          </div>
        </Section>

        {/* Collections */}
        <section id="collections" className="scroll-mt-28 bg-primary py-20 text-primary-foreground md:py-28">
          <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
            <p className="eyebrow text-accent">Signature Collections</p>
            <h2 className="mt-3 max-w-2xl text-4xl md:text-6xl">Three origins, one hand.</h2>
            <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
              {COLLECTIONS.map((c, i) => (
                <article key={c.id} className={cn("group", i === 1 && "md:mt-16")}>
                  <div className="overflow-hidden"><img src={c.image} alt={c.alt} loading="lazy" className="zoom-img aspect-[3/4] w-full object-cover group-hover:scale-105" /></div>
                  <p className="eyebrow mt-5 text-accent">{c.origin}</p>
                  <h3 className="mt-1 text-4xl">{c.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">{c.blurb}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.18em] text-primary-foreground/70">{PRODUCTS.filter((p) => p.collection === c.id).length} pieces · bespoke sizes available</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button onClick={() => openLead({ kind: "quote", collection: c.id })} className={cn(btnPrimary, "bg-accent px-5 py-3 text-accent-foreground hover:bg-background")}>Get a Quote</button>
                    <button onClick={() => openLead({ kind: "brochure", collection: c.id })} className={cn(btnGhost, "px-5 py-3 hover:bg-background hover:text-foreground")}>Download Brochure</button>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-16 grid gap-6 border-t border-primary-foreground/20 pt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div>
                <h3 className="text-3xl md:text-4xl">Not sure which origin suits your home?</h3>
                <p className="mt-2 text-sm text-primary-foreground/75">Speak to a designer — complimentary, no obligation. We'll recommend pieces, finishes and sizes for your space.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => openLead({ kind: "callback" })} className={cn(btnPrimary, "bg-background text-foreground hover:bg-accent")}>Request a Call Back</button>
                <a href={whatsappLink("Hello Maison Aravel, I'd like help choosing between Milano, Kyoto and Mysore Teak.")} target="_blank" rel="noopener noreferrer" className={btnGhost}>WhatsApp Us</a>
              </div>
            </div>
          </div>
        </section>

        {/* Curated */}
        <Section id="curated" eyebrow="Curated Pieces" title={showAll ? "The full catalogue" : "Chosen for the season"}>
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
            <div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:gap-x-6">
                {curated.map((p) => <ProductCard key={p.slug} p={p} onQuickView={setQv} />)}
              </div>
              <div className="mt-14 text-center">
                <button className={btnGhost} onClick={() => setShowAll(!showAll)}>{showAll ? "Show fewer" : `View all ${PRODUCTS.length} pieces`}</button>
              </div>
            </div>
            <Adviser onQuickView={setQv} />
          </div>
        </Section>

        <ShopTheLook onQuickView={setQv} />

        {/* Craft */}
        <Section id="craft" eyebrow="Craftsmanship" title="Materials chosen for decades, not seasons">
          <div className="grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
            <img src={craft} alt="A craftsman's hands finishing a solid teak joint in a sunlit workshop" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <dl className="divide-y divide-border border-y border-border">
              {[
                ["Solid Teak", "Seasoned, plantation-grown teak, joined by hand with mortise, tenon and dovetail — never veneer over board."],
                ["Italian Leather", "Full-grain hides, vegetable-tanned, chosen for a hand that softens and a patina that deepens."],
                ["Marble", "Carrara, travertine and verde slabs selected one by one, honed rather than polished, sealed for daily life."],
                ["Bouclé", "Dense looped wool woven for warmth and resilience, upholstered over hand-tied springs."],
              ].map(([t, d], i) => (
                <div key={t} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-6">
                  <span className="font-serif text-xl text-brass-deep">0{i + 1}</span>
                  <div><dt className="font-serif text-3xl">{t}</dt><dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</dd></div>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Consultation />
        <Showrooms />
        <Newsletter />
      </main>
      <Footer />
      <BagDrawer />
      <FloatingContact />
      <QuickView p={qv} onClose={() => setQv(null)} />
    </div>
  );
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-[1440px] scroll-mt-28 px-5 py-20 md:py-28 lg:px-10">
      <p className="eyebrow text-brass-deep">{eyebrow}</p>
      <h2 className="mb-12 mt-3 max-w-3xl text-4xl md:text-6xl">{title}</h2>
      {children}
    </section>
  );
}

function ShopTheLook({ onQuickView }: { onQuickView: (p: Product) => void }) {
  const { add } = useStore();
  const [active, setActive] = useState<string | null>("arno-sofa");
  const p = active ? getProduct(active) : undefined;
  return (
    <section id="look" className="scroll-mt-28 border-y border-border bg-muted py-20 md:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 lg:grid-cols-[2fr_1fr] lg:px-10">
        <div className="relative">
          <img src={look} alt="Styled living room with a cognac leather sofa, marble coffee table, bouclé chair, brass arc lamp and teak sideboard" loading="lazy" className="w-full" />
          {HOTSPOTS.map((h) => {
            const hp = getProduct(h.slug);
            return (
              <button key={h.slug} style={{ left: `${h.x}%`, top: `${h.y}%` }} aria-label={`Show ${hp?.name ?? "piece"}`} aria-pressed={active === h.slug}
                onClick={() => setActive(h.slug)}
                className={cn("absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-background transition-colors duration-500",
                  active === h.slug ? "bg-foreground text-background" : "bg-background/85 text-foreground hover:bg-background")}>
                <Plus className="size-4" strokeWidth={1.5} />
              </button>
            );
          })}
        </div>
        <div className="flex flex-col justify-center">
          <p className="eyebrow text-brass-deep">Shop the Look</p>
          <h2 className="mt-3 text-4xl md:text-5xl">The Cognac Salon</h2>
          <p className="mt-3 text-sm text-muted-foreground">Tap a marker to discover each piece in the room.</p>
          {p && (
            <div className="mt-8 grid grid-cols-[96px_minmax(0,1fr)] gap-4 border-t border-border pt-6" aria-live="polite">
              <img src={p.image} alt={p.alt} className="aspect-[4/5] w-24 object-cover" />
              <div className="min-w-0">
                <p className="eyebrow text-muted-foreground">{p.material}</p>
                <h3 className="text-2xl">{p.name}</h3>
                <p className="text-sm">{formatINR(p.price)}</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <button className={cn(btnPrimary, "px-5 py-2.5")} onClick={() => add(p)}>Add to bag</button>
                  <button className="text-xs uppercase tracking-[0.18em] underline underline-offset-4" onClick={() => onQuickView(p)}>Details</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}


function Consultation() {
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const send = useServerFn(submitLead);
  const m = useMutation({ mutationFn: send });
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const g = (k: string) => String(d.get(k) ?? "").trim();
    if (!g("name") || g("name").length > 100) return setErr("Please enter your name.");
    if (!/^[+\d][\d\s-]{6,17}$/.test(g("phone"))) return setErr("Please enter a valid phone number.");
    if (g("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g("email"))) return setErr("Please check your email address.");
    setErr(null);
    m.mutate({ data: { kind: "consultation", name: g("name"), phone: g("phone"), email: g("email"), city: g("city"), message: g("msg"), details: { type: g("type") } } },
      { onSuccess: () => setDone(true), onError: () => setErr("We couldn't send that. Please try again or call us.") });
  };
  return (
    <section id="consultation" className="scroll-mt-28 bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
        <img src={bespoke} alt="Designer's table with fabric swatches, leather and marble samples and floor plans" loading="lazy" className="h-full max-h-[760px] w-full object-cover" />
        <div className="px-5 py-16 md:px-14 md:py-24">
          <p className="eyebrow text-secondary-foreground/80">Bespoke &amp; Interior Design</p>
          <h2 className="mt-3 text-4xl md:text-5xl">A room drawn around you.</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-secondary-foreground/85">Our designers tailor dimensions, finishes and fabrics, or plan entire rooms — in an atelier, at your home, or over video. Consultations are complimentary.</p>
          {done ? (
            <div className="mt-10 border border-secondary-foreground/40 p-6" role="status">
              <h3 className="text-3xl">Thank you.</h3>
              <p className="mt-2 text-sm">Your request has reached our design team. We'll call you shortly to confirm a time.</p>
              <button className="mt-4 text-xs uppercase tracking-[0.18em] underline underline-offset-4" onClick={() => setDone(false)}>Book another</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-10 grid gap-5 sm:grid-cols-2">
              <label><span className="sr-only">Full name</span><input name="name" maxLength={100} placeholder="Full name*" className={field} autoComplete="name" /></label>
              <label><span className="sr-only">Phone</span><input name="phone" type="tel" maxLength={18} placeholder="Phone / WhatsApp*" className={field} autoComplete="tel" /></label>
              <label><span className="sr-only">Email</span><input name="email" type="email" maxLength={255} placeholder="Email" className={field} autoComplete="email" /></label>
              <label><span className="sr-only">City</span><input name="city" maxLength={80} placeholder="City" className={field} /></label>
              <label className="sm:col-span-2"><span className="sr-only">Consultation type</span>
                <select name="type" className={cn(field, "[&>option]:text-foreground")}>
                  <option>At an atelier</option><option>At my home</option><option>Video call</option>
                </select></label>
              <label className="sm:col-span-2"><span className="sr-only">About your project</span><textarea name="msg" rows={3} maxLength={1000} placeholder="Tell us about your space" className={field} /></label>
              {err && <p className="text-sm sm:col-span-2" role="alert">{err}</p>}
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button disabled={m.isPending} className={btnPrimary}>{m.isPending ? "Sending…" : "Book my consultation"}</button>
                <a href={`tel:${PHONE_TEL}`} className="text-xs uppercase tracking-[0.18em] underline underline-offset-4">Or call {PHONE_DISPLAY}</a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Showrooms() {
  const openLead = useLead();
  const rooms = [
    { city: "Bengaluru", area: "Private atelier visits" },
    { city: "Mumbai", area: "Private atelier visits" },
    { city: "Delhi NCR", area: "Private atelier visits" },
  ];
  return (
    <Section id="showrooms" eyebrow="Ateliers" title="Visit us in person">
      <p className="-mt-8 mb-10 text-sm text-muted-foreground">Visits are by appointment so a designer can prepare samples for your project.</p>
      <div className="grid divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {rooms.map((r) => (
          <div key={r.city} className="py-8 md:px-8 md:first:pl-0">
            <p className="eyebrow text-brass-deep">Atelier</p>
            <h3 className="mt-2 text-4xl">{r.city}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{r.area}</p>
            <p className="text-sm text-muted-foreground">By appointment · Tue–Sun</p>
            <button onClick={() => openLead({ kind: "consultation", details: { atelier: r.city } })} className="mt-4 text-xs uppercase tracking-[0.18em] underline underline-offset-4">Book a visit</button>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Newsletter() {
  const [done, setDone] = useState(false);
  const [err, setErr] = useState(false);
  const send = useServerFn(submitLead);
  const m = useMutation({ mutationFn: send });
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <h2 className="text-4xl md:text-5xl">Letters from the atelier</h2>
        <p className="mt-3 text-sm text-muted-foreground">New collections, material stories and private atelier events.</p>
        {done ? <p className="mt-8 text-sm" role="status">Thank you — you're on the list.</p> : (
          <form className="mt-8 flex gap-3" noValidate onSubmit={(e) => {
            e.preventDefault();
            const v = String(new FormData(e.currentTarget).get("email") ?? "").trim();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || v.length > 255) return setErr(true);
            setErr(false);
            m.mutate({ data: { kind: "newsletter", email: v } }, { onSuccess: () => setDone(true), onError: () => setErr(true) });
          }}>
            <label className="flex-1"><span className="sr-only">Email address</span><input name="email" type="email" maxLength={255} placeholder="Email address" className={field} /></label>
            <button disabled={m.isPending} className={btnPrimary}>Subscribe</button>
          </form>
        )}
        {err && !done && <p className="mt-2 text-sm" role="alert">Please enter a valid email address.</p>}
      </div>
    </section>
  );
}

function Footer() {
  const cols: [string, string[]][] = [
    ["Services", ["White-glove delivery", "Bespoke & interior design", "Trade programme", "Book a consultation"]],
    ["Guides", ["Size guide", "Material guide", "Care & maintenance", "Fabric samples"]],
    ["Policies", ["Delivery", "Returns", "Warranty", "Privacy", "Terms"]],
  ];
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 md:grid-cols-[2fr_1fr_1fr_1fr] lg:px-10">
        <div>
          <p className="font-serif text-3xl tracking-[0.12em]">MAISON ARAVEL</p>
          <p className="mt-4 text-sm"><a className="underline underline-offset-4" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></p>
          <p className="mt-1 text-sm"><a className="underline underline-offset-4" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p className="mt-3 max-w-xs text-sm text-primary-foreground/75">Heirloom furniture in solid teak, Italian leather, marble and bouclé — made to order in India.</p>
        </div>
        {cols.map(([h, items]) => (
          <div key={h}>
            <p className="eyebrow text-accent">{h}</p>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">{items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
      <p className="border-t border-primary-foreground/15 px-5 py-6 text-center text-xs text-primary-foreground/60">© 2026 Maison Aravel · White-glove delivery across India</p>
    </footer>
  );
}

<div align="center">

<img src="src/assets/hero.jpg" alt="Sunlit living room with a cognac leather sofa, travertine coffee table and brass arc lamp" width="100%" />

# MAISON ARAVEL

### *Furniture composed to be inherited.*

A luxury furniture storefront built as a complete lead-generation system: editorial design, an AI design concierge, a lead database, and conversion tracking that measures every enquiry.

### [▶ View the live site](https://aravel-room-stories.lovable.app/)

![React](https://img.shields.io/badge/React_19-14110f?style=flat-square&logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-14110f?style=flat-square&logo=typescript&logoColor=3178c6)
![Tailwind](https://img.shields.io/badge/Tailwind_v4-14110f?style=flat-square&logo=tailwindcss&logoColor=38bdf8)
![GTM](https://img.shields.io/badge/Tag_Manager-14110f?style=flat-square&logo=googletagmanager&logoColor=4285f4)
![Google Ads](https://img.shields.io/badge/Google_Ads-14110f?style=flat-square&logo=googleads&logoColor=4285f4)

</div>

> **A concept project.** Maison Aravel is a fictional brand. Products, prices and showrooms are sample content, nothing is for sale, and all imagery is AI-generated. It shows how a premium brand site, a lead funnel and a measurement stack fit together.

---

## ◆ At a glance

**22** curated pieces &nbsp;·&nbsp; **3** collections &nbsp;·&nbsp; **6** room edits &nbsp;·&nbsp; **7** tracked conversions &nbsp;·&nbsp; **1** AI design concierge

---

## ◆ The brief

Most furniture sites look like discount shelves. The goal here was the opposite: a site that feels like stepping into an atelier, and a funnel that turns admiration into a booked design consultation, with every step measurable.

- **Make a premium purchase feel trustworthy.** Editorial layout, large photography and a craftsmanship story, with no discount badges or pop-ups.
- **Offer many low-friction ways to enquire.** Consultation, quote, call-back, brochure, newsletter, WhatsApp and call, all one tap away.
- **Know which actions create leads.** Seven conversion events wired through Google Tag Manager into Google Ads.
- **Help buyers who don't know where to start.** An AI concierge and room adviser grounded in the real catalogue.

---

## ◆ Highlights

### Shop the Look

<img src="src/assets/look.jpg" alt="Styled living room with tappable product hotspots" width="100%" />

Tap a hotspot on a styled room to meet each piece, then add it to the bag. Discovery happens in context, the way a showroom visit would.

### Bespoke consultations

<img src="src/assets/bespoke.jpg" alt="Designer's table with swatches, samples and floor plans" width="100%" />

Book a design consultation at an atelier, at home or by video. The form validates input, saves the lead securely and fires its own conversion tag.

### Craftsmanship, told properly

<img src="src/assets/craft.jpg" alt="A craftsman's hands finishing a solid teak joint" width="100%" />

Solid teak, Italian leather, marble and bouclé each get their own story, because in luxury the material is the argument.

### An AI concierge that cannot invent products

Visitors can ask about pieces, sizes and delivery. Recommendations are filtered against the real catalogue, so the model never names a product that does not exist.

---

## ◆ Collections

<img src="docs/images/collections.jpg" alt="Milano, Kyoto and Mysore Teak collections side by side" width="100%" />

**Milano** · after Italian modernism  
**Kyoto** · after Japanese quietude  
**Mysore Teak** · after South Indian heritage

---

## ◆ The lead funnel

```mermaid
flowchart TD
    A[Visitor lands] --> B[Browses rooms and collections]
    B --> C{Ready to act?}
    C -->|Talk| D[WhatsApp, call, email]
    C -->|Learn| E[Brochure, newsletter]
    C -->|Commit| F[Consultation, quote, call-back]
    D --> G[(GTM events)]
    E --> G
    F --> G
    E --> H[(Leads database)]
    F --> H
    G --> I[Google Ads conversions]
```

Every form submission is validated on the server, stored in a leads table and, in parallel, reported as a conversion. The site measures what people do.

---

## ◆ Conversion tracking

The site is instrumented with **Google Tag Manager** so Google Ads can optimise for real enquiries, not just clicks.

| Conversion | GTM trigger |
|---|---|
| Consultation form | Success message appears in `#consultation` |
| Pop-up form | Success message appears in dialog |
| Newsletter sign-up | Success message appears |
| WhatsApp click | Link contains `wa.me` |
| Call click | Link contains `tel:` |
| Email click | Link contains `mailto:` |
| Brochure download | Link contains `/brochures/` |

Each trigger fires a **Google Ads Conversion Tracking** tag, alongside a Conversion Linker and a base Google tag. Conversions are grouped as Primary or Secondary goals, so high-intent actions drive bidding while softer signals are still recorded.

**Good to know**
- The success messages keep `role="status"`, because the triggers depend on it.
- Google Ads only credits conversions that trace back to an ad click. For every visitor's behaviour, pair this with GA4 events.

---

## ◆ Gallery

<img src="docs/images/gallery.jpg" alt="Dining, bedroom and outdoor rooms, plus the Arno sofa, Carrara coffee table and arc floor lamp" width="100%" />

---

## ◆ Design language

- **Palette:** ivory `#F4EFE6`, espresso `#231A14`, olive `#5B5E45`, brass `#A8844F`
- **Typography:** high-contrast serif headings, clean sans for body text
- **Motion:** slow fades and image zoom, with reduced-motion preferences respected
- **Principles:** generous whitespace, hairline dividers, square corners, alt text on every image

---

## ◆ Architecture

```
src/
├── routes/index.tsx         storefront page
├── components/site/
│   ├── parts.tsx            header, cards, bag
│   ├── leads.tsx            lead pop-up, chat
│   ├── adviser.tsx          AI room adviser
│   └── store.tsx            bag, wishlist
├── lib/
│   ├── catalog.ts           22 products
│   ├── leads.functions.ts   lead capture (Zod)
│   ├── chat.functions.ts    design concierge
│   └── recommend.functions.ts
└── assets/                  photography
```

**Stack:** React 19 · TanStack Start · TypeScript · Tailwind CSS v4 · shadcn/ui · Zod · Postgres via Lovable Cloud · Lovable AI gateway

---

## ◆ Run it locally

```bash
bun install
cp .env.example .env
bun run dev
```

Add your own backend project values to `.env`. Contact details in this repository are sample placeholders in `src/lib/contact.ts`. The Tag Manager ID in `src/routes/__root.tsx` is also a placeholder (`GTM-XXXXXXX`); replace it with your own container to see tracking in Tag Assistant.

---

## ◆ Roadmap

- [ ] Collection and product detail pages
- [ ] GA4 events, so non-ad visitors are measured too
- [ ] Live lead sync to Google Sheets
- [ ] Checkout, if the brand ever becomes real

---

## ◆ About

Designed, built and instrumented by **Jyoti Thakur**, a product and growth strategist, using [Lovable](https://lovable.dev). The original build brief is in [`docs/original-brief.md`](docs/original-brief.md).

<div align="center">

<sub>MAISON ARAVEL · a concept, composed to be inherited</sub>

</div>

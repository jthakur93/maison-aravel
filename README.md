<div align="center">

<img src="src/assets/hero.jpg" alt="Sunlit living room with a cognac leather sofa, travertine coffee table and brass arc lamp" width="100%" />

<br />
<br />

<h1>MAISON ARAVEL</h1>

<h3><em>Furniture composed to be inherited.</em></h3>

<p>
A luxury furniture storefront built as a complete lead-generation system:<br />
editorial design, an AI design concierge, a lead database, and conversion tracking that measures every enquiry.
</p>

<br />

![React](https://img.shields.io/badge/React_19-14110f?style=for-the-badge&logo=react&logoColor=61dafb)
![TanStack](https://img.shields.io/badge/TanStack_Start-14110f?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-14110f?style=for-the-badge&logo=typescript&logoColor=3178c6)
![Tailwind](https://img.shields.io/badge/Tailwind_v4-14110f?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)
![GTM](https://img.shields.io/badge/Tag_Manager-14110f?style=for-the-badge&logo=googletagmanager&logoColor=4285f4)
![Google Ads](https://img.shields.io/badge/Google_Ads-14110f?style=for-the-badge&logo=googleads&logoColor=4285f4)

<br />

[The brief](#-the-brief) &nbsp;·&nbsp; [Highlights](#-highlights) &nbsp;·&nbsp; [Lead funnel](#-the-lead-funnel) &nbsp;·&nbsp; [Tracking](#-conversion-tracking) &nbsp;·&nbsp; [Gallery](#-gallery) &nbsp;·&nbsp; [Run it](#-run-it-locally)

</div>

<br />

> **A concept project.** Maison Aravel is a fictional brand. Products, prices and showrooms are sample content, nothing is for sale, and all imagery is AI-generated. It exists to show how a premium brand site, a lead funnel and a measurement stack fit together.

<br />

## ◆ At a glance

<table>
<tr>
<td align="center"><h2>22</h2><sub>curated pieces</sub></td>
<td align="center"><h2>3</h2><sub>signature collections</sub></td>
<td align="center"><h2>6</h2><sub>shop-by-room edits</sub></td>
<td align="center"><h2>7</h2><sub>tracked conversion events</sub></td>
<td align="center"><h2>1</h2><sub>AI design concierge</sub></td>
</tr>
</table>

<br />

## ◆ The brief

Most furniture sites look like discount shelves. The goal here was the opposite: **a site that feels like stepping into an atelier**, and at the same time **a funnel that turns admiration into a booked design consultation**, with every step measurable.

| Challenge | Approach |
|---|---|
| Make a premium, high-consideration purchase feel trustworthy | Editorial layout, large photography, craftsmanship story, no discount badges or pop-ups |
| Give buyers many low-friction ways to enquire | Consultation, quote, call-back, brochure, newsletter, WhatsApp and call, all one tap away |
| Know which actions actually create leads | Seven conversion events wired through Google Tag Manager into Google Ads |
| Help buyers who do not know where to start | An AI concierge and room adviser grounded in the real catalogue |

<br />

## ◆ Highlights

<table>
<tr>
<td width="50%" valign="top">
<img src="src/assets/look.jpg" alt="Styled living room with tappable product hotspots" width="100%" />
<h4>Shop the Look</h4>
Tap a hotspot on a styled room to meet each piece, then add it to the bag. Discovery happens in context, the way a showroom visit would.
</td>
<td width="50%" valign="top">
<img src="src/assets/bespoke.jpg" alt="Designer's table with swatches, samples and floor plans" width="100%" />
<h4>Bespoke consultations</h4>
Book a design consultation at an atelier, at home or by video. The form validates input, saves the lead securely and fires its own conversion tag.
</td>
</tr>
<tr>
<td width="50%" valign="top">
<img src="src/assets/craft.jpg" alt="A craftsman's hands finishing a solid teak joint" width="100%" />
<h4>Craftsmanship, told properly</h4>
Solid teak, Italian leather, marble and bouclé each get their own story, because in luxury the material is the argument.
</td>
<td width="50%" valign="top">
<img src="src/assets/room-study.jpg" alt="Home study with a teak writing desk and leather chair" width="100%" />
<h4>An AI concierge that cannot invent products</h4>
Visitors can ask about pieces, sizes and delivery. Recommendations are filtered against the real catalogue, so the model never names a product that does not exist.
</td>
</tr>
</table>

<br />

## ◆ Collections

<table>
<tr>
<td align="center" width="33%"><img src="src/assets/col-milano.jpg" alt="Milano collection" width="100%" /><br /><b>MILANO</b><br /><sub>After Italian modernism</sub></td>
<td align="center" width="33%"><img src="src/assets/col-kyoto.jpg" alt="Kyoto collection" width="100%" /><br /><b>KYOTO</b><br /><sub>After Japanese quietude</sub></td>
<td align="center" width="33%"><img src="src/assets/col-mysore.jpg" alt="Mysore Teak collection" width="100%" /><br /><b>MYSORE TEAK</b><br /><sub>After South Indian heritage</sub></td>
</tr>
</table>

<br />

## ◆ The lead funnel

```mermaid
flowchart LR
    A[Visitor lands] --> B[Browses rooms,<br/>collections, looks]
    B --> C{Ready to act?}
    C -->|Talk| D[WhatsApp / Call / Email]
    C -->|Learn| E[Brochure / Newsletter]
    C -->|Commit| F[Consultation / Quote / Call-back]
    D --> G[(GTM events)]
    E --> G
    F --> G
    F --> H[(Leads database)]
    E --> H
    G --> I[Google Ads conversions]
```

Every form submission is validated on the server, stored in a leads table and, in parallel, reported as a conversion. Nothing depends on the visitor's goodwill: the site measures what people do.

<br />

## ◆ Conversion tracking

The site is instrumented with **Google Tag Manager** so Google Ads can optimise for real enquiries, not just clicks.

| Conversion | Trigger in GTM |
|---|---|
| Consultation form submitted | Element visibility of the success message in `#consultation` |
| Pop-up form submitted | Element visibility of the dialog success message |
| Newsletter sign-up | Element visibility of the newsletter success message |
| WhatsApp click | Click URL contains `wa.me` |
| Call click | Click URL contains `tel:` |
| Email click | Click URL contains `mailto:` |
| Brochure download | Click URL contains `/brochures/` |

Each trigger fires a **Google Ads Conversion Tracking** tag alongside a Conversion Linker and a base Google tag. Conversions are grouped as Primary or Secondary goals in Google Ads, so high-intent actions drive bidding while softer signals are still recorded.

**Good to know**
- The success messages keep `role="status"`, because the triggers depend on it.
- Google Ads only credits conversions that trace back to an ad click. For every visitor's behaviour, pair this with GA4 events.

<br />

## ◆ Gallery

<table>
<tr>
<td><img src="src/assets/room-dining.jpg" alt="Dining room with a marble table and teak chairs" width="100%" /></td>
<td><img src="src/assets/room-bedroom.jpg" alt="Calm bedroom with a low teak bed" width="100%" /></td>
<td><img src="src/assets/room-outdoor.jpg" alt="Veranda with a teak outdoor sofa" width="100%" /></td>
</tr>
<tr>
<td><img src="src/assets/p/arno-sofa.jpg" alt="Arno sofa" width="100%" /></td>
<td><img src="src/assets/p/carrara-table.jpg" alt="Carrara coffee table" width="100%" /></td>
<td><img src="src/assets/p/arc-lamp.jpg" alt="Arc floor lamp" width="100%" /></td>
</tr>
</table>

<br />

## ◆ Design language

| | |
|---|---|
| **Palette** | Ivory `#F4EFE6` · Espresso `#231A14` · Olive `#5B5E45` · Brass `#A8844F` |
| **Typography** | High-contrast serif headings, clean sans for body text |
| **Motion** | Slow fades and image zoom, with reduced-motion preferences respected |
| **Principles** | Generous whitespace, hairline dividers, square corners, alt text on every image |

<br />

## ◆ Architecture

```
src/
├── routes/index.tsx            single-page storefront
├── components/site/
│   ├── parts.tsx               header, product cards, bag, quick view
│   ├── leads.tsx               lead pop-up, floating contact, concierge chat
│   ├── adviser.tsx             AI room adviser
│   └── store.tsx               bag and wishlist state
├── lib/
│   ├── catalog.ts              22 products, 3 collections, 6 rooms
│   ├── leads.functions.ts      validated lead capture (Zod)
│   ├── chat.functions.ts       design concierge
│   ├── recommend.functions.ts  catalogue-safe recommendations
│   └── shopper.functions.ts    per-browser bag and wishlist sync
└── assets/                     photography
```

**Stack:** React 19 · TanStack Start and Router · TypeScript · Tailwind CSS v4 · shadcn/ui · Zod · Postgres via Lovable Cloud · Lovable AI gateway

<br />

## ◆ Run it locally

```bash
bun install
cp .env.example .env    # add your own backend project values
bun run dev             # http://localhost:8080
```

```bash
bun run build
bun run test
```

Contact details in this repository are sample placeholders and live in one file, `src/lib/contact.ts`. The Tag Manager ID in `src/routes/__root.tsx` is also a placeholder (`GTM-XXXXXXX`); replace it with your own container to see tracking in Tag Assistant.

<br />

## ◆ Roadmap

- [ ] Collection and product detail pages
- [ ] GA4 events, so non-ad visitors are measured too
- [ ] Live lead sync to Google Sheets
- [ ] Checkout, if the brand ever becomes real

<br />

## ◆ About

Designed, built and instrumented by **Jyoti Thakur**, a product and growth strategist, using [Lovable](https://lovable.dev). The original build brief is kept in [`docs/original-brief.md`](docs/original-brief.md).

<div align="center">
<br />
<sub>MAISON ARAVEL &nbsp;·&nbsp; a concept, composed to be inherited</sub>
</div>

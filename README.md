<div align="center">

<img src="src/assets/hero.jpg" alt="Sunlit living room with a cognac leather sofa, travertine coffee table and brass arc lamp" width="100%" />

<br /><br />

# MAISON ARAVEL

### *Furniture composed to be inherited.*

A luxury furniture storefront concept, built end to end: editorial design, lead capture, an AI design concierge, and a full conversion-tracking setup.

<br />

[Features](#-features) &nbsp;·&nbsp; [Tracking](#-conversion-tracking) &nbsp;·&nbsp; [Run it](#-run-it-locally)

<br />

![React](https://img.shields.io/badge/React_19-1c1c1c?style=flat-square&logo=react&logoColor=61dafb)
![TanStack Start](https://img.shields.io/badge/TanStack_Start-1c1c1c?style=flat-square)
![Tailwind](https://img.shields.io/badge/Tailwind_v4-1c1c1c?style=flat-square&logo=tailwindcss&logoColor=38bdf8)
![TypeScript](https://img.shields.io/badge/TypeScript-1c1c1c?style=flat-square&logo=typescript&logoColor=3178c6)
![Google Tag Manager](https://img.shields.io/badge/Google_Tag_Manager-1c1c1c?style=flat-square&logo=googletagmanager&logoColor=4285f4)
![Built with Lovable](https://img.shields.io/badge/Built_with-Lovable-a8844f?style=flat-square)

</div>

---

> **Concept project.** Maison Aravel is a fictional brand. Nothing on the site is for sale, all products and showrooms are sample content, and the imagery is AI-generated. It was created to practise product design, lead generation and marketing analytics in one working build.

<br />

## ✦ The idea

Most furniture sites feel like discount shelves. This one is meant to feel like stepping into an atelier: warm ivory, deep espresso, olive and brushed brass, large photography, slow motion and a lot of whitespace.

| | |
|---|---|
| **Palette** | Ivory `#F4EFE6` · Espresso `#231A14` · Olive `#5B5E45` · Brass `#A8844F` |
| **Type** | High-contrast serif headings with a clean sans for body text |
| **Feel** | Hairline dividers, square corners, subtle fade and image-zoom motion, no discount badges or popups |

<br />

## ✦ Features

<table>
<tr>
<td width="50%" valign="top">

**Browse**
- Shop by room: Living, Bedroom, Dining, Study, Outdoor, Decor
- Three origin-inspired collections: **Milano**, **Kyoto**, **Mysore Teak**
- 22 curated pieces with material, price in INR, quick view and wishlist
- **Shop the Look:** tap hotspots on a styled room to discover each piece and add it to the bag

</td>
<td width="50%" valign="top">

**Convert**
- Consultation booking at an atelier, at home or by video
- Quote, call-back and brochure requests per collection
- Downloadable collection brochures (PDF)
- Newsletter sign-up, sticky WhatsApp and call buttons

</td>
</tr>
<tr>
<td width="50%" valign="top">

**Assist**
- **Design concierge:** an AI chat that answers questions about pieces, sizes and delivery
- **Room adviser:** describe your space and get piece suggestions, always filtered against the real catalogue so the model can never invent a product

</td>
<td width="50%" valign="top">

**Operate**
- Every form saves a lead to a cloud database through server functions
- Bag and wishlist persist per browser, with no accounts needed
- Delivery estimate by pincode
- Optional sync of each lead to a Google Sheet

</td>
</tr>
</table>

<br />

## ✦ Collections

<table>
<tr>
<td align="center" width="33%"><img src="src/assets/col-milano.jpg" alt="Milano collection" width="100%" /><br /><b>Milano</b><br /><sub>After Italian modernism</sub></td>
<td align="center" width="33%"><img src="src/assets/col-kyoto.jpg" alt="Kyoto collection" width="100%" /><br /><b>Kyoto</b><br /><sub>After Japanese quietude</sub></td>
<td align="center" width="33%"><img src="src/assets/col-mysore.jpg" alt="Mysore Teak collection" width="100%" /><br /><b>Mysore Teak</b><br /><sub>After South Indian heritage</sub></td>
</tr>
</table>

<br />

## ✦ Conversion tracking

The site is wired for lead-generation measurement through **Google Tag Manager** and **Google Ads**, so every meaningful action counts as a conversion.

| Action | How it is detected in GTM |
|---|---|
| Consultation form submitted | Element Visibility on the success message in `#consultation` |
| Pop-up form submitted | Element Visibility on the dialog success message |
| Newsletter sign-up | Element Visibility on the newsletter success message |
| WhatsApp click | Click URL contains `wa.me` |
| Call click | Click URL contains `tel:` |
| Email click | Click URL contains `mailto:` |
| Brochure download | Click URL contains `/brochures/` |

Each trigger fires its own **Google Ads Conversion Tracking** tag, alongside a **Conversion Linker** and a base Google tag. Conversions are grouped as Primary or Secondary goals in Google Ads. Because the triggers depend on page structure, the success messages keep their `role="status"` attribute.

> Google Ads only credits conversions that trace back to an ad click. To see every visitor's interactions, pair this with GA4 events.

<br />

## ✦ Architecture

```
src/
├── routes/index.tsx            single-page storefront, section by section
├── components/site/
│   ├── parts.tsx               header, product cards, bag, quick view
│   ├── leads.tsx               lead pop-up, floating contact, concierge chat
│   ├── adviser.tsx             AI room adviser
│   └── store.tsx               bag and wishlist state
├── lib/
│   ├── catalog.ts              22 products, 3 collections, 6 rooms (static data)
│   ├── leads.functions.ts      saves every form to the leads table
│   ├── chat.functions.ts       design concierge
│   ├── recommend.functions.ts  catalogue-safe recommendations
│   └── shopper.functions.ts    per-browser bag and wishlist sync
└── assets/                     photography
```

**Stack:** React 19 · TanStack Start and Router · Tailwind CSS v4 · shadcn/ui · Zod · Lovable Cloud (Postgres) · Lovable AI gateway

<br />

## ✦ Run it locally

```bash
bun install
bun run dev        # http://localhost:8080
bun run build
bun run test
```

Copy `.env.example` to `.env` and add your own backend project values. Contact details in this repo are sample placeholders and live in one file, `src/lib/contact.ts`. The Tag Manager ID in `src/routes/__root.tsx` is also a placeholder (`GTM-XXXXXXX`); replace it with your own container.

<br />

## ✦ Roadmap

- [ ] Collection and product detail pages
- [ ] GA4 events for non-ad traffic
- [ ] Live Google Sheet sync for leads
- [ ] Real checkout, if the brand ever becomes real

<br />

## ✦ Credits

Designed and built by **Jyoti Thakur** with [Lovable](https://lovable.dev). The original build brief is kept in [`docs/original-brief.md`](docs/original-brief.md).

<div align="center"><sub>MAISON ARAVEL · a concept, composed to be inherited</sub></div>

import arnoSofa from "@/assets/p/arno-sofa.jpg";
import velaChair from "@/assets/p/vela-chair.jpg";
import carraraTable from "@/assets/p/carrara-table.jpg";
import kazeSofa from "@/assets/p/kaze-sofa.jpg";
import mysoreSideboard from "@/assets/p/mysore-sideboard.jpg";
import hanaBed from "@/assets/p/hana-bed.jpg";
import sonaBedside from "@/assets/p/sona-bedside.jpg";
import linoBed from "@/assets/p/lino-bed.jpg";
import tavolaTable from "@/assets/p/tavola-table.jpg";
import renChair from "@/assets/p/ren-chair.jpg";
import chamundiTable from "@/assets/p/chamundi-table.jpg";
import scrivanoDesk from "@/assets/p/scrivano-desk.jpg";
import atelierChair from "@/assets/p/atelier-chair.jpg";
import kumoShelf from "@/assets/p/kumo-shelf.jpg";
import verandaLounger from "@/assets/p/veranda-lounger.jpg";
import palmSofa from "@/assets/p/palm-sofa.jpg";
import lidoSide from "@/assets/p/lido-side.jpg";
import arcLamp from "@/assets/p/arc-lamp.jpg";
import vessels from "@/assets/p/vessels.jpg";
import nubeOttoman from "@/assets/p/nube-ottoman.jpg";
import hero from "@/assets/hero.jpg";
import roomBedroom from "@/assets/room-bedroom.jpg";
import roomDining from "@/assets/room-dining.jpg";
import roomStudy from "@/assets/room-study.jpg";
import roomOutdoor from "@/assets/room-outdoor.jpg";
import roomDecor from "@/assets/room-decor.jpg";
import colMilano from "@/assets/col-milano.jpg";
import colKyoto from "@/assets/col-kyoto.jpg";
import colMysore from "@/assets/col-mysore.jpg";

export type RoomId = "living" | "bedroom" | "dining" | "study" | "outdoor" | "decor";
export type CollectionId = "milano" | "kyoto" | "mysore";
export type Material = "Solid Teak" | "Italian Leather" | "Marble" | "Bouclé" | "Brass" | "Stoneware";

export const ROOMS: { id: RoomId; name: string; image: string; alt: string }[] = [
  { id: "living", name: "Living", image: hero, alt: "Sunlit living room with a cognac leather sofa and travertine table" },
  { id: "bedroom", name: "Bedroom", image: roomBedroom, alt: "Calm bedroom with a low teak bed dressed in ivory linen" },
  { id: "dining", name: "Dining", image: roomDining, alt: "Dining room with a marble table, teak chairs and a brass pendant" },
  { id: "study", name: "Study", image: roomStudy, alt: "Home study with a teak writing desk and leather chair" },
  { id: "outdoor", name: "Outdoor", image: roomOutdoor, alt: "Veranda with a teak outdoor sofa and potted palms at dusk" },
  { id: "decor", name: "Decor", image: roomDecor, alt: "Stoneware vessels and a brass object on a travertine console" },
];

export const COLLECTIONS: { id: CollectionId; name: string; origin: string; blurb: string; image: string; alt: string }[] = [
  { id: "milano", name: "Milano", origin: "After Italian modernism", blurb: "Supple Italian leather, honed marble and slender brass, drawn with the restraint of post-war Milanese design.", image: colMilano, alt: "Curved cognac leather sofa beside a marble table on a terrazzo floor" },
  { id: "kyoto", name: "Kyoto", origin: "After Japanese quietude", blurb: "Low silhouettes, pale timbers and textured weaves — furniture that leaves room for light and stillness.", image: colKyoto, alt: "Sparse room with a low linen sofa, paper screen and bonsai" },
  { id: "mysore", name: "Mysore Teak", origin: "After South Indian heritage", blurb: "Solid seasoned teak, hand-fluted and oiled in our workshops, honouring the joinery traditions of Karnataka.", image: colMysore, alt: "Heritage interior with a carved teak sideboard and brass lamps" },
];

export const MATERIALS: Material[] = ["Solid Teak", "Italian Leather", "Marble", "Bouclé", "Brass", "Stoneware"];

export type Swatch = { name: string; color: string };
export type Product = {
  slug: string;
  name: string;
  type: string;
  room: RoomId;
  collection?: CollectionId;
  material: Material;
  price: number;
  image: string;
  alt: string;
  description: string;
  dimensions: { w: number; d: number; h: number };
  finishes: Swatch[];
  fabrics?: Swatch[];
  leadWeeks: number;
};

const TEAK: Swatch[] = [
  { name: "Natural Oiled Teak", color: "oklch(0.58 0.09 60)" },
  { name: "Smoked Teak", color: "oklch(0.36 0.05 50)" },
  { name: "Espresso Teak", color: "oklch(0.25 0.02 50)" },
];
const LEATHER: Swatch[] = [
  { name: "Cognac", color: "oklch(0.52 0.12 50)" },
  { name: "Espresso", color: "oklch(0.28 0.03 50)" },
  { name: "Olive", color: "oklch(0.46 0.04 115)" },
];
const BOUCLE: Swatch[] = [
  { name: "Ivory Bouclé", color: "oklch(0.94 0.015 85)" },
  { name: "Oat Bouclé", color: "oklch(0.83 0.03 75)" },
  { name: "Moss Bouclé", color: "oklch(0.55 0.05 115)" },
];
const MARBLE: Swatch[] = [
  { name: "Carrara", color: "oklch(0.93 0.005 80)" },
  { name: "Travertine", color: "oklch(0.83 0.04 75)" },
  { name: "Verde Alpi", color: "oklch(0.42 0.05 160)" },
];
const BRASS: Swatch[] = [
  { name: "Brushed Brass", color: "oklch(0.63 0.08 75)" },
  { name: "Aged Bronze", color: "oklch(0.42 0.05 60)" },
];

export const PRODUCTS: Product[] = [
  { slug: "arno-sofa", name: "Arno Sofa", type: "Three-seater sofa", room: "living", collection: "milano", material: "Italian Leather", price: 385000, image: arnoSofa, alt: "Low three-seater sofa in cognac leather with slim brass feet", description: "A long, low sofa upholstered in full-grain Italian leather that softens and deepens with use. Feather-wrapped cushions sit on a kiln-dried hardwood frame, raised on slim brass feet.", dimensions: { w: 240, d: 95, h: 72 }, finishes: BRASS, fabrics: LEATHER, leadWeeks: 10 },
  { slug: "vela-lounge-chair", name: "Vela Lounge Chair", type: "Lounge chair", room: "living", collection: "milano", material: "Bouclé", price: 148000, image: velaChair, alt: "Rounded ivory bouclé lounge chair with an enveloping curved back", description: "An enveloping, sculptural chair wrapped in dense wool bouclé, built to swivel gently on a concealed bronze plinth.", dimensions: { w: 88, d: 84, h: 74 }, finishes: BRASS, fabrics: BOUCLE, leadWeeks: 8 },
  { slug: "carrara-coffee-table", name: "Carrara Coffee Table", type: "Coffee table", room: "living", collection: "milano", material: "Marble", price: 172000, image: carraraTable, alt: "Round white Carrara marble coffee table on a thick pedestal", description: "Turned from honed marble with a single generous pedestal. Each slab is selected by hand, so veining is unique to every table.", dimensions: { w: 110, d: 110, h: 36 }, finishes: MARBLE, leadWeeks: 9 },
  { slug: "kaze-low-sofa", name: "Kaze Low Sofa", type: "Low sofa", room: "living", collection: "kyoto", material: "Bouclé", price: 298000, image: kazeSofa, alt: "Very low sofa with oatmeal bouclé cushions on a pale oak frame", description: "Close to the floor in the Japanese manner, with loose bouclé cushions resting on a pale timber platform.", dimensions: { w: 220, d: 100, h: 62 }, finishes: TEAK, fabrics: BOUCLE, leadWeeks: 10 },
  { slug: "mysore-sideboard", name: "Mysore Fluted Sideboard", type: "Sideboard", room: "dining", collection: "mysore", material: "Solid Teak", price: 226000, image: mysoreSideboard, alt: "Long solid teak sideboard with fluted doors and brass pulls", description: "Four hand-fluted doors in seasoned solid teak conceal adjustable shelves. Finished with hand-cast brass pulls.", dimensions: { w: 200, d: 48, h: 78 }, finishes: TEAK, leadWeeks: 12 },
  { slug: "hana-bed", name: "Hana Platform Bed", type: "King bed", room: "bedroom", collection: "kyoto", material: "Solid Teak", price: 312000, image: hanaBed, alt: "Low solid teak platform bed dressed in ivory linen", description: "A low platform in solid teak with softened edges and a floating base, joined without visible fixings.", dimensions: { w: 200, d: 220, h: 80 }, finishes: TEAK, leadWeeks: 11 },
  { slug: "sona-bedside-table", name: "Sona Bedside Table", type: "Bedside table", room: "bedroom", collection: "mysore", material: "Solid Teak", price: 68000, image: sonaBedside, alt: "Small solid teak bedside table with one drawer and brass knob", description: "A compact bedside table with a dovetailed drawer and a single hand-turned brass knob.", dimensions: { w: 50, d: 40, h: 55 }, finishes: TEAK, leadWeeks: 8 },
  { slug: "lino-bed", name: "Lino Upholstered Bed", type: "King bed", room: "bedroom", collection: "milano", material: "Italian Leather", price: 356000, image: linoBed, alt: "Bed with a tall padded headboard in espresso leather", description: "A tall, deeply padded headboard in Italian leather, channel-stitched by hand. Quiet, enveloping, architectural.", dimensions: { w: 210, d: 225, h: 120 }, finishes: BRASS, fabrics: LEATHER, leadWeeks: 12 },
  { slug: "tavola-dining-table", name: "Tavola Dining Table", type: "Dining table, seats 8", room: "dining", collection: "milano", material: "Marble", price: 418000, image: tavolaTable, alt: "Long oval dining table with a travertine top and sculpted base", description: "An oval top in filled and honed stone over a sculpted base. Generous enough for eight, soft-edged for conversation.", dimensions: { w: 260, d: 110, h: 75 }, finishes: MARBLE, leadWeeks: 12 },
  { slug: "ren-dining-chair", name: "Ren Dining Chair", type: "Dining chair", room: "dining", collection: "kyoto", material: "Solid Teak", price: 46000, image: renChair, alt: "Minimal teak dining chair with a woven paper-cord seat", description: "A light, upright chair in solid teak with a hand-woven paper-cord seat.", dimensions: { w: 48, d: 52, h: 78 }, finishes: TEAK, leadWeeks: 8 },
  { slug: "chamundi-dining-table", name: "Chamundi Dining Table", type: "Dining table, seats 6", room: "dining", collection: "mysore", material: "Solid Teak", price: 264000, image: chamundiTable, alt: "Rectangular dark teak dining table with turned legs", description: "Heavy, honest and made to be handed down: a solid teak top on hand-turned legs, finished with natural oils.", dimensions: { w: 200, d: 95, h: 76 }, finishes: TEAK, leadWeeks: 12 },
  { slug: "scrivano-writing-desk", name: "Scrivano Writing Desk", type: "Writing desk", room: "study", collection: "milano", material: "Solid Teak", price: 189000, image: scrivanoDesk, alt: "Solid teak writing desk with tapered legs and brass-pulled drawers", description: "A slender writing desk in solid teak with two drawers and a leather-lined writing surface.", dimensions: { w: 140, d: 65, h: 76 }, finishes: TEAK, leadWeeks: 10 },
  { slug: "atelier-desk-chair", name: "Atelier Desk Chair", type: "Desk chair", room: "study", material: "Italian Leather", price: 112000, image: atelierChair, alt: "Sculptural espresso leather desk chair on a brass swivel base", description: "A sculpted shell in Italian leather on a brushed brass swivel base. Height adjustable.", dimensions: { w: 62, d: 60, h: 84 }, finishes: BRASS, fabrics: LEATHER, leadWeeks: 8 },
  { slug: "kumo-bookshelf", name: "Kumo Bookshelf", type: "Bookshelf", room: "study", collection: "kyoto", material: "Solid Teak", price: 154000, image: kumoShelf, alt: "Open teak bookshelf with staggered shelves holding books and ceramics", description: "Staggered shelves in solid teak that read like a calm composition, whether full or nearly bare.", dimensions: { w: 120, d: 38, h: 190 }, finishes: TEAK, leadWeeks: 10 },
  { slug: "veranda-teak-lounger", name: "Veranda Teak Lounger", type: "Outdoor lounger", room: "outdoor", collection: "mysore", material: "Solid Teak", price: 138000, image: verandaLounger, alt: "Solid teak outdoor sun lounger with an ivory cushion", description: "Grade-A teak that silvers gracefully outdoors, with a quick-dry ivory cushion and adjustable back.", dimensions: { w: 200, d: 75, h: 35 }, finishes: TEAK, leadWeeks: 9 },
  { slug: "palm-court-outdoor-sofa", name: "Palm Court Outdoor Sofa", type: "Outdoor sofa", room: "outdoor", material: "Solid Teak", price: 276000, image: palmSofa, alt: "Teak outdoor sofa with deep olive green cushions", description: "A deep veranda sofa in solid teak with weather-resistant olive cushions.", dimensions: { w: 230, d: 92, h: 70 }, finishes: TEAK, leadWeeks: 10 },
  { slug: "lido-side-table", name: "Lido Side Table", type: "Side table", room: "living", material: "Marble", price: 58000, image: lidoSide, alt: "Small cylindrical green marble side table", description: "A solid cylinder of honed marble. Small enough to move, weighty enough to stay put.", dimensions: { w: 40, d: 40, h: 50 }, finishes: MARBLE, leadWeeks: 7 },
  { slug: "arc-floor-lamp", name: "Arco Brass Floor Lamp", type: "Floor lamp", room: "decor", material: "Brass", price: 74000, image: arcLamp, alt: "Brushed brass arc floor lamp with marble base and linen shade", description: "A sweeping arc of brushed brass anchored by a marble base, finished with a linen shade.", dimensions: { w: 160, d: 35, h: 200 }, finishes: BRASS, leadWeeks: 6 },
  { slug: "terra-vessel-set", name: "Terra Vessel Set", type: "Set of three vessels", room: "decor", material: "Stoneware", price: 18500, image: vessels, alt: "Three hand-thrown matte stoneware vessels in ivory, olive and earth", description: "Three hand-thrown stoneware vessels with matte glazes. Each set varies slightly — that is the point.", dimensions: { w: 18, d: 18, h: 34 }, finishes: [{ name: "Earth Glazes", color: "oklch(0.6 0.05 70)" }], leadWeeks: 4 },
  { slug: "nube-ottoman", name: "Nube Ottoman", type: "Ottoman", room: "living", collection: "kyoto", material: "Bouclé", price: 52000, image: nubeOttoman, alt: "Soft round ivory bouclé ottoman", description: "A soft, cloud-like pouf in wool bouclé. Footrest, extra seat or side table.", dimensions: { w: 60, d: 60, h: 40 }, finishes: [{ name: "Natural", color: "oklch(0.94 0.015 85)" }], fabrics: BOUCLE, leadWeeks: 6 },
];

export const PRICE_BANDS = [
  { id: "under-75k", label: "Under ₹75,000", min: 0, max: 75000 },
  { id: "75k-200k", label: "₹75,000 – ₹2,00,000", min: 75000, max: 200000 },
  { id: "200k-300k", label: "₹2,00,000 – ₹3,00,000", min: 200000, max: 300000 },
  { id: "over-300k", label: "Over ₹3,00,000", min: 300000, max: Infinity },
] as const;

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const roomName = (id: RoomId) => ROOMS.find((r) => r.id === id)?.name ?? id;
export const roomImage = (id: RoomId) => ROOMS.find((r) => r.id === id) ?? ROOMS[0]!;

/** Sample delivery estimate in weeks for a 6-digit Indian pincode; null when invalid. */
export function deliveryEstimate(pincode: string, leadWeeks: number): { min: number; max: number; metro: boolean } | null {
  if (!/^[1-9]\d{5}$/.test(pincode.trim())) return null;
  const metro = ["56", "40", "11"].some((p) => pincode.trim().startsWith(p));
  return metro ? { min: leadWeeks, max: leadWeeks + 1, metro } : { min: leadWeeks + 1, max: leadWeeks + 3, metro };
}

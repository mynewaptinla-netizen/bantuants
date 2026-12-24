import { MembershipTier, ShopProduct } from "../types/club";

export type ShopCatalogSeed = Omit<ShopProduct, "imageUrl">;

export const SHOP_CATALOG_ITEMS: ShopCatalogSeed[] = [
  {
    id: "prod-overalls",
    sku: "BATC-WRK-01",
    name: "Shaft 04 Selvedge Work Overalls",
    subtitle: "Kamau Canon Workwear Capsule",
    category: "Workwear",
    price: 185,
    editionNote: "Limited First Run · 250 Units",
    accentHex: "#38E39F",
    secondaryHex: "#2E435A",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    storyConnection:
      "Modeled directly after Kamau's canonical Shaft 04 mining overalls—built to honor underground craft and everyday utility.",
    description:
      "Cut from 14oz raw indigo Japanese selvedge denim with brushed antique brass clasps, deep utility chest pockets, reinforced double knees, and subtle emerald bar-tack stitching inspired by glowing Kwanzite veins.",
    details: [
      "14oz 100% ring-spun raw indigo selvedge denim",
      "Custom antique brass buckles & Kwanzite-green reinforced stitching",
      "Relaxed straight leg designed to wear cuffed or full-length",
      "Ethically cut and sewn in small-batch studio runs",
    ],
    inStock: true,
  },
  {
    id: "prod-hoodie",
    sku: "BATC-STR-02",
    name: "Kwalanjani Compass Heavy Hoodie",
    subtitle: "480 GSM Washed Charcoal Fleece",
    category: "Streetwear",
    price: 128,
    editionNote: "In Stock · Ships Worldwide",
    accentHex: "#D4C5A1",
    secondaryHex: "#23252A",
    sizes: ["S", "M", "L", "XL", "XXL"],
    storyConnection:
      "Embroidered with Nommo's Dogon star-compass alignment pointing toward the buried sanctuary of Kwalanjani.",
    description:
      "Drop-shoulder boxy silhouette knitted from heavyweight 480 GSM brushed loopback cotton, garment-washed for a lived-in charcoal slate tone with high-density antique gold chest embroidery.",
    details: [
      "480 GSM heavyweight combed organic cotton fleece",
      "High-density antique gold thread compass embroidery",
      "Double-lined structured hood with matte metal aglets",
      "Pre-shrunk garment-washed finish for zero distortion",
    ],
    inStock: true,
  },
  {
    id: "prod-compendium",
    sku: "BATC-COL-03",
    name: "Kwanzite Chronicles Compendium & Vinyl LP",
    subtitle: "Hardcover Art Book + 180g Emerald Vinyl",
    category: "Collectibles",
    price: 95,
    editionNote: "Collector Box · Signed First Print",
    accentHex: "#38E39F",
    secondaryHex: "#19191D",
    sizes: ["Collector Edition"],
    storyConnection:
      "Includes the complete Dual Kingdom visual bible, early sketches, and a translucent emerald LP curated with Afrobeat & synth-kwaito studio sessions.",
    description:
      "A cloth-bound 224-page linen hardcover stamped in warm gold foil, paired with a heavyweight 180-gram translucent Kwanzite-emerald vinyl LP featuring original pilot score previews and liner notes by Seth Amoako-Kena.",
    details: [
      "224-page Smyth-sewn cloth hardcover with gold foil geometric crest",
      "180g translucent emerald vinyl LP in heavy tip-on gatefold jacket",
      "Features character turnarounds, Burrows architecture & pilot script annotations",
      "Individually numbered edition card inside every box",
    ],
    inStock: true,
  },
  {
    id: "prod-field-jacket",
    sku: "BATC-WRK-04",
    name: "Bytez Bee-Clan Patched Field Jacket",
    subtitle: "Waxed Canvas Utility Chore Coat",
    category: "Workwear",
    price: 164,
    editionNote: "Pre-Order · Ships Spring 2026",
    accentHex: "#F2B705",
    secondaryHex: "#2B3038",
    sizes: ["S", "M", "L", "XL", "XXL"],
    storyConnection:
      "Inspired by Bytez's shipping-container workshop and the ancient neutrality pact with the Bee Clan artisans.",
    description:
      "Weather-resistant 12oz waxed charcoal duck canvas chore coat finished with a detachable woven amber Bee Clan patch, four utility bellows pockets, and an interior Ge'ez coordinate lining.",
    details: [
      "12oz dry-waxed cotton duck canvas exterior",
      "Woven amber chenille Bee Clan crest on left chest",
      "Interior pocket printed with Dual Kingdom subway schematic",
      "Corozo nut matte buttons and corduroy collar facing",
    ],
    inStock: true,
  },
  {
    id: "prod-radio-tee",
    sku: "BATC-STR-05",
    name: "Radio Kwalanjani 88.4 Heavyweight Tee",
    subtitle: "280 GSM Washed Bone Organic Cotton",
    category: "Streetwear",
    price: 58,
    editionNote: "In Stock · Core Capsule",
    accentHex: "#D95D24",
    secondaryHex: "#262523",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    storyConnection:
      "Celebrating Tunji's illegal underground frequency broadcasting truth, Afrobeat, and banned history across the Burrows.",
    description:
      "Structured boxy tee cut from crisp 280 GSM organic cotton jersey with water-based terracotta and obsidian screenprint graphics across the back and a subtle '88.4 FM' chest stamp.",
    details: [
      "280 GSM heavyweight combed organic cotton",
      "Thick 1.2-inch ribbed mock-neck collar that holds its shape",
      "Breathable water-based inks with soft vintage hand-feel",
      "Unisex relaxed studio fit",
    ],
    inStock: true,
  },
  {
    id: "prod-pin-set",
    sku: "BATC-COL-06",
    name: "Ahosi & Kwanzite Brass Relic Pin Set",
    subtitle: "3-Piece Die-Struck Enamel & Brass Edition",
    category: "Collectibles",
    price: 42,
    editionNote: "In Stock · Velvet Travel Case",
    accentHex: "#D4AF37",
    secondaryHex: "#6B1626",
    sizes: ["One Size"],
    storyConnection:
      "Three miniature talismans representing Fina's Ahosi spear, Kamau's Kwanzite crystal, and the Bantu Ants Travel Club passport emblem.",
    description:
      "Precision die-struck solid brass lapel pins inlaid with hard cloisonné emerald and crimson enamel, fitted with locking clutch backs and presented on a gold-stamped cotton backing card.",
    details: [
      "Set of 3 solid antique-plated brass cloisonné pins",
      "Locking military clutches built for denim jackets & travel bags",
      "Presented in a debossed matte obsidian collector sleeve",
      "Zero plastic packaging",
    ],
    inStock: true,
  },
];

export const MEMBERSHIP_DISCOUNT_BY_TIER: Record<
  MembershipTier["id"],
  { name: string; shopDiscountPct: number }
> = {
  scout: { name: "Burrows Scout", shopDiscountPct: 10 },
  voyager: { name: "Kwalanjani Voyager", shopDiscountPct: 15 },
  council: { name: "Founding Council", shopDiscountPct: 20 },
};

export const FREE_SHIPPING_THRESHOLD_USD = 150;
export const STANDARD_SHIPPING_FEE_USD = 14;

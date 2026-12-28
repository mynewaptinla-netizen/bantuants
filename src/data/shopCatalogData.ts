import { MembershipTier, ShopProduct } from "../types/club";

export type ShopCatalogSeed = Omit<ShopProduct, "imageUrl">;

// Products from the RaveandThings Tapstitch export (2026-12-23).
// Retail price = production cost (Tapstitch fulfillment total + branding) x 2, rounded to .99.
// inStock is false until Square checkout is connected and prices are confirmed.
export const SHOP_CATALOG_ITEMS: ShopCatalogSeed[] = [
  {
    "id": "tap-01",
    "sku": "260811PODPQ5611",
    "name": "Unisex Heavyweight Boxy T-Shirt",
    "subtitle": "3 colors · Made to order",
    "category": "Tops",
    "price": 44.99,
    "editionNote": "Made to order · Ships from Tapstitch",
    "accentHex": "#C2412D",
    "secondaryHex": "#23252A",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "storyConnection": "Part of the Bantu Ants collection.",
    "description": "Unisex Heavyweight Boxy T-Shirt, made to order by Tapstitch. Available in Black, Coffee, Blackish Green.",
    "details": [
      "Colors: Black, Coffee, Blackish Green",
      "Sizes: S, M, L, XL, 2XL",
      "Made to order and shipped by Tapstitch"
    ],
    "inStock": false
  },
  {
    "id": "tap-02",
    "sku": "260805PODBP6216",
    "name": "Bantu Ants Women's Sleeveless Full-Zip Dress",
    "subtitle": "4 colors · Made to order",
    "category": "Dresses",
    "price": 68.99,
    "editionNote": "Made to order · Ships from Tapstitch",
    "accentHex": "#C2412D",
    "secondaryHex": "#23252A",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "storyConnection": "Part of the Bantu Ants collection.",
    "description": "Bantu Ants Women's Sleeveless Full-Zip Dress, made to order by Tapstitch. Available in Black, Pink, Dark Purple, Navy Blue.",
    "details": [
      "Colors: Black, Pink, Dark Purple, Navy Blue",
      "Sizes: S, M, L, XL",
      "Made to order and shipped by Tapstitch"
    ],
    "inStock": false
  },
  {
    "id": "tap-03",
    "sku": "260805PODFP9438",
    "name": "Bantu Men's Vintage Wide Leg Denim Shorts",
    "subtitle": "2 colors · Made to order",
    "category": "Bottoms",
    "price": 50.99,
    "editionNote": "Made to order · Ships from Tapstitch",
    "accentHex": "#C2412D",
    "secondaryHex": "#23252A",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "storyConnection": "Part of the Bantu Ants collection.",
    "description": "Bantu Men's Vintage Wide Leg Denim Shorts, made to order by Tapstitch. Available in Black, Jeans Blue.",
    "details": [
      "Colors: Black, Jeans Blue",
      "Sizes: S, M, L, XL, 2XL",
      "Made to order and shipped by Tapstitch"
    ],
    "inStock": false
  },
  {
    "id": "tap-04",
    "sku": "260806PODPQ0226",
    "name": "Bantu Ants Vintage Wash Boxy Sweatshirt",
    "subtitle": "3 colors · Made to order",
    "category": "Hoodies & Sweats",
    "price": 42.99,
    "editionNote": "Made to order · Ships from Tapstitch",
    "accentHex": "#C2412D",
    "secondaryHex": "#23252A",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "storyConnection": "Part of the Bantu Ants collection.",
    "description": "Bantu Ants Vintage Wash Boxy Sweatshirt, made to order by Tapstitch. Available in Black, Pink, Blue.",
    "details": [
      "Colors: Black, Pink, Blue",
      "Sizes: S, M, L, XL",
      "Made to order and shipped by Tapstitch"
    ],
    "inStock": false
  },
  {
    "id": "tap-05",
    "sku": "260806PODPQ1265",
    "name": "Bantu Ants Unisex Oversized T-Shirt",
    "subtitle": "3 colors · Made to order",
    "category": "Tops",
    "price": 22.99,
    "editionNote": "Made to order · Ships from Tapstitch",
    "accentHex": "#C2412D",
    "secondaryHex": "#23252A",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "storyConnection": "Part of the Bantu Ants collection.",
    "description": "Bantu Ants Unisex Oversized T-Shirt, made to order by Tapstitch. Available in Black, Coffee, Navy Blue.",
    "details": [
      "Colors: Black, Coffee, Navy Blue",
      "Sizes: S, M, L, XL, 2XL",
      "Made to order and shipped by Tapstitch"
    ],
    "inStock": false
  },
  {
    "id": "tap-06",
    "sku": "260806PODPQ1441",
    "name": "Unisex Vintage Wash Boxy Short Sleeve Sweatshirt",
    "subtitle": "3 colors · Made to order",
    "category": "Hoodies & Sweats",
    "price": 42.99,
    "editionNote": "Made to order · Ships from Tapstitch",
    "accentHex": "#C2412D",
    "secondaryHex": "#23252A",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "storyConnection": "Part of the Bantu Ants collection.",
    "description": "Unisex Vintage Wash Boxy Short Sleeve Sweatshirt, made to order by Tapstitch. Available in Light Apricot, Pink, Blue.",
    "details": [
      "Colors: Light Apricot, Pink, Blue",
      "Sizes: S, M, L, XL",
      "Made to order and shipped by Tapstitch"
    ],
    "inStock": false
  },
  {
    "id": "tap-07",
    "sku": "260806PODRB6737",
    "name": "Vintage Washed Frayed-Hem Hoodie",
    "subtitle": "3 colors · Made to order",
    "category": "Hoodies & Sweats",
    "price": 68.99,
    "editionNote": "Made to order · Ships from Tapstitch",
    "accentHex": "#C2412D",
    "secondaryHex": "#23252A",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "storyConnection": "Part of the Bantu Ants collection.",
    "description": "Vintage Washed Frayed-Hem Hoodie, made to order by Tapstitch. Available in Black, Gray, Blue.",
    "details": [
      "Colors: Black, Gray, Blue",
      "Sizes: S, M, L, XL, 2XL",
      "Made to order and shipped by Tapstitch"
    ],
    "inStock": false
  },
  {
    "id": "tap-08",
    "sku": "260807PODPQ1337",
    "name": "Bantu Ants Drop Shoulder Graphic T-Shirt",
    "subtitle": "4 colors · Made to order",
    "category": "Tops",
    "price": 36.99,
    "editionNote": "Made to order · Ships from Tapstitch",
    "accentHex": "#C2412D",
    "secondaryHex": "#23252A",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "storyConnection": "Part of the Bantu Ants collection.",
    "description": "Bantu Ants Drop Shoulder Graphic T-Shirt, made to order by Tapstitch. Available in Black, White, Apricot, Dark Gray.",
    "details": [
      "Colors: Black, White, Apricot, Dark Gray",
      "Sizes: S, M, L, XL",
      "Made to order and shipped by Tapstitch"
    ],
    "inStock": false
  },
  {
    "id": "tap-09",
    "sku": "260811PODFP5561",
    "name": "The Kemetic Wide-Leg Denim Jeans",
    "subtitle": "1 colors · Made to order",
    "category": "Bottoms",
    "price": 64.99,
    "editionNote": "Made to order · Ships from Tapstitch",
    "accentHex": "#C2412D",
    "secondaryHex": "#23252A",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "storyConnection": "Part of the Bantu Ants collection.",
    "description": "The Kemetic Wide-Leg Denim Jeans, made to order by Tapstitch. Available in Jeans Blue.",
    "details": [
      "Colors: Jeans Blue",
      "Sizes: S, M, L, XL, 2XL",
      "Made to order and shipped by Tapstitch"
    ],
    "inStock": false
  },
  {
    "id": "tap-10",
    "sku": "261005PODRB2483",
    "name": "Unisex Vintage Wash Boxy Fleece Hoodie (Light Gray)",
    "subtitle": "1 colors · Made to order",
    "category": "Hoodies & Sweats",
    "price": 66.99,
    "editionNote": "Made to order · Ships from Tapstitch",
    "accentHex": "#C2412D",
    "secondaryHex": "#23252A",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "storyConnection": "Part of the Bantu Ants collection.",
    "description": "Unisex Vintage Wash Boxy Fleece Hoodie, made to order by Tapstitch. Available in Light Gray.",
    "details": [
      "Colors: Light Gray",
      "Sizes: S, M, L, XL, 2XL",
      "Made to order and shipped by Tapstitch"
    ],
    "inStock": false
  },
  {
    "id": "tap-11",
    "sku": "261005PODRB2481",
    "name": "Unisex Vintage Wash Boxy Fleece Hoodie (Black & Dark Green)",
    "subtitle": "2 colors · Made to order",
    "category": "Hoodies & Sweats",
    "price": 66.99,
    "editionNote": "Made to order · Ships from Tapstitch",
    "accentHex": "#C2412D",
    "secondaryHex": "#23252A",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "storyConnection": "Part of the Bantu Ants collection.",
    "description": "Unisex Vintage Wash Boxy Fleece Hoodie, made to order by Tapstitch. Available in Black, Dark Green.",
    "details": [
      "Colors: Black, Dark Green",
      "Sizes: S, M, L, XL, 2XL",
      "Made to order and shipped by Tapstitch"
    ],
    "inStock": false
  },
  {
    "id": "tap-12",
    "sku": "261020PODPX10015",
    "name": "Snow Wash Drawstring Cotton Pants",
    "subtitle": "1 colors · Made to order",
    "category": "Bottoms",
    "price": 46.99,
    "editionNote": "Made to order · Ships from Tapstitch",
    "accentHex": "#C2412D",
    "secondaryHex": "#23252A",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "storyConnection": "Part of the Bantu Ants collection.",
    "description": "Snow Wash Drawstring Cotton Pants, made to order by Tapstitch. Available in Black.",
    "details": [
      "Colors: Black",
      "Sizes: S, M, L, XL, 2XL",
      "Made to order and shipped by Tapstitch"
    ],
    "inStock": false
  },
  {
    "id": "tap-13",
    "sku": "261020PODPQ10020",
    "name": "Snow Washed Hooded Boxy T-Shirt",
    "subtitle": "1 colors · Made to order",
    "category": "Hoodies & Sweats",
    "price": 42.99,
    "editionNote": "Made to order · Ships from Tapstitch",
    "accentHex": "#C2412D",
    "secondaryHex": "#23252A",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "2XL"
    ],
    "storyConnection": "Part of the Bantu Ants collection.",
    "description": "Snow Washed Hooded Boxy T-Shirt, made to order by Tapstitch. Available in Black.",
    "details": [
      "Colors: Black",
      "Sizes: S, M, L, XL, 2XL",
      "Made to order and shipped by Tapstitch"
    ],
    "inStock": false
  }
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


import overallsImg from "../assets/images/shop_denim_overalls_1797448713115.jpg";
import hoodieImg from "../assets/images/shop_kwalanjani_hoodie_1797448714873.jpg";
import artbookImg from "../assets/images/shop_artbook_vinyl_1797448716293.jpg";
import accraImg from "../assets/images/travel_accra_heritage_1797448716784.jpg";
import addisImg from "../assets/images/travel_addis_highlands_1797448716058.jpg";

import { SHOP_CATALOG_ITEMS } from "./shopCatalogData";
import {
  ActiveMembership,
  CartItem,
  MembershipTier,
  ShopOrder,
  ShopProduct,
  TravelJourney,
  TripReservation,
} from "../types/club";

const PRODUCT_IMAGE_MAP: Record<string, string | null> = {
  "prod-overalls": overallsImg,
  "prod-hoodie": hoodieImg,
  "prod-compendium": artbookImg,
};

export const SHOP_PRODUCTS: ShopProduct[] = SHOP_CATALOG_ITEMS.map((item) => ({
  ...item,
  imageUrl: PRODUCT_IMAGE_MAP[item.id] ?? null,
}));

export const TRAVEL_JOURNEYS: TravelJourney[] = [
  {
    id: "trip-accra",
    code: "BATC-GH-01",
    destination: "Accra & Cape Coast",
    country: "Ghana",
    region: "West Africa",
    title: "Gold, Highlife & Living Archives",
    duration: "7 Days · 6 Nights",
    dates: "Oct 12 – Oct 18, 2026",
    groupSize: "14 Travelers Max",
    spotsRemaining: 4,
    price: 2890,
    memberSavings: 250,
    imageUrl: accraImg,
    accentHex: "#E8C96D",
    secondaryHex: "#263847",
    coordinates: "05°33'N 00°12'W",
    storyAnchor:
      "Rooted in Kwame Nkrumah's Pan-African vision and the living soundscape inspiring Radio Kwalanjani.",
    summary:
      "A non-extractive cultural immersion guided entirely by local historians, weavers, architects, and vinyl collectors. Move from Osu's contemporary design ateliers and the Kwame Nkrumah Memorial Park to late-night live highlife sessions and master textile looms.",
    included: [
      "Boutique locally owned coastal & city hotel stays (6 nights)",
      "Private curator tours at Kwame Nkrumah Park, Jamestown & Cape Coast",
      "Two-way airport transfers & comfortable private ground transport",
      "Daily breakfast, 4 chef-hosted cultural dinners & vinyl listening salon",
      "Direct community artisan stipends (15% of every booking)",
    ],
    itinerary: [
      {
        day: "Day 01–02",
        title: "Accra Arrival, Osu Design Walk & Highlife Salon",
        highlights:
          "Welcome dinner overlooking the Atlantic, private studio visits with Accra visual artists, and a late-night analog highlife & Afrobeat vinyl session.",
      },
      {
        day: "Day 03–04",
        title: "Nkrumah Archives, Jamestown & Textile Ateliers",
        highlights:
          "Guided reading at the Kwame Nkrumah Memorial Museum, Jamestown architectural walk, and hands-on indigo & kente craft dialogue with master weavers.",
      },
      {
        day: "Day 05–06",
        title: "Cape Coast Reflection & Coastal Sanctuary",
        highlights:
          "Historian-led coastal heritage reflection, fireside storytelling circle on diaspora memory, and farewell seaside feast.",
      },
      {
        day: "Day 07",
        title: "Morning Coffee Circle & Departures",
        highlights:
          "Closing Travel Club passport stamping ceremony and private airport transfers.",
      },
    ],
  },
  {
    id: "trip-addis",
    code: "BATC-ET-02",
    destination: "Addis Ababa & Lalibela",
    country: "Ethiopia",
    region: "East Africa",
    title: "The Magdala Trail & Ge'ez Chronicles",
    duration: "8 Days · 7 Nights",
    dates: "Nov 09 – Nov 16, 2026",
    groupSize: "12 Travelers Max",
    spotsRemaining: 3,
    price: 3340,
    memberSavings: 250,
    imageUrl: addisImg,
    accentHex: "#D97745",
    secondaryHex: "#2F1D18",
    coordinates: "12°01'N 39°02'E",
    storyAnchor:
      "Traces the real 1868 Magdala history, Ge'ez manuscripts, and highland stonework behind Episode 01: 'The Magdala Cipher.'",
    summary:
      "Journey from Addis Ababa's thriving Ethio-jazz clubs and national manuscript archives into the misty sandstone highlands of Lalibela. Study ancient Ge'ez calligraphy with local scribes and dine in family-run highland kitchens.",
    included: [
      "7 nights across Addis Ababa boutique hotels & Lalibela highland lodges",
      "Domestic round-trip flights between Addis Ababa and Lalibela",
      "Private Ge'ez manuscript workshop & Ethio-jazz live club night",
      "All highland heritage site passes with senior local scholars",
      "Daily breakfast, traditional coffee ceremonies & 5 group dinners",
    ],
    itinerary: [
      {
        day: "Day 01–02",
        title: "Addis Ababa Museums, Coffee Roasters & Ethio-Jazz",
        highlights:
          "Institute of Ethiopian Studies manuscript tour, contemporary gallery walk, and live jazz evening inspired by Mulatu Astatke.",
      },
      {
        day: "Day 03–05",
        title: "Highland Flight to Lalibela's Rock-Hewn Sanctuaries",
        highlights:
          "Dawn exploration of the monolithic sandstone churches carved directly from living volcanic stone, plus an intimate session with local Ge'ez calligraphers.",
      },
      {
        day: "Day 06–07",
        title: "Entoto Hills, Makers & Storytelling Feast",
        highlights:
          "Return to Addis for weaver cooperatives, archival discussions on African repatriation, and a closing tej & injera celebration.",
      },
      {
        day: "Day 08",
        title: "Final Coffee Ceremony & Departures",
        highlights:
          "Travel Club journal exchange and private Bole Airport transfers.",
      },
    ],
  },
  {
    id: "trip-joburg",
    code: "BATC-ZA-03",
    destination: "Johannesburg & Soweto",
    country: "South Africa",
    region: "Southern Africa",
    title: "Subterranean Rhythms & Township Futures",
    duration: "6 Days · 5 Nights",
    dates: "Feb 15 – Feb 20, 2027",
    groupSize: "14 Travelers Max",
    spotsRemaining: 6,
    price: 2680,
    memberSavings: 250,
    imageUrl: null,
    accentHex: "#38E39F",
    secondaryHex: "#1E2825",
    coordinates: "26°14'S 27°51'E",
    storyAnchor:
      "The architectural and musical soul of The Burrows—where shipping-container design, animation studios, and kwaito history meet.",
    summary:
      "Walk the living inspiration behind Bytez's shipping-container township and Sana's underground harmonies. Connect with Johannesburg animators, Soweto street-fashion designers, independent record labels, and Constitution Hill historians.",
    included: [
      "5 nights at locally curated design hotel in Rosebank / Maboneng",
      "Private visits with Johannesburg animation & comic art collectives",
      "Soweto historian walk, Vilakazi Street & independent fashion showrooms",
      "Underground synth-kwaito & amapiano listening room night",
      "Daily breakfast and 4 curated culinary experiences",
    ],
    itinerary: [
      {
        day: "Day 01–02",
        title: "Maboneng Studios & Constitution Hill",
        highlights:
          "Behind-the-scenes visit with South African illustrators and animators followed by a twilight tour of Constitution Hill.",
      },
      {
        day: "Day 03–04",
        title: "Soweto Craft, Fashion & Sound Systems",
        highlights:
          "Full day with Soweto streetwear founders, archival photography houses, and an evening rooftop listening session.",
      },
      {
        day: "Day 05–06",
        title: "Cradle of Humankind & Closing Supper",
        highlights:
          "Morning excursion to deep ancestral heritage sites and closing supper with local creators.",
      },
    ],
  },
  {
    id: "trip-dakar",
    code: "BATC-SN-04",
    destination: "Dakar & Gorée Island",
    country: "Senegal",
    region: "West Africa",
    title: "Atlantic Memory & Contemporary Cinema",
    duration: "7 Days · 6 Nights",
    dates: "Apr 05 – Apr 11, 2027",
    groupSize: "12 Travelers Max",
    spotsRemaining: 5,
    price: 2950,
    memberSavings: 250,
    imageUrl: null,
    accentHex: "#5CE1E6",
    secondaryHex: "#18242C",
    coordinates: "14°41'N 17°26'W",
    storyAnchor:
      "Honoring West African cinema pioneers, coastal memory, and the global diaspora dialogue at the heart of the Travel Club.",
    summary:
      "Discover Dakar's electric film, sculpture, and music renaissance. Tour the Museum of Black Civilizations, spend an unhurried day with artists on Gorée Island, and join outdoor film screenings with Senegalese directors.",
    included: [
      "6 nights at an oceanfront boutique hotel on the Corniche",
      "Curated access to the Museum of Black Civilizations & sculptor ateliers",
      "Private boat charter to Gorée Island with local historian",
      "Evening outdoor African cinema screening & director Q&A",
      "Daily breakfast and 4 coastal Senegalese chef dinners",
    ],
    itinerary: [
      {
        day: "Day 01–02",
        title: "Dakar Corniche & Museum of Black Civilizations",
        highlights:
          "Private curatorial tour exploring continental heritage followed by dinner overlooking the Atlantic.",
      },
      {
        day: "Day 03–04",
        title: "Gorée Island Artists & Medina Murals",
        highlights:
          "Morning ferry to Gorée's ochre studios and reflection spaces, returning for a Medina street-art & jazz evening.",
      },
      {
        day: "Day 05–07",
        title: "Independent Cinema Screening & Coastal Finale",
        highlights:
          "Private screening with Senegalese filmmakers, artisan markets, and closing Travel Club toast.",
      },
    ],
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: "scout",
    name: "Burrows Scout",
    tagline: "For fans, readers & underground listeners tuning into the movement.",
    monthlyPrice: 12,
    annualPrice: 110,
    shopDiscountPct: 10,
    travelCredit: 0,
    perks: [
      "Numbered digital Bantu Ants Travel Club Member Passport",
      "10% member savings on all Shop capsules & collectibles",
      "48-hour early access to limited denim & vinyl drops",
      "Monthly Radio Kwalanjani 88.4 curated playlists & lore dispatches",
      "Invitations to Santa Monica & global community pop-up screenings",
    ],
  },
  {
    id: "voyager",
    name: "Kwalanjani Voyager",
    tagline: "For cultural travelers & collectors building the journey alongside us.",
    monthlyPrice: 29,
    annualPrice: 278,
    shopDiscountPct: 15,
    travelCredit: 250,
    featured: true,
    perks: [
      "Everything included in Burrows Scout membership",
      "$250 annual credit toward any Travel Club cultural expedition",
      "15% member savings across the entire BATC Shop",
      "Priority reservation window before trips open to the public",
      "Private access to pilot animatics, table reads & character sheets",
      "Quarterly virtual salons with African historians, musicians & artists",
    ],
  },
  {
    id: "council",
    name: "Founding Council",
    tagline: "For patrons & early stewards championing independent Afrofuturist cinema.",
    monthlyPrice: 75,
    annualPrice: 720,
    shopDiscountPct: 20,
    travelCredit: 600,
    capNote: "Capped at 150 Founding Members",
    perks: [
      "Everything included in Kwalanjani Voyager membership",
      "$600 annual credit toward any Travel Club cultural expedition",
      "20% lifetime member savings across all Shop capsules",
      "Complimentary signed Kwanzite Chronicles Art Compendium & Vinyl LP",
      "Special Founding Patron credit in the animated Pilot premiere",
      "Intimate creator Q&As and script feedback sessions with Seth Amoako-Kena",
    ],
  },
];

// LocalStorage persistence helpers
const CART_KEY = "batc_shop_cart_v1";
const ORDERS_KEY = "batc_shop_orders_v1";
const RESERVATIONS_KEY = "batc_travel_reservations_v1";
const MEMBERSHIP_KEY = "batc_active_membership_v1";

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch {
    // Ignore quota errors
  }
}

export function loadOrders(): ShopOrder[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ShopOrder[]) : [];
  } catch {
    return [];
  }
}

export function saveOrders(orders: ShopOrder[]) {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch {
    // Ignore quota errors
  }
}

export function loadReservations(): TripReservation[] {
  try {
    const raw = localStorage.getItem(RESERVATIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TripReservation[]) : [];
  } catch {
    return [];
  }
}

export function saveReservations(reservations: TripReservation[]) {
  try {
    localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(reservations));
  } catch {
    // Ignore quota errors
  }
}

export function loadMembership(): ActiveMembership | null {
  try {
    const raw = localStorage.getItem(MEMBERSHIP_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ActiveMembership;
    return parsed && parsed.memberId ? parsed : null;
  } catch {
    return null;
  }
}

export function saveMembership(member: ActiveMembership | null) {
  try {
    if (!member) localStorage.removeItem(MEMBERSHIP_KEY);
    else localStorage.setItem(MEMBERSHIP_KEY, JSON.stringify(member));
  } catch {
    // Ignore quota errors
  }
}

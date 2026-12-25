export type ProductCategory = "All" | "Tops" | "Bottoms" | "Hoodies & Sweats" | "Dresses";

export interface ShopProduct {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, "All">;
  price: number;
  editionNote: string;
  imageUrl: string | null;
  accentHex: string;
  secondaryHex: string;
  sizes: string[];
  storyConnection: string;
  description: string;
  details: string[];
  inStock: boolean;
  squareCatalogId?: string;
  squareVariationId?: string;
}

export interface CartItem {
  key: string;
  productId: string;
  size: string;
  quantity: number;
}

export interface ShopOrder {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  items: Array<{
    name: string;
    size: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  memberDiscount: number;
  shipping: number;
  total: number;
  paymentProvider?: "square" | "local";
  squareOrderId?: string;
  squarePaymentLinkId?: string;
  checkoutUrl?: string;
  status?: "pending_payment" | "paid" | "confirmed";
}

export interface TravelItineraryDay {
  day: string;
  title: string;
  highlights: string;
}

export interface TravelJourney {
  id: string;
  code: string;
  destination: string;
  country: string;
  region: "West Africa" | "East Africa" | "Southern Africa";
  title: string;
  duration: string;
  dates: string;
  groupSize: string;
  spotsRemaining: number;
  price: number;
  memberSavings: number;
  imageUrl: string | null;
  accentHex: string;
  secondaryHex: string;
  coordinates: string;
  storyAnchor: string;
  summary: string;
  included: string[];
  itinerary: TravelItineraryDay[];
}

export interface TripReservation {
  id: string;
  referenceCode: string;
  journeyId: string;
  journeyTitle: string;
  dates: string;
  fullName: string;
  email: string;
  guests: number;
  roomPreference: string;
  notes: string;
  estimatedTotal: number;
  createdAt: string;
}

export type BillingCycle = "monthly" | "annual";

export interface MembershipTier {
  id: "scout" | "voyager" | "council";
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  shopDiscountPct: number;
  travelCredit: number;
  featured?: boolean;
  capNote?: string;
  perks: string[];
}

export interface ActiveMembership {
  memberId: string;
  tierId: MembershipTier["id"];
  tierName: string;
  billingCycle: BillingCycle;
  fullName: string;
  email: string;
  city: string;
  shopDiscountPct: number;
  travelCredit: number;
  joinedAt: string;
}

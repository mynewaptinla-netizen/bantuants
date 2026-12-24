import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Loader2,
  Lock,
  Minus,
  Package,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  ActiveMembership,
  CartItem,
  ProductCategory,
  ShopOrder,
  ShopProduct,
} from "../types/club";
import { SHOP_PRODUCTS } from "../data/clubCatalog";

interface SquareStatusResponse {
  configured: boolean;
  environment: "production" | "sandbox";
  hasApplicationId: boolean;
  hasLocationId: boolean;
  locationName?: string | null;
  error?: string;
}

function isSafeHttpsUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

interface ShopViewProps {
  cart: CartItem[];
  orders: ShopOrder[];
  membership: ActiveMembership | null;
  bagOpen: boolean;
  onSetBagOpen: (open: boolean) => void;
  onAddToCart: (productId: string, size: string, qty?: number) => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCompleteOrder: (order: ShopOrder) => void;
  onUpdateOrder: (order: ShopOrder) => void;
  onOpenMembership: () => void;
  onNotify: (message: string) => void;
}

const CATEGORIES: ProductCategory[] = [
  "All",
  "Workwear",
  "Streetwear",
  "Collectibles",
];

const FREE_SHIPPING_THRESHOLD = 150;

const ProductFallbackPlate: React.FC<{ product: ShopProduct }> = ({
  product,
}) => {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F2F0EA] p-6 select-none"
      style={{
        backgroundImage: `radial-gradient(circle at 78% 22%, ${product.accentHex}22 0%, transparent 56%), linear-gradient(155deg, #F8F7F3 0%, #ECE8DE 100%)`,
      }}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
        <span>{product.sku}</span>
        <span>{product.category}</span>
      </div>

      <div className="my-auto flex items-center justify-center">
        <svg viewBox="0 0 220 150" className="h-32 w-44" fill="none">
          {product.id === "prod-field-jacket" && (
            <g>
              <path
                d="M72 24 L94 18 L110 34 L126 18 L148 24 L172 52 L156 130 L64 130 L48 52 Z"
                fill="#E4E0D6"
                stroke="#047857"
                strokeWidth="1.5"
              />
              <line
                x1="110"
                y1="34"
                x2="110"
                y2="130"
                stroke="#047857"
                strokeOpacity="0.45"
              />
              <polygon
                points="132,52 142,58 142,70 132,76 122,70 122,58"
                fill="#047857"
                fillOpacity="0.22"
                stroke="#047857"
                strokeWidth="1.2"
              />
              <rect
                x="74"
                y="84"
                width="26"
                height="28"
                stroke="#92400E"
                strokeOpacity="0.5"
              />
              <rect
                x="120"
                y="84"
                width="26"
                height="28"
                stroke="#92400E"
                strokeOpacity="0.5"
              />
            </g>
          )}

          {product.id === "prod-radio-tee" && (
            <g>
              <path
                d="M72 24 L92 18 Q110 32 128 18 L148 24 L174 48 L156 66 L144 56 L144 130 L76 130 L76 56 L64 66 L46 48 Z"
                fill="#E8E3D8"
                stroke="#78350F"
                strokeWidth="1.4"
              />
              <circle
                cx="110"
                cy="74"
                r="22"
                stroke="#92400E"
                strokeWidth="1.6"
              />
              <circle
                cx="110"
                cy="74"
                r="11"
                stroke="#047857"
                strokeDasharray="3 3"
              />
              <text
                x="110"
                y="112"
                textAnchor="middle"
                fill="#78350F"
                fontSize="10"
                fontFamily="monospace"
                letterSpacing="2"
              >
                88.4 FM
              </text>
            </g>
          )}

          {product.id === "prod-pin-set" && (
            <g>
              <polygon
                points="56,42 74,74 56,106 38,74"
                fill="#047857"
                fillOpacity="0.18"
                stroke="#047857"
                strokeWidth="1.5"
              />
              <circle
                cx="110"
                cy="74"
                r="28"
                fill="#B45309"
                fillOpacity="0.16"
                stroke="#92400E"
                strokeWidth="1.6"
              />
              <polygon
                points="110,54 124,74 110,94 96,74"
                stroke="#92400E"
                strokeWidth="1.2"
              />
              <polygon
                points="164,44 182,74 164,104 146,74"
                fill="#9E2A2B"
                fillOpacity="0.2"
                stroke="#9E2A2B"
                strokeWidth="1.5"
              />
            </g>
          )}

          {product.id !== "prod-field-jacket" &&
            product.id !== "prod-radio-tee" &&
            product.id !== "prod-pin-set" && (
              <rect
                x="62"
                y="28"
                width="96"
                height="94"
                stroke="#047857"
                strokeWidth="1.5"
              />
            )}
        </svg>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <span>BATC CAPSULE</span>
        <span>STUDIO EDITION</span>
      </div>
    </div>
  );
};

export const ShopView: React.FC<ShopViewProps> = ({
  cart,
  orders,
  membership,
  bagOpen,
  onSetBagOpen,
  onAddToCart,
  onUpdateQty,
  onRemoveItem,
  onCompleteOrder,
  onUpdateOrder,
  onOpenMembership,
  onNotify,
}) => {
  const [category, setCategory] = useState<ProductCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ShopProduct | null>(
    null
  );
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // Checkout & Square connection state
  const [checkoutStep, setCheckoutStep] = useState<
    "bag" | "checkout" | "confirmed"
  >("bag");
  const [customerName, setCustomerName] = useState(membership?.fullName || "");
  const [customerEmail, setCustomerEmail] = useState(membership?.email || "");
  const [shippingAddress, setShippingAddress] = useState("");
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [isSubmittingCheckout, setIsSubmittingCheckout] = useState(false);
  const [isVerifyingOrder, setIsVerifyingOrder] = useState(false);
  const [latestOrder, setLatestOrder] = useState<ShopOrder | null>(null);
  const [squareStatus, setSquareStatus] = useState<SquareStatusResponse | null>(
    null
  );

  const productMap = useMemo(
    () => new Map(SHOP_PRODUCTS.map((p) => [p.id, p])),
    []
  );

  const filteredProducts = useMemo(() => {
    return SHOP_PRODUCTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [category, searchQuery]);

  const bagLines = useMemo(() => {
    return cart
      .map((item) => {
        const product = productMap.get(item.productId);
        if (!product) return null;
        return { item, product };
      })
      .filter(
        (entry): entry is { item: CartItem; product: ShopProduct } =>
          entry !== null
      );
  }, [cart, productMap]);

  const bagCount = bagLines.reduce((sum, l) => sum + l.item.quantity, 0);
  const subtotal = bagLines.reduce(
    (sum, l) => sum + l.product.price * l.item.quantity,
    0
  );
  const discountPct = membership?.shopDiscountPct || 0;
  const memberDiscount = Math.round(subtotal * (discountPct / 100));
  const afterDiscount = Math.max(0, subtotal - memberDiscount);
  const shipping =
    afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 14;
  const total = afterDiscount + shipping;

  useEffect(() => {
    let active = true;
    fetch("/api/square/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SquareStatusResponse | null) => {
        if (active && data) setSquareStatus(data);
      })
      .catch(() => {
        // Keep silent fallback if status route unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  const verifySquareOrder = async (targetOrder: ShopOrder) => {
    if (!targetOrder.squareOrderId) return;
    setIsVerifyingOrder(true);
    try {
      const resp = await fetch("/api/square/verify-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ squareOrderId: targetOrder.squareOrderId }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        onNotify(data?.error || "Could not verify Square order status.");
        return;
      }
      if (data.verified) {
        const updated: ShopOrder = { ...targetOrder, status: "paid" };
        onUpdateOrder(updated);
        setLatestOrder(updated);
        onNotify(`Square payment verified for ${targetOrder.orderNumber}.`);
      } else {
        onNotify(
          `Order ${targetOrder.orderNumber} is still awaiting Square payment (${data.state || "OPEN"}).`
        );
      }
    } catch {
      onNotify("Could not reach Square verification service.");
    } finally {
      setIsVerifyingOrder(false);
    }
  };

  // Detect return from Square hosted checkout redirect (?square_order_ref=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("square_order_ref");
    if (!ref) return;

    const matching = orders.find((o) => o.orderNumber === ref);
    if (matching) {
      setLatestOrder(matching);
      setCheckoutStep("confirmed");
      if (matching.squareOrderId && matching.status !== "paid") {
        void verifySquareOrder(matching);
      }
    }

    params.delete("square_order_ref");
    const nextSearch = params.toString();
    const cleanUrl = `${window.location.pathname}${
      nextSearch ? `?${nextSearch}` : ""
    }${window.location.hash}`;
    window.history.replaceState({}, "", cleanUrl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedProduct) setSelectedProduct(null);
        else if (bagOpen) onSetBagOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProduct, bagOpen, onSetBagOpen]);

  const openProductModal = (product: ShopProduct) => {
    setSelectedProduct(product);
    setSelectedSize(
      product.sizes.includes("M") ? "M" : product.sizes[0] || "One Size"
    );
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setCheckoutError("Enter your full name for delivery.");
      return;
    }
    if (
      !customerEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())
    ) {
      setCheckoutError("Enter a valid email address for your order receipt.");
      return;
    }
    if (!shippingAddress.trim()) {
      setCheckoutError("Enter a shipping street address, city, and postal code.");
      return;
    }
    setCheckoutError(null);

    if (squareStatus?.configured) {
      setIsSubmittingCheckout(true);
      try {
        const resp = await fetch("/api/square/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: cart.map((c) => ({
              productId: c.productId,
              size: c.size,
              quantity: c.quantity,
            })),
            customerName: customerName.trim(),
            customerEmail: customerEmail.trim(),
            shippingAddress: shippingAddress.trim(),
            membershipTierId: membership?.tierId,
          }),
        });
        const data = await resp.json();
        if (!resp.ok || !data?.order) {
          setCheckoutError(
            data?.error || "Could not create Square checkout session."
          );
          return;
        }
        const squareOrder = data.order as ShopOrder;
        onCompleteOrder(squareOrder);
        setLatestOrder(squareOrder);
        setCheckoutStep("confirmed");
        onNotify(
          `Square checkout ready for ${squareOrder.orderNumber}. Complete payment via Square.`
        );
      } catch {
        setCheckoutError("Network error while connecting to Square checkout.");
      } finally {
        setIsSubmittingCheckout(false);
      }
      return;
    }

    // Fallback preview order when Square keys are not yet configured in Secrets
    const orderNumber = `BATC-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: ShopOrder = {
      orderNumber,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      shippingAddress: shippingAddress.trim(),
      items: bagLines.map(({ item, product }) => ({
        name: product.name,
        size: item.size,
        quantity: item.quantity,
        unitPrice: product.price,
      })),
      subtotal,
      memberDiscount,
      shipping,
      total,
      paymentProvider: "local",
      status: "confirmed",
    };

    onCompleteOrder(newOrder);
    setLatestOrder(newOrder);
    setCheckoutStep("confirmed");
    onNotify(`Preview order ${orderNumber} saved.`);
  };

  const featuredProduct = SHOP_PRODUCTS[0];

  return (
    <div className="bg-[#F8F8F7] text-[#18181B]">
      {/* ============================================================
          SECTION 01 — EDITORIAL STOREFRONT HERO (SPLIT 2-COL)
      ============================================================ */}
      <section className="mx-auto max-w-[1360px] border-b border-zinc-200 px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-emerald-700 uppercase">
                Bantu Ants Travel Club · Official Capsule 01
              </p>
              <h1
                className="mt-4 font-display text-4xl font-medium tracking-tight text-zinc-900 sm:text-6xl lg:leading-[1.05]"
                style={{ textWrap: "balance" }}
              >
                Heritage workwear & studio artifacts from the Burrows.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
                Small-batch selvedge denim overalls modeled after Kamau’s canon
                mining gear, heavyweight Kwalanjani fleece, and signed studio
                editions—crafted to fund independent Afrofuturist animation.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openProductModal(featuredProduct)}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-zinc-900 px-5 py-3 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-zinc-800"
                >
                  Shop Signature Overalls · ${featuredProduct.price}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutStep("bag");
                    onSetBagOpen(true);
                  }}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-5 py-3 text-xs font-medium tracking-wide text-zinc-800 uppercase transition-colors hover:border-zinc-400 hover:bg-zinc-50"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  View Bag ({bagCount})
                </button>
              </div>
            </div>

            {/* Member Benefit / Shipping Notice */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
                  Shipping & Dispatch
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  Complimentary worldwide courier shipping on orders $150+.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
                  Club Member Pricing
                </p>
                {membership ? (
                  <p className="mt-1 text-xs font-medium text-emerald-700">
                    {membership.tierName} active · {membership.shopDiscountPct}%
                    off applied automatically in bag.
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenMembership}
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-amber-800 hover:text-zinc-900"
                  >
                    Members save up to 20% on every capsule
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right: Flagship Campaign Visual */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => openProductModal(featuredProduct)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white text-left lg:h-full"
            >
              {featuredProduct.imageUrl && !brokenImages[featuredProduct.id] ? (
                <img
                  src={featuredProduct.imageUrl}
                  alt={featuredProduct.name}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenImages((prev) => ({
                      ...prev,
                      [featuredProduct.id]: true,
                    }))
                  }
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <ProductFallbackPlate product={featuredProduct} />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="font-mono text-[11px] text-[#6EE7B7]">
                    {featuredProduct.editionNote}
                  </p>
                  <p className="mt-1 font-display text-2xl font-medium text-white">
                    {featuredProduct.name}
                  </p>
                </div>
                <span className="font-mono text-lg font-medium text-[#FDE68A] tabular-nums">
                  ${featuredProduct.price}
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 02 — FEATURED COLLECTION GRID (3-COL UNIFORM)
      ============================================================ */}
      <section className="mx-auto max-w-[1360px] border-b border-zinc-200 px-6 py-20">
        {/* Filter & Search Toolbar */}
        <div className="flex flex-col gap-4 pb-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-zinc-200/70 p-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  category === cat
                    ? "bg-white text-zinc-900 shadow-xs"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search overalls, hoodie, vinyl..."
              className="w-full rounded-lg border border-zinc-300 bg-white py-2 pr-3 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-700 focus:outline-none"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
            <p className="font-display text-2xl text-zinc-900">
              No pieces match your filter
            </p>
            <p className="mt-2 text-sm text-zinc-600">
              Reset your search to browse the complete Capsule 01 collection.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setSearchQuery("");
              }}
              className="mt-5 rounded-lg border border-zinc-300 px-4 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
            >
              Show All Goods
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const memberPrice =
                discountPct > 0
                  ? Math.round(product.price * (1 - discountPct / 100))
                  : null;
              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => openProductModal(product)}
                      className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-200 bg-white text-left transition-transform duration-200 ease-out group-hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
                    >
                      {product.imageUrl && !brokenImages[product.id] ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({
                              ...prev,
                              [product.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <ProductFallbackPlate product={product} />
                      )}
                    </button>

                    {/* Clean Unboxed Metadata */}
                    <div className="mt-4 flex items-center justify-between gap-2 text-xs text-zinc-500">
                      <span className="font-mono text-[11px] uppercase">
                        {product.category} · {product.editionNote}
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-baseline justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => openProductModal(product)}
                        className="text-left font-display text-xl font-medium text-zinc-900 transition-colors hover:text-emerald-800"
                      >
                        {product.name}
                      </button>
                      <div className="shrink-0 text-right font-mono tabular-nums">
                        {memberPrice !== null ? (
                          <span className="text-sm font-semibold text-emerald-700">
                            ${memberPrice}{" "}
                            <span className="text-xs font-normal text-zinc-400 line-through">
                              ${product.price}
                            </span>
                          </span>
                        ) : (
                          <span className="text-sm font-semibold text-zinc-900">
                            ${product.price}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="mt-1 text-xs text-zinc-600">
                      {product.subtitle}
                    </p>
                  </div>

                  {/* Direct Actions Row */}
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-zinc-200 pt-3.5">
                    <button
                      type="button"
                      onClick={() => openProductModal(product)}
                      className="text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-900"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const defaultSize = product.sizes.includes("M")
                          ? "M"
                          : product.sizes[0] || "One Size";
                        onAddToCart(product.id, defaultSize, 1);
                        onNotify(`Added ${product.name} (${defaultSize}) to bag.`);
                      }}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition-colors hover:border-emerald-700 hover:bg-emerald-50 hover:text-emerald-900"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add to Bag
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* ============================================================
          SECTION 03 — CRAFT PROVENANCE & RECENT ORDERS
      ============================================================ */}
      <section className="mx-auto max-w-[1360px] px-6 py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.18em] text-amber-800 uppercase">
              Craft & Purpose
            </p>
            <h2
              className="mt-3 font-display text-3xl font-medium text-zinc-900 sm:text-4xl"
              style={{ textWrap: "balance" }}
            >
              Every garment directly funds the animated pilot & community arts.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600">
              Rather than disposable promotional merch, every Bantu Ants Travel
              Club capsule is engineered for decade-long wear—honoring African
              textile traditions, durable workwear silhouettes, and transparent
              small-batch production.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-zinc-200 bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-xs tracking-[0.14em] text-emerald-700 uppercase">
                  Your Recent Orders
                </p>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  {squareStatus?.configured
                    ? `Square ${
                        squareStatus.environment === "sandbox"
                          ? "Sandbox"
                          : "Production"
                      }`
                    : "Square Setup Pending"}
                </span>
              </div>

              {!squareStatus?.configured && (
                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950">
                  <p className="font-medium">Ready for Square Production Keys</p>
                  <p className="mt-1 text-amber-900">
                    Add{" "}
                    <span className="font-mono font-semibold">
                      SQUARE_ACCESS_TOKEN
                    </span>
                    ,{" "}
                    <span className="font-mono font-semibold">
                      SQUARE_LOCATION_ID
                    </span>
                    , and{" "}
                    <span className="font-mono font-semibold">
                      SQUARE_APPLICATION_ID
                    </span>{" "}
                    in Settings → Secrets to activate live Square checkout.
                  </p>
                </div>
              )}

              {orders.length === 0 ? (
                <p className="mt-4 text-xs leading-relaxed text-zinc-600">
                  No studio orders placed yet. Add any piece to your bag to
                  preview member pricing and Square checkout.
                </p>
              ) : (
                <div className="mt-4 divide-y divide-zinc-200">
                  {orders.slice(0, 3).map((ord) => {
                    const isPaidSquare =
                      ord.paymentProvider === "square" && ord.status === "paid";
                    const isPendingSquare =
                      ord.paymentProvider === "square" &&
                      ord.status === "pending_payment";
                    return (
                      <div
                        key={ord.orderNumber}
                        className="flex items-start justify-between gap-4 py-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-mono font-medium text-zinc-900">
                            {ord.orderNumber} ·{" "}
                            {isPaidSquare
                              ? "Paid via Square"
                              : isPendingSquare
                              ? "Awaiting Square Payment"
                              : "Preview Order"}
                          </p>
                          <p className="mt-0.5 text-zinc-600">
                            {ord.items
                              .map((i) => `${i.quantity}× ${i.name}`)
                              .join(", ")}
                          </p>
                          {isPendingSquare && (
                            <div className="mt-2 flex flex-wrap items-center gap-3">
                              {isSafeHttpsUrl(ord.checkoutUrl) && (
                                <a
                                  href={ord.checkoutUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:underline"
                                >
                                  Pay on Square
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              )}
                              {ord.squareOrderId && squareStatus?.configured && (
                                <button
                                  type="button"
                                  onClick={() => void verifySquareOrder(ord)}
                                  disabled={isVerifyingOrder}
                                  className="font-medium text-amber-800 hover:underline disabled:opacity-50"
                                >
                                  Check Status
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                        <span className="shrink-0 font-mono font-medium text-zinc-900 tabular-nums">
                          ${ord.total}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          PRODUCT DETAIL MODAL (CONTIGUOUS PURCHASE MODULE)
      ============================================================ */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.name}
        >
          <div
            className="grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Gallery */}
            <div className="aspect-[4/3] w-full border-b border-zinc-200 bg-[#F2F0EA] md:col-span-6 md:aspect-auto md:border-r md:border-b-0">
              {selectedProduct.imageUrl && !brokenImages[selectedProduct.id] ? (
                <img
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <ProductFallbackPlate product={selectedProduct} />
              )}
            </div>

            {/* Right Contiguous Purchase Module */}
            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.14em] text-emerald-700 uppercase">
                      {selectedProduct.sku} · {selectedProduct.editionNote}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-medium text-zinc-900 sm:text-3xl">
                      {selectedProduct.name}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">
                      {selectedProduct.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    aria-label="Close product details"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Price */}
                <div className="mt-5 flex items-baseline gap-3 border-y border-zinc-200 py-3.5">
                  <span className="font-mono text-2xl font-semibold text-zinc-900 tabular-nums">
                    $
                    {discountPct > 0
                      ? Math.round(
                          selectedProduct.price * (1 - discountPct / 100)
                        )
                      : selectedProduct.price}
                  </span>
                  {discountPct > 0 && (
                    <span className="font-mono text-xs text-zinc-400 line-through tabular-nums">
                      ${selectedProduct.price}
                    </span>
                  )}
                  <span className="text-xs text-zinc-500">
                    {discountPct > 0
                      ? `${membership?.tierName} ${discountPct}% savings applied`
                      : "In Stock · Ships in 3–5 business days"}
                  </span>
                </div>

                {/* Size / Variant Selector */}
                <div className="mt-5">
                  <p className="text-xs font-medium text-zinc-700">
                    Select Size / Edition
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`min-w-[44px] whitespace-nowrap rounded-md border px-3 py-2 font-mono text-xs transition-colors ${
                          selectedSize === sz
                            ? "border-zinc-900 bg-zinc-900 font-semibold text-white"
                            : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-500 hover:text-zinc-900"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Primary Buy CTA */}
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(selectedProduct.id, selectedSize, 1);
                    setSelectedProduct(null);
                    setCheckoutStep("bag");
                    onSetBagOpen(true);
                    onNotify(
                      `Added ${selectedProduct.name} (${selectedSize}) to bag.`
                    );
                  }}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-5 py-3 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-zinc-800"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Bag — {selectedSize}
                </button>

                {/* Description & Story Anchor */}
                <p className="mt-5 text-sm leading-relaxed text-zinc-600">
                  {selectedProduct.description}
                </p>

                <div className="mt-4 rounded-lg border border-zinc-200 bg-[#F8F8F7] p-3.5 text-xs leading-relaxed text-zinc-700">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-emerald-700 uppercase">
                    Storyworld Link
                  </span>
                  <p className="mt-1">{selectedProduct.storyConnection}</p>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs text-zinc-600">
                  {selectedProduct.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          SLIDE-OVER SHOPPING BAG & CHECKOUT DRAWER
      ============================================================ */}
      {bagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-zinc-950/50 backdrop-blur-xs"
          onClick={() => onSetBagOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <div
            className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white text-zinc-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-emerald-700 uppercase">
                  {checkoutStep === "confirmed"
                    ? "Order Receipt"
                    : checkoutStep === "checkout"
                    ? "Studio Checkout"
                    : "Shopping Bag"}
                </p>
                <h2 className="font-display text-xl font-medium text-zinc-900">
                  {checkoutStep === "confirmed"
                    ? "Confirmation"
                    : `${bagCount} ${bagCount === 1 ? "Item" : "Items"}`}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onSetBagOpen(false)}
                aria-label="Close bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkoutStep === "confirmed" && latestOrder ? (
                <div className="space-y-5">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                      <Package className="h-4 w-4" />
                      {latestOrder.paymentProvider === "square"
                        ? latestOrder.status === "paid"
                          ? `Square Order #${latestOrder.orderNumber} Paid`
                          : `Square Checkout Created (#${latestOrder.orderNumber})`
                        : `Preview Order #${latestOrder.orderNumber} Saved`}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-emerald-800">
                      {latestOrder.paymentProvider === "square" &&
                      latestOrder.status !== "paid" ? (
                        <>
                          Complete encrypted payment on Square for{" "}
                          <span className="font-semibold text-zinc-900">
                            {latestOrder.customerName}
                          </span>
                          , then click Verify Payment Status below.
                        </>
                      ) : (
                        <>
                          Preparing order for{" "}
                          <span className="font-semibold text-zinc-900">
                            {latestOrder.customerName}
                          </span>
                          . Updates sent to{" "}
                          <span className="font-mono text-zinc-900">
                            {latestOrder.customerEmail}
                          </span>
                          .
                        </>
                      )}
                    </p>

                    {latestOrder.paymentProvider === "square" &&
                      latestOrder.status !== "paid" && (
                        <div className="mt-4 flex flex-col gap-2.5">
                          {isSafeHttpsUrl(latestOrder.checkoutUrl) && (
                            <a
                              href={latestOrder.checkoutUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-zinc-800"
                            >
                              Complete Payment on Square
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {latestOrder.squareOrderId && (
                            <button
                              type="button"
                              onClick={() => void verifySquareOrder(latestOrder)}
                              disabled={isVerifyingOrder}
                              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-700/30 bg-white px-4 py-2 text-xs font-medium text-emerald-900 transition-colors hover:bg-emerald-100/60 disabled:opacity-60"
                            >
                              {isVerifyingOrder ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <RefreshCw className="h-3.5 w-3.5" />
                              )}
                              Verify Payment Status
                            </button>
                          )}
                        </div>
                      )}
                  </div>

                  <div className="space-y-2 border-t border-zinc-200 pt-4 text-xs">
                    <p className="font-mono text-[11px] text-zinc-500 uppercase">
                      Receipt Summary
                    </p>
                    {latestOrder.items.map((it, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 py-1"
                      >
                        <span className="text-zinc-700">
                          {it.quantity}× {it.name} ({it.size})
                        </span>
                        <span className="font-mono text-zinc-900 tabular-nums">
                          ${it.unitPrice * it.quantity}
                        </span>
                      </div>
                    ))}
                    {latestOrder.memberDiscount > 0 && (
                      <div className="flex items-center justify-between text-emerald-700">
                        <span>Member Savings</span>
                        <span className="font-mono tabular-nums">
                          -${latestOrder.memberDiscount}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center justify-between border-t border-zinc-200 pt-3 text-sm font-semibold text-zinc-900">
                      <span>
                        {latestOrder.status === "paid"
                          ? "Total Paid"
                          : "Order Total"}
                      </span>
                      <span className="font-mono tabular-nums">
                        ${latestOrder.total}
                      </span>
                    </div>
                  </div>
                </div>
              ) : bagLines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <ShoppingBag className="h-9 w-9 text-zinc-300" />
                  <p className="mt-4 font-display text-xl text-zinc-900">
                    Your bag is empty
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-zinc-500">
                    Explore Capsule 01 denim workwear, heavyweight fleece, and
                    collector vinyl editions.
                  </p>
                </div>
              ) : checkoutStep === "checkout" ? (
                <form
                  id="batc-checkout-form"
                  onSubmit={handleCheckoutSubmit}
                  className="space-y-4"
                >
                  <button
                    type="button"
                    onClick={() => setCheckoutStep("bag")}
                    className="text-xs font-medium text-amber-800 hover:text-zinc-900"
                  >
                    ← Back to Bag
                  </button>

                  <label className="block">
                    <span className="text-xs font-medium text-zinc-700">
                      Full Name
                    </span>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Kamau Mensah"
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-700 focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-zinc-700">
                      Email Address
                    </span>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-700 focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-zinc-700">
                      Shipping Address
                    </span>
                    <textarea
                      rows={3}
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="Street address, apartment, city, state/country, postal code"
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-700 focus:outline-none"
                    />
                  </label>

                  {checkoutError && (
                    <p className="text-xs text-red-600">{checkoutError}</p>
                  )}

                  <div className="rounded-lg border border-zinc-200 bg-[#F8F8F7] p-3.5 text-xs text-zinc-600">
                    <div className="flex items-center gap-1.5 font-medium text-zinc-800">
                      <Lock className="h-3.5 w-3.5 text-emerald-700" />
                      {squareStatus?.configured
                        ? `Secured by Square (${
                            squareStatus.environment === "sandbox"
                              ? "Sandbox"
                              : "Production"
                          })`
                        : "Square Live Checkout Pending Credentials"}
                    </div>
                    <p className="mt-1">
                      {squareStatus?.configured
                        ? "You will complete payment on Square’s encrypted checkout page with Apple Pay, Google Pay, or card."
                        : "Add SQUARE_ACCESS_TOKEN and SQUARE_LOCATION_ID in Settings → Secrets to process live Square payments."}
                    </p>
                  </div>
                </form>
              ) : (
                <div className="divide-y divide-zinc-200">
                  {bagLines.map(({ item, product }) => (
                    <div
                      key={item.key}
                      className="flex items-start justify-between gap-4 py-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-base font-medium text-zinc-900">
                          {product.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-zinc-500">
                          Size: {item.size} · ${product.price} each
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-zinc-300 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center font-mono text-xs tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-zinc-300 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${product.name}`}
                            className="ml-2 text-zinc-400 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-sm font-medium text-zinc-900 tabular-nums">
                        ${product.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Totals & Action */}
            {checkoutStep === "confirmed" ? (
              <div className="border-t border-zinc-200 px-6 py-4">
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutStep("bag");
                    onSetBagOpen(false);
                  }}
                  className="w-full rounded-lg bg-zinc-900 px-4 py-3 text-xs font-semibold tracking-wide text-white uppercase hover:bg-zinc-800"
                >
                  Continue Browsing Shop
                </button>
              </div>
            ) : (
              bagLines.length > 0 && (
                <div className="space-y-3 border-t border-zinc-200 px-6 py-5 text-xs">
                  <div className="flex items-center justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums">${subtotal}</span>
                  </div>
                  {memberDiscount > 0 ? (
                    <div className="flex items-center justify-between text-emerald-700">
                      <span>
                        {membership?.tierName} ({discountPct}% Off)
                      </span>
                      <span className="font-mono tabular-nums">
                        -${memberDiscount}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between text-zinc-500">
                      <span>Member Discount</span>
                      <button
                        type="button"
                        onClick={() => {
                          onSetBagOpen(false);
                          onOpenMembership();
                        }}
                        className="font-medium text-amber-800 hover:underline"
                      >
                        Unlock up to 20% off
                      </button>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-zinc-600">
                    <span>Worldwide Shipping</span>
                    <span className="font-mono tabular-nums">
                      {shipping === 0 ? "Free" : `$${shipping}`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-200 pt-3 text-sm font-semibold text-zinc-900">
                    <span>Total</span>
                    <span className="font-mono tabular-nums">${total}</span>
                  </div>

                  {checkoutStep === "bag" ? (
                    <button
                      type="button"
                      onClick={() => setCheckoutStep("checkout")}
                      className="mt-2 w-full rounded-lg bg-zinc-900 px-4 py-3 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-zinc-800"
                    >
                      Proceed to Checkout · ${total}
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="batc-checkout-form"
                      disabled={isSubmittingCheckout}
                      className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-3 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-emerald-800 disabled:opacity-60"
                    >
                      {isSubmittingCheckout && (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      )}
                      {isSubmittingCheckout
                        ? "Connecting to Square..."
                        : squareStatus?.configured
                        ? `Pay with Square · $${total}`
                        : `Save Preview Order · $${total}`}
                    </button>
                  )}
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
};

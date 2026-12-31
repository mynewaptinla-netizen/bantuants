import React, { useMemo, useState } from "react";
import { ArrowLeft, Check, ChevronDown, Link2, Minus, Plus } from "lucide-react";
import { ActiveMembership, ShopProduct } from "../types/club";

interface ProductDetailPageProps {
  product: ShopProduct;
  allProducts: ShopProduct[];
  membership: ActiveMembership | null;
  brokenImages: Record<string, boolean>;
  onImageError: (id: string) => void;
  onBack: () => void;
  onSelectProduct: (product: ShopProduct) => void;
  onAddToCart: (productId: string, sizeLabel: string, qty: number) => void;
  onNotify: (message: string) => void;
}

const COLOR_HEX_MAP: Record<string, string> = {
  black: "#18181B",
  "blackish green": "#233229",
  "dark green": "#1E3A2F",
  coffee: "#5C4033",
  pink: "#D69AA3",
  "dark purple": "#3E2646",
  "navy blue": "#1E2942",
  blue: "#3B5978",
  "jeans blue": "#4A6482",
  gray: "#6B7280",
  "dark gray": "#3F3F46",
  "light gray": "#D4D4D8",
  white: "#F5F5F4",
  apricot: "#E6B89C",
  "light apricot": "#EFCEB5",
};

function parseColors(product: ShopProduct): string[] {
  const colorDetail = product.details.find((d) =>
    d.toLowerCase().startsWith("colors:")
  );
  if (colorDetail) {
    const raw = colorDetail.split(":").slice(1).join(":");
    const list = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (list.length > 0) return list;
  }
  return ["Black"];
}

function getColorHex(name: string, fallback: string): string {
  return COLOR_HEX_MAP[name.trim().toLowerCase()] || fallback;
}

function formatPrice(amount: number): string {
  return `$ ${amount.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  membership,
  brokenImages,
  onImageError,
  onBack,
  onSelectProduct,
  onAddToCart,
  onNotify,
}) => {
  const colors = useMemo(() => parseColors(product), [product]);
  const [selectedColor, setSelectedColor] = useState<string>(colors[0] || "Black");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [showColorSwatches, setShowColorSwatches] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [shareOpen, setShareOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [sizePrompt, setSizePrompt] = useState(false);

  const discountPct = membership?.shopDiscountPct || 0;
  const effectivePrice =
    discountPct > 0
      ? Math.round(product.price * (1 - discountPct / 100) * 100) / 100
      : product.price;

  const hasPhoto = Boolean(product.imageUrl && !brokenImages[product.id]);

  // Clean spec list matching minimalist uppercase editorial style
  const specBullets = useMemo(() => {
    const lines: string[] = [];
    lines.push(`COLORS: ${colors.join(", ").toUpperCase()}`);
    lines.push(`SIZES: ${product.sizes.join(", ").toUpperCase()}`);
    if (product.sku) lines.push(`STYLE CODE: ${product.sku.toUpperCase()}`);
    product.details.forEach((d) => {
      const lower = d.toLowerCase();
      if (!lower.startsWith("colors:") && !lower.startsWith("sizes:")) {
        lines.push(d.toUpperCase());
      }
    });
    if (product.storyConnection) {
      lines.push(product.storyConnection.toUpperCase());
    }
    return lines;
  }, [product, colors]);

  const relatedProducts = useMemo(
    () => allProducts.filter((p) => p.id !== product.id).slice(0, 3),
    [allProducts, product.id]
  );

  const handleAdd = () => {
    if (!selectedSize) {
      setSizePrompt(true);
      onNotify("Please select a size before adding to cart.");
      return;
    }
    setSizePrompt(false);
    const variantLabel =
      colors.length > 1 ? `${selectedColor} / ${selectedSize}` : selectedSize;
    onAddToCart(product.id, variantLabel, 1);
  };

  const handleCopyLink = async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}?product=${encodeURIComponent(
        product.id
      )}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      onNotify("Product link copied to clipboard.");
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      onNotify("Copy link is unavailable in this browser.");
    }
  };

  const activeColorHex = getColorHex(selectedColor, product.secondaryHex);

  return (
    <div className="bg-white text-zinc-950">
      {/* Quiet Back Navigation Strip */}
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 pt-8 pb-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-zinc-600 uppercase transition-colors hover:text-zinc-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Shop
        </button>
        <p className="text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
          Bantu Ants · {product.category}
        </p>
      </div>

      {/* Main Two-Column Luxury Editorial Split */}
      <section className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 pb-20 lg:grid-cols-[minmax(0,1.22fr)_minmax(340px,0.78fr)] lg:gap-16 xl:gap-24">
        {/* LEFT — Stacked Vertical Editorial Gallery */}
        <div className="flex flex-col gap-4">
          {/* Primary Vertical Lookbook Frame */}
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EDEDEB]">
            {hasPhoto ? (
              <img
                src={product.imageUrl!}
                alt={`${product.name} — ${selectedColor}`}
                referrerPolicy="no-referrer"
                onError={() => onImageError(product.id)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between bg-[linear-gradient(180deg,#E5E5E2_0%,#D8D8D4_58%,#C9C9C4_100%)] p-8 sm:p-12">
                <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-zinc-600 uppercase">
                  <span>Bantu Ants Archive</span>
                  <span>{product.category}</span>
                </div>
                <div className="my-auto flex flex-col items-center justify-center py-12 text-center">
                  <div
                    className="h-44 w-36 border border-zinc-900/15 shadow-sm transition-colors duration-300 sm:h-60 sm:w-48"
                    style={{ backgroundColor: activeColorHex }}
                  />
                  <p className="mt-6 text-[10px] tracking-[0.22em] text-zinc-600 uppercase">
                    {selectedColor} · Studio Mockup Pending
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-zinc-900/10 pt-4 font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                  <span>{product.sku}</span>
                  <span>Made to Order</span>
                </div>
              </div>
            )}
          </div>

          {/* Secondary Stacked Detail Frame (matches Fear of God vertical scroll rhythm) */}
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5F5F3]">
            {hasPhoto ? (
              <img
                src={product.imageUrl!}
                alt={`${product.name} — close-up detail`}
                referrerPolicy="no-referrer"
                className="h-full w-full scale-[1.35] object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between p-8 sm:p-12">
                <p className="text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                  Garment Study &amp; Palette
                </p>
                <div className="space-y-8">
                  <p className="max-w-md font-display text-2xl leading-snug font-normal text-zinc-900 sm:text-3xl">
                    {product.name}
                  </p>
                  <div className="flex flex-wrap gap-6 border-t border-zinc-200 pt-6">
                    {colors.map((colorName) => {
                      const hex = getColorHex(colorName, product.secondaryHex);
                      const isActive = selectedColor === colorName;
                      return (
                        <button
                          key={colorName}
                          type="button"
                          onClick={() => setSelectedColor(colorName)}
                          className="group flex flex-col items-start gap-2 text-left"
                        >
                          <span
                            className={`h-14 w-14 border transition-all ${
                              isActive
                                ? "border-zinc-950 ring-1 ring-zinc-950 ring-offset-2 ring-offset-[#F5F5F3]"
                                : "border-zinc-300 group-hover:border-zinc-600"
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                          <span className="text-[10px] tracking-[0.14em] text-zinc-600 uppercase">
                            {colorName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <p className="text-[11px] leading-relaxed text-zinc-500">
                  {product.storyConnection}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — Sticky Contiguous Minimalist Purchase Column */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="mx-auto max-w-[420px] lg:mx-0">
            {/* Brand Eyebrow */}
            <p className="text-[11px] font-medium tracking-[0.16em] text-zinc-700 uppercase">
              Bantu Ants
            </p>

            {/* Refined Serif Title */}
            <h1
              className="mt-2 font-display text-[clamp(1.7rem,2.3vw,2.15rem)] leading-[1.15] font-normal tracking-[-0.01em] text-zinc-950"
              style={{ textWrap: "balance" }}
            >
              {product.name}
            </h1>

            {/* Tabular Price */}
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-sans text-[13px] font-normal tracking-[0.04em] text-zinc-800 tabular-nums">
                {formatPrice(effectivePrice)}
              </span>
              {discountPct > 0 && (
                <>
                  <span className="font-sans text-[12px] text-zinc-400 line-through tabular-nums">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-[10px] tracking-[0.12em] text-emerald-700 uppercase">
                    {discountPct}% Member Rate
                  </span>
                </>
              )}
            </div>

            {/* Side-by-Side Sharp Hairline Variant Dropdowns */}
            <div className="mt-7 grid grid-cols-2 gap-3">
              {/* Color Select */}
              <div className="relative">
                <label htmlFor="pdp-color" className="sr-only">
                  Select Color
                </label>
                <select
                  id="pdp-color"
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="h-11 w-full appearance-none rounded-none border border-zinc-200 bg-white pr-9 pl-3.5 text-[11px] font-medium tracking-[0.08em] text-zinc-900 uppercase transition-colors hover:border-zinc-400 focus:border-zinc-950 focus:outline-none"
                >
                  {colors.map((c) => (
                    <option key={c} value={c}>
                      {c.toUpperCase()}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-600"
                />
              </div>

              {/* Size Select */}
              <div className="relative">
                <label htmlFor="pdp-size" className="sr-only">
                  Select Size
                </label>
                <select
                  id="pdp-size"
                  value={selectedSize}
                  onChange={(e) => {
                    setSelectedSize(e.target.value);
                    setSizePrompt(false);
                  }}
                  className={`h-11 w-full appearance-none rounded-none border bg-white pr-9 pl-3.5 text-[11px] font-medium tracking-[0.08em] text-zinc-900 uppercase transition-colors hover:border-zinc-400 focus:border-zinc-950 focus:outline-none ${
                    sizePrompt ? "border-zinc-950" : "border-zinc-200"
                  }`}
                >
                  <option value="">SELECT SIZE</option>
                  {product.sizes.map((sz) => (
                    <option key={sz} value={sz}>
                      {sz}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-600"
                />
              </div>
            </div>

            {/* Subtle "MORE COLORS" Toggle */}
            {colors.length > 1 && (
              <div className="mt-2.5">
                <div className="grid grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setShowColorSwatches((v) => !v)}
                    className="text-center text-[10px] font-medium tracking-[0.12em] text-zinc-600 uppercase transition-colors hover:text-zinc-950"
                  >
                    {showColorSwatches ? "HIDE COLORS" : "MORE COLORS"}
                  </button>
                </div>
                {showColorSwatches && (
                  <div className="mt-3 flex flex-wrap gap-2.5 border-b border-zinc-200 pb-4">
                    {colors.map((c) => {
                      const isActive = selectedColor === c;
                      return (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setSelectedColor(c)}
                          className={`inline-flex items-center gap-2 border px-2.5 py-1.5 text-[10px] tracking-[0.1em] uppercase transition-colors ${
                            isActive
                              ? "border-zinc-950 text-zinc-950"
                              : "border-zinc-200 text-zinc-600 hover:border-zinc-400"
                          }`}
                        >
                          <span
                            className="h-3 w-3 border border-black/15"
                            style={{ backgroundColor: getColorHex(c, product.secondaryHex) }}
                          />
                          {c}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Full-Width Matte Rectangular ADD TO CART Button */}
            <button
              type="button"
              onClick={handleAdd}
              className={`mt-6 h-12 w-full rounded-none text-[11px] font-medium tracking-[0.14em] text-white uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 ${
                selectedSize
                  ? "bg-zinc-950 hover:bg-zinc-800"
                  : "bg-[#8A8A8A] hover:bg-zinc-900"
              }`}
            >
              Add to Cart
            </button>

            {sizePrompt && (
              <p className="mt-2 text-[11px] text-zinc-700">
                Choose a size above to add this piece to your bag.
              </p>
            )}

            {/* Editorial Serif Description Prose */}
            <p className="mt-7 font-display text-[13.5px] leading-[1.72] text-zinc-700">
              {product.description} Crafted as part of the Bantu Ants collection,
              made to order for lasting everyday wear and clean architectural
              proportion.
            </p>

            {/* Quiet Uppercase Shipping Lead-Time Notice */}
            <p className="mt-6 text-[10.5px] font-semibold tracking-[0.06em] text-zinc-900 uppercase leading-relaxed">
              Please allow 3–5 business days for this item to ship.
            </p>

            {/* Hairline-Bordered DETAILS Accordion */}
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setDetailsOpen((v) => !v)}
                aria-expanded={detailsOpen}
                className={`flex h-11 w-full items-center justify-between border px-3.5 text-[11px] font-medium tracking-[0.12em] text-zinc-950 uppercase transition-colors ${
                  detailsOpen
                    ? "border-zinc-950"
                    : "border-zinc-200 hover:border-zinc-500"
                }`}
              >
                <span>Details</span>
                {detailsOpen ? (
                  <Minus className="h-3.5 w-3.5" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
              </button>

              {detailsOpen && (
                <ul className="mt-3.5 space-y-1.5 pl-1 text-[10.5px] tracking-[0.05em] text-zinc-700 uppercase leading-relaxed">
                  {specBullets.map((line, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-zinc-400">
                        •
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* SHARE + Quiet Toggle */}
            <div className="mt-5 border-t border-zinc-100 pt-4">
              <button
                type="button"
                onClick={() => setShareOpen((v) => !v)}
                aria-expanded={shareOpen}
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.12em] text-zinc-700 uppercase transition-colors hover:text-zinc-950"
              >
                <span>Share</span>
                {shareOpen ? (
                  <Minus className="h-3 w-3" />
                ) : (
                  <Plus className="h-3 w-3" />
                )}
              </button>

              {shareOpen && (
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.08em] text-zinc-800 uppercase underline-offset-4 hover:underline"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        Link Copied
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5" />
                        Copy Link
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </aside>
      </section>

      {/* Quiet Related Collection Strip */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-zinc-200 bg-[#FAFAFA] px-6 py-16">
          <div className="mx-auto max-w-[1360px]">
            <p className="text-[11px] font-medium tracking-[0.18em] text-zinc-600 uppercase">
              More From the Collection
            </p>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {relatedProducts.map((rel) => {
                const relPhoto = Boolean(rel.imageUrl && !brokenImages[rel.id]);
                const relPrice =
                  discountPct > 0
                    ? Math.round(rel.price * (1 - discountPct / 100) * 100) / 100
                    : rel.price;
                return (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectProduct(rel)}
                    className="group text-left"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden bg-[#ECECEA]">
                      {relPhoto ? (
                        <img
                          src={rel.imageUrl!}
                          alt={rel.name}
                          referrerPolicy="no-referrer"
                          onError={() => onImageError(rel.id)}
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between p-6">
                          <span className="text-[9px] tracking-[0.18em] text-zinc-500 uppercase">
                            {rel.category}
                          </span>
                          <div
                            className="mx-auto h-28 w-24 border border-black/10 transition-transform duration-500 group-hover:-translate-y-1"
                            style={{ backgroundColor: rel.secondaryHex }}
                          />
                          <span className="font-mono text-[9px] text-zinc-500 uppercase">
                            {rel.sku}
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="mt-3 text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                      Bantu Ants
                    </p>
                    <p className="mt-1 font-display text-base text-zinc-900 group-hover:underline">
                      {rel.name}
                    </p>
                    <p className="mt-1 text-xs text-zinc-700 tabular-nums">
                      {formatPrice(relPrice)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Compact Sticky Mobile Buy Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-zinc-200 bg-white/95 px-4 py-3 backdrop-blur-xs lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate font-display text-sm text-zinc-950">
              {product.name}
            </p>
            <p className="text-xs text-zinc-600 tabular-nums">
              {formatPrice(effectivePrice)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className={`shrink-0 rounded-none px-6 py-3 text-[11px] font-medium tracking-[0.14em] text-white uppercase ${
              selectedSize ? "bg-zinc-950" : "bg-[#8A8A8A]"
            }`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

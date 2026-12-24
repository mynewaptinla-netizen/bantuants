import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  ShoppingBag,
  X,
} from "lucide-react";
import {
  ActiveMembership,
  BillingCycle,
  MembershipTier,
} from "../types/club";
import { MEMBERSHIP_TIERS } from "../data/clubCatalog";

interface MembershipViewProps {
  membership: ActiveMembership | null;
  onActivateMembership: (member: ActiveMembership) => void;
  onCancelMembership: () => void;
  onOpenShop: () => void;
  onOpenTravel: () => void;
  onNotify: (message: string) => void;
}

export const MembershipView: React.FC<MembershipViewProps> = ({
  membership,
  onActivateMembership,
  onCancelMembership,
  onOpenShop,
  onOpenTravel,
  onNotify,
}) => {
  const [billing, setBilling] = useState<BillingCycle>(
    membership?.billingCycle || "annual"
  );
  const [enrollingTier, setEnrollingTier] = useState<MembershipTier | null>(
    null
  );
  const [fullName, setFullName] = useState(membership?.fullName || "");
  const [email, setEmail] = useState(membership?.email || "");
  const [city, setCity] = useState(membership?.city || "");
  const [error, setError] = useState<string | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollingTier) return;
    if (!fullName.trim()) {
      setError("Please enter your full name for your Member Passport.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);

    const memberId =
      membership?.memberId ||
      `BATC-2088-${Math.floor(1000 + Math.random() * 8999)}`;

    const activated: ActiveMembership = {
      memberId,
      tierId: enrollingTier.id,
      tierName: enrollingTier.name,
      billingCycle: billing,
      fullName: fullName.trim(),
      email: email.trim(),
      city: city.trim() || "Los Angeles / Global",
      shopDiscountPct: enrollingTier.shopDiscountPct,
      travelCredit: enrollingTier.travelCredit,
      joinedAt: membership?.joinedAt || new Date().toISOString(),
    };

    onActivateMembership(activated);
    setEnrollingTier(null);
    onNotify(
      `Welcome to ${activated.tierName} — ${activated.shopDiscountPct}% shop savings unlocked.`
    );
  };

  return (
    <div className="bg-[#F8F8F7] text-[#18181B]">
      {/* ============================================================
          HERO + BILLING CYCLE TOGGLE
      ============================================================ */}
      <section className="mx-auto max-w-[1360px] border-b border-zinc-200 px-6 py-16 sm:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.18em] text-emerald-700 uppercase">
              Bantu Ants Travel Club · Membership & Digital Passport
            </p>
            <h1
              className="mt-4 font-display text-4xl font-medium tracking-tight text-zinc-900 sm:text-6xl lg:leading-[1.05]"
              style={{ textWrap: "balance" }}
            >
              Hold a stake in the story, the capsule, and the journey.
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-zinc-600 sm:text-base">
              Membership connects every pillar of the Bantu Ants ecosystem—from
              automatic savings in the Shop and annual Travel Club expedition
              credits to pilot screenings, Radio Kwalanjani drops, and studio
              creative access.
            </p>
          </div>

          {/* Billing Toggle (Interactive Segmented Control) */}
          <div className="inline-flex self-start rounded-lg bg-zinc-200/70 p-1 lg:self-auto">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`whitespace-nowrap shrink-0 rounded-md px-4 py-2 text-xs font-medium transition-colors ${
                billing === "monthly"
                  ? "bg-white text-zinc-900 shadow-xs"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("annual")}
              className={`whitespace-nowrap shrink-0 rounded-md px-4 py-2 text-xs font-medium transition-colors ${
                billing === "annual"
                  ? "bg-white text-zinc-900 shadow-xs"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              Annual · Save 20%
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================
          ACTIVE DIGITAL MEMBER PASSPORT (IF ENROLLED)
      ============================================================ */}
      {membership && (
        <section className="mx-auto max-w-[1360px] border-b border-zinc-200 px-6 py-12">
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/80 via-white to-[#F6F2EA] p-7 sm:p-9 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.18em] text-emerald-700 uppercase">
                Active Club Passport · {membership.memberId}
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-zinc-900">
                {membership.fullName}
              </h2>
              <p className="mt-1 text-sm text-amber-800">
                {membership.tierName} · {membership.city} ·{" "}
                {membership.billingCycle === "annual"
                  ? "Annual Member"
                  : "Monthly Member"}
              </p>

              <div className="mt-6 flex flex-wrap gap-6 border-t border-zinc-200 pt-5 text-xs">
                <div>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase">
                    Shop Savings
                  </span>
                  <p className="mt-1 font-mono text-lg font-medium text-emerald-700 tabular-nums">
                    {membership.shopDiscountPct}% Off
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase">
                    Travel Club Credit
                  </span>
                  <p className="mt-1 font-mono text-lg font-medium text-amber-800 tabular-nums">
                    ${membership.travelCredit} / yr
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase">
                    Registered Dispatch
                  </span>
                  <p className="mt-1 font-mono text-sm text-zinc-800">
                    {membership.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenShop}
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Use {membership.shopDiscountPct}% Off in Shop
                </button>
                <button
                  type="button"
                  onClick={onOpenTravel}
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-medium text-zinc-900 hover:border-emerald-700 hover:bg-emerald-50"
                >
                  <Compass className="h-3.5 w-3.5" />
                  Browse Travel Club
                </button>
              </div>

              {!confirmCancel ? (
                <button
                  type="button"
                  onClick={() => setConfirmCancel(true)}
                  className="mt-2 text-xs text-zinc-500 hover:text-zinc-900"
                >
                  Pause or cancel membership
                </button>
              ) : (
                <div className="mt-2 flex items-center gap-3 text-xs">
                  <span className="text-red-700">Deactivate pass?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onCancelMembership();
                      setConfirmCancel(false);
                      onNotify("Membership deactivated.");
                    }}
                    className="font-semibold text-red-600 underline"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmCancel(false)}
                    className="text-zinc-600 hover:text-zinc-900"
                  >
                    Keep Pass
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          3 MEMBERSHIP TIERS
      ============================================================ */}
      <section className="mx-auto max-w-[1360px] border-b border-zinc-200 px-6 py-20">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MEMBERSHIP_TIERS.map((tier) => {
            const isCurrent = membership?.tierId === tier.id;
            const displayPrice =
              billing === "annual"
                ? Math.round(tier.annualPrice / 12)
                : tier.monthlyPrice;

            return (
              <article
                key={tier.id}
                className={`flex flex-col justify-between rounded-xl border p-7 transition-colors ${
                  tier.featured
                    ? "border-emerald-600 bg-white shadow-sm"
                    : "border-zinc-200 bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase">
                    <span
                      className={
                        tier.featured ? "text-emerald-700" : "text-amber-800"
                      }
                    >
                      {tier.featured
                        ? "Most Popular"
                        : tier.capNote || "Community Tier"}
                    </span>
                    {isCurrent && (
                      <span className="font-semibold text-emerald-700">
                        Current Tier
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 font-display text-3xl font-medium text-zinc-900">
                    {tier.name}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                    {tier.tagline}
                  </p>

                  {/* Pricing */}
                  <div className="mt-6 border-y border-zinc-200 py-5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-4xl font-medium text-zinc-900 tabular-nums">
                        ${displayPrice}
                      </span>
                      <span className="text-xs text-zinc-500">/ month</span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-zinc-500 tabular-nums">
                      {billing === "annual"
                        ? `Billed $${tier.annualPrice} annually`
                        : `Or $${tier.annualPrice}/year billed annually`}
                    </p>
                  </div>

                  {/* Key Benefit Summary */}
                  <div className="mt-5 flex items-center gap-4 text-xs text-zinc-700">
                    <span>
                      <strong className="font-mono text-emerald-700">
                        {tier.shopDiscountPct}%
                      </strong>{" "}
                      Shop Off
                    </span>
                    <span aria-hidden="true" className="text-zinc-300">
                      ·
                    </span>
                    <span>
                      <strong className="font-mono text-amber-800">
                        ${tier.travelCredit}
                      </strong>{" "}
                      Travel Credit
                    </span>
                  </div>

                  {/* Perks List */}
                  <ul className="mt-6 space-y-2.5 text-xs leading-relaxed text-zinc-600">
                    {tier.perks.map((perk, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setEnrollingTier(tier);
                    setError(null);
                  }}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-semibold tracking-wide uppercase transition-colors ${
                    tier.featured
                      ? "bg-zinc-900 text-white hover:bg-zinc-800"
                      : "border border-zinc-300 bg-[#F8F8F7] text-zinc-900 hover:border-zinc-500 hover:bg-zinc-100"
                  }`}
                >
                  {isCurrent
                    ? "Update Pass Details"
                    : membership
                    ? `Switch to ${tier.name}`
                    : `Join as ${tier.name}`}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* ============================================================
          WHY MEMBERSHIP MATTERS (ECOSYSTEM SYNERGY)
      ============================================================ */}
      <section className="mx-auto max-w-[1360px] px-6 py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.18em] text-amber-800 uppercase">
              Member Ecosystem
            </p>
            <h2
              className="mt-3 font-display text-3xl font-medium text-zinc-900 sm:text-4xl"
              style={{ textWrap: "balance" }}
            >
              One passport across animation, fashion, and real-world travel.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-xl border border-zinc-200 bg-white p-6">
              <p className="font-mono text-xs text-emerald-700">01 · SHOP</p>
              <h3 className="mt-2 font-display text-xl font-medium text-zinc-900">
                Instant Capsule Savings
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                Your active tier automatically discounts Kamau’s selvedge denim
                overalls, Kwalanjani hoodies, and vinyl pressings inside your
                shopping bag—no promo codes needed.
              </p>
              <button
                type="button"
                onClick={onOpenShop}
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-amber-800 hover:text-zinc-900"
              >
                Visit Shop
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6">
              <p className="font-mono text-xs text-emerald-700">
                02 · TRAVEL CLUB
              </p>
              <h3 className="mt-2 font-display text-xl font-medium text-zinc-900">
                Expedition Credits & Priority
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                Voyager and Founding Council members automatically apply their
                annual journey credit toward Accra, Addis Ababa, Johannesburg,
                and Dakar cultural routes.
              </p>
              <button
                type="button"
                onClick={onOpenTravel}
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-amber-800 hover:text-zinc-900"
              >
                Explore Journeys
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          ENROLLMENT MODAL — ISSUE DIGITAL MEMBER PASSPORT
      ============================================================ */}
      {enrollingTier && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
          onClick={() => setEnrollingTier(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Join ${enrollingTier.name}`}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-7 text-zinc-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-emerald-700 uppercase">
                  Issue Digital Member Passport
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-zinc-900">
                  {enrollingTier.name}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-amber-800 tabular-nums">
                  {billing === "annual"
                    ? `$${enrollingTier.annualPrice}/year`
                    : `$${enrollingTier.monthlyPrice}/month`}{" "}
                  · {enrollingTier.shopDiscountPct}% shop savings · $
                  {enrollingTier.travelCredit} travel credit
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEnrollingTier(null)}
                aria-label="Close enrollment modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleEnrollSubmit} className="mt-6 space-y-4">
              <label className="block">
                <span className="text-xs font-medium text-zinc-700">
                  Full Name (Printed on Passport)
                </span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Seth Amoako-Kena"
                  className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-700 focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-zinc-700">
                  Email Address
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-700 focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-zinc-700">
                  Home City (For Pop-Up Screenings)
                </span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Santa Monica, CA"
                  className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-700 focus:outline-none"
                />
              </label>

              {error && <p className="text-xs text-red-600">{error}</p>}

              <button
                type="submit"
                className="w-full rounded-lg bg-emerald-700 px-5 py-3 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-emerald-800"
              >
                Activate {enrollingTier.name} Passport
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

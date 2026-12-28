import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Compass,
  MapPin,
  Users,
  X,
} from "lucide-react";
import {
  ActiveMembership,
  TravelJourney,
  TripReservation,
} from "../types/club";
import { TRAVEL_JOURNEYS } from "../data/clubCatalog";

interface TravelClubViewProps {
  membership: ActiveMembership | null;
  reservations: TripReservation[];
  onAddReservation: (reservation: TripReservation) => void;
  onOpenMembership: () => void;
  onNotify: (message: string) => void;
}

type RegionFilter = "All" | "West Africa" | "East Africa" | "Southern Africa";
const REGIONS: RegionFilter[] = [
  "All",
  "West Africa",
  "East Africa",
  "Southern Africa",
];

const JourneyFallbackPlate: React.FC<{ journey: TravelJourney }> = ({
  journey,
}) => (
  <div
    className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#ECE9E0] p-6 select-none"
    style={{
      backgroundImage: `radial-gradient(circle at 75% 28%, ${journey.accentHex}22 0%, transparent 56%), linear-gradient(155deg, #F5F2EA 0%, #E5E7E2 100%)`,
    }}
    aria-hidden="true"
  >
    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-zinc-600 uppercase">
      <span>{journey.coordinates}</span>
      <span>{journey.region}</span>
    </div>
    <svg
      viewBox="0 0 420 180"
      className="my-auto h-36 w-full opacity-90"
      fill="none"
    >
      <circle
        cx="210"
        cy="90"
        r="64"
        stroke="#047857"
        strokeOpacity="0.35"
        strokeDasharray="4 6"
      />
      <circle cx="210" cy="90" r="34" stroke="#047857" strokeWidth="1.4" />
      <line
        x1="40"
        y1="90"
        x2="380"
        y2="90"
        stroke="#92400E"
        strokeOpacity="0.3"
      />
      <polygon
        points="210,36 226,90 210,144 194,90"
        fill="#047857"
        fillOpacity="0.2"
        stroke="#047857"
        strokeWidth="1.4"
      />
    </svg>
    <div className="font-mono text-[10px] tracking-[0.16em] text-amber-800 uppercase">
      {journey.code} · NON-EXTRACTIVE HERITAGE ROUTE
    </div>
  </div>
);

export const TravelClubView: React.FC<TravelClubViewProps> = ({
  membership,
  reservations,
  onAddReservation,
  onOpenMembership,
  onNotify,
}) => {
  const [region, setRegion] = useState<RegionFilter>("All");
  const [selectedJourney, setSelectedJourney] = useState<TravelJourney | null>(
    null
  );
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // Reservation form state
  const [fullName, setFullName] = useState(membership?.fullName || "");
  const [email, setEmail] = useState(membership?.email || "");
  const [guests, setGuests] = useState(1);
  const [roomPreference, setRoomPreference] = useState("Private Suite");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<TripReservation | null>(
    null
  );

  const filteredJourneys = useMemo(() => {
    if (region === "All") return TRAVEL_JOURNEYS;
    return TRAVEL_JOURNEYS.filter((j) => j.region === region);
  }, [region]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedJourney) {
        setSelectedJourney(null);
        setConfirmedRef(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedJourney]);

  const openJourneyModal = (journey: TravelJourney) => {
    setSelectedJourney(journey);
    setConfirmedRef(null);
    setFormError(null);
    setGuests(1);
  };

  const memberCredit = membership?.travelCredit || 0;

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJourney) return;
    if (!fullName.trim()) {
      setFormError("Please enter your full name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }
    setFormError(null);

    const gross = selectedJourney.price * guests;
    const creditApplied = Math.min(memberCredit, gross);
    const estimatedTotal = Math.max(0, gross - creditApplied);

    const reservation: TripReservation = {
      id: `res-${Date.now()}`,
      referenceCode: `TRV-${Math.floor(1000 + Math.random() * 9000)}`,
      journeyId: selectedJourney.id,
      journeyTitle: `${selectedJourney.destination}: ${selectedJourney.title}`,
      dates: selectedJourney.dates,
      fullName: fullName.trim(),
      email: email.trim(),
      guests,
      roomPreference,
      notes: notes.trim(),
      estimatedTotal,
      createdAt: new Date().toISOString(),
    };

    onAddReservation(reservation);
    setConfirmedRef(reservation);
    onNotify(
      `Reserved spot on ${selectedJourney.destination} (${reservation.referenceCode}).`
    );
  };

  return (
    <div className="bg-[#F8F8F7] text-[#18181B]">
      {/* ============================================================
          HERO — THE REAL-WORLD BANTU ANTS TRAVEL CLUB
      ============================================================ */}
      <section className="mx-auto max-w-[1360px] border-b border-zinc-200 px-6 py-16 sm:py-24">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.18em] text-emerald-700 uppercase">
            Chapter 3 · The Journey · Real-World Cultural Expeditions
          </p>
          <h1
            className="mt-4 font-display text-4xl font-medium tracking-tight text-zinc-900 sm:text-6xl lg:leading-[1.05]"
            style={{ textWrap: "balance" }}
          >
            Go where the story was buried.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            Inside the storyworld, the Travel Club is an ancient society
            preserving African memory. In the real world, we host intimate
            small-group expeditions led by local historians, animators, weavers,
            and musicians—with 15% of every booking invested directly into host
            creative communities.
          </p>
        </div>

        {/* 4-Column Travel Club Ethos Strip */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-8 sm:grid-cols-4">
          <div>
            <p className="font-mono text-2xl font-medium text-amber-800 tabular-nums">
              12–14
            </p>
            <p className="mt-1 text-xs text-zinc-600">
              Travelers max per expedition for genuine local intimacy
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-emerald-700 tabular-nums">
              15%
            </p>
            <p className="mt-1 text-xs text-zinc-600">
              Direct stipend paid to host studios, archives & artisans
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-zinc-900 tabular-nums">
              100%
            </p>
            <p className="mt-1 text-xs text-zinc-600">
              Locally owned boutique hotels, guides & culinary hosts
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-amber-800 tabular-nums">
              Up to $600
            </p>
            <p className="mt-1 text-xs text-zinc-600">
              Annual journey credit unlocked via Club Membership
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          UPCOMING EXPEDITIONS (2026 – 2027)
      ============================================================ */}
      <section
        id="expeditions-list"
        className="mx-auto max-w-[1360px] border-b border-zinc-200 px-6 py-20"
      >
        <div className="flex flex-col gap-4 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-amber-800 uppercase">
              2026 – 2027 Calendar · {filteredJourneys.length} Routes
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-zinc-900 sm:text-4xl">
              Curated Heritage Expeditions
            </h2>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-zinc-200/70 p-1">
            {REGIONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  region === r
                    ? "bg-white text-zinc-900 shadow-xs"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Widescreen Journey Cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {filteredJourneys.map((journey) => (
            <article
              key={journey.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-white"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openJourneyModal(journey)}
                  className="relative block aspect-[16/9] w-full overflow-hidden bg-[#ECE9E0] text-left"
                >
                  {journey.imageUrl && !brokenImages[journey.id] ? (
                    <img
                      src={journey.imageUrl}
                      alt={`${journey.destination} — ${journey.title}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [journey.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <JourneyFallbackPlate journey={journey} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                    <div>
                      <p className="font-mono text-[11px] text-[#6EE7B7]">
                        {journey.country} · {journey.duration} ·{" "}
                        {journey.spotsRemaining} spots left
                      </p>
                      <span className="batc-stamp">{journey.code}</span>
                      <h3 className="mt-1 font-display text-2xl font-medium text-white sm:text-3xl">
                        {journey.destination}
                      </h3>
                    </div>
                    <div className="text-right font-mono">
                      <span className="text-lg font-medium text-[#FDE68A] tabular-nums">
                        ${journey.price.toLocaleString()}
                      </span>
                      <span className="block text-[10px] text-zinc-200">
                        per traveler
                      </span>
                    </div>
                  </div>
                </button>

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-zinc-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-amber-700" />
                      {journey.dates}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3 w-3 text-amber-700" />
                      {journey.groupSize}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Compass className="h-3 w-3 text-emerald-700" />
                      {journey.coordinates}
                    </span>
                  </div>

                  <p className="mt-3 font-display text-xl font-medium text-zinc-900">
                    {journey.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {journey.summary}
                  </p>
                  <p className="mt-4 border-t border-zinc-200 pt-3.5 text-xs italic text-amber-900">
                    {journey.storyAnchor}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-[#F8F8F7] px-6 py-4">
                <div className="text-xs">
                  {memberCredit > 0 ? (
                    <span className="font-medium text-emerald-700">
                      Your {membership?.tierName} ${memberCredit} credit applies
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenMembership}
                      className="font-medium text-amber-800 hover:text-zinc-900"
                    >
                      Members save up to $600 with annual credit
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => openJourneyModal(journey)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
                >
                  View Itinerary & Reserve
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============================================================
          YOUR TRIP RESERVATIONS & MEMBER INVITATION
      ============================================================ */}
      <section className="mx-auto max-w-[1360px] px-6 py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.18em] text-emerald-700 uppercase">
              Your Reservations
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-zinc-900">
              Travel Club Boarding Dossier
            </h2>
            {reservations.length === 0 ? (
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600">
                No expedition holds submitted yet. Select any route above to view
                its day-by-day cultural schedule and reserve your spot with a
                refundable deposit hold.
              </p>
            ) : (
              <div className="mt-6 space-y-4">
                {reservations.map((res) => (
                  <div
                    key={res.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5"
                  >
                    <div>
                      <p className="font-mono text-xs font-medium text-emerald-800">
                        {res.referenceCode} · Hold Confirmed
                      </p>
                      <p className="mt-1 font-display text-xl font-medium text-zinc-900">
                        {res.journeyTitle}
                      </p>
                      <p className="mt-1 text-xs text-zinc-600">
                        {res.dates} · {res.guests}{" "}
                        {res.guests === 1 ? "traveler" : "travelers"} ·{" "}
                        {res.roomPreference}
                      </p>
                    </div>
                    <div className="text-right font-mono">
                      <span className="text-base font-semibold text-zinc-900 tabular-nums">
                        ${res.estimatedTotal.toLocaleString()}
                      </span>
                      <span className="block text-[11px] text-zinc-500">
                        estimated total
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-zinc-200 bg-white p-7">
              <p className="font-mono text-xs tracking-[0.16em] text-amber-800 uppercase">
                Priority Boarding
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-zinc-900">
                Unlock annual journey credits with Membership
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Kwalanjani Voyager ($250/yr credit) and Founding Council
                ($600/yr credit) members receive first booking access 30 days
                before public release, plus savings across the BATC Shop.
              </p>
              <button
                type="button"
                onClick={onOpenMembership}
                className="mt-6 inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-[#F8F8F7] px-4 py-2.5 text-xs font-medium text-zinc-900 transition-colors hover:border-emerald-700 hover:bg-emerald-50 hover:text-emerald-900"
              >
                {membership
                  ? `Manage ${membership.tierName} Pass`
                  : "Explore Membership Tiers"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          JOURNEY ITINERARY & RESERVATION MODAL
      ============================================================ */}
      {selectedJourney && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedJourney(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedJourney.title}
        >
          <div
            className="grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left: Full Itinerary & Inclusions */}
            <div className="border-b border-zinc-200 p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-emerald-700">
                    {selectedJourney.code} · {selectedJourney.dates}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl font-medium text-zinc-900">
                    {selectedJourney.destination}
                  </h3>
                  <p className="text-sm text-amber-800">
                    {selectedJourney.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedJourney(null)}
                  aria-label="Close journey details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 lg:hidden"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                {selectedJourney.summary}
              </p>

              {/* Day-by-Day Schedule */}
              <div className="mt-6 space-y-3 border-t border-zinc-200 pt-5">
                <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
                  Cultural Itinerary
                </p>
                {selectedJourney.itinerary.map((stop, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-zinc-200 bg-[#F8F8F7] p-4"
                  >
                    <p className="font-mono text-[11px] text-emerald-700">
                      {stop.day}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-zinc-900">
                      {stop.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                      {stop.highlights}
                    </p>
                  </div>
                ))}
              </div>

              {/* Included */}
              <div className="mt-6 border-t border-zinc-200 pt-5">
                <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
                  Included in Your Journey
                </p>
                <ul className="mt-3 space-y-2 text-xs text-zinc-700">
                  {selectedJourney.included.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Spot Reservation Form */}
            <div className="flex flex-col justify-between bg-[#F8F8F7] p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono text-[11px] text-zinc-500 uppercase">
                      Expedition Rate
                    </p>
                    <p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 tabular-nums">
                      ${selectedJourney.price.toLocaleString()}
                      <span className="ml-1 font-sans text-xs font-normal text-zinc-500">
                        / traveler
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedJourney(null)}
                    aria-label="Close modal"
                    className="hidden h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 lg:inline-flex"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {confirmedRef ? (
                  <div className="mt-6 space-y-4">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                      <p className="font-mono text-xs font-medium text-emerald-800">
                        HOLD CONFIRMED · {confirmedRef.referenceCode}
                      </p>
                      <p className="mt-2 text-sm font-medium text-zinc-900">
                        We have reserved {confirmedRef.guests}{" "}
                        {confirmedRef.guests === 1 ? "spot" : "spots"} for{" "}
                        {confirmedRef.fullName}.
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                        Our Travel Club curator will send your full pre-departure
                        dossier and local host briefing to{" "}
                        <span className="font-mono text-zinc-900">
                          {confirmedRef.email}
                        </span>
                        .
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedJourney(null)}
                      className="w-full rounded-lg bg-zinc-900 px-4 py-3 text-xs font-semibold text-white uppercase hover:bg-zinc-800"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleReserveSubmit}
                    className="mt-6 space-y-4"
                  >
                    <label className="block">
                      <span className="text-xs font-medium text-zinc-700">
                        Full Name
                      </span>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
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

                    <div className="grid grid-cols-2 gap-3">
                      <label className="block">
                        <span className="text-xs font-medium text-zinc-700">
                          Travelers
                        </span>
                        <select
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 focus:border-emerald-700 focus:outline-none"
                        >
                          {[1, 2, 3, 4].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block">
                        <span className="text-xs font-medium text-zinc-700">
                          Lodging
                        </span>
                        <select
                          value={roomPreference}
                          onChange={(e) => setRoomPreference(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 focus:border-emerald-700 focus:outline-none"
                        >
                          <option value="Private Suite">Private Suite</option>
                          <option value="Shared Double">Shared Double</option>
                        </select>
                      </label>
                    </div>

                    <label className="block">
                      <span className="text-xs font-medium text-zinc-700">
                        Dietary or Cultural Interests (Optional)
                      </span>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Music, architecture, textiles, film..."
                        className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-700 focus:outline-none"
                      />
                    </label>

                    {/* Estimate Breakdown */}
                    <div className="space-y-1.5 border-t border-zinc-200 pt-3.5 text-xs">
                      <div className="flex justify-between text-zinc-600">
                        <span>
                          {guests} × ${selectedJourney.price.toLocaleString()}
                        </span>
                        <span className="font-mono tabular-nums">
                          ${(selectedJourney.price * guests).toLocaleString()}
                        </span>
                      </div>
                      {memberCredit > 0 && (
                        <div className="flex justify-between text-emerald-700">
                          <span>{membership?.tierName} Credit</span>
                          <span className="font-mono tabular-nums">
                            -${memberCredit}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between pt-1.5 text-sm font-semibold text-zinc-900">
                        <span>Estimated Total</span>
                        <span className="font-mono tabular-nums">
                          $
                          {Math.max(
                            0,
                            selectedJourney.price * guests - memberCredit
                          ).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {formError && (
                      <p className="text-xs text-red-600">{formError}</p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-5 py-3 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-zinc-800"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Reserve Spot Hold
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

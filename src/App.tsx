/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { CharacterSheet } from "./types/character";
import { StoryworldBible } from "./types/storyworld";
import {
  ActiveMembership,
  CartItem,
  ShopOrder,
  TripReservation,
} from "./types/club";
import { createBlankCharacter } from "./data/starterCast";
import {
  loadStoryworld,
  resetStoryworld,
  saveStoryworld,
} from "./data/starterStoryworld";
import {
  loadCart,
  loadMembership,
  loadOrders,
  loadReservations,
  saveCart,
  saveMembership,
  saveOrders,
  saveReservations,
} from "./data/clubCatalog";
import {
  loadCharacters,
  resetStarterCast,
  saveCharacters,
} from "./utils/storage";
import { FilmHomeView, StoryworldCastTab } from "./components/FilmHomeView";
import { ShopView } from "./components/ShopView";
import { TravelClubView } from "./components/TravelClubView";
import { MembershipView } from "./components/MembershipView";

type SitePage = "home" | "shop" | "travel" | "membership";

export default function App() {
  const [characters, setCharacters] = useState<CharacterSheet[]>(() =>
    loadCharacters()
  );
  const [storyworld, setStoryworld] = useState<StoryworldBible>(() =>
    loadStoryworld()
  );
  const [activeId, setActiveId] = useState<string>(
    () => loadCharacters()[0]?.id || "char-01"
  );
  const [view, setView] = useState<SitePage>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("square_order_ref") ? "shop" : "home";
  });
  const [studioTab, setStudioTab] = useState<StoryworldCastTab>("showcase");
  const [toast, setToast] = useState<string | null>(null);

  // Commerce, Travel Club & Membership persistent state
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [orders, setOrders] = useState<ShopOrder[]>(() => loadOrders());
  const [reservations, setReservations] = useState<TripReservation[]>(() =>
    loadReservations()
  );
  const [membership, setMembership] = useState<ActiveMembership | null>(() =>
    loadMembership()
  );
  const [bagOpen, setBagOpen] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return Boolean(params.get("square_order_ref"));
  });

  useEffect(() => {
    saveCharacters(characters);
  }, [characters]);

  useEffect(() => {
    saveStoryworld(storyworld);
  }, [storyworld]);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  useEffect(() => {
    saveReservations(reservations);
  }, [reservations]);

  useEffect(() => {
    saveMembership(membership);
  }, [membership]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [view]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const activeCharacter =
    characters.find((c) => c.id === activeId) || characters[0];

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToCastStudio = () => {
    window.setTimeout(() => {
      document
        .getElementById("cast-ensemble")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  };

  const openEmbeddedStudio = (tab: StoryworldCastTab, charId?: string) => {
    if (charId) setActiveId(charId);
    setStudioTab(tab);
    if (view !== "home") {
      setView("home");
    }
    scrollToCastStudio();
  };

  // Character Studio handlers (embedded inside Storyworld)
  const handleUpdateCharacter = (updated: CharacterSheet) => {
    setCharacters((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
  };

  const handleAddCharacter = () => {
    const maxIndex = characters.reduce(
      (max, c) => (c.index > max ? c.index : max),
      0
    );
    const created = createBlankCharacter(maxIndex + 1);
    setCharacters((prev) => [...prev, created]);
    openEmbeddedStudio("sheet", created.id);
    setToast(`Created ${created.name}.`);
  };

  const handleDuplicateCharacter = (source: CharacterSheet) => {
    const maxIndex = characters.reduce(
      (max, c) => (c.index > max ? c.index : max),
      0
    );
    const clone: CharacterSheet = {
      ...source,
      id: `char-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      index: maxIndex + 1,
      name: `${source.name} (Copy)`,
      stage: "rough",
      revisionCount: 1,
      updatedAt: new Date().toISOString(),
      revisionHistory: [],
    };
    setCharacters((prev) => [...prev, clone]);
    setActiveId(clone.id);
    setToast(`Duplicated "${source.name}".`);
  };

  const handleDeleteCharacter = (id: string) => {
    setCharacters((prev) => {
      const remaining = prev
        .filter((c) => c.id !== id)
        .map((c, idx) => ({ ...c, index: idx + 1 }));
      if (remaining.length > 0) {
        setActiveId(remaining[0].id);
      }
      return remaining;
    });
    setStudioTab("roster");
    setToast("Character sheet removed.");
  };

  const handleImportRoster = (imported: CharacterSheet[]) => {
    const normalized = imported.map((c, idx) => ({ ...c, index: idx + 1 }));
    setCharacters(normalized);
    if (normalized[0]) setActiveId(normalized[0].id);
    setToast(`Imported ${normalized.length} character sheets.`);
  };

  const handleResetStarter = () => {
    const fresh = resetStarterCast();
    setCharacters(fresh);
    setActiveId(fresh[0].id);
    setToast(
      `Restored the ${fresh.length}-character Bantu Ants Travel Club roster.`
    );
  };

  // E-Commerce Cart & Order handlers
  const handleAddToCart = (productId: string, size: string, qty = 1) => {
    const key = `${productId}::${size}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { key, productId, size, quantity: qty }];
    });
  };

  const handleUpdateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const handleCompleteOrder = (order: ShopOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const handleUpdateOrder = (updated: ShopOrder) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderNumber === updated.orderNumber ? updated : o))
    );
  };

  // Primary 4-Link Top Navigation Contract
  const primaryNav: Array<{
    id: SitePage;
    label: string;
    active: boolean;
    onClick: () => void;
  }> = [
    {
      id: "home",
      label: "The World",
      active: view === "home",
      onClick: () => setView("home"),
    },
    {
      id: "travel",
      label: "Travel Club",
      active: view === "travel",
      onClick: () => setView("travel"),
    },
    {
      id: "shop",
      label: "Shop",
      active: view === "shop",
      onClick: () => setView("shop"),
    },
    {
      id: "membership",
      label: "Membership",
      active: view === "membership",
      onClick: () => setView("membership"),
    },
  ];

  // Single Context-Aware Primary CTA (Zone 3)
  const renderPrimaryAction = () => {
    if (view === "shop") {
      return (
        <button
          type="button"
          onClick={() => setBagOpen(true)}
          className="whitespace-nowrap shrink-0 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 tabular-nums"
        >
          Bag ({bagCount})
        </button>
      );
    }
    return (
      <button
        type="button"
        onClick={() => setView("membership")}
        className="whitespace-nowrap shrink-0 rounded-full bg-white px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-black uppercase transition-colors hover:bg-amber-100"
      >
        {membership ? "Member Pass" : "Join the Club"}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F8F7] text-[#18181B]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/90 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center gap-2 px-6 py-2.5">
          {/* Zone 1: Centered Brand Wordmark */}
          <button
            type="button"
            onClick={() => setView("home")}
            className="shrink-0 transition-opacity hover:opacity-80"
            aria-label="Bantu Ants Travel Club, home"
          >
            <img src="/logo-white.png" alt="" className="h-6 w-auto sm:h-7" />
          </button>

          {/* Zone 2 & 3: Centered Navigation Links & Right-Aligned Primary Action */}
          <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4">
            <div className="hidden md:block" aria-hidden="true" />

            <nav
              aria-label="Primary website navigation"
              className="flex items-center gap-6 overflow-x-auto text-sm font-medium"
            >
              {primaryNav.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  className={`relative whitespace-nowrap shrink-0 py-1 transition-colors ${
                    item.active
                      ? "text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-white"
                      : "text-white/55 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center shrink-0 md:justify-self-end">
              {renderPrimaryAction()}
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main>
        {view === "home" && (
          <FilmHomeView
            storyworld={storyworld}
            characters={characters}
            activeCharacter={activeCharacter}
            studioTab={studioTab}
            onChangeStudioTab={setStudioTab}
            onSetActiveCharacterId={setActiveId}
            onUpdateCharacter={handleUpdateCharacter}
            onAddCharacter={handleAddCharacter}
            onDuplicateCharacter={handleDuplicateCharacter}
            onDeleteCharacter={handleDeleteCharacter}
            onImportRoster={handleImportRoster}
            onResetStarterCast={handleResetStarter}
            onUpdateStoryworld={setStoryworld}
            onResetStoryworld={() => setStoryworld(resetStoryworld())}
            onOpenRoster={() => openEmbeddedStudio("roster")}
            onSelectCharacter={(id) => openEmbeddedStudio("sheet", id)}
            onOpenCompare={(id) => openEmbeddedStudio("compare", id)}
            onOpenMatrix={() => openEmbeddedStudio("matrix")}
            onOpenShop={() => setView("shop")}
            onOpenTravel={() => setView("travel")}
            onOpenMembership={() => setView("membership")}
            onNotify={(msg) => setToast(msg)}
          />
        )}

        {view === "shop" && (
          <ShopView
            cart={cart}
            orders={orders}
            membership={membership}
            bagOpen={bagOpen}
            onSetBagOpen={setBagOpen}
            onAddToCart={handleAddToCart}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onCompleteOrder={handleCompleteOrder}
            onUpdateOrder={handleUpdateOrder}
            onOpenMembership={() => setView("membership")}
            onNotify={(msg) => setToast(msg)}
          />
        )}

        {view === "travel" && (
          <TravelClubView
            membership={membership}
            reservations={reservations}
            onAddReservation={(res) => setReservations((prev) => [res, ...prev])}
            onOpenMembership={() => setView("membership")}
            onNotify={(msg) => setToast(msg)}
          />
        )}

        {view === "membership" && (
          <MembershipView
            membership={membership}
            onActivateMembership={(m) => setMembership(m)}
            onCancelMembership={() => setMembership(null)}
            onOpenShop={() => setView("shop")}
            onOpenTravel={() => setView("travel")}
            onNotify={(msg) => setToast(msg)}
          />
        )}
      </main>

      {/* Quiet Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed right-6 bottom-6 z-50 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-xs font-medium text-zinc-900 shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

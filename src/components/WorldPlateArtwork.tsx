import React from "react";
import { CharacterSheet } from "../types/character";
import { WorldLocation } from "../types/storyworld";
import { formatIndex } from "../utils/storage";

export const HeroKeyArtBackdrop: React.FC = () => {
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#F3EFE6]"
      aria-hidden="true"
    >
      {/* Sunlit Warm Parchment Sky & Mineral Kwanzite Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 48% at 72% 28%, rgba(180, 120, 44, 0.16) 0%, rgba(168, 74, 45, 0.08) 38%, rgba(243, 239, 230, 0) 74%), radial-gradient(ellipse 65% 50% at 62% 84%, rgba(16, 128, 92, 0.16) 0%, rgba(16, 128, 92, 0.06) 46%, rgba(243, 239, 230, 0) 76%), linear-gradient(180deg, #FBF9F5 0%, #EFE9DC 52%, #E5E8E2 100%)",
        }}
      />

      {/* Architectural Dual-Kingdom Vector Plate */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-95"
        fill="none"
      >
        <defs>
          <linearGradient id="batc-sun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D99B38" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#B84B32" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F3EFE6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="batc-emerald-vein" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#059669" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#065F46" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="batc-tower" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6DCC6" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#C9BEA6" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Celestial Sirius Orbital Geometry */}
        <circle
          cx="1120"
          cy="265"
          r="210"
          stroke="#92713D"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
        <circle
          cx="1120"
          cy="265"
          r="142"
          stroke="#92713D"
          strokeOpacity="0.32"
          strokeWidth="1.2"
          strokeDasharray="4 8"
        />
        <circle cx="1120" cy="265" r="96" fill="url(#batc-sun)" />

        {/* Subtle Celestial Coordinates */}
        <g fill="#92400E" fillOpacity="0.55">
          <circle cx="910" cy="128" r="1.8" />
          <circle cx="1015" cy="92" r="2.2" />
          <circle cx="1295" cy="144" r="2" />
          <circle cx="1410" cy="212" r="1.6" />
          <circle cx="825" cy="210" r="1.5" />
          <circle cx="1352" cy="96" r="1.8" />
        </g>

        {/* Surface Heights — Gilded Prosperity Council Skyline */}
        <g>
          <rect
            x="920"
            y="240"
            width="38"
            height="230"
            fill="url(#batc-tower)"
            stroke="#92713D"
            strokeOpacity="0.38"
          />
          <rect
            x="972"
            y="180"
            width="54"
            height="290"
            fill="url(#batc-tower)"
            stroke="#92713D"
            strokeOpacity="0.45"
          />
          <polygon
            points="1050,118 1094,148 1094,470 1050,470"
            fill="url(#batc-tower)"
            stroke="#92713D"
            strokeOpacity="0.52"
          />
          <rect
            x="1114"
            y="155"
            width="62"
            height="315"
            fill="url(#batc-tower)"
            stroke="#92713D"
            strokeOpacity="0.48"
          />
          <rect
            x="1192"
            y="214"
            width="44"
            height="256"
            fill="url(#batc-tower)"
            stroke="#92713D"
            strokeOpacity="0.36"
          />
          <rect
            x="1252"
            y="258"
            width="76"
            height="212"
            fill="url(#batc-tower)"
            stroke="#92713D"
            strokeOpacity="0.3"
          />
          <rect
            x="1348"
            y="290"
            width="52"
            height="180"
            fill="url(#batc-tower)"
            stroke="#92713D"
            strokeOpacity="0.25"
          />
        </g>

        {/* The Divide — Horizontal Fault Line Between Surface & Burrows */}
        <line
          x1="0"
          y1="470"
          x2="1600"
          y2="470"
          stroke="#786852"
          strokeOpacity="0.42"
          strokeWidth="1.4"
        />
        <line
          x1="0"
          y1="478"
          x2="1600"
          y2="478"
          stroke="#059669"
          strokeOpacity="0.38"
          strokeWidth="1"
          strokeDasharray="6 10"
        />

        {/* Subterranean Strata & Stacked Shipping-Container Mounds */}
        <path
          d="M0 470 L1600 470 L1600 900 L0 900 Z"
          fill="#E4E2DA"
          fillOpacity="0.72"
        />
        <g stroke="#047857" strokeOpacity="0.32" strokeWidth="1.1">
          <rect x="860" y="518" width="96" height="36" fill="#DDDAD0" />
          <rect x="970" y="502" width="118" height="44" fill="#D5DDD8" />
          <rect x="1102" y="524" width="88" height="34" fill="#DDDAD0" />
          <rect x="910" y="562" width="132" height="42" fill="#D2DBD6" />
          <rect x="1056" y="566" width="124" height="46" fill="#CBE0D7" />
          <rect x="1194" y="550" width="92" height="38" fill="#DDDAD0" />
          <rect x="980" y="616" width="144" height="44" fill="#CAE0D6" />
          <rect x="1136" y="622" width="112" height="42" fill="#D2DBD6" />
        </g>

        {/* Kwanzite Mineral Veins Leading Down to Kwalanjani */}
        <path
          d="M1118 478 L1088 564 L1128 638 L1054 736 L1098 860"
          stroke="url(#batc-emerald-vein)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M1088 564 L962 642 L890 760 L824 880"
          stroke="#059669"
          strokeOpacity="0.52"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M1128 638 L1264 712 L1360 822"
          stroke="#059669"
          strokeOpacity="0.44"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Kwalanjani Crystal Sanctuary Nodes */}
        <polygon
          points="1054,714 1072,736 1054,758 1036,736"
          fill="#059669"
          fillOpacity="0.28"
          stroke="#047857"
          strokeWidth="1.4"
        />
        <polygon
          points="1128,622 1140,638 1128,654 1116,638"
          fill="#059669"
          fillOpacity="0.24"
          stroke="#047857"
          strokeWidth="1.2"
        />
        <circle
          cx="1054"
          cy="736"
          r="56"
          stroke="#047857"
          strokeOpacity="0.3"
          strokeDasharray="3 7"
        />
      </svg>
    </div>
  );
};

export const LocationPlateArtwork: React.FC<{ location: WorldLocation }> = ({
  location,
}) => {
  const id = location.id;

  const palette =
    id === "loc-underground"
      ? {
          bg: "radial-gradient(circle at 75% 70%, rgba(5, 150, 105, 0.14), transparent 55%), linear-gradient(160deg, #F5EFE7 0%, #E7EEEA 100%)",
          accent: "#047857",
          secondary: "#B45309",
          fillMuted: "#E5E2D9",
        }
      : id === "loc-surface"
      ? {
          bg: "radial-gradient(circle at 65% 24%, rgba(180, 130, 44, 0.18), transparent 52%), linear-gradient(160deg, #FBF8F1 0%, #ECE6DA 100%)",
          accent: "#92400E",
          secondary: "#B91C1C",
          fillMuted: "#EAE3D5",
        }
      : id === "loc-kwalanjani"
      ? {
          bg: "radial-gradient(circle at 50% 45%, rgba(5, 150, 105, 0.18), transparent 58%), radial-gradient(circle at 20% 80%, rgba(14, 116, 144, 0.12), transparent 50%), linear-gradient(160deg, #ECF5F1 0%, #E4ECEE 100%)",
          accent: "#047857",
          secondary: "#0E7490",
          fillMuted: "#DFECE7",
        }
      : {
          bg: "radial-gradient(circle at 50% 25%, rgba(146, 64, 14, 0.12), transparent 52%), linear-gradient(160deg, #F4F2ED 0%, #E6E8EB 100%)",
          accent: "#78350F",
          secondary: "#047857",
          fillMuted: "#E8E6E0",
        };

  return (
    <div
      className="relative h-full w-full overflow-hidden select-none"
      style={{ background: palette.bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 960 540"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
      >
        {/* Framing architectural grid */}
        <line
          x1="48"
          y1="44"
          x2="912"
          y2="44"
          stroke={palette.accent}
          strokeOpacity="0.22"
        />
        <line
          x1="48"
          y1="496"
          x2="912"
          y2="496"
          stroke={palette.accent}
          strokeOpacity="0.22"
        />

        {id === "loc-underground" && (
          <g>
            {/* Stacked shipping-container township mounds + Kwanzite veins */}
            <rect
              x="160"
              y="260"
              width="170"
              height="68"
              fill={palette.fillMuted}
              stroke={palette.secondary}
              strokeOpacity="0.55"
            />
            <rect
              x="350"
              y="224"
              width="210"
              height="74"
              fill="#DCE8E2"
              stroke={palette.accent}
              strokeOpacity="0.6"
            />
            <rect
              x="582"
              y="252"
              width="190"
              height="68"
              fill={palette.fillMuted}
              stroke={palette.secondary}
              strokeOpacity="0.5"
            />
            <rect
              x="240"
              y="162"
              width="155"
              height="54"
              fill="#E3EAE6"
              stroke={palette.accent}
              strokeOpacity="0.45"
            />
            <rect
              x="440"
              y="148"
              width="180"
              height="64"
              fill="#EFE7D6"
              stroke="#92400E"
              strokeOpacity="0.45"
            />
            <path
              d="M110 380 L310 350 L480 412 L680 342 L860 398"
              stroke={palette.accent}
              strokeWidth="2.4"
              strokeOpacity="0.75"
            />
            <path
              d="M480 412 L480 496"
              stroke={palette.accent}
              strokeWidth="2"
              strokeDasharray="4 6"
            />
            {/* Hilltop Tunnel Arch */}
            <path
              d="M415 390 A65 65 0 0 1 545 390"
              stroke="#92400E"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
          </g>
        )}

        {id === "loc-surface" && (
          <g>
            {/* Prosperity Council Towers & 17-Goal Halo */}
            <circle
              cx="480"
              cy="196"
              r="116"
              stroke={palette.accent}
              strokeOpacity="0.35"
              strokeDasharray="5 7"
            />
            <rect
              x="290"
              y="188"
              width="66"
              height="240"
              fill={palette.fillMuted}
              stroke={palette.accent}
              strokeOpacity="0.48"
            />
            <polygon
              points="436,96 524,132 524,428 436,428"
              fill="#DFD4BE"
              stroke={palette.accent}
              strokeOpacity="0.65"
            />
            <rect
              x="546"
              y="162"
              width="82"
              height="266"
              fill={palette.fillMuted}
              stroke={palette.accent}
              strokeOpacity="0.5"
            />
            <rect
              x="650"
              y="220"
              width="64"
              height="208"
              fill="#EFEAE0"
              stroke={palette.accent}
              strokeOpacity="0.35"
            />
            {/* C.I.A. Crimson Scanner Sweep */}
            <line
              x1="150"
              y1="342"
              x2="810"
              y2="342"
              stroke={palette.secondary}
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <circle cx="480" cy="342" r="5" fill={palette.secondary} />
          </g>
        )}

        {id === "loc-kwalanjani" && (
          <g>
            {/* Concentric Chronosphere & Crystal Obelisk */}
            <circle
              cx="480"
              cy="268"
              r="168"
              stroke={palette.accent}
              strokeOpacity="0.28"
            />
            <circle
              cx="480"
              cy="268"
              r="118"
              stroke={palette.secondary}
              strokeOpacity="0.42"
              strokeDasharray="4 6"
            />
            <circle
              cx="480"
              cy="268"
              r="68"
              stroke={palette.accent}
              strokeOpacity="0.65"
            />
            <polygon
              points="480,126 524,268 480,410 436,268"
              fill={palette.accent}
              fillOpacity="0.16"
              stroke={palette.accent}
              strokeWidth="1.8"
            />
            <polygon
              points="480,192 504,268 480,344 456,268"
              fill={palette.secondary}
              fillOpacity="0.22"
              stroke={palette.secondary}
              strokeWidth="1.2"
            />
            <line
              x1="210"
              y1="268"
              x2="750"
              y2="268"
              stroke={palette.accent}
              strokeOpacity="0.3"
            />
          </g>
        )}

        {id !== "loc-underground" &&
          id !== "loc-surface" &&
          id !== "loc-kwalanjani" && (
            <g>
              {/* Gothic Vault Arches & Bio-Ink Ge'ez Manuscript Vitrine */}
              <path
                d="M210 430 L210 210 Q300 108 390 210 L390 430"
                stroke={palette.accent}
                strokeOpacity="0.4"
                strokeWidth="1.6"
              />
              <path
                d="M390 430 L390 190 Q480 86 570 190 L570 430"
                stroke={palette.accent}
                strokeOpacity="0.62"
                strokeWidth="1.8"
              />
              <path
                d="M570 430 L570 210 Q660 108 750 210 L750 430"
                stroke={palette.accent}
                strokeOpacity="0.4"
                strokeWidth="1.6"
              />
              {/* Glowing Vitrine */}
              <rect
                x="432"
                y="246"
                width="96"
                height="128"
                fill="#E7EFEA"
                stroke={palette.secondary}
                strokeWidth="1.6"
              />
              <line
                x1="452"
                y1="280"
                x2="508"
                y2="280"
                stroke={palette.secondary}
                strokeOpacity="0.8"
              />
              <line
                x1="452"
                y1="302"
                x2="498"
                y2="302"
                stroke={palette.secondary}
                strokeOpacity="0.65"
              />
              <line
                x1="452"
                y1="324"
                x2="504"
                y2="324"
                stroke={palette.secondary}
                strokeOpacity="0.55"
              />
            </g>
          )}
      </svg>

      {/* Subtle architectural elevation stamp */}
      <div className="pointer-events-none absolute top-4 left-5 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-zinc-700 uppercase">
        <span>{location.coordinates}</span>
        <span aria-hidden="true">·</span>
        <span>{location.elevation}</span>
      </div>
    </div>
  );
};

interface CharacterPlateArtworkProps {
  character: CharacterSheet;
  theme?: "cinema" | "gallery";
  compact?: boolean;
  plateLabel?: string;
}

export const CharacterPlateArtwork: React.FC<CharacterPlateArtworkProps> = ({
  character,
  theme = "gallery",
  compact = false,
  plateLabel,
}) => {
  const c0 = character.palette[0]?.hex || "#A84A2D";
  const c1 = character.palette[1]?.hex || "#2E435A";
  const c2 = character.palette[2]?.hex || "#059669";
  const c3 = character.palette[3]?.hex || "#92400E";

  const isCinema = theme === "cinema";
  const initials = character.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  // Distinct geometric emblem per canonical character archetype
  const renderArchetypeMotif = () => {
    switch (character.id) {
      case "char-01": // Kamau — Kwanzite crystal & miner's chess crown
        return (
          <g>
            <polygon
              points="120,48 164,122 120,196 76,122"
              fill={c2}
              fillOpacity="0.16"
              stroke={c2}
              strokeWidth="1.6"
            />
            <polygon
              points="120,76 146,122 120,168 94,122"
              fill={c0}
              fillOpacity="0.3"
              stroke={c3}
              strokeWidth="1.2"
            />
            <line x1="120" y1="24" x2="120" y2="220" stroke={c2} strokeOpacity="0.35" strokeDasharray="3 5" />
          </g>
        );
      case "char-02": // Fina — Ahosi spear & diamond cipher
        return (
          <g>
            <line x1="56" y1="196" x2="184" y2="48" stroke={c2} strokeWidth="2" />
            <polygon points="184,48 168,54 178,66" fill={c2} />
            <polygon
              points="120,58 176,122 120,186 64,122"
              stroke={c1}
              strokeWidth="1.8"
              fill={c1}
              fillOpacity="0.16"
            />
            <circle cx="120" cy="122" r="24" stroke={c2} strokeWidth="1.2" strokeDasharray="3 4" />
          </g>
        );
      case "char-03": // Zulu — Nguni shield & twin foundry chevron
        return (
          <g>
            <path
              d="M120 44 C158 68 166 112 166 122 C166 132 158 176 120 200 C82 176 74 132 74 122 C74 112 82 68 120 44 Z"
              fill={c0}
              fillOpacity="0.24"
              stroke={c1}
              strokeWidth="1.8"
            />
            <line x1="120" y1="36" x2="120" y2="208" stroke={c1} strokeWidth="2" />
            <path d="M96 102 L120 82 L144 102" stroke={c3} strokeWidth="1.5" />
            <path d="M96 144 L120 164 L144 144" stroke={c3} strokeWidth="1.5" />
          </g>
        );
      case "char-04": // Bytez — Bee Clan hexagon drone & signal orbit
        return (
          <g>
            <polygon
              points="120,54 176,86 176,154 120,186 64,154 64,86"
              fill={c0}
              fillOpacity="0.18"
              stroke={c0}
              strokeWidth="1.8"
            />
            <polygon
              points="120,82 152,100 152,140 120,158 88,140 88,100"
              stroke={c1}
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />
            <circle cx="120" cy="120" r="14" fill={c1} fillOpacity="0.35" stroke={c1} />
          </g>
        );
      case "char-05": // Princess Zaida — Dual-world conduction crown
        return (
          <g>
            <circle cx="120" cy="122" r="68" stroke={c1} strokeOpacity="0.5" strokeWidth="1.4" />
            <circle cx="120" cy="122" r="46" stroke={c2} strokeWidth="1.6" strokeDasharray="5 5" />
            <path d="M74 132 L98 84 L120 112 L142 84 L166 132 Z" fill={c0} fillOpacity="0.28" stroke={c1} strokeWidth="1.5" />
          </g>
        );
      case "char-06": // Nommo — Dogon Sirius astrolabe & diving helm
        return (
          <g>
            <circle cx="120" cy="122" r="66" fill={c2} fillOpacity="0.18" stroke={c1} strokeWidth="1.8" />
            <circle cx="120" cy="122" r="36" stroke={c1} strokeWidth="1.4" />
            <line x1="54" y1="122" x2="186" y2="122" stroke={c1} strokeOpacity="0.55" />
            <line x1="120" y1="56" x2="120" y2="188" stroke={c1} strokeOpacity="0.55" />
            <circle cx="164" cy="76" r="6" fill={c1} fillOpacity="0.7" />
            <circle cx="76" cy="166" r="4" fill={c3} fillOpacity="0.7" />
          </g>
        );
      case "char-07": // Sana — Golden lyre antennae & acoustic rings
        return (
          <g>
            <circle cx="120" cy="122" r="72" stroke={c3} strokeOpacity="0.28" strokeDasharray="3 6" />
            <circle cx="120" cy="122" r="52" stroke={c0} strokeOpacity="0.5" />
            <path d="M88 72 C72 110 86 164 120 176 C154 164 168 110 152 72" stroke={c0} strokeWidth="2.2" />
            <line x1="106" y1="84" x2="106" y2="164" stroke={c3} strokeWidth="1.2" />
            <line x1="120" y1="78" x2="120" y2="172" stroke={c0} strokeWidth="1.4" />
            <line x1="134" y1="84" x2="134" y2="164" stroke={c3} strokeWidth="1.2" />
          </g>
        );
      case "char-08": // Priest Makorokoro — Cathedral arch & golden Kwanzite staff
        return (
          <g>
            <path d="M72 194 L72 112 Q120 44 168 112 L168 194" fill={c0} fillOpacity="0.24" stroke={c2} strokeWidth="1.6" />
            <line x1="120" y1="48" x2="120" y2="202" stroke={c2} strokeWidth="2.2" />
            <polygon points="120,58 134,76 120,94 106,76" fill={c2} fillOpacity="0.35" stroke={c2} />
          </g>
        );
      case "char-09": // Piet Kruger — Bronze locust chevron & crimson visor
        return (
          <g>
            <polygon
              points="120,46 178,86 162,188 120,206 78,188 62,86"
              fill={c0}
              fillOpacity="0.22"
              stroke={c0}
              strokeWidth="1.8"
            />
            <rect x="74" y="106" width="92" height="14" rx="2" fill={c1} fillOpacity="0.88" />
            <path d="M86 150 L120 170 L154 150" stroke={c3} strokeWidth="1.6" />
          </g>
        );
      case "char-10": // Tunji — Pirate Radio vinyl disc & frequency arcs
        return (
          <g>
            <circle cx="120" cy="122" r="64" fill={c2} fillOpacity="0.35" stroke={c1} strokeWidth="1.8" />
            <circle cx="120" cy="122" r="42" stroke={c0} strokeOpacity="0.65" strokeWidth="1.4" />
            <circle cx="120" cy="122" r="18" fill={c0} fillOpacity="0.55" stroke={c1} />
            <path d="M46 92 A82 82 0 0 0 46 152" stroke={c3} strokeWidth="1.6" />
            <path d="M194 92 A82 82 0 0 1 194 152" stroke={c3} strokeWidth="1.6" />
          </g>
        );
      default: // Abodam & custom characters — Chalk tunnel map & prophetic eye
        return (
          <g>
            <circle cx="120" cy="122" r="64" stroke={c2} strokeOpacity="0.35" strokeDasharray="4 6" />
            <path d="M58 122 Q120 68 182 122 Q120 176 58 122 Z" fill={c1} fillOpacity="0.16" stroke={c1} strokeWidth="1.8" />
            <circle cx="120" cy="122" r="18" fill={c1} fillOpacity="0.4" stroke={c2} strokeWidth="1.4" />
            <line x1="120" y1="42" x2="120" y2="202" stroke={c2} strokeOpacity="0.25" />
          </g>
        );
    }
  };

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden select-none ${
        compact ? "p-4" : "p-6"
      } ${isCinema ? "bg-[#111115] text-[#F4F3EE]" : "bg-[#F2F1EC] text-zinc-900"}`}
      style={{
        backgroundImage: isCinema
          ? `radial-gradient(circle at 80% 18%, ${c0}33 0%, transparent 56%), radial-gradient(circle at 20% 84%, ${c2}28 0%, transparent 54%)`
          : `radial-gradient(circle at 82% 16%, ${c0}24 0%, transparent 54%), radial-gradient(circle at 18% 86%, ${c2}1E 0%, transparent 50%)`,
      }}
    >
      {/* Top Dossier Code */}
      <div
        className={`flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase ${
          isCinema ? "text-zinc-400" : "text-zinc-500"
        }`}
      >
        <span>BATC · {formatIndex(character.index)}</span>
        <span>{plateLabel || (isCinema ? "CAST PLATE" : "MODEL SHEET")}</span>
      </div>

      {/* Central Archetype Crest */}
      <div className="relative my-auto flex flex-col items-center justify-center py-2">
        <svg
          viewBox="0 0 240 240"
          className={compact ? "h-36 w-36" : "h-44 w-44"}
          fill="none"
          aria-hidden="true"
        >
          {renderArchetypeMotif()}
          <text
            x="120"
            y="129"
            textAnchor="middle"
            className="font-display"
            fill={isCinema ? "#F4F3EE" : "#18181B"}
            fontSize="24"
            fontWeight="500"
            letterSpacing="0.06em"
          >
            {initials}
          </text>
        </svg>

        {!compact && (
          <div className="mt-1 text-center">
            <p
              className={`font-display text-lg font-medium ${
                isCinema ? "text-[#F8F7F3]" : "text-zinc-900"
              }`}
            >
              {character.name}
            </p>
            <p
              className={`mt-0.5 text-xs ${
                isCinema ? "text-[#D4C5A1]" : "text-zinc-500"
              }`}
            >
              {character.epithet}
            </p>
          </div>
        )}
      </div>

      {/* Bottom 5-Color Production Swatch Bar */}
      <div className="flex flex-col gap-2">
        {compact && (
          <div className="flex items-baseline justify-between gap-2">
            <span
              className={`truncate font-display text-sm font-medium ${
                isCinema ? "text-[#F4F3EE]" : "text-zinc-800"
              }`}
            >
              {character.epithet}
            </span>
          </div>
        )}
        <div className="flex items-center gap-1">
          {character.palette.slice(0, 5).map((sw) => (
            <span
              key={sw.id}
              className="h-1.5 flex-1 rounded-xs"
              style={{ backgroundColor: sw.hex }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

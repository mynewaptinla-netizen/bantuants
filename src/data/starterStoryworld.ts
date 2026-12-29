import { StoryworldBible } from "../types/storyworld";

export const STORYWORLD_STORAGE_KEY = "batc_storyworld_bible_v2";

export const STARTER_STORYWORLD: StoryworldBible = {
  title: "Bantu Ants Travel Club",
  subtitle: "The Kwanzite Chronicles",
  tagline: "Memory is power. Unity is the revolution.",
  billingLine: "",
  creatorCredit: "Created & Written by Seth Amoako-Kena",
  genre: "Afrofuturist Political Satire · Heist Adventure",
  format: "2D / 3D Hybrid Animated Series · Season 1",
  aspectRatio: "2.39:1 ANAMORPHIC",
  runtimeEstimate: "6–10 EPISODES · 28 MIN",
  settingName: "The Dual Kingdom · 2088",
  heroImageUrl: null,
  heroCaption:
    "2088 — Beneath the gilded towers of the Prosperity Council, the Bantu Ants mine glowing Kwanzite veins in the subterranean Burrows while searching for the lost city of Kwalanjani.",
  logline:
    "In the year 2088, inside a dual-world African empire where memory itself is mined as a resource, a quiet underground miner haunted by visions of a lost Queen leads a crew of outcasts to recover stolen history, expose a gilded tribute conspiracy, and find the mythical city of Kwalanjani.",
  synopsis:
    "Across the Dual Kingdom, power runs vertically. Above ground, the Prosperity Council presides over gleaming glass cathedrals built on seventeen lofty 'goals' and funded by subterranean quotas. Below ground, in stacked shipping-container mounds and glowing Kwanzite tunnels, the Bantu Ants toil to power a surface world that erased their past.\n\nWhen Kamau—a chess-playing miner raised between worlds—begins receiving vivid visions of a forgotten Queen speaking ancient Yoruba parables, his routine cracks open. Joined by Fina, a wing-clipped royal raised among the Ahosi warriors; Zulu, a razor-witted descendant of fallen kings; Bytez, a twelve-year-old drone prodigy; and Sana, whose voice can shatter surveillance glass, the crew follows a trail from a daring 1868 Magdala archive heist to the hidden truth behind the four-year Princess Tribute Ceremony. What begins as a myth becomes a mirror—and grows into a movement.",
  directorStatement:
    "Bantu Ants Travel Club blends the painterly visual scale of Arcane with the sharp cultural satire of The Boondocks and the political allegory of Animal Farm. Rooted in the literary conscience of Chinua Achebe, Ngũgĩ wa Thiong'o, Ama Ata Aidoo, and Frantz Fanon—and soundtracked by Afrobeat, jazz, and synth-kwaito—the series asks a simple question: what happens when the workers who carry a kingdom finally remember who built it?",
  acts: [
    {
      id: "act-1",
      numeral: "ACT I",
      title: "The Magdala Cipher & The Miner's Dream",
      setting: "The Burrows · Windsor Vaults · Radio Kwalanjani",
      summary:
        "During a midnight mining shift, Kamau experiences a blinding Kwanzite resonance—an ancestral vision of a Lost Queen pointing toward Kwalanjani. Meanwhile, across the Atlantic and inside Europe's cold Gothic vaults, a daring split-team heist targets the stolen 1868 Magdala treasures and Prince Alemayehu's bio-ink Ge'ez letter. On illegal pirate frequency 88.4, Tunji broadcasts biting satire that wakes up the township.",
      stakes:
        "If the bio-ink Ge'ez cipher falls back into Surface hands, the last verifiable coordinates to Kwalanjani vanish for another generation.",
      featuredCharacterIds: ["char-01", "char-02", "char-03", "char-10"],
    },
    {
      id: "act-2",
      numeral: "ACT II",
      title: "The Divide & The Tribute Flight",
      setting: "The Surface Heights · Square of 17 Goals · Bytez's Shack Base",
      summary:
        "The Prosperity Council announces the quadrennial Princess Tribute Ceremony—celebrated publicly as a cultural exchange, whispered underground as a gilded erasure. Princess Zaida, raised atop the Heights yet carrying rare hybrid Kwanzite resonance, realizes she is the centerpiece of the ritual. As C.I.A. pheromone-scanners close in and Commander Piet Kruger tightens Surface lockdown, Bytez's scrap bee-drones and Sana's sonic resonance open a narrow corridor between worlds.",
      stakes:
        "Rescuing Zaida forces Kamau's crew into open defiance against High Seer Makorokoro's doctrine and threatens to ignite civil war across the mines.",
      featuredCharacterIds: ["char-05", "char-04", "char-07", "char-09"],
    },
    {
      id: "act-3",
      numeral: "ACT III",
      title: "The Road to Kwalanjani",
      setting: "The Deep Veins · The Bee Clan Sanctuary · Kwalanjani Gate",
      summary:
        "Guided by Nommo's Dogon star-maps and the fractured prophecies of Abodam, the seven awakened pillars converge beneath the deepest Kwanzite fault line. With the Bee Clan's ancient neutrality tested and Makorokoro unleashing the full weight of the Council, the crew must choose between burying the past for safety or opening Kwalanjani's Chronosphere—awakening the Iconic Spirits of African memory across the continent.",
      stakes:
        "Opening the Heart of Kwanzite will either liberate the Bantu Ants' erased history or shatter the fragile equilibrium holding both worlds upright.",
      featuredCharacterIds: ["char-01", "char-06", "char-08", "char-11"],
    },
  ],
  locations: [
    {
      id: "loc-underground",
      name: "The Underground (The Burrows)",
      district: "Soweto-Cyberpunk Township · Sub-Strata 04",
      elevation: "-140m Subterranean",
      coordinates: "26°14'S 27°51'E",
      imageUrl: null,
      caption:
        "Stacked shipping-container mounds engineered like natural termite vents, lit by glowing Ge'ez neon and raw emerald Kwanzite seams.",
      description:
        "Home to the working-class Bantu Ants. Built from repurposed shipping containers arranged in towering biomimetic spires for passive airflow, the Burrows hum with pirate radio static, brass Afrobeat percussion, chalk graffiti murals, and the rhythmic strike of pickaxes echoing from the deep Kwanzite shafts. At its rim sits the Hilltop Tunnel—where miners watch the blood-red surface sunset they are forbidden to walk beneath.",
      atmosphericNote:
        "Emerald mineral luminescence against warm copper dust, denim indigo, and hand-painted corrugated steel.",
      residentCharacterIds: ["char-01", "char-03", "char-04", "char-07", "char-10", "char-11"],
    },
    {
      id: "loc-surface",
      name: "The Surface World (The Heights)",
      district: "Prosperity Council Sector · Square of 17 Goals",
      elevation: "+210m Aloft",
      coordinates: "26°11'S 28°02'E",
      imageUrl: null,
      caption:
        "Gleaming white-marble and gold corporate cathedrals powered by underground Kwanzite quotas and patrolled by Surface Enforcers.",
      description:
        "A vertical metropolis of cantilevered glass towers, manicured sky-gardens, and ceremonial plazas dedicated to the Prosperity Council's 17 Development Goals. Everything here is pristine, climate-controlled, and surveilled by C.I.A. Sting-Bug drones scanning pheromone trails. Behind diplomatic banquets and gilded sermons, the Heights relies completely on the quiet extraction of the Burrows below.",
      atmosphericNote:
        "Sterile ivory limestone, brushed champagne gold, high-altitude glare, and crimson scanner beams.",
      residentCharacterIds: ["char-05", "char-08", "char-09"],
    },
    {
      id: "loc-kwalanjani",
      name: "Kwalanjani — The Lost City",
      district: "The Memory Basin · Uncharted Deep",
      elevation: "-620m Ancestral Vault",
      coordinates: "UNMAPPED · SIRIUS ALIGNMENT",
      imageUrl: null,
      caption:
        "The mythical cradle of Bantu civilization—'the city that remembers itself'—carved from living emerald crystal and red sandstone.",
      description:
        "Dismissed by Surface historians as miners' folklore, Kwalanjani is a colossal subterranean sanctuary where architecture, star-navigation, and living Kwanzite memory converge. Its grand halls house the Chronosphere and the Ancestral Echo Chambers, where the voices of Nkrumah, Mansa Musa, Achebe, Baldwin, and Marley resonate whenever true Conduction is achieved.",
      atmosphericNote:
        "Cathedral shafts of refracted emerald light, suspended star-water droplets, and ancient Ge'ez monoliths.",
      residentCharacterIds: ["char-06", "char-01", "char-02"],
    },
    {
      id: "loc-windsor",
      name: "The Imperial Vaults & London Museum",
      district: "Overseas Archive · Magdala Collection",
      elevation: "+34m Northern Tier",
      coordinates: "51°29'N 0°36'W",
      imageUrl: null,
      caption:
        "Frost-rimmed Gothic stonework and laser-swept glass domes housing the looted 1868 Magdala regalia and Prince Alemayehu's letter.",
      description:
        "Where the Bantu Ants Travel Club takes its mission global. Beneath ornate Victorian galleries and cold limestone crypts rest sacred Ethiopian Tabots, the Gold Crown of Gondar, and a single folded manuscript written in bio-reactive Ge'ez ink. For Kamau's team, every heist abroad is not theft—it is repatriation.",
      atmosphericNote:
        "Slate rain, sodium museum spotlights, velvet vitrines, and emerald cipher-glow piercing cold stone.",
      residentCharacterIds: ["char-01", "char-02", "char-03", "char-04"],
    },
  ],
  pillars: [
    {
      id: "pil-1",
      number: "01",
      title: "Kwanzite & The Conduction",
      body: "Kwanzite is not a hidden treasure—the Bantu Ants mine it every grueling shift. To the Surface elites, it is raw fuel powering their skyline. To the awakened, Kwanzite is crystallized ancestral memory. Only those carrying true spiritual resonance—'The Conduction'—can unlock its visions rather than merely burn it.",
    },
    {
      id: "pil-2",
      number: "02",
      title: "The Dual Kingdom & The 17 Goals",
      body: "The Prosperity Council governs through polite bureaucracy: seventeen polished 'Goals' printed on gilded banners that mask quota extraction and the quadrennial Princess Tribute Ceremony. Like Piltover and Zaun, the Surface thrives only so long as the Underground forgets its own leverage.",
    },
    {
      id: "pil-3",
      number: "03",
      title: "The Bee Clan & Ancient Treaty",
      body: "Long before the Council's towers rose, the Bantu Ants forged a sacred neutrality treaty with the Bee Clan—cosmic artisans and keepers of the Sweet Resource. Their slow, uncorrupted craft stands as a living allegory for food sovereignty and cultural dignity against synthetic Surface dilution.",
    },
    {
      id: "pil-4",
      number: "04",
      title: "The C.I.A. & Radio Kwalanjani",
      body: "The Central Intelligence of Ants polices dissent with Sting-Bug drones and pheromone-tapping towers. Countering them is Ant-Net and Tunji's illegal pirate station, Radio Kwalanjani—weaponizing humor, Afrobeat, and banned history to keep the underground imagination ungovernable.",
    },
  ],
  episodes: [
    {
      id: "ep-01",
      number: "01",
      title: "The Magdala Cipher",
      subtitle: "Pilot · Split-Team Heist & The First Vision",
      logline:
        "A high-stakes repatriation mission across Windsor's vaults intersects with Kamau's haunting underground vision of a Lost Queen—revealing Prince Alemayehu's glowing Ge'ez cipher.",
      theme: "Stolen Memory & Repatriation",
    },
    {
      id: "ep-02",
      number: "02",
      title: "2000 Blacks Below",
      subtitle: "The Dual Kingdom · Quota Day in the Burrows",
      logline:
        "As the Prosperity Council unveils its latest Square of 17 Goals monument, Tunji hijacks the Surface feed while Bytez's rogue bee-drone accidentally exposes a C.I.A. pheromone trap.",
      theme: "Satire, Labor & Illusion",
    },
    {
      id: "ep-03",
      number: "03",
      title: "Wings Clipped in Shadow",
      subtitle: "Fina's Origin · The Ahosi Oath",
      logline:
        "Fina decodes the first stanza of the Magdala manuscript, uncovering the sacrifice Kamau's mother made to smuggle a prophetic royal infant out of the Heights.",
      theme: "Lineage & Chosen Courage",
    },
    {
      id: "ep-04",
      number: "04",
      title: "The Song of the Pit Caller",
      subtitle: "Sana's Awakening · Sonic Sabotage",
      logline:
        "Deep in Shaft Nine, fourteen-year-old Pit Caller Sana discovers her vocal harmonics can bend raw Kwanzite light and blind Enforcer optics during a brutal mining crackdown.",
      theme: "Voice as Liberation",
    },
    {
      id: "ep-05",
      number: "05",
      title: "The Gilded Tribute",
      subtitle: "Princess Zaida · Commander Kruger's Dilemma",
      logline:
        "On the eve of the four-year Tribute Ceremony, Princess Zaida confronts High Seer Makorokoro's silence while Commander Piet Kruger faces an impossible choice between order and conscience.",
      theme: "Hybridity & Moral Reckoning",
    },
    {
      id: "ep-06",
      number: "06",
      title: "Siyalethu (The Gate Opens)",
      subtitle: "Season 1 Finale · Arrival at Kwalanjani",
      logline:
        "Guided by Nommo's Sirius star-map and Abodam's final riddle, the reunited crew breaches the threshold of Kwalanjani—awakening the first Ancestral Echoes as both worlds collide.",
      theme: "Unity & Awakening",
    },
  ],
  iconicSpirits: [
    {
      id: "spirit-nkrumah",
      name: "Kwame Nkrumah",
      spiritTitle: "Nkrumah Ant · Visionary of Unity",
      era: "1909–1972 · Pan-African Architect",
      domain: "Continental Sovereignty",
      summary:
        "Appears within the Chronosphere as a figure woven from golden starlight and kente geometry, challenging Kamau to build unity that outlives any single leader.",
      quote: "We face neither East nor West; we face forward.",
    },
    {
      id: "spirit-musa",
      name: "Mansa Musa",
      spiritTitle: "Mansa Musa Ant · Keeper of Abundance",
      era: "c. 1280–1337 · Empire of Mali",
      domain: "Generous Prosperity",
      summary:
        "A serene sovereign of Timbuktu manuscripts and warm ochre gold who reframes wealth not as hoarding, but as knowledge shared freely across generations.",
      quote: "Gold weighs nothing beside a library that outlives empires.",
    },
    {
      id: "spirit-achebe",
      name: "Chinua Achebe",
      spiritTitle: "Achebe Ant · Guardian of Moral Truth",
      era: "1930–2013 · Storyteller & Conscience",
      domain: "Narrative Sovereignty",
      summary:
        "Speaks in dry, incisive proverbs inside the Memory Archives, reminding Fina and Tunji why the lions must finally tell their own history.",
      quote: "Until the lions have their own historians, the tale of the hunt will glorify the hunter.",
    },
    {
      id: "spirit-baldwin",
      name: "James Baldwin",
      spiritTitle: "Baldwin Ant · Voice Between Worlds",
      era: "1924–1987 · Witness & Essayist",
      domain: "Moral Clarity",
      summary:
        "A luminous guide for Princess Zaida and anyone caught between Surface luxury and Underground truth—speaking with fearless tenderness and razor precision.",
      quote: "Not everything that is faced can be changed, but nothing can be changed until it is faced.",
    },
    {
      id: "spirit-marley",
      name: "Bob Marley",
      spiritTitle: "Marley Ant · Prophet of Rhythm & Revolution",
      era: "1945–1981 · Sonic Liberator",
      domain: "Frequency & Freedom",
      summary:
        "Resonates through Sana's harmonic frequencies and the underground sound systems—proving that rhythm reaches places armies can never police.",
      quote: "Emancipate yourselves from mental slavery; none but ourselves can free our minds.",
    },
  ],
  factions: [
    {
      id: "fac-batc",
      name: "Bantu Ants Travel Club",
      realm: "The Underground · Global Missions",
      stance: "Reclamation & Awakening",
      description:
        "An underground brotherhood and sisterhood of miners, linguists, coders, and artists reclaiming stolen African artifacts and charting the path to Kwalanjani.",
    },
    {
      id: "fac-council",
      name: "The Prosperity Council",
      realm: "The Surface Heights",
      stance: "Managed Order & Extraction",
      description:
        "Technocratic governing body ruling beneath the banner of 17 glossy Development Goals—maintaining Surface luxury through mining quotas and diplomatic pageantry.",
    },
    {
      id: "fac-enforcers",
      name: "The Iron Enforcers & C.I.A.",
      realm: "Surface Perimeter & Patrol Grids",
      stance: "Surveillance & Containment",
      description:
        "Armored Surface security units and the Central Intelligence of Ants—deploying bronze exo-suits, pheromone trackers, and Sting-Bug drones to police movement between tiers.",
    },
    {
      id: "fac-bee",
      name: "The Bee Clan",
      realm: "The Amber Sanctuaries",
      stance: "Sacred Neutrality",
      description:
        "Ancient neutral artisans and protectors of the Sweet Resource—revered by Bytez and the underground elders for preserving slow craft and uncorrupted ecological wisdom.",
    },
  ],
  productionPhases: [
    {
      id: "phase-1",
      phase: "Phase 01 · Development",
      window: "Active Now",
      status: "In Progress",
      milestones: [
        "Series Bible, Dual-World Architecture & 11-Character Roster Locked",
        "Pilot Script ('The Magdala Cipher') & Season 1 6-Episode Arc Complete",
        "Early Development Supported by a City of Santa Monica Microgrant",
      ],
    },
    {
      id: "phase-2",
      phase: "Phase 02 · Pre-Production & Pilot",
      window: "2025 – 2026",
      status: "Upcoming",
      milestones: [
        "2D / 3D Hybrid Visual Development, Turnarounds & Lookbook Reel",
        "Voice Casting & Afrobeat / Synth-Kwaito Original Score Sessions",
        "Community Screenings & Cultural Pop-Up Activations (April–May 2026)",
      ],
    },
    {
      id: "phase-3",
      phase: "Phase 03 · Launch & Movement",
      window: "2026 & Beyond",
      status: "Roadmap",
      milestones: [
        "Animated Pilot Premiere & Festival Circuit Showcase",
        "Official BATC Denim Overalls Capsule & Limited Visual Compendium",
        "Non-Extractive Heritage Travel Experiences & Global Community Club",
      ],
    },
  ],
  movementPillars: [
    {
      id: "mov-1",
      number: "01",
      title: "Cinema-Grade Afrofuturist Animation",
      description:
        "Original storytelling that treats African history, philosophy, and comedy with feature-film craft—never flattening complexity into stereotype.",
    },
    {
      id: "mov-2",
      number: "02",
      title: "Wearable Workwear & Street Culture",
      description:
        "Inspired by Kamau's canon denim mining overalls and Bytez's bee-patch tailoring—functional heritage garments crafted to honor labor and creativity.",
    },
    {
      id: "mov-3",
      number: "03",
      title: "Non-Extractive Cultural Travel",
      description:
        "Turning the 'Travel Club' name into real-world journeys connecting the diaspora with living African cities, archives, artisans, and music scenes.",
    },
    {
      id: "mov-4",
      number: "04",
      title: "Community-Built Ownership",
      description:
        "Growing from Santa Monica screenings and underground listening rooms into an independent cultural ecosystem owned by its creators and audience.",
    },
  ],
  pilotTeaser: {
    heading: "PILOT COLD OPEN — EXCERPT",
    settingNote:
      "EXT. THE BURROWS / HILLTOP TUNNEL — DUSK (2088). Stacked shipping containers glow emerald against a blood-red surface horizon.",
    soundtrackCue:
      "Opening Needle Drop: Fela Kuti & Roy Ayers — '2000 Blacks Got to Be Free' (fading under vinyl crackle)",
    beats: [
      {
        speaker: "TUNJI (OVER RADIO KWALANJANI 88.4)",
        direction: "warm baritone cutting through static",
        text: "Good evening to the miners of Shaft Four, the dreamers in the shipping stacks, and the three C.I.A. Sting-Bugs currently tapping my antenna. Today the Prosperity Council unveiled Goal Number Fourteen: 'Sustainable Optimism.' Translation? Quota goes up twelve percent by Tuesday.",
      },
      {
        speaker: "KAMAU",
        direction: "moving a carved wooden knight on his oil-crate chessboard, eyes catching a pulse of emerald light in his Kwanzite bracer",
        text: "They think we dig down here for fuel. They never ask why the stone hums back when you hold it quiet.",
      },
      {
        speaker: "FINA",
        direction: "unrolling a translucent linen rubbing of Prince Alemayehu's 1868 Ge'ez letter—the ink blooms luminous green",
        text: "Because fuel burns out, Kamau. Memory waits. And tonight, Windsor's vault opens for the first time in a century.",
      },
      {
        speaker: "ZULU",
        direction: "resting a scarred industrial wrench across his shoulder with a half-smile",
        text: "Relax. We're not stealing anything. We're just returning luggage that missed its connecting flight in 1868.",
      },
      {
        speaker: "KAMAU",
        direction: "standing, pulling up his denim straps as the distant towers of the Surface gleam above the ridge",
        text: "Siyalethu. It is ours.",
      },
    ],
  },
};

export function loadStoryworld(): StoryworldBible {
  try {
    const raw = localStorage.getItem(STORYWORLD_STORAGE_KEY);
    if (!raw) return STARTER_STORYWORLD;
    const parsed = JSON.parse(raw) as Partial<StoryworldBible>;
    if (!parsed || !parsed.title) return STARTER_STORYWORLD;
    return {
      ...STARTER_STORYWORLD,
      ...parsed,
      billingLine:
        parsed.billingLine ===
        "AN ORIGINAL AFROFUTURIST ANIMATED SERIES · CREATED BY SETH AMOAKO-KENA"
          ? ""
          : parsed.billingLine ?? "",
      acts:
        Array.isArray(parsed.acts) && parsed.acts.length > 0
          ? parsed.acts
          : STARTER_STORYWORLD.acts,
      locations:
        Array.isArray(parsed.locations) && parsed.locations.length > 0
          ? parsed.locations
          : STARTER_STORYWORLD.locations,
      pillars:
        Array.isArray(parsed.pillars) && parsed.pillars.length > 0
          ? parsed.pillars
          : STARTER_STORYWORLD.pillars,
      episodes:
        Array.isArray(parsed.episodes) && parsed.episodes.length > 0
          ? parsed.episodes
          : STARTER_STORYWORLD.episodes,
      iconicSpirits:
        Array.isArray(parsed.iconicSpirits) && parsed.iconicSpirits.length > 0
          ? parsed.iconicSpirits
          : STARTER_STORYWORLD.iconicSpirits,
      factions:
        Array.isArray(parsed.factions) && parsed.factions.length > 0
          ? parsed.factions
          : STARTER_STORYWORLD.factions,
      productionPhases:
        Array.isArray(parsed.productionPhases) &&
        parsed.productionPhases.length > 0
          ? parsed.productionPhases
          : STARTER_STORYWORLD.productionPhases,
      movementPillars:
        Array.isArray(parsed.movementPillars) &&
        parsed.movementPillars.length > 0
          ? parsed.movementPillars
          : STARTER_STORYWORLD.movementPillars,
      pilotTeaser: parsed.pilotTeaser || STARTER_STORYWORLD.pilotTeaser,
    };
  } catch {
    return STARTER_STORYWORLD;
  }
}

export function saveStoryworld(bible: StoryworldBible): boolean {
  try {
    localStorage.setItem(STORYWORLD_STORAGE_KEY, JSON.stringify(bible));
    return true;
  } catch (err) {
    console.warn("Unable to persist storyworld bible:", err);
    return false;
  }
}

export function resetStoryworld(): StoryworldBible {
  saveStoryworld(STARTER_STORYWORLD);
  return STARTER_STORYWORLD;
}

import { CharacterSheet, DEFAULT_TRAIT_AXES } from "../types/character";
import kamauImg from "../assets/images/kamau_matched_bg_1798598266642.jpg";
import nommoImg from "../assets/images/nommo_matched_bg_1798598267774.jpg";
import sanaImg from "../assets/images/sana_matched_bg_1798598271557.jpg";
import bishopImg from "../assets/images/bishop_matched_bg_1798598268509.jpg";

const NOW = "2026-12-03T12:00:00.000Z";

export const STARTER_CAST: CharacterSheet[] = [
  {
    id: "char-01",
    index: 1,
    name: "Kamau",
    epithet: "The Miner",
    role: "Reluctant Leader & Relic Scout · Pillar 1: The Soul",
    stage: "locked",
    revisionCount: 4,
    updatedAt: NOW,
    logline:
      "A quiet underground miner who plays every heist three moves ahead. Haunted by visions of a lost city, his rare instinct for ancestral memory makes him the only man able to find Kwalanjani—and the reluctant leader the rebellion needs.",
    rawDraftNotes:
      "Kamau is our anchor. Mid-20s Bantu Ant with copper-red exoskeleton. Wears canon denim mining overalls (rolled cuffs), beige tee, brown bandana, Kwanzite bracer, pickaxe & worn satchel. Father became a Prosperity Council politician; mother was executed for hiding baby Fina. Plays chess with a philosophical AI companion. Catchphrase: 'Siyalethu.' ('It is ours.') Reluctant revolutionary who grows into a unifying strategist.",
    draftImageUrl: null,
    finalImageUrl: kamauImg,
    vitals: {
      age: "26",
      heightCm: 185,
      build: "Lean, sinewy miner's frame",
      pronouns: "He / Him",
      origin: "The Burrows · Kwanzite Shaft 04",
    },
    palette: [
      { id: "sw-k1", label: "Copper Exoskeleton", hex: "#A84A2D" },
      { id: "sw-k2", label: "Miner Denim", hex: "#2E435A" },
      { id: "sw-k3", label: "Kwanzite Pulse", hex: "#38E39F" },
      { id: "sw-k4", label: "Earth Bandana", hex: "#6B4423" },
      { id: "sw-k5", label: "Raw Linen Tee", hex: "#D9CEB8" },
    ],
    visuals: {
      silhouetteAnchor:
        "Classic cuffed indigo denim mining overalls over a weathered beige tee, brown neck bandana, asymmetric leather relic satchel, and a glowing emerald Kwanzite resonance bracer on his left forearm.",
      postureAndMovement:
        "Calm, economical, low center of gravity. Moves like someone who has spent a decade reading unstable tunnel ceilings and three moves ahead on a chessboard.",
      distinguishingMarks:
        "Fine pale mineral dust embedded along his copper mandibles and knuckles; a hairline crack across his left shoulder plate that faintly reflects green light near raw Kwanzite.",
      signatureProps: [
        "Canon indigo denim mining overalls with reinforced brass buckles",
        "Emerald Kwanzite resonance bracer",
        "Balanced iron mining pickaxe & worn leather relic satchel",
        "Pocket wooden chess set shared with his philosophical AI",
      ],
    },
    psychology: {
      coreDesire:
        "To uncover the erased truth of Kwalanjani and honor his mother's sacrifice without turning his people into martyrs.",
      deepFlaw:
        "Carries quiet survivor's guilt and hesitates to claim authority until circumstances force him to move.",
      secretOrWound:
        "His own father crossed over to serve the Prosperity Council while his mother paid with her life to hide baby Fina from Surface hunters.",
      traitAxes: [
        { id: "axis-1", leftLabel: "Guarded", rightLabel: "Open", value: 3 },
        { id: "axis-2", leftLabel: "Methodical", rightLabel: "Impulsive", value: 2 },
        { id: "axis-3", leftLabel: "Pragmatic", rightLabel: "Idealistic", value: 6 },
        { id: "axis-4", leftLabel: "Measured", rightLabel: "Volatile", value: 2 },
      ],
    },
    narrative: {
      backstorySummary:
        "Born into the divide between loyalty and ambition, Kamau watched his father ascend into Prosperity Council bureaucracy while he remained in the Burrows mining Kwanzite. Raised on whispered parables and late-night chess matches, he learned to observe everything and trust slowly.",
      turningPoint:
        "A direct Kwanzite vision of the Lost Queen speaking Yoruba parables aligns with Prince Alemayehu's 1868 Ge'ez cipher—confirming Kwalanjani is real.",
      arcTrajectory:
        "Evolves from a cautious tunnel survivor trying to keep his head down into the steady moral compass who unites the Bantu Ants Travel Club.",
    },
    voice: {
      cadence:
        "Unrushed, observant, grounded in dry warmth and chess-like understatement. Never raises his voice unless the room stops listening.",
      dialogueLines: [
        "Siyalethu. It is ours.",
        "They call it fuel because if they called it memory, they'd have to give it back.",
        "Don't play the piece in front of you—play the board they don't know we're standing on.",
      ],
    },
    relationships: [
      {
        id: "rel-k-1",
        targetId: "char-02",
        relationshipType: "Co-Leader & Sworn Trust",
        note: "Kamau's mother died protecting infant Fina; their partnership is forged in unspoken debt and sharp tactical friction.",
      },
      {
        id: "rel-k-2",
        targetId: "char-03",
        relationshipType: "Brother-in-Arms",
        note: "Zulu supplies the audacity and humor when Kamau's caution threatens to stall a mission.",
      },
      {
        id: "rel-k-3",
        targetId: "char-04",
        relationshipType: "Reluctant Mentor",
        note: "Fiercely protective of Bytez after a heist nearly went sideways—slowly learning to trust the boy's brilliance.",
      },
      {
        id: "rel-k-4",
        targetId: "char-05",
        relationshipType: "Fateful Counterpart",
        note: "Princess Zaida represents the gilded Surface world his father chose—until her hidden resonance changes everything.",
      },
    ],
    revisionHistory: [
      {
        id: "rev-k-1",
        label: "Pass 1 — Early Concept Draft",
        createdAt: "2025-11-18T10:00:00.000Z",
        summary:
          "Rough Draft · Initially framed as a relic hunter discovering Kwanzite.",
        data: {
          name: "Kamau",
          epithet: "The Relic Seeker",
          role: "Protagonist",
          stage: "rough",
          logline:
            "A young underground ant trying to discover a mysterious green crystal called Kwanzite.",
          rawDraftNotes:
            "Early note: Kamau discovers Kwanzite and goes on adventures.",
          visuals: {
            silhouetteAnchor: "Simple miner vest and headlamp.",
            postureAndMovement: "Quick and eager.",
            distinguishingMarks: "None specified yet.",
            signatureProps: ["Mining lamp", "Pickaxe"],
          },
          psychology: {
            coreDesire: "Find Kwanzite and become a hero.",
            deepFlaw: "Too impatient.",
            secretOrWound: "Missing parents.",
            traitAxes: DEFAULT_TRAIT_AXES,
          },
          narrative: {
            backstorySummary: "Grew up in the tunnels.",
            turningPoint: "Finds a glowing rock.",
            arcTrajectory: "Becomes a rebel leader.",
          },
          voice: {
            cadence: "Direct and energetic.",
            dialogueLines: ["Let's find the crystal before they do."],
          },
          palette: [
            { id: "old-k1", label: "Rust", hex: "#A84A2D" },
            { id: "old-k2", label: "Green", hex: "#38E39F" },
          ],
        },
      },
    ],
    artDirectionNotes: [
      "Keep indigo denim overalls unmistakable—key brand silhouette tying animation to BATC workwear.",
      "Warm emerald bounce light from his Kwanzite bracer should subtly catch his copper cheek plates in subterranean scenes.",
      "Powers & Abilities: Ancestral intuition · Strategic foresight · Kwanzite resonance.",
    ],
  },
  {
    id: "char-02",
    index: 2,
    name: "Fina",
    epithet: "The Rebel Queen",
    role: "Warrior-Linguist & Tactician · Pillar 2: The Mind",
    stage: "locked",
    revisionCount: 3,
    updatedAt: NOW,
    logline:
      "Trained in silence by the elite Ahosi warriors, Fina moves like a blade and reads ancient ciphers like street signs. She never misses an exit, a lie, or a shot—and she’s finished letting anyone else write her people’s future.",
    rawDraftNotes:
      "Fina: Early 20s, red ant exoskeleton with a slim, athletic build and sharp posture. Raised by the Ahosi (Dahomey-inspired Amazonian warrior women) after Kamau's mother rescued her as a baby and clipped her royal wings to disguise her lineage. Decodes Ge'ez & Yoruba scripts. Wears blue mining denim overalls and sturdy boots, and carries a worn leather satchel. Fierce, disciplined, distrusts empty diplomacy.",
    draftImageUrl: null,
    finalImageUrl: "/assets/aistudio/sarafina_c033d73c.jpeg",
    vitals: {
      age: "23",
      heightCm: 180,
      build: "Athletic, coiled warrior build",
      pronouns: "She / Her",
      origin: "Ahosi Enclave · Exiled Royal Line",
    },
    palette: [
      { id: "sw-f1", label: "Ant Red Shell", hex: "#C2412D" },
      { id: "sw-f2", label: "Ahosi Crimson", hex: "#9E2A2B" },
      { id: "sw-f3", label: "Burnished Gold", hex: "#D4AF37" },
      { id: "sw-f4", label: "Cipher Emerald", hex: "#2EC486" },
      { id: "sw-f5", label: "Woven Charcoal", hex: "#3A3D45" },
    ],
    visuals: {
      silhouetteAnchor:
        "Blue mining denim overalls with brass buckles over a black tank top, rolled cuffs, sturdy brown leather boots, and a worn leather satchel across one shoulder.",
      postureAndMovement:
        "Blade-straight spine, predator stillness before decisive bursts of speed. Enters every room mapping exits and blind spots.",
      distinguishingMarks:
        "No visible scars or wings. Her royal lineage shows only in her bearing.",
      signatureProps: [
        "Worn leather satchel",
        "Encrypted Ge'ez & Yoruba cipher scrolls",
        "Braided crimson warrior cord gifted by the Ahosi elders",
      ],
    },
    psychology: {
      coreDesire:
        "To reclaim stolen African knowledge and end the Prosperity Council's tribute system permanently.",
      deepFlaw:
        "Treats vulnerability as a tactical liability, often pushing allies away before they can disappoint her.",
      secretOrWound:
        "Carries the weight of a royal prophecy she never asked for—and the knowledge that Kamau's mother died so she could live anonymously.",
      traitAxes: [
        { id: "axis-1", leftLabel: "Guarded", rightLabel: "Open", value: 2 },
        { id: "axis-2", leftLabel: "Methodical", rightLabel: "Impulsive", value: 4 },
        { id: "axis-3", leftLabel: "Pragmatic", rightLabel: "Idealistic", value: 5 },
        { id: "axis-4", leftLabel: "Measured", rightLabel: "Volatile", value: 6 },
      ],
    },
    narrative: {
      backstorySummary:
        "Born under a rare royal omen, infant Fina was marked for capture by Surface factions. Smuggled underground by Kamau's mother and raised in secret by the Ahosi warrior sisterhood, she mastered combat, stealth, and endangered African scripts.",
      turningPoint:
        "Deciphering Prince Alemayehu's bio-ink letter from the Magdala heist proves that her visions and Kamau's dreams point to the exact same subterranean sanctuary.",
      arcTrajectory:
        "Learns that true sovereignty is not solitary armor—it is trusting a chosen family enough to lead without fear.",
    },
    voice: {
      cadence:
        "Crisp, incisive, zero wasted syllables. Shifts smoothly from dry tactical briefings to lyrical precision when translating ancient texts.",
      dialogueLines: [
        "Because fuel burns out, Kamau. Memory waits.",
        "They clipped my wings so I couldn't fly to the Heights. Good—I prefer taking towers from the foundation.",
        "Every museum plaque is a confession written in polite ink.",
      ],
    },
    relationships: [
      {
        id: "rel-f-1",
        targetId: "char-01",
        relationshipType: "Tactical Partner",
        note: "Respects Kamau's patience even when his caution frustrates her urgency.",
      },
      {
        id: "rel-f-2",
        targetId: "char-05",
        relationshipType: "Mirrored Rival-Turned-Sister",
        note: "Sees in Princess Zaida the gilded throne she escaped—forcing both women to confront what royalty actually owes its people.",
      },
      {
        id: "rel-f-3",
        targetId: "char-03",
        relationshipType: "Precision vs. Audacity",
        note: "Drills tactical silence while Zulu brings thunder; in battle their contrasting styles cover every blind spot.",
      },
      {
        id: "rel-f-4",
        targetId: "char-04",
        relationshipType: "Strict Field Instructor",
        note: "Holds Bytez to Ahosi discipline on missions while quietly admiring his fearless ingenuity.",
      },
    ],
    revisionHistory: [],
    artDirectionNotes: [
      "Contrast Fina's sleek red-and-crimson geometry against Kamau's utilitarian denim workwear.",
      "Powers & Abilities: Linguistic decoding · Hand-to-hand mastery · Spiritual empathy.",
    ],
  },
  {
    id: "char-03",
    index: 3,
    name: "Zulu",
    epithet: "The Warrior",
    role: "The Muscle & Trickster · Pillar 3: The Heart",
    stage: "enhanced",
    revisionCount: 2,
    updatedAt: NOW,
    logline:
      "The towering last son of a legendary warrior line, carrying an iron shield, a spear, and a joke for every ambush. Unmatched in close combat and fierce to the bone, he throws himself into the fire so his crew always makes it home.",
    rawDraftNotes:
      "Zulu: Late 20s/30s. Broad, muscular deep-red exoskeleton, heavy shoulders, scarred mining exo-armor mixed with a tattered 2010 World Cup jersey relic, ceremonial short spear & massive industrial wrench. Uses sharp humor to mask the pain of his hunted bloodline. The heart of the crew—keeps morale alive when everything looks impossible.",
    draftImageUrl: null,
    finalImageUrl: "/assets/aistudio/Zulubantu_83b205c2.png",
    vitals: {
      age: "31",
      heightCm: 194,
      build: "Towering, broad-shouldered powerhouse",
      pronouns: "He / Him",
      origin: "The Burrows · Southern Foundry",
    },
    palette: [
      { id: "sw-z1", label: "Deep Crimson Shell", hex: "#7A1F1F" },
      { id: "sw-z2", label: "Sun Ochre Jersey", hex: "#E0A82E" },
      { id: "sw-z3", label: "Foundry Iron", hex: "#43474F" },
      { id: "sw-z4", label: "Emerald Trim", hex: "#2A9D6F" },
      { id: "sw-z5", label: "Warm Hide", hex: "#5C3A21" },
    ],
    visuals: {
      silhouetteAnchor:
        "Massive barrel-chested frame wrapped in battered iron mining exo-plates worn proudly over a faded gold-and-green 2010 jersey relic, with a heavy industrial wrench slung across his back.",
      postureAndMovement:
        "Expansive, buoyant swagger that makes small tunnels feel crowded—until a fight starts, when he drops into an immovable Nguni warrior stance.",
      distinguishingMarks:
        "Notched right antenna and diagonal smelter burn across his forearm armor, painted over with bold geometric white chalk lines before major heists.",
      signatureProps: [
        "Heavy cast-iron hydraulic wrench",
        "Reforged ceremonial short spear (Iklwa)",
        "Tattered 2010 gold-and-green jersey relic",
      ],
    },
    psychology: {
      coreDesire:
        "To keep his chosen family laughing and alive so the proud lineage he carries doesn't end in silence.",
      deepFlaw:
        "Deflects real grief with jokes and leaps headfirst into danger to shield others from taking a hit.",
      secretOrWound:
        "His warrior bloodline was systematically targeted by Surface pacification campaigns; he fears being the last echo of a great name.",
      traitAxes: [
        { id: "axis-1", leftLabel: "Guarded", rightLabel: "Open", value: 8 },
        { id: "axis-2", leftLabel: "Methodical", rightLabel: "Impulsive", value: 8 },
        { id: "axis-3", leftLabel: "Pragmatic", rightLabel: "Idealistic", value: 6 },
        { id: "axis-4", leftLabel: "Measured", rightLabel: "Volatile", value: 7 },
      ],
    },
    narrative: {
      backstorySummary:
        "Once a celebrated tunnel hauler and underground bare-knuckle champion, Zulu became Kamau's closest ally after saving him from a shaft collapse. Everywhere he walks, he brings music, teasing banter, and unshakable nerve.",
      turningPoint:
        "During the Windsor Castle heist, Zulu chooses to protect Bytez and recover the sacred Ethiopian Tabot rather than take an easy extraction.",
      arcTrajectory:
        "Discovers that honoring Shaka's legacy isn't about dying gloriously in battle—it's about surviving long enough to build a free future.",
    },
    voice: {
      cadence:
        "Booming, musical, punchline-driven—blending street wit with sudden, disarming flashes of ancestral gravitas.",
      dialogueLines: [
        "Relax. We're not stealing anything. We're just returning luggage that missed its connecting flight in 1868.",
        "If the Prosperity Council calls this 'trickle-down,' somebody check the plumbing—we're drowning down here.",
        "You touch the kid, and I introduce your visor to six hundred years of family history.",
      ],
    },
    relationships: [
      {
        id: "rel-z-1",
        targetId: "char-01",
        relationshipType: "Loyal Second",
        note: "Teases Kamau relentlessly about chess, yet would walk through fire on his word.",
      },
      {
        id: "rel-z-2",
        targetId: "char-04",
        relationshipType: "Big-Brother Protector",
        note: "Backs Bytez's wild drone stunts even when everyone else tells the twelve-year-old to stay home.",
      },
      {
        id: "rel-z-3",
        targetId: "char-05",
        relationshipType: "Burrows Guide & Shield",
        note: "Roasts Zaida's Surface polish on her first night underground, then stands first in line to protect her.",
      },
    ],
    revisionHistory: [],
    artDirectionNotes: [
      "Largest silhouette among the heroes—provides dramatic visual contrast beside compact twelve-year-old Bytez.",
      "Powers & Abilities: Enhanced strength · Tactical combat · Ancestral echo.",
    ],
  },
  {
    id: "char-04",
    index: 4,
    name: "Bytez",
    epithet: "The Prodigy",
    role: "Tech Genius & Graffiti Artist · Pillar 4: The Spark",
    stage: "enhanced",
    revisionCount: 2,
    updatedAt: NOW,
    logline:
      "A twelve-year-old street hacker and muralist who turns scrap metal into ghost-silent spy drones. What took the empire a billion dollars to lock down, Bytez cracks before the paint dries.",
    rawDraftNotes:
      "Bytez: Age 12, small agile soft-shell exoskeleton with four deft arms. Patched denim overalls covered in yellow-and-black bee-fuzz patches, oversized Kwanzite VR goggles, graffiti spray cans. Obsessed with the legendary Bee Clan. Once endangered Kamau during an earlier heist and desperately wants to prove he belongs on the crew.",
    draftImageUrl: null,
    finalImageUrl: null,
    vitals: {
      age: "12",
      heightCm: 155,
      build: "Compact, hyper-agile four-armed frame",
      pronouns: "He / Him",
      origin: "Soweto-Cyberpunk Township · Bytez's Shack Base",
    },
    palette: [
      { id: "sw-b1", label: "Bee-Fuzz Amber", hex: "#F2B705" },
      { id: "sw-b2", label: "Neon Kwanzite", hex: "#38E39F" },
      { id: "sw-b3", label: "Patched Denim", hex: "#3B5978" },
      { id: "sw-b4", label: "Spray Cyan", hex: "#22D3EE" },
      { id: "sw-b5", label: "Warm Umber Shell", hex: "#5A3B2E" },
    ],
    visuals: {
      silhouetteAnchor:
        "Oversized patched denim overalls adorned with stitched bee-fuzz patches, glowing Kwanzite-lens VR goggles pushed up on his brow, and four fast-moving hands juggling soldering irons and spray cans.",
      postureAndMovement:
        "Perpetual kinetic bounce—tapping rhythms on crate lids, wall-running between stacked shipping containers, and breaking into township footwork whenever a hack lands.",
      distinguishingMarks:
        "Perpetual speckles of fluorescent teal and gold spray paint across his antennae and sleeves.",
      signatureProps: [
        "Swarm of hand-built scrap Bee-Drones ('The Hivelet')",
        "Custom Kwanzite-lens VR hacking goggles",
        "Refillable glowing bio-pigment graffiti cans",
      ],
    },
    psychology: {
      coreDesire:
        "To earn Kamau's full trust and prove that underground kids can out-engineer the entire Surface grid.",
      deepFlaw:
        "Reckless bravado—takes risky shortcuts to prove he isn't 'just a kid.'",
      secretOrWound:
        "An impulsive improvisation on an earlier job nearly got Kamau captured; he builds smarter gadgets every night so he never fails his crew again.",
      traitAxes: [
        { id: "axis-1", leftLabel: "Guarded", rightLabel: "Open", value: 9 },
        { id: "axis-2", leftLabel: "Methodical", rightLabel: "Impulsive", value: 9 },
        { id: "axis-3", leftLabel: "Pragmatic", rightLabel: "Idealistic", value: 8 },
        { id: "axis-4", leftLabel: "Measured", rightLabel: "Volatile", value: 7 },
      ],
    },
    narrative: {
      backstorySummary:
        "Orphaned young in the shipping-container township, Bytez turned an abandoned relay shack into a glowing workshop powered by salvaged Kwanzite cells and Bee Clan engineering folklore.",
      turningPoint:
        "His homemade Bee-Drone bypasses the C.I.A. Sting-Bug firewall just in time to pull Kamau and Fina out of a Surface ambush.",
      arcTrajectory:
        "Grows from a chaotic street tinkerer seeking validation into the indispensable digital architect of Ant-Net and the rebellion.",
    },
    voice: {
      cadence:
        "Rapid-fire, slang-bright, brimming with infectious enthusiasm and geeky metaphors about bees, circuits, and beats.",
      dialogueLines: [
        "Relax, unc—I didn't break their firewall, I just redecorated it with a buzzing crown.",
        "Everybody fears Sting-Bugs until they meet a Bee Clan remix.",
        "Watch this—four hands, zero latency, full groove.",
      ],
    },
    relationships: [
      {
        id: "rel-b-1",
        targetId: "char-01",
        relationshipType: "Older-Brother Hero",
        note: "Desperately wants Kamau to see him as an equal operative rather than someone to shelter.",
      },
      {
        id: "rel-b-2",
        targetId: "char-07",
        relationshipType: "Creative Co-Conspirators",
        note: "Combines his drones with Sana's sonic harmonics to turn underground alleys into living holographic concerts.",
      },
      {
        id: "rel-b-3",
        targetId: "char-05",
        relationshipType: "Conduction Tinkering Allies",
        note: "Obsessed with how Zaida's heirloom collar resonates with his scrap Kwanzite relays; she treats his builds like royal tech.",
      },
    ],
    revisionHistory: [],
    artDirectionNotes: [
      "Smallest silhouette in the cast (155 cm); goggles + bee-fuzz patches must read instantly in wide shots.",
      "Powers & Abilities: Hacking & encryption · Drone engineering · Art & dance.",
    ],
  },
  {
    id: "char-05",
    index: 5,
    name: "Princess Zaida",
    epithet: "The Hybrid Heir",
    role: "The Bridge Between Worlds · Pillar 6: The Bridge",
    stage: "locked",
    revisionCount: 3,
    updatedAt: NOW,
    logline:
      "Raised inside the empire’s gilded towers, fluent in every room’s unspoken power plays. When she discovers the blood price behind her family’s throne, she trades safety for rebellion—and becomes the crew’s deadliest insider.",
    rawDraftNotes:
      "Princess Zaida: Early 20s, marbled obsidian-and-bronze exoskeleton. High-fashion Surface silks layered over subtle underground denim leg-wraps and industrial Kwanzite jewelry. Caught between Commander Piet Kruger's protective devotion and Kamau's awakening rebellion. Possesses 'The Conduction'—her lineage bridges Surface diplomacy and deep ancestral power.",
    draftImageUrl: null,
    finalImageUrl: null,
    vitals: {
      age: "22",
      heightCm: 180,
      build: "Poised, regal, deceptively agile",
      pronouns: "She / Her",
      origin: "The Surface Heights · Royal Pavilion",
    },
    palette: [
      { id: "sw-za1", label: "Marbled Bronze", hex: "#9E7647" },
      { id: "sw-za2", label: "Surface Silk Ivory", hex: "#EFE8D8" },
      { id: "sw-za3", label: "Conduction Emerald", hex: "#38E39F" },
      { id: "sw-za4", label: "Obsidian Lacquer", hex: "#1C1B20" },
      { id: "sw-za5", label: "Indigo Underwrap", hex: "#31465E" },
    ],
    visuals: {
      silhouetteAnchor:
        "Draped champagne-ivory Surface couture cape parting cleanly over practical indigo leg-wraps and geometric gold-and-Kwanzite collar jewelry that pulses softly when she channels resonance.",
      postureAndMovement:
        "Trained for diplomatic salons—gliding, unhurried, chin level—yet capable of dropping the facade in a heartbeat when escaping lockdown.",
      distinguishingMarks:
        "Distinctive marbled bronze-and-obsidian sheen along her cheekbones and collar, marking her mixed heritage.",
      signatureProps: [
        "Heirloom Kwanzite conduction collar",
        "Encrypted Prosperity Council diplomatic seal",
        "Folded silk veil concealing an underground transit pass",
      ],
    },
    psychology: {
      coreDesire:
        "To stop being a decorative symbol of Surface harmony and use her voice—and hybrid resonance—to dismantle the Tribute ritual.",
      deepFlaw:
        "Long struggled with imposter syndrome in both realms, torn between loyalty to those who sheltered her and outrage at the system sustaining them.",
      secretOrWound:
        "Discovered that previous 'Tribute Princesses' were never sent on cultural fellowships—they were neutralized to suppress natural Conduction bloodlines.",
      traitAxes: [
        { id: "axis-1", leftLabel: "Guarded", rightLabel: "Open", value: 5 },
        { id: "axis-2", leftLabel: "Methodical", rightLabel: "Impulsive", value: 3 },
        { id: "axis-3", leftLabel: "Pragmatic", rightLabel: "Idealistic", value: 7 },
        { id: "axis-4", leftLabel: "Measured", rightLabel: "Volatile", value: 3 },
      ],
    },
    narrative: {
      backstorySummary:
        "Groomed from childhood inside the gleaming Square of 17 Goals as living proof of 'unity,' Zaida mastered Surface etiquette while quietly listening to Tunji's forbidden broadcasts from her balcony.",
      turningPoint:
        "On the eve of the quadrennial Tribute Flight, she uncovers Makorokoro's sealed ledger and chooses to descend into the Burrows alongside Kamau's crew.",
      arcTrajectory:
        "Transforms from a gilded hostage of diplomatic theater into the sovereign bridge who forces the Surface to face the truth below.",
    },
    voice: {
      cadence:
        "Velvet diplomacy with a blade underneath—fluent in Council double-speak and devastating when she turns their own language against them.",
      dialogueLines: [
        "They dress a cage in seventeen lofty goals and call it hospitality.",
        "I am not your bridge to be walked across, Commander. I decide which gates open.",
        "Down here, at least the dust doesn't pretend to be gold.",
      ],
    },
    relationships: [
      {
        id: "rel-za-1",
        targetId: "char-09",
        relationshipType: "Conflicted Protector",
        note: "Piet Kruger guarded her since girlhood; breaking free forces him to confront the empire he serves.",
      },
      {
        id: "rel-za-2",
        targetId: "char-01",
        relationshipType: "Awakened Ally",
        note: "Kamau is the first person to look past her title and see the resonant leader she is becoming.",
      },
    ],
    revisionHistory: [],
    artDirectionNotes: [
      "Visual bridge: blend high-fashion Surface ivory silk with subtle underground denim textures.",
      "Powers & Abilities: Diplomatic influence · Charisma manipulation · Hidden Conduction resonance.",
    ],
  },
  {
    id: "char-06",
    index: 6,
    name: "Nommo",
    epithet: "The Messenger",
    role: "Spirit Walker of the Dogon · Pillar 5: The Vision",
    stage: "enhanced",
    revisionCount: 2,
    updatedAt: NOW,
    logline:
      "An ageless navigator between worlds who reads the future in star-maps and living water. He never fights a battle himself—he simply arrives at the exact second destiny turns, carrying truths empires tried to drown.",
    rawDraftNotes:
      "Nommo: Ageless cosmic guide. Wears a rusted copper-and-brass antique deep-sea diving suit modified with glowing Kwanzite breath filters; shimmering cyan Sirius star-glyphs and suspended water droplets orbit him. Inspired by Dogon cosmology (Sirius star system). Appears unannounced with cryptic clarity; bridges physical crew and the Iconic Spirits.",
    draftImageUrl: null,
    finalImageUrl: nommoImg,
    vitals: {
      age: "Ageless",
      heightCm: 184,
      build: "Tall, floating silhouette in pressurized suit",
      pronouns: "He / They",
      origin: "The Sirius Axis · Ancestral Waters",
    },
    palette: [
      { id: "sw-n1", label: "Oxidized Diving Brass", hex: "#7C5A3C" },
      { id: "sw-n2", label: "Sirius Star Cyan", hex: "#5CE1E6" },
      { id: "sw-n3", label: "Deep Sea Patina", hex: "#2A5B5A" },
      { id: "sw-n4", label: "Kwanzite Core", hex: "#38E39F" },
      { id: "sw-n5", label: "Abyssal Slate", hex: "#172026" },
    ],
    visuals: {
      silhouetteAnchor:
        "Weathered bronze-and-patina deep-sea diving helmet and pressurized suit etched with Dogon Sirius star charts, trailed by tiny levitating beads of luminous blue water.",
      postureAndMovement:
        "Weightless, deliberate cadence—as though walking across an unseen ocean floor while the rest of the room stands in dry air.",
      distinguishingMarks:
        "A soft cyan starlight constellation drifting behind the salt-frosted glass of his helmet visor.",
      signatureProps: [
        "Dogon brass astrolabe & Sirius star-lens",
        "Kwanzite-filtered pressurized rebreather",
        "Vial of luminescent ancestral water from Kwalanjani",
      ],
    },
    psychology: {
      coreDesire:
        "To ensure the living remember their cosmic alignment before the Dual Kingdom forgets its origin entirely.",
      deepFlaw:
        "Detached from ordinary urgency—speaks in astronomical time while his mortal allies are racing tactical clocks.",
      secretOrWound:
        "Witnessed the original sealing of Kwalanjani centuries ago and swore never to intervene directly—only to illuminate the threshold for those brave enough to cross it.",
      traitAxes: [
        { id: "axis-1", leftLabel: "Guarded", rightLabel: "Open", value: 4 },
        { id: "axis-2", leftLabel: "Methodical", rightLabel: "Impulsive", value: 1 },
        { id: "axis-3", leftLabel: "Pragmatic", rightLabel: "Idealistic", value: 9 },
        { id: "axis-4", leftLabel: "Measured", rightLabel: "Volatile", value: 1 },
      ],
    },
    narrative: {
      backstorySummary:
        "Rooted in the ancient Dogon sages who charted Sirius long before modern telescopes, Nommo walks the seam between subterranean tunnels and the Ancestral Plane.",
      turningPoint:
        "Steps out of a puddle of rain inside the Burrows to hand Kamau the star-alignment needed to read the Magdala cipher.",
      arcTrajectory:
        "Moves from enigmatic watcher to active conduit when the crew unlocks the Chronosphere of Kwalanjani.",
    },
    voice: {
      cadence:
        "Resonant, slightly echoed as if heard through warm water—serene, poetic, laced with sudden dry amusement.",
      dialogueLines: [
        "Water remembers every riverbed it ever carved. Why should a people remember less?",
        "You look up for heaven and down for stone, yet Kwalanjani waits in the reflection between.",
        "Sirius rises on schedule. The rest is up to your feet.",
      ],
    },
    relationships: [
      {
        id: "rel-n-1",
        targetId: "char-01",
        relationshipType: "Cosmic Guide",
        note: "Appears at Kamau's chessboard at decisive moments to widen his view beyond survival.",
      },
      {
        id: "rel-n-2",
        targetId: "char-11",
        relationshipType: "Shared Witness",
        note: "One of the only beings who understands that Abodam's fragmented mutterings are literal time-echoes.",
      },
    ],
    revisionHistory: [],
    artDirectionNotes: [
      "Iconic silhouette: diving-suit brass + floating water droplets + cyan Dogon star glyphs make Nommo instantly unforgettable.",
      "Powers & Abilities: Dimensional travel · Spirit communication · Temporal foresight.",
    ],
  },
  {
    id: "char-07",
    index: 7,
    name: "Sana",
    epithet: "The Song-Bird",
    role: "The Harmonic · Pillar 7: The Voice",
    stage: "enhanced",
    revisionCount: 2,
    updatedAt: NOW,
    logline:
      "A fearless teenage singer from the deepest mines whose voice turns solid stone into a weapon. One sustained note from Sana shatters surveillance glass, scrambles enemy drones, and wakes memory sleeping underground.",
    rawDraftNotes:
      "Sana: Age 14–16. Tomboy style—grease-stained oversized work overalls, loose cargo pants, backward cap. Delicate lyre-shaped antennae that emit swirling golden-emerald Kwanzite mist when she sings. Former 'Pit Caller' who sang cadence songs to keep miners coordinated in pitch-black shafts. Voice creates acoustic sabotage and recalls buried auditory memories.",
    draftImageUrl: null,
    finalImageUrl: sanaImg,
    vitals: {
      age: "15",
      heightCm: 156,
      build: "Wiry, expressive, quick-footed",
      pronouns: "She / Her",
      origin: "The Deep Shafts · Pit Nine",
    },
    palette: [
      { id: "sw-s1", label: "Harmonic Gold", hex: "#E8C96D" },
      { id: "sw-s2", label: "Grease Charcoal", hex: "#2D3036" },
      { id: "sw-s3", label: "Cargo Olive", hex: "#55614C" },
      { id: "sw-s4", label: "Resonance Mist", hex: "#38E39F" },
      { id: "sw-s5", label: "Warm Terracotta", hex: "#B56345" },
    ],
    visuals: {
      silhouetteAnchor:
        "Oversized grease-smudged overalls worn over baggy cargo pants, a backward canvas cap framing delicate lyre-shaped antennae that shimmer with golden harmonic mist when she sings.",
      postureAndMovement:
        "Shoulders loose, head tilted as if constantly listening to vibrations in the walls—transforms into magnetic stillness the second she inhales for a note.",
      distinguishingMarks:
        "Rare lyre-curved antennae and subtle callouses on her thumb from tapping acoustic pitch-bars against mine supports.",
      signatureProps: [
        "Brass tuning fork salvaged from Shaft Nine",
        "Backward stitched canvas cap",
        "Cassette recorder filled with elders' forgotten work songs",
      ],
    },
    psychology: {
      coreDesire:
        "To keep the songs of the deep mines alive so no generation forgets the rhythms that carried them.",
      deepFlaw:
        "Underestimates the immense force of her own gift, holding back until someone she loves is cornered.",
      secretOrWound:
        "Lost her older sister during a Surface-induced shaft collapse—she still hears her sister's harmony echoing inside raw Kwanzite veins.",
      traitAxes: [
        { id: "axis-1", leftLabel: "Guarded", rightLabel: "Open", value: 6 },
        { id: "axis-2", leftLabel: "Methodical", rightLabel: "Impulsive", value: 6 },
        { id: "axis-3", leftLabel: "Pragmatic", rightLabel: "Idealistic", value: 8 },
        { id: "axis-4", leftLabel: "Measured", rightLabel: "Volatile", value: 4 },
      ],
    },
    narrative: {
      backstorySummary:
        "Before joining Kamau's crew, Sana worked as a Pit Caller—leading call-and-response work songs that kept miners synced and alerted them to shifting rock. She learned every tunnel by echo alone.",
      turningPoint:
        "When Enforcers seal off Shaft Nine during a raid, Sana hits a resonant pitch that shatters their visor optics and grounds a full squadron of C.I.A. drones.",
      arcTrajectory:
        "Rises from quiet underground caller to the living frequency that awakens the Chronosphere alongside Bob Marley's ancestral echo.",
    },
    voice: {
      cadence:
        "Soft-spoken, rhythmic, gently teasing with Bytez—then soaring with goosebump-inducing authority whenever she sings.",
      dialogueLines: [
        "Every wall has a crack that hates the right note.",
        "Down in Pit Nine, silence means somebody stopped breathing. So we never stop singing.",
        "Bytez, drop the bass two notches—I'm about to wake up the security cameras.",
      ],
    },
    relationships: [
      {
        id: "rel-s-1",
        targetId: "char-04",
        relationshipType: "Sound & Tech Duo",
        note: "Her harmonics and Bytez's drones amplify one another into unstoppable non-lethal sabotage.",
      },
      {
        id: "rel-s-2",
        targetId: "char-10",
        relationshipType: "Radio Protegee",
        note: "Tunji secretly broadcasts Sana's recorded melodies over Radio Kwalanjani to signal safe passages.",
      },
    ],
    revisionHistory: [],
    artDirectionNotes: [
      "Animate her golden-emerald soundwaves as subtle calligraphic frequency rings echoing Adinkra curves.",
      "Powers & Abilities: Sonic resonance · Acoustic sabotage · Auditory memory.",
    ],
  },
  {
    id: "char-08",
    index: 8,
    name: "Bishop Makorokoro",
    epithet: "The High Seer",
    role: "Spiritual Architect of the Council · Enigmatic Antagonist",
    stage: "locked",
    revisionCount: 3,
    updatedAt: NOW,
    logline:
      "Born underground and crowned atop the Council, Makorokoro wields scripture, statecraft, and forbidden Kwanzite relics with chilling grace. His sermons promise peace; his silence holds the vault keys. Savior or sentinel depends on who is listening.",
    rawDraftNotes:
      "PUBLIC SENSITIVITY LOCK: Keep Makorokoro dignified, layered, and enigmatic on public pages ('Whether savior or sentinel depends on who's listening'). Ivory-toned exoskeleton beneath opulent deep-crimson, royal-purple, and gold vestments blending cathedral tailoring with Bantu sacred geometry. Carries a gleaming golden Kwanzite staff. Privately guards forbidden scripture about Kwalanjani and believes controlled order prevents catastrophic upheaval.",
    draftImageUrl: null,
    finalImageUrl: bishopImg,
    vitals: {
      age: "54",
      heightCm: 186,
      build: "Imposing, ceremonial stillness",
      pronouns: "He / Him",
      origin: "Born in the Burrows · Educated Abroad · Surface Cathedral",
    },
    palette: [
      { id: "sw-m1", label: "Cathedral Crimson", hex: "#6B1626" },
      { id: "sw-m2", label: "Sovereign Purple", hex: "#3B1F47" },
      { id: "sw-m3", label: "Vested Gold", hex: "#D4AF37" },
      { id: "sw-m4", label: "Ivory Shell", hex: "#E5DFD3" },
      { id: "sw-m5", label: "Sealed Emerald", hex: "#1E6B52" },
    ],
    visuals: {
      silhouetteAnchor:
        "Floor-sweeping burgundy-and-violet ceremonial robes embroidered with golden Bantu sacred geometry, tall structured stole, and a towering golden Kwanzite staff that gleams like a scepter.",
      postureAndMovement:
        "Effortless theatrical command. Moves slowly so every room adjusts its tempo to him; speaks with open palms that look simultaneously like a blessing and a boundary.",
      distinguishingMarks:
        "Unusually pale ivory-toned exoskeleton plates and three delicate gold rings set with cut Kwanzite facets.",
      signatureProps: [
        "Golden Kwanzite Ceremonial Staff",
        "Leather-bound Apocrypha of Kwalanjani (locked clasp)",
        "Incense censer diffusing calming pheromone smoke",
      ],
    },
    psychology: {
      coreDesire:
        "To preserve stability and institutional order across the Dual Kingdom—convinced that unbridled awakening would invite total destruction.",
      deepFlaw:
        "Mistakes control for mercy, trading his own people's full memory for a seat at the table of Surface power.",
      secretOrWound:
        "In his youth he studied the true manuscripts of Kwalanjani himself; he knows the Lost Queen's prophecy is real, and he fears what it will demand of him.",
      traitAxes: [
        { id: "axis-1", leftLabel: "Guarded", rightLabel: "Open", value: 1 },
        { id: "axis-2", leftLabel: "Methodical", rightLabel: "Impulsive", value: 1 },
        { id: "axis-3", leftLabel: "Pragmatic", rightLabel: "Idealistic", value: 2 },
        { id: "axis-4", leftLabel: "Measured", rightLabel: "Volatile", value: 2 },
      ],
    },
    narrative: {
      backstorySummary:
        "Born underground and selected for elite overseas education, Makorokoro returned fluent in diplomacy, theology, and power—rising to become the Prosperity Council's indispensable moral voice.",
      turningPoint:
        "When Kamau's visions stir the Burrows and Princess Zaida begins questioning the Tribute Ceremony, Makorokoro realizes doctrine alone will no longer keep the past sealed.",
      arcTrajectory:
        "Steps out from behind ceremonial calm into a high-stakes philosophical chess match against Kamau for the soul of the kingdom.",
    },
    voice: {
      cadence:
        "Silky, rhythmic, cathedral-warm baritone—every sentence sounds like a benediction until you realize it was a warning.",
      dialogueLines: [
        "Peace is not the absence of weight, my child—it is knowing who is strong enough to carry it.",
        "Some doors were sealed by our ancestors not out of malice, but out of mercy.",
        "History is a fire. In the hearth it warms a nation; loose in the streets, it burns both towers and tunnels.",
      ],
    },
    relationships: [
      {
        id: "rel-m-1",
        targetId: "char-05",
        relationshipType: "Spiritual Guardian",
        note: "Mentored Princess Zaida from childhood—genuinely values her brilliance even as he steers her toward the Tribute.",
      },
      {
        id: "rel-m-2",
        targetId: "char-09",
        relationshipType: "Uneasy Alliance",
        note: "Relies on Commander Kruger's Iron Enforcers for containment while subtly doubting Kruger's growing conscience.",
      },
    ],
    revisionHistory: [],
    artDirectionNotes: [
      "Public framing stays dignified, magnetic, and deeply intriguing—let visual geometry and subtle pauses carry the subtext.",
      "Powers & Abilities: Mastery of ceremony & doctrine · Kwanzite scripture command · Strategic persuasion.",
    ],
  },
  {
    id: "char-09",
    index: 9,
    name: "Piet Kruger",
    epithet: "The Iron Enforcer",
    role: "Commander of the Surface Enforcers · Conflicted Antagonist",
    stage: "locked",
    revisionCount: 3,
    updatedAt: NOW,
    logline:
      "A ruthless field commander leading the Surface Enforcers with cold precision and a glowing Kwanzite rifle. Unbeatable when following orders—until an old memory forces him to choose between the empire he enforces and the people who raised him.",
    rawDraftNotes:
      "PUBLIC SENSITIVITY LOCK: Refer to his faction publicly as 'The Surface Enforcers / Iron Enforcers / Locust Order' (never use ethnic slurs or direct political labels). Towering bronze-plated locust-armored commander, glowing crimson tactical visor, modernized pith-style command helm. Complex, formidable antagonist—not a cartoon villain. Torn between iron duty and an awakening conscience.",
    draftImageUrl: null,
    finalImageUrl: "/assets/aistudio/Piet_kruger_8b97db24.jpeg",
    vitals: {
      age: "42",
      heightCm: 198,
      build: "Towering, armored military physique",
      pronouns: "He / Him",
      origin: "The Surface Heights · Iron Garrison",
    },
    palette: [
      { id: "sw-p1", label: "Enforcer Bronze", hex: "#8E6B42" },
      { id: "sw-p2", label: "Visor Crimson", hex: "#DC2626" },
      { id: "sw-p3", label: "Garrison Slate", hex: "#2A2E35" },
      { id: "sw-p4", label: "Khaki Brass", hex: "#B8A682" },
      { id: "sw-p5", label: "Gunmetal Steel", hex: "#4D5560" },
    ],
    visuals: {
      silhouetteAnchor:
        "Broad bronze-plated locust-styled exo-armor with articulated pauldrons, a modernized brimmed command helm, and a single razor-sharp crimson optical visor slicing through shadow.",
      postureAndMovement:
        "Unwavering military precision—measured bootfalls that echo down Surface corridors, yet an unconscious softening of his stance whenever Princess Zaida enters the frame.",
      distinguishingMarks:
        "Weathered battle scoring across his bronze chestplate and a hidden woven bracelet from his childhood caregiver tucked inside his gauntlet.",
      signatureProps: [
        "Crimson optical visor & tactical helm",
        "Pulse-stun baton & Surface Enforcer carbine",
        "Hidden hand-woven childhood charm inside his left gauntlet",
      ],
    },
    psychology: {
      coreDesire:
        "To maintain iron order and keep Princess Zaida safe—convincing himself that discipline prevents chaos.",
      deepFlaw:
        "Clings to institutional duty long after his own eyes have shown him the cruelty of the system he enforces.",
      secretOrWound:
        "Raised with tenderness by a Bantu caregiver who taught him songs he still remembers in private; enforcing Surface quotas against her people eats at him daily.",
      traitAxes: [
        { id: "axis-1", leftLabel: "Guarded", rightLabel: "Open", value: 2 },
        { id: "axis-2", leftLabel: "Methodical", rightLabel: "Impulsive", value: 2 },
        { id: "axis-3", leftLabel: "Pragmatic", rightLabel: "Idealistic", value: 3 },
        { id: "axis-4", leftLabel: "Measured", rightLabel: "Volatile", value: 5 },
      ],
    },
    narrative: {
      backstorySummary:
        "Rising swiftly through the Surface Enforcer ranks through sheer tactical brilliance, Kruger became the steel shield of the Prosperity Council—feared underground and respected atop the Heights.",
      turningPoint:
        "When orders come down to forcefully retrieve Princess Zaida at any cost, Kruger confronts the truth of what the Tribute Ceremony really demands.",
      arcTrajectory:
        "Fractures under the contradiction between empire and humanity—becoming the most unpredictable wildcard in Season 1's climax.",
    },
    voice: {
      cadence:
        "Clipped, gravel-low, economical—a field commander who never wastes breath on propaganda when orders will do.",
      dialogueLines: [
        "Order is ugly up close. Chaos is uglier.",
        "Stand down, miner. I have no quarrel with ghosts—only with anyone standing between me and my post.",
        "You think I don't know what lives beneath these towers? I was raised on their lullabies.",
      ],
    },
    relationships: [
      {
        id: "rel-p-1",
        targetId: "char-05",
        relationshipType: "Sworn Protector",
        note: "Zaida's safety is the one line no Council decree can easily force him to cross.",
      },
      {
        id: "rel-p-2",
        targetId: "char-08",
        relationshipType: "Command Friction",
        note: "Carries out Makorokoro's directives while growing increasingly suspicious of the High Seer's hidden motives.",
      },
    ],
    revisionHistory: [],
    artDirectionNotes: [
      "Tallest silhouette in the ensemble (198 cm)—crimson visor slash should cut dramatically through subterranean haze.",
      "Powers & Abilities: Tactical command · Advanced weaponry · Adaptive strategy.",
    ],
  },
  {
    id: "char-10",
    index: 10,
    name: "Tunji",
    epithet: "The Pirate Broadcaster",
    role: "Voice of Radio Kwalanjani · Satirical Narrator",
    stage: "enhanced",
    revisionCount: 2,
    updatedAt: NOW,
    logline:
      "The velvet-voiced outlaw running pirate station 88.4 from a hidden shipping container. Armed with banned Afrobeat records and lethal satire, he turns every broadcast into a riot of truth.",
    rawDraftNotes:
      "Tunji: Late 30s, charismatic underground broadcaster on Radio Kwalanjani. Wears vintage round spectacles, patterned Ankara bomber jacket over work shirt, brass studio headphones around his neck. Our Greek chorus & satirical narrator—delivers biting commentary on the 17 Goals, global hypocrisy (like embargo allegories and Obi Yan's Iron Haven), and keeps the Burrows' spirit electric.",
    draftImageUrl: null,
    finalImageUrl: null,
    vitals: {
      age: "37",
      heightCm: 176,
      build: "Relaxed, expressive studio presence",
      pronouns: "He / Him",
      origin: "The Burrows · Mobile Broadcast Booth 88.4",
    },
    palette: [
      { id: "sw-t1", label: "Ankara Burnt Orange", hex: "#D95D24" },
      { id: "sw-t2", label: "Broadcast Gold", hex: "#E6B84C" },
      { id: "sw-t3", label: "Vinyl Obsidian", hex: "#1A1A1F" },
      { id: "sw-t4", label: "Signal Emerald", hex: "#38E39F" },
      { id: "sw-t5", label: "Indigo Wax Print", hex: "#284B7A" },
    ],
    visuals: {
      silhouetteAnchor:
        "Bold geometric Ankara bomber jacket draped over rolled shirtsleeves, round amber-tinted spectacles, and oversized brass-trimmed studio headphones resting perpetually around his collar.",
      postureAndMovement:
        "Leans forward into his vintage ribbon mic like a jazz horn player, gesturing expansively even when nobody is inside the booth.",
      distinguishingMarks:
        "Gold wire-rimmed round glasses that reflect scrolling frequency meters and a warm, knowing half-grin.",
      signatureProps: [
        "Portable pirate transmitter disguised inside a crate of vinyl records",
        "Vintage chrome broadcast microphone",
        "Crate of rare Fela Kuti, Roy Ayers, and township jazz pressings",
      ],
    },
    psychology: {
      coreDesire:
        "To keep the truth loud, hilarious, and impossible for C.I.A. sensors to completely jam.",
      deepFlaw:
        "Sometimes hides behind commentary and irony instead of stepping into the line of fire himself.",
      secretOrWound:
        "Was once a licensed Surface journalist whose newsroom was shut down overnight for publishing raw Kwanzite casualty figures.",
      traitAxes: [
        { id: "axis-1", leftLabel: "Guarded", rightLabel: "Open", value: 9 },
        { id: "axis-2", leftLabel: "Methodical", rightLabel: "Impulsive", value: 6 },
        { id: "axis-3", leftLabel: "Pragmatic", rightLabel: "Idealistic", value: 7 },
        { id: "axis-4", leftLabel: "Measured", rightLabel: "Volatile", value: 4 },
      ],
    },
    narrative: {
      backstorySummary:
        "After fleeing Surface censorship, Tunji built Radio Kwalanjani from scavenged mining relays—turning every broadcast into a mix of late-night soul, political roast, and secret resistance code.",
      turningPoint:
        "Decides to hijack the Prosperity Council's live Tribute broadcast so every citizen above and below hears the Magdala cipher revealed.",
      arcTrajectory:
        "Evolves from witty sideline commentator to the fearless public voice broadcasting the birth of a movement.",
    },
    voice: {
      cadence:
        "Velvety, rhythmic, mischievously articulate—channeling classic late-night FM soul mixed with Aaron McGruder-level satirical bite.",
      dialogueLines: [
        "Welcome back to 88.4 Radio Kwalanjani—the only station the Prosperity Council listens to secretly while pretending it doesn't exist.",
        "They called it a 'strategic embargo.' Funny how the walls only keep out medicine and never keep out curiosity.",
        "Turn the dial up, Burrows—history just called in a song request.",
      ],
    },
    relationships: [
      {
        id: "rel-t-1",
        targetId: "char-07",
        relationshipType: "Musical Ally",
        note: "Treats Sana's voice as the soul of the underground and slips her harmonies into coded broadcasts.",
      },
      {
        id: "rel-t-2",
        targetId: "char-04",
        relationshipType: "Signal Partner",
        note: "Relies on Bytez's bouncing relays to keep C.I.A. triangulation teams chasing ghosts.",
      },
    ],
    revisionHistory: [],
    artDirectionNotes: [
      "Warm amber studio lighting + vibrant Ankara geometric patterns make Tunji's booth feel like a glowing hearth inside the Burrows.",
      "Powers & Abilities: Information warfare · Cultural satire · Encrypted pirate broadcasting.",
    ],
  },
  {
    id: "char-11",
    index: 11,
    name: "Abodam",
    epithet: "The Mad Seer",
    role: "Fractured Prophet & Former Revolutionary",
    stage: "revision",
    revisionCount: 2,
    updatedAt: NOW,
    logline:
      "A scarred former revolutionary whom the empire tried to break—and failed to silence. The streets dismiss his mutterings as madness, right up until every prophecy hits dead center.",
    rawDraftNotes:
      "Abodam: Older Bantu Ant (late 40s/50s). Weathered dusty overcoat pinned with chalk-drawn Kwanzite maps, mismatched mining boots, wild intense eyes that briefly flash emerald when a prophecy hits. Former freedom fighter interrogated by C.I.A. years ago. Dismissed as the township 'madman,' yet every fragment he speaks holds actual clues to Kwalanjani and the Queen.",
    draftImageUrl: null,
    finalImageUrl: null,
    vitals: {
      age: "51",
      heightCm: 171,
      build: "Hunched, wiry, weathered frame",
      pronouns: "He / Him",
      origin: "The Burrows · Old Shaft Zero",
    },
    palette: [
      { id: "sw-a1", label: "Ashen Dust Coat", hex: "#6B665D" },
      { id: "sw-a2", label: "Prophetic Emerald", hex: "#38E39F" },
      { id: "sw-a3", label: "Chalk White", hex: "#E8E4DA" },
      { id: "sw-a4", label: "Charred Amber", hex: "#9A6324" },
      { id: "sw-a5", label: "Deep Tunnel Shadow", hex: "#1F1E1C" },
    ],
    visuals: {
      silhouetteAnchor:
        "Tattered patchwork miner's trench coat lined on the inside with white chalk diagrams of subterranean tunnels and Sirius constellations, mismatched heavy boots, and pockets clinking with raw Kwanzite shards.",
      postureAndMovement:
        "Wanders in erratic zigzags through busy township markets—then freezes with eerie lucidity to grab Kamau's wrist and speak a crystal-clear sentence.",
      distinguishingMarks:
        "A pale chalk-smudged forehead and faint emerald luminance behind his irises during moments of sudden clarity.",
      signatureProps: [
        "Lump of white tunnel chalk for drawing prophecies on container walls",
        "Tin mug rattling with uncut Kwanzite pebbles",
        "Faded badge from the forgotten First Miners' Guild",
      ],
    },
    psychology: {
      coreDesire:
        "To pass the final pieces of the Kwalanjani map to a younger generation before his fractured mind lets them slip away.",
      deepFlaw:
        "His memories arrive out of chronological order, making him sound absurd to anyone who doesn't listen closely.",
      secretOrWound:
        "Endured brutal C.I.A. Kwanzite interrogation decades ago to keep the location of Kwalanjani's gate hidden—sacrificing his own serenity to protect the future.",
      traitAxes: [
        { id: "axis-1", leftLabel: "Guarded", rightLabel: "Open", value: 7 },
        { id: "axis-2", leftLabel: "Methodical", rightLabel: "Impulsive", value: 8 },
        { id: "axis-3", leftLabel: "Pragmatic", rightLabel: "Idealistic", value: 9 },
        { id: "axis-4", leftLabel: "Measured", rightLabel: "Volatile", value: 8 },
      ],
    },
    narrative: {
      backstorySummary:
        "Once a brilliant cartographer and rebel organizer alongside Kamau's mother, Abodam was captured during the crackdown on the First Guild. Released broken as a warning to the Burrows, he hid the truth inside riddles.",
      turningPoint:
        "Recognizes the Queen's resonance on Kamau and traces the hidden subterranean entrance to Kwalanjani across the dust of the Hilltop Tunnel.",
      arcTrajectory:
        "Proves that the people society dismisses as broken are often the ones who carried the heaviest truths the longest.",
    },
    voice: {
      cadence:
        "Playful sing-song riddles that abruptly drop into spine-chilling, sober lucidity.",
      dialogueLines: [
        "Laugh at the crazy man! Nobody arrests a riddle!",
        "The Queen didn't vanish, boy—she's waiting for seven hands to stop shaking.",
        "Count the seventeen shiny goals, then count who owns the shovel.",
      ],
    },
    relationships: [
      {
        id: "rel-a-1",
        targetId: "char-01",
        relationshipType: "Forgotten Elder",
        note: "Fought beside Kamau's mother; treats Kamau with fierce, cryptic tenderness.",
      },
      {
        id: "rel-a-2",
        targetId: "char-06",
        relationshipType: "Kindred Seers",
        note: "Occasionally carries on full conversations with Nommo before Nommo even becomes visible to the rest of the room.",
      },
    ],
    revisionHistory: [],
    artDirectionNotes: [
      "Give his chalk wall drawings real narrative payoffs—every doodle in Episode 1 maps directly to Kwalanjani's gate in Episode 6.",
      "Powers & Abilities: Fractured foresight · Subterranean cartography · Unbreakable memory.",
    ],
  },
];

export function createBlankCharacter(nextIndex: number): CharacterSheet {
  return {
    id: `char-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    index: nextIndex,
    name: `Untitled Character ${String(nextIndex).padStart(2, "0")}`,
    epithet: "The Newcomer",
    role: "Unassigned Role",
    stage: "rough",
    revisionCount: 1,
    updatedAt: new Date().toISOString(),
    logline: "",
    rawDraftNotes: "",
    draftImageUrl: null,
    finalImageUrl: null,
    vitals: {
      age: "",
      heightCm: 174,
      build: "",
      pronouns: "",
      origin: "The Dual Kingdom",
    },
    palette: [
      { id: `sw-${Date.now()}-1`, label: "Primary Shell", hex: "#A84A2D" },
      { id: `sw-${Date.now()}-2`, label: "Garment Base", hex: "#2E435A" },
      { id: `sw-${Date.now()}-3`, label: "Kwanzite Accent", hex: "#38E39F" },
      { id: `sw-${Date.now()}-4`, label: "Ochre Highlight", hex: "#D4C5A1" },
      { id: `sw-${Date.now()}-5`, label: "Shadow Ink", hex: "#1B1B22" },
    ],
    visuals: {
      silhouetteAnchor: "",
      postureAndMovement: "",
      distinguishingMarks: "",
      signatureProps: [],
    },
    psychology: {
      coreDesire: "",
      deepFlaw: "",
      secretOrWound: "",
      traitAxes: DEFAULT_TRAIT_AXES.map((a) => ({ ...a })),
    },
    narrative: {
      backstorySummary: "",
      turningPoint: "",
      arcTrajectory: "",
    },
    voice: {
      cadence: "",
      dialogueLines: [],
    },
    relationships: [],
    revisionHistory: [],
    artDirectionNotes: [],
  };
}

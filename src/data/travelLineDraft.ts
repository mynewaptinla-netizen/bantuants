// Travel gear line: concept draft.
// Not connected to the shop. Prices and production costs are not set yet,
// so none of these appear in the catalogue until they are priced and stocked.
// The brand rule for every item: "Be like ants." Plan, carry, move as one.

export type TravelLineItem = {
  id: string;
  name: string;
  category: "Bags" | "Outerwear" | "Accessories" | "Tops";
  tagline: string;
  description: string;
  storyConnection: string;
  details: string[]; // placeholders until fabric and supplier are confirmed
  status: "concept";
};

export const TRAVEL_LINE_DRAFT: TravelLineItem[] = [
  {
    id: "travel-hoodie",
    name: "Travel Hoodie",
    category: "Outerwear",
    tagline: "Built like the colony. Ready for the road.",
    description:
      "A hoodie for people who move with purpose. Pack it for a long flight, wear it through a city at night, or keep it on for the whole trip.",
    storyConnection:
      "Worn by the crew on the road. Its pockets are sized for the tools a miner carries.",
    details: [
      "Fabric: [to confirm]",
      "Fit: [to confirm]",
      "Features: [pockets, hood, zips]",
      "Care: [to confirm]",
    ],
    status: "concept",
  },
  {
    id: "journey-tote",
    name: "Journey Tote",
    category: "Bags",
    tagline: "Carry the map. Carry the memory.",
    description:
      "A structured tote for the day's route: a notebook, a camera, a water bottle, and the things you can't leave behind.",
    storyConnection:
      "The bag that carries the stolen history back to the Burrows.",
    details: [
      "Size: [to confirm]",
      "Material: [to confirm]",
      "Compartments: [to confirm]",
    ],
    status: "concept",
  },
  {
    id: "passport-sleeve",
    name: "Passport Sleeve",
    category: "Accessories",
    tagline: "Every border is a story.",
    description:
      "A slim sleeve for your passport, boarding passes and cards, with a fold-out pocket for the small things that matter on the move.",
    storyConnection:
      "The crew's cover documents, kept safe between jobs.",
    details: ["Size: [to confirm]", "Material: [to confirm]"],
    status: "concept",
  },
  {
    id: "field-cap",
    name: "Field Cap",
    category: "Accessories",
    tagline: "Shade for the long walk.",
    description:
      "An unstructured cap for long days in the sun, with a breathable back panel and a cord loop for sunglasses.",
    storyConnection:
      "The cap the crew wears on the surface to blend into the tourist crowds.",
    details: ["Fit: [to confirm]", "Material: [to confirm]"],
    status: "concept",
  },
  {
    id: "travel-tee",
    name: "Travel Tee",
    category: "Tops",
    tagline: "Light enough for any climate.",
    description:
      "A lightweight tee for hot days and layered trips, with the Bantu Ants mark on the chest.",
    storyConnection:
      "The base layer for every heist and every road trip.",
    details: ["Fabric: [to confirm]", "Fit: [to confirm]"],
    status: "concept",
  },
];

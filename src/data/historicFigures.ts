// Starter set. Verify each fact against a published source before launch,
// and replace this list with your own figures when ready.
export type HistoricFigure = {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  region: string;
  role: string;
  facts: string[];
};

export const HISTORIC_FIGURES: HistoricFigure[] = [
  {
    id: "mansa-musa",
    name: "Mansa Musa",
    startYear: 1280,
    endYear: 1337,
    region: "Mali Empire",
    role: "Emperor of Mali",
    facts: [
      "Made a pilgrimage to Mecca in 1324 with a very large retinue and gold.",
      "The wealth he displayed on the journey was widely reported across the Mediterranean world.",
      "Ruled over a major trade network linking gold, salt and the wider Sahara.",
    ],
  },
  {
    id: "nzinga",
    name: "Queen Nzinga",
    startYear: 1583,
    endYear: 1663,
    region: "Ndongo & Matamba (present-day Angola)",
    role: "Queen and diplomat",
    facts: [
      "Negotiated and fought against Portuguese colonial expansion for decades.",
      "Built alliances across several kingdoms and was known for shrewd diplomacy.",
      "Remains a national symbol of resistance in Angola.",
    ],
  },
  {
    id: "asantewaa",
    name: "Yaa Asantewaa",
    startYear: 1840,
    endYear: 1921,
    region: "Ashanti Kingdom (present-day Ghana)",
    role: "Queen Mother of Ejisu",
    facts: [
      "Led the 1900 War of the Golden Stool against British colonial authority.",
      "Rallied Ashanti forces after colonial officials demanded the Golden Stool.",
      "Her leadership is widely commemorated in Ghana.",
    ],
  },
  {
    id: "nkrumah",
    name: "Kwame Nkrumah",
    startYear: 1909,
    endYear: 1972,
    region: "Gold Coast / Ghana",
    role: "First Prime Minister and President of Ghana",
    facts: [
      "Led the Gold Coast to independence in 1957, the first sub-Saharan colony to gain it.",
      "A leading voice for Pan-African unity and a driving force behind the Organization of African Unity.",
      "Overthrown in a 1966 coup while abroad.",
    ],
  },
  {
    id: "lumumba",
    name: "Patrice Lumumba",
    startYear: 1925,
    endYear: 1961,
    region: "Belgian Congo / DR Congo",
    role: "First Prime Minister of the Democratic Republic of the Congo",
    facts: [
      "Led the Congo to independence from Belgium in 1960.",
      "Removed from office months later amid political crisis.",
      "Assassinated in January 1961.",
    ],
  },
  {
    id: "makeba",
    name: "Miriam Makeba",
    startYear: 1932,
    endYear: 2008,
    region: "South Africa",
    role: "Singer and anti-apartheid activist",
    facts: [
      "Performed globally and was known as 'Mama Africa'.",
      "Her music brought South African song to international audiences.",
      "Spoke out against apartheid and was exiled for much of her career.",
    ],
  },
  {
    id: "sankara",
    name: "Thomas Sankara",
    startYear: 1949,
    endYear: 1987,
    region: "Upper Volta / Burkina Faso",
    role: "President of Burkina Faso",
    facts: [
      "Led the 1983 revolution and renamed the country in 1984 to Burkina Faso, meaning 'land of upright people'.",
      "Pushed for self-reliance, literacy and women's rights during his time in office.",
      "Assassinated in 1987.",
    ],
  },
  {
    id: "maathai",
    name: "Wangari Maathai",
    startYear: 1940,
    endYear: 2011,
    region: "Kenya",
    role: "Founder of the Green Belt Movement",
    facts: [
      "Founded the Green Belt Movement in 1977, which has planted tens of millions of trees.",
      "Won the Nobel Peace Prize in 2004, the first African woman to do so.",
      "Connected environmental protection with democracy and women's rights.",
    ],
  },
];

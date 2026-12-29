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
  {
    id: "sunni-ali-ber",
    name: "Sunni Ali Ber",
    startYear: 1464,
    endYear: 1492,
    region: "Songhai Empire (present-day Mali)",
    role: "Emperor of Songhai",
    facts: [
      "Expanded the Songhai Empire along the Niger River and built a large standing army and navy.",
      "Took control of Timbuktu in 1468, a major centre of scholarship and trade.",
      "His reign laid the groundwork for Songhai as one of West Africa's great empires.",
    ],
  },
  {
    id: "queen-amina",
    name: "Queen Amina of Zazzau",
    startYear: 1576,
    endYear: 1610,
    region: "Zazzau (present-day northern Nigeria)",
    role: "Warrior queen",
    facts: [
      "Dates and deeds come largely from oral tradition and later written chronicles, so details vary by source.",
      "Remembered as a military leader who expanded Zazzau's territory and defended its borders.",
      "Her name is still widely honoured in Hausa history and in Nigerian culture today.",
    ],
  },
  {
    id: "behanzin",
    name: "King Behanzin",
    startYear: 1844,
    endYear: 1906,
    region: "Kingdom of Dahomey (present-day Benin)",
    role: "King of Dahomey",
    facts: [
      "Led Dahomey's resistance to French colonial conquest in the 1890s.",
      "Was exiled by the French to Martinique and later to Algeria.",
      "Remains a symbol of African resistance to colonial rule in Benin.",
    ],
  },
  {
    id: "sekhukhune",
    name: "King Sekhukhune",
    startYear: 1810,
    endYear: 1882,
    region: "Bapedi kingdom (present-day South Africa)",
    role: "Paramount chief of the Bapedi",
    facts: [
      "Resisted Boer and British expansion into Bapedi territory in the 1870s.",
      "His stronghold in the Transvaal was a centre of Pedi political and military power.",
      "Remembered as a leader who defended his people's land and sovereignty.",
    ],
  },
  {
    id: "louverture",
    name: "Toussaint Louverture",
    startYear: 1743,
    endYear: 1803,
    region: "Saint-Domingue (present-day Haiti)",
    role: "Revolutionary leader and governor-general",
    facts: [
      "Rose to lead the Haitian Revolution, the uprising of enslaved people that led to Haiti's independence.",
      "Served as governor-general of Saint-Domingue before his arrest by French forces in 1802.",
      "Died in a French prison in 1803, months before Haiti declared independence.",
    ],
  },
  {
    id: "douglass",
    name: "Frederick Douglass",
    startYear: 1818,
    endYear: 1895,
    region: "United States",
    role: "Abolitionist, writer and orator",
    facts: [
      "Escaped from slavery in 1838 and became one of the leading voices against slavery.",
      "His 1845 autobiography, Narrative of the Life of Frederick Douglass, was a bestseller.",
      "Edited The North Star and later served as US minister to Haiti.",
    ],
  },
  {
    id: "garvey",
    name: "Marcus Garvey",
    startYear: 1887,
    endYear: 1940,
    region: "Jamaica / United States",
    role: "Founder of the Universal Negro Improvement Association",
    facts: [
      "Founded the Universal Negro Improvement Association (UNIA) in 1914.",
      "Built one of the largest Black mass movements of the early 20th century, with a strong focus on African pride and self-reliance.",
      "Deported from the United States in 1927; his Pan-African ideas influenced later movements.",
    ],
  },
  {
    id: "haile-selassie",
    name: "Haile Selassie",
    startYear: 1892,
    endYear: 1975,
    region: "Ethiopia",
    role: "Emperor of Ethiopia",
    facts: [
      "Ruled Ethiopia from 1930 until he was deposed in 1974.",
      "Addressed the League of Nations in 1936 after Italy invaded Ethiopia.",
      "Ethiopia's capital, Addis Ababa, hosted the founding of the Organization of African Unity in 1963.",
    ],
  },
  {
    id: "mandela",
    name: "Nelson Mandela",
    startYear: 1918,
    endYear: 2013,
    region: "South Africa",
    role: "Anti-apartheid leader and first democratically elected president of South Africa",
    facts: [
      "Spent 27 years in prison for his opposition to apartheid, much of it on Robben Island.",
      "Led South Africa's transition to democracy and became its first democratically elected president in 1994.",
      "Shared the 1993 Nobel Peace Prize with F. W. de Klerk.",
    ],
  },
];

export const getCitySlug = (name = '') =>
  name.toLowerCase().trim().replace(/\s+/g, '-');

export const citiesData = [
  {
    id: 1,
    slug: "amritsar",
    name: "Amritsar",
    region: "Majha",
    tagline: "The spiritual heart of Punjab",
    description: "Explore iconic Sikh heritage, historic landmarks and vibrant Punjabi food culture.",
    highlights: ["Golden Temple", "Jallianwala Bagh", "Wagah Border"],
    icon: "fa-place-of-worship",
    image: "/assets/images/amritsar.jpg",
    imageSource: "https://commons.wikimedia.org/wiki/File:The_Golden_Temple_in_Amritsar.jpg",
    imageCredit: "BENNY GROSS.1 / Wikimedia Commons (CC0)"
  },
  {
    id: 2,
    slug: "patiala",
    name: "Patiala",
    region: "Malwa",
    tagline: "The royal city",
    description: "Discover magnificent palaces, traditional architecture and Punjabi royal heritage.",
    highlights: ["Qila Mubarak", "Sheesh Mahal", "Baradari Gardens"],
    icon: "fa-landmark",
    image: "/assets/images/patiala.jpg"
  },
  {
    id: 3,
    slug: "bathinda",
    name: "Bathinda",
    region: "Malwa",
    tagline: "History of the Malwa region",
    description: "Explore historic forts, religious landmarks and peaceful lakes.",
    highlights: ["Qila Mubarak", "Damdama Sahib", "Thermal Lakes"],
    icon: "fa-fort-awesome",
    image: "/assets/images/bathinda.jpg"
  },
  {
    id: 4,
    slug: "ludhiana",
    name: "Ludhiana",
    region: "Malwa",
    tagline: "Punjab's industrial powerhouse",
    description: "Experience bustling markets, museums and local Punjabi culture.",
    highlights: ["Punjab Agricultural University Museum", "Maharaja Ranjit Singh War Museum", "Phillaur Fort"],
    icon: "fa-city",
    image: "/assets/images/ludhiana.jpg"
  },
  {
    id: 5,
    slug: "jalandhar",
    name: "Jalandhar",
    region: "Doaba",
    tagline: "Tradition meets modern Punjab",
    description: "Discover cultural attractions, religious sites and local experiences.",
    highlights: ["Devi Talab Mandir", "Jang-e-Azadi Memorial", "Rangla Punjab Haveli"],
    icon: "fa-building",
    image: "/assets/images/jalandhar.jpg"
  },
  {
    id: 6,
    slug: "kapurthala",
    name: "Kapurthala",
    region: "Doaba",
    tagline: "The city of palaces",
    description: "Explore European-inspired architecture and beautiful historic landmarks.",
    highlights: ["Jagatjit Palace", "Moorish Mosque", "Kanjli Wetland"],
    icon: "fa-building-columns",
    image: "/assets/images/kapurthala.jpg"
  },
  {
    id: 7,
    slug: "anandpur-sahib",
    name: "Anandpur Sahib",
    region: "Malwa",
    tagline: "A city of Sikh heritage",
    description: "Experience significant Sikh historical sites and cultural landmarks.",
    highlights: ["Virasat-e-Khalsa", "Takht Sri Kesgarh Sahib", "Gurdwara Anandgarh Sahib"],
    icon: "fa-place-of-worship",
    image: "/assets/images/anandpur_sahib.jpg"
  },
  {
    id: 8,
    slug: "pathankot",
    name: "Pathankot",
    region: "Majha",
    tagline: "Gateway to the hills",
    description: "Discover historic sites and scenic surroundings near the Himalayan foothills.",
    highlights: ["Ranjit Sagar Dam", "Shahpurkandi Fort", "Mukteshwar Mahadev Temple"],
    icon: "fa-mountain-sun",
    image: "/assets/images/pathankot.jpg"
  },
  {
    id: 9,
    slug: "rupnagar",
    name: "Rupnagar",
    region: "Doaba",
    tagline: "Ancient history and river landscapes",
    description: "Explore archaeological heritage and scenic locations around the Sutlej.",
    highlights: ["Ropar Archaeological Museum", "Ropar Wetland", "Virasat-e-Khalsa Belt"],
    icon: "fa-water",
    image: "/assets/images/rupnagar.jpg"
  },
  {
    id: 10,
    slug: "faridkot",
    name: "Faridkot",
    region: "Malwa",
    tagline: "A royal heritage destination",
    description: "Discover historic buildings and the cultural heritage of southwestern Punjab.",
    highlights: ["Qila Mubarak", "Raj Mahal", "Gurdwara Tilla Baba Farid"],
    icon: "fa-chess-rook",
    image: "/assets/images/faridkot.jpg"
  },
  {
    id: 11,
    slug: "ferozepur",
    name: "Ferozepur",
    region: "Malwa",
    tagline: "Stories of India's freedom struggle",
    description: "Explore historic memorials and important sites connected with India's history.",
    highlights: ["National Martyrs Memorial", "Saragarhi Memorial", "Ferozeshah War Memorial"],
    icon: "fa-monument",
    image: "/assets/images/ferozepur.jpg"
  },
  {
    id: 12,
    slug: "hoshiarpur",
    name: "Hoshiarpur",
    region: "Doaba",
    tagline: "Heritage and nature",
    description: "Discover traditional crafts, religious sites and the scenic foothills.",
    highlights: ["Dholbaha", "Takhni-Rehmapur Wildlife Sanctuary", "Shivalik Foothills"],
    icon: "fa-tree",
    image: "/assets/images/hoshiarpur.jpg"
  }
];

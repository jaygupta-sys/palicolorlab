export type PortfolioCategory =
  | "All work"
  | "Weddings"
  | "Bridal & Jewelry"
  | "Pre-Wedding"
  | "Cinema & Commercial"
  | "Reception & Events"
  | "Studio & Prints";

export interface PortfolioItem {
  id: string;
  src: string;
  alt: string;
  category: Exclude<PortfolioCategory, "All work">;
  aspect: "landscape" | "portrait" | "square";
}

export const PORTFOLIO_CATEGORIES: Exclude<PortfolioCategory, "All work">[] = [
  "Weddings",
  "Bridal & Jewelry",
  "Pre-Wedding",
  "Cinema & Commercial",
  "Reception & Events",
  "Studio & Prints",
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "p-1",
    src: "/Gallery _ Pali Color Lab/imgi_11_a (10).jpg",
    alt: "Sikh wedding couple portrait in warm sandstone courtyard",
    category: "Weddings",
    aspect: "landscape",
  },
  {
    id: "p-2",
    src: "/Gallery _ Pali Color Lab/imgi_12_a (11).jpg",
    alt: "Bridal jewelry and mehndi close-up detail",
    category: "Bridal & Jewelry",
    aspect: "square",
  },
  {
    id: "p-3",
    src: "/Gallery _ Pali Color Lab/imgi_5_a (4).jpg",
    alt: "Flowing white gown coastal pre-wedding editorial",
    category: "Pre-Wedding",
    aspect: "landscape",
  },
  {
    id: "p-4",
    src: "/Gallery _ Pali Color Lab/imgi_28_Cinematography.jpg",
    alt: "Cinema camera rig silhouette at sunset",
    category: "Cinema & Commercial",
    aspect: "landscape",
  },
  {
    id: "p-5",
    src: "/Gallery _ Pali Color Lab/imgi_10_a (9).jpg",
    alt: "Traditional bridal full-length studio portrait",
    category: "Bridal & Jewelry",
    aspect: "portrait",
  },
  {
    id: "p-6",
    src: "/Gallery _ Pali Color Lab/imgi_7_a (6).jpg",
    alt: "Royal palace archway couple portrait under red chandelier",
    category: "Weddings",
    aspect: "landscape",
  },
  {
    id: "p-7",
    src: "/Gallery _ Pali Color Lab/imgi_19_a (18).jpg",
    alt: "Evening reception couple portrait",
    category: "Reception & Events",
    aspect: "landscape",
  },
  {
    id: "p-8",
    src: "/Gallery _ Pali Color Lab/imgi_23_a (4).jpg",
    alt: "Pali Color Lab framed wall prints and studio display",
    category: "Studio & Prints",
    aspect: "landscape",
  },
  {
    id: "p-9",
    src: "/Gallery _ Pali Color Lab/imgi_8_a (7).jpg",
    alt: "Soft ivory tone couple pre-wedding portrait",
    category: "Pre-Wedding",
    aspect: "landscape",
  },
  {
    id: "p-10",
    src: "/Gallery _ Pali Color Lab/imgi_14_a (13).jpg",
    alt: "Crimson veil bridal portrait with kaleere",
    category: "Bridal & Jewelry",
    aspect: "portrait",
  },
  {
    id: "p-11",
    src: "/Gallery _ Pali Color Lab/imgi_13_a (12).jpg",
    alt: "Groom and bride traditional wedding portrait",
    category: "Weddings",
    aspect: "portrait",
  },
  {
    id: "p-12",
    src: "/Gallery _ Pali Color Lab/imgi_20_a (19).jpg",
    alt: "Chandelier reception couple full portrait",
    category: "Reception & Events",
    aspect: "portrait",
  },
  {
    id: "p-13",
    src: "/Gallery _ Pali Color Lab/imgi_6_a (5).jpg",
    alt: "Wide coastal shoreline pre-wedding frame",
    category: "Pre-Wedding",
    aspect: "landscape",
  },
  {
    id: "p-14",
    src: "/Gallery _ Pali Color Lab/imgi_15_a (14).jpg",
    alt: "Studio-lit Sikh wedding couple portrait",
    category: "Weddings",
    aspect: "portrait",
  },
  {
    id: "p-15",
    src: "/Gallery _ Pali Color Lab/imgi_18_a (17).jpg",
    alt: "Bridal nath and henna hand detail",
    category: "Bridal & Jewelry",
    aspect: "square",
  },
  {
    id: "p-16",
    src: "/Gallery _ Pali Color Lab/imgi_3_a (2).jpg",
    alt: "Reception studio portrait in evening attire",
    category: "Reception & Events",
    aspect: "square",
  },
  {
    id: "p-17",
    src: "/Gallery _ Pali Color Lab/imgi_22_a (5).jpg",
    alt: "Pali Color Lab photo gifts, mugs and print counter",
    category: "Studio & Prints",
    aspect: "landscape",
  },
  {
    id: "p-18",
    src: "/Gallery _ Pali Color Lab/imgi_16_a (15).jpg",
    alt: "Candid warm-lit Sikh wedding couple",
    category: "Weddings",
    aspect: "landscape",
  },
  {
    id: "p-19",
    src: "/Gallery _ Pali Color Lab/imgi_21_a (20).jpg",
    alt: "Ring ceremony portrait in warm bokeh",
    category: "Reception & Events",
    aspect: "portrait",
  },
  {
    id: "p-20",
    src: "/Gallery _ Pali Color Lab/imgi_24_a (3).jpg",
    alt: "Pali Color Lab reception and custom print shelves",
    category: "Studio & Prints",
    aspect: "landscape",
  },
  {
    id: "p-21",
    src: "/Gallery _ Pali Color Lab/imgi_4_a (3).jpg",
    alt: "Reception gown full-length studio frame",
    category: "Reception & Events",
    aspect: "portrait",
  },
];

export const CATEGORY_THUMBNAILS: Record<
  Exclude<PortfolioCategory, "All work">,
  string
> = {
  Weddings: "/Gallery _ Pali Color Lab/imgi_11_a (10).jpg",
  "Bridal & Jewelry": "/Gallery _ Pali Color Lab/imgi_12_a (11).jpg",
  "Pre-Wedding": "/Gallery _ Pali Color Lab/imgi_5_a (4).jpg",
  "Cinema & Commercial": "/Gallery _ Pali Color Lab/imgi_28_Cinematography.jpg",
  "Reception & Events": "/Gallery _ Pali Color Lab/imgi_19_a (18).jpg",
  "Studio & Prints": "/Gallery _ Pali Color Lab/imgi_23_a (4).jpg",
};

export interface NumberCardData {
  id: string;
  indexLabel: string;
  targetNumber: number;
  suffix: string;
  caption: string;
  image: string;
  imagePosition?: string;
  gradient: string;
}

export const NUMBERS_CARDS: NumberCardData[] = [
  {
    id: "num-1",
    indexLabel: "01",
    targetNumber: 21,
    suffix: "+",
    caption: "curated portfolio frames showcased here",
    image: "/Gallery _ Pali Color Lab/imgi_11_a (10).jpg",
    imagePosition: "object-center",
    gradient:
      "linear-gradient(160deg, #D9480F 0%, #B85D19 52%, #7C4D1B 100%)",
  },
  {
    id: "num-2",
    indexLabel: "02",
    targetNumber: 6,
    suffix: "",
    caption: "dedicated photography & lab disciplines",
    image: "/Gallery _ Pali Color Lab/imgi_12_a (11).jpg",
    imagePosition: "object-[50%_25%]",
    gradient:
      "linear-gradient(160deg, #E11D48 0%, #B91C1C 45%, #854D0E 100%)",
  },
  {
    id: "num-3",
    indexLabel: "03",
    targetNumber: 100,
    suffix: "%",
    caption: "in-house color calibration & retouching",
    image: "/Gallery _ Pali Color Lab/imgi_19_a (18).jpg",
    imagePosition: "object-center",
    gradient:
      "linear-gradient(160deg, #D4A373 0%, #F59E0B 55%, #B45309 100%)",
  },
  {
    id: "num-4",
    indexLabel: "04",
    targetNumber: 4,
    suffix: "K",
    caption: "cinema production & archival print clarity",
    image: "/Gallery _ Pali Color Lab/imgi_5_a (4).jpg",
    imagePosition: "object-center",
    gradient:
      "linear-gradient(160deg, #38BDF8 0%, #0EA5E9 48%, #0F766E 100%)",
  },
];

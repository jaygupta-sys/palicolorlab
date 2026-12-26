export interface HeroSlide {
  id: string;
  category: string;
  headlineTop: string;
  headlineBottom: string;
  interactiveWords: [string, string, string];
  tagline: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  gradient: string;
  ambientGlow: string;
  headlineColor: string;
  headlineGradient: [string, string];
  isLightTheme: boolean;
  infoBlocks: {
    title: string;
    subtitle: string;
  }[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "wedding-photography",
    category: "WEDDING PHOTOGRAPHY",
    headlineTop: "REAL",
    headlineBottom: "moments.",
    interactiveWords: ["weddings.", "stories.", "moments."],
    tagline: "Timeless stories, beautifully captured.",
    image: "/Gallery _ Pali Color Lab/imgi_11_a (10).jpg",
    imageAlt:
      "Bride and groom wedding portrait at a warm sandstone courtyard by Pali Color Lab",
    imagePosition: "object-center",
    gradient:
      "radial-gradient(circle at 22% 35%, rgba(255, 118, 52, 0.92) 0%, transparent 55%), radial-gradient(circle at 78% 58%, rgba(217, 136, 98, 0.85) 0%, transparent 52%), linear-gradient(125deg, #D9481E 0%, #B8523A 50%, #6D291E 100%)",
    ambientGlow:
      "radial-gradient(circle at 72% 48%, rgba(255, 205, 148, 0.22), transparent 58%)",
    headlineColor: "#FFF3D6",
    headlineGradient: ["#FFFFFF", "#FCD34D"],
    isLightTheme: false,
    infoBlocks: [
      { title: "Weddings", subtitle: "Candid, Bridal & Pre-Wedding" },
      { title: "Cinema", subtitle: "Story-driven wedding films" },
      { title: "Studio", subtitle: "Pali Color Lab, Ludhiana" },
    ],
  },
  {
    id: "commercial-cinema",
    category: "COMMERCIAL & CINEMA",
    headlineTop: "REAL",
    headlineBottom: "visuals.",
    interactiveWords: ["brands.", "campaigns.", "visuals."],
    tagline: "Creative visuals that make brands stand out.",
    image: "/Gallery _ Pali Color Lab/imgi_28_Cinematography.jpg",
    imageAlt: "Cinema camera rig production shoot at sunset by Pali Color Lab",
    imagePosition: "object-center",
    gradient:
      "radial-gradient(circle at 20% 42%, rgba(79, 47, 214, 0.92) 0%, transparent 55%), radial-gradient(circle at 82% 48%, rgba(249, 115, 22, 0.88) 0%, transparent 55%), linear-gradient(125deg, #4328D6 0%, #86368A 52%, #EA580C 100%)",
    ambientGlow:
      "radial-gradient(circle at 75% 45%, rgba(255, 155, 80, 0.22), transparent 55%)",
    headlineColor: "#9CE632",
    headlineGradient: ["#B4F542", "#4ADE80"],
    isLightTheme: false,
    infoBlocks: [
      { title: "Campaigns", subtitle: "Brand & editorial shoots" },
      { title: "Production", subtitle: "Cinema rigs & studio lighting" },
      { title: "Studio", subtitle: "Pali Color Lab, Ludhiana" },
    ],
  },
  {
    id: "jewelry-detail",
    category: "PRODUCT & DETAIL",
    headlineTop: "REAL",
    headlineBottom: "details.",
    interactiveWords: ["macro.", "craft.", "details."],
    tagline: "Every product and ornament deserves its perfect frame.",
    image: "/Gallery _ Pali Color Lab/imgi_12_a (11).jpg",
    imageAlt:
      "Close-up macro detail of bridal jewelry and craftsmanship by Pali Color Lab",
    imagePosition: "object-[50%_30%]",
    gradient:
      "radial-gradient(circle at 72% 42%, rgba(214, 116, 126, 0.78) 0%, transparent 54%), radial-gradient(circle at 18% 58%, rgba(138, 34, 48, 0.95) 0%, transparent 58%), linear-gradient(125deg, #8E2433 0%, #BA525E 52%, #6E1C28 100%)",
    ambientGlow:
      "radial-gradient(circle at 75% 45%, rgba(255, 210, 190, 0.2), transparent 56%)",
    headlineColor: "#FFFFFF",
    headlineGradient: ["#FFFFFF", "#FFE4E6"],
    isLightTheme: false,
    infoBlocks: [
      { title: "Macro & Studio", subtitle: "Crisp detail & true color" },
      { title: "E-Commerce", subtitle: "Catalog & lifestyle frames" },
      { title: "Studio", subtitle: "Pali Color Lab, Ludhiana" },
    ],
  },
  {
    id: "editorial-prewedding",
    category: "EDITORIAL & PRE-WEDDING",
    headlineTop: "PURE",
    headlineBottom: "emotion.",
    interactiveWords: ["light.", "frames.", "emotion."],
    tagline: "Natural light, effortless poise, unforgettable frames.",
    image: "/Gallery _ Pali Color Lab/imgi_5_a (4).jpg",
    imageAlt:
      "Editorial pre-wedding portrait in flowing white gown by the ocean by Pali Color Lab",
    imagePosition: "object-center",
    gradient:
      "radial-gradient(circle at 72% 38%, rgba(135, 222, 240, 0.85) 0%, transparent 56%), radial-gradient(circle at 20% 55%, rgba(34, 168, 204, 0.92) 0%, transparent 56%), linear-gradient(125deg, #27AED0 0%, #5CCCE3 52%, #1D89AA 100%)",
    ambientGlow:
      "radial-gradient(circle at 75% 45%, rgba(255, 255, 255, 0.24), transparent 55%)",
    headlineColor: "#231B16",
    headlineGradient: ["#2A201A", "#120D0A"],
    isLightTheme: true,
    infoBlocks: [
      { title: "Destination", subtitle: "Coastal & outdoor editorials" },
      { title: "Portraits", subtitle: "Natural-light storytelling" },
      { title: "Studio", subtitle: "Pali Color Lab, Ludhiana" },
    ],
  },
  {
    id: "printing-creative",
    category: "PRINTING & FINE ART",
    headlineTop: "MADE TO",
    headlineBottom: "legacy.",
    interactiveWords: ["prints.", "albums.", "legacy."],
    tagline: "Turning beautiful memories into archival prints & albums.",
    image: "/Gallery _ Pali Color Lab/imgi_7_a (6).jpg",
    imageAlt:
      "Fine-art royal palace portrait framed in warm gold and crimson tones by Pali Color Lab",
    imagePosition: "object-center",
    gradient:
      "radial-gradient(circle at 74% 38%, rgba(190, 62, 42, 0.35) 0%, transparent 50%), radial-gradient(circle at 24% 45%, rgba(13, 66, 74, 0.95) 0%, transparent 58%), linear-gradient(125deg, #083339 0%, #0C2342 54%, #3B2814 100%)",
    ambientGlow:
      "radial-gradient(circle at 76% 45%, rgba(245, 196, 81, 0.2), transparent 58%)",
    headlineColor: "#F6C453",
    headlineGradient: ["#FDE047", "#D97706"],
    isLightTheme: false,
    infoBlocks: [
      { title: "Fine Prints", subtitle: "Archival lab & wall frames" },
      { title: "Albums & Gifts", subtitle: "Custom photobooks & keepsakes" },
      { title: "Studio", subtitle: "Pali Color Lab, Ludhiana" },
    ],
  },
];

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export interface OrbitalHighlight {
  id: string;
  label: string;
  badgeLines: string[];
  rating: number;
  quote: string;
  author: string;
  ring: "inner" | "middle" | "outer";
  angleDeg: number;
  darkBadge?: boolean;
}

export interface ShowcaseCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imagePosition?: string;
  badgeText: string;
  badgeColor: string;
}

export const ORBITAL_HIGHLIGHTS: OrbitalHighlight[] = [
  // Inner Ring (5 nodes)
  {
    id: "bridal",
    label: "Bridal Portraits",
    badgeLines: ["BRIDAL", "STUDIO"],
    rating: 5,
    quote:
      "Every detail of our wedding and bridal portraits was captured with warmth, natural skin tones, and zero artificial look.",
    author: "Bridal & Wedding Studio — Ludhiana",
    ring: "inner",
    angleDeg: 18,
  },
  {
    id: "cinema",
    label: "4K Cinema",
    badgeLines: ["4K", "CINEMA"],
    rating: 5,
    quote:
      "Their cinematography team framed every ceremony like a feature film—smooth grading, crisp audio, and timeless pacing.",
    author: "Wedding & Brand Films",
    ring: "inner",
    angleDeg: 90,
  },
  {
    id: "prints",
    label: "Color Lab",
    badgeLines: ["PALI", "COLOR LAB"],
    rating: 5,
    quote:
      "True-to-life archival prints and handcrafted wedding albums with rich contrast and museum-grade paper finishes.",
    author: "Pali Color Lab Printing",
    ring: "inner",
    angleDeg: 162,
  },
  {
    id: "macro",
    label: "Jewelry & Detail",
    badgeLines: ["JEWELRY", "MACRO"],
    rating: 5,
    quote:
      "Sharp macro lighting that brings out every stone, texture, and metallic reflection without harsh glare.",
    author: "Jewelry & Product Shoots",
    ring: "inner",
    angleDeg: 234,
  },
  {
    id: "albums",
    label: "Custom Albums",
    badgeLines: ["CUSTOM", "ALBUMS"],
    rating: 5,
    quote:
      "Lay-flat luxury photobooks and custom framed wall prints calibrated directly inside Pali Color Lab.",
    author: "Albums & Keepsakes",
    ring: "inner",
    angleDeg: 306,
  },

  // Middle Ring (7 nodes)
  {
    id: "prewedding",
    label: "Pre-Wedding",
    badgeLines: ["PRE-", "WEDDING"],
    rating: 5,
    quote:
      "Effortless direction and golden-hour framing that made our destination pre-wedding shoot feel completely natural.",
    author: "Destination & Outdoor Editorials",
    ring: "middle",
    angleDeg: 0,
  },
  {
    id: "commercial",
    label: "Brand Shoots",
    badgeLines: ["BRAND", "SHOOTS"],
    rating: 5,
    quote:
      "Studio-lit campaign visuals ready for print catalogs, hoardings, and high-converting digital storefronts.",
    author: "Commercial & Apparel Brands",
    ring: "middle",
    angleDeg: 51,
    darkBadge: true,
  },
  {
    id: "portraits",
    label: "Family Studio",
    badgeLines: ["FAMILY", "STUDIO"],
    rating: 5,
    quote:
      "A welcoming indoor studio environment in Ludhiana for timeless family portraits and milestone celebrations.",
    author: "Indoor Studio Sessions",
    ring: "middle",
    angleDeg: 103,
  },
  {
    id: "retouching",
    label: "Color Grading",
    badgeLines: ["COLOR", "GRADING"],
    rating: 5,
    quote:
      "Dedicated in-house color correction ensuring consistent, true-tone output from camera sensor to final print.",
    author: "In-House Color Lab",
    ring: "middle",
    angleDeg: 154,
  },
  {
    id: "ecommerce",
    label: "E-Commerce",
    badgeLines: ["E-COMM", "CATALOG"],
    rating: 5,
    quote:
      "Clean, color-accurate product frames tailored for fashion, footwear, and lifestyle storefronts.",
    author: "E-Commerce Photography",
    ring: "middle",
    angleDeg: 205,
  },
  {
    id: "events",
    label: "Live Events",
    badgeLines: ["LIVE", "EVENTS"],
    rating: 5,
    quote:
      "Discreet, fast-moving coverage for receptions, corporate launches, and cultural evenings across Punjab.",
    author: "Event & Editorial Coverage",
    ring: "middle",
    angleDeg: 257,
  },
  {
    id: "frames",
    label: "Wall Frames",
    badgeLines: ["WALL", "FRAMES"],
    rating: 5,
    quote:
      "Museum-grade gallery frames and custom canvas prints crafted to preserve your finest moments.",
    author: "Fine Art Framing",
    ring: "middle",
    angleDeg: 309,
  },

  // Outer Ring (9 nodes)
  {
    id: "apparel",
    label: "Apparel & Fashion",
    badgeLines: ["APPAREL", "FASHION"],
    rating: 5,
    quote:
      "Editorial lookbooks and studio fashion shoots designed for Ludhiana's leading apparel and knitwear labels.",
    author: "Fashion & Lookbook Studio",
    ring: "outer",
    angleDeg: 12,
  },
  {
    id: "heritage",
    label: "Heritage Weddings",
    badgeLines: ["HERITAGE", "WEDDING"],
    rating: 5,
    quote:
      "Rich architectural framing and candid storytelling that honors every Punjabi wedding tradition.",
    author: "Heritage Wedding Coverage",
    ring: "outer",
    angleDeg: 52,
  },
  {
    id: "drone",
    label: "Aerial Cinema",
    badgeLines: ["AERIAL", "DRONE"],
    rating: 5,
    quote:
      "Sweeping 4K aerial perspectives for grand wedding venues, destination shoots, and commercial properties.",
    author: "Aerial Cinematography",
    ring: "outer",
    angleDeg: 92,
    darkBadge: true,
  },
  {
    id: "gifts",
    label: "Photo Keepsakes",
    badgeLines: ["PHOTO", "GIFTS"],
    rating: 5,
    quote:
      "Personalised photo gifts, acrylic blocks, and archival keepsakes printed in-house with vibrant clarity.",
    author: "Personalised Lab Products",
    ring: "outer",
    angleDeg: 132,
  },
  {
    id: "corporate",
    label: "Corporate Headshots",
    badgeLines: ["STUDIO", "PORTRAIT"],
    rating: 5,
    quote:
      "Polished executive portraits and team photography with controlled studio lighting.",
    author: "Corporate & Executive Studio",
    ring: "outer",
    angleDeg: 172,
  },
  {
    id: "maternity",
    label: "Milestone Shoots",
    badgeLines: ["MILESTONE", "SHOOTS"],
    rating: 5,
    quote:
      "Warm, intimate studio sessions celebrating maternity, newborn, and family milestones.",
    author: "Maternity & Kids Studio",
    ring: "outer",
    angleDeg: 212,
  },
  {
    id: "fineart",
    label: "Fine Art Prints",
    badgeLines: ["FINE ART", "PRINTS"],
    rating: 5,
    quote:
      "Richly textured archival prints produced on calibrated color lab printers for lasting brilliance.",
    author: "Archival Print Lab",
    ring: "outer",
    angleDeg: 252,
  },
  {
    id: "product",
    label: "Product Studio",
    badgeLines: ["PRODUCT", "STUDIO"],
    rating: 5,
    quote:
      "Creative tabletop styling and crisp packshots that make every product stand out.",
    author: "Commercial Product Studio",
    ring: "outer",
    angleDeg: 292,
  },
  {
    id: "candid",
    label: "Candid Stories",
    badgeLines: ["CANDID", "STORIES"],
    rating: 5,
    quote:
      "Unscripted laughter, quiet glances, and authentic emotion captured without interrupting the moment.",
    author: "Candid Wedding Team",
    ring: "outer",
    angleDeg: 332,
  },
];

export const SHOWCASE_COLUMN_LEFT: ShowcaseCard[] = [
  {
    id: "heritage-wedding",
    title: "Heritage Weddings",
    subtitle: "Warm sandstone & candid couple storytelling",
    image: "/Gallery _ Pali Color Lab/imgi_11_a (10).jpg",
    imagePosition: "object-center",
    badgeText: "W",
    badgeColor: "#D9481E",
  },
  {
    id: "bridal-macro",
    title: "Bridal & Jewelry Detail",
    subtitle: "Macro precision for ornaments & mehndi",
    image: "/Gallery _ Pali Color Lab/imgi_12_a (11).jpg",
    imagePosition: "object-[50%_30%]",
    badgeText: "J",
    badgeColor: "#8E2433",
  },
  {
    id: "royal-portraits",
    title: "Royal Palace Portraits",
    subtitle: "Dramatic studio & architectural lighting",
    image: "/Gallery _ Pali Color Lab/imgi_7_a (6).jpg",
    imagePosition: "object-center",
    badgeText: "P",
    badgeColor: "#083339",
  },
  {
    id: "couple-classics",
    title: "Timeless Couple Frames",
    subtitle: "Soft editorial tones & natural expressions",
    image: "/Gallery _ Pali Color Lab/imgi_8_a (7).jpg",
    imagePosition: "object-center",
    badgeText: "C",
    badgeColor: "#9A6B42",
  },
];

export const SHOWCASE_COLUMN_RIGHT: ShowcaseCard[] = [
  {
    id: "cinema-production",
    title: "Commercial & Cinema",
    subtitle: "Full cinema rigs for brand & wedding films",
    image: "/Gallery _ Pali Color Lab/imgi_28_Cinematography.jpg",
    imagePosition: "object-center",
    badgeText: "4K",
    badgeColor: "#4328D6",
  },
  {
    id: "coastal-editorial",
    title: "Destination Editorials",
    subtitle: "Flowing natural-light pre-wedding stories",
    image: "/Gallery _ Pali Color Lab/imgi_5_a (4).jpg",
    imagePosition: "object-center",
    badgeText: "E",
    badgeColor: "#1D89AA",
  },
  {
    id: "evening-glamour",
    title: "Reception & Glamour",
    subtitle: "Rich evening portraits & bespoke grading",
    image: "/Gallery _ Pali Color Lab/imgi_19_a (18).jpg",
    imagePosition: "object-center",
    badgeText: "G",
    badgeColor: "#B45309",
  },
  {
    id: "bridal-tradition",
    title: "Traditional Bridal",
    subtitle: "Vibrant ceremonial attire & archival prints",
    image: "/Gallery _ Pali Color Lab/imgi_10_a (9).jpg",
    imagePosition: "object-top",
    badgeText: "B",
    badgeColor: "#991B1B",
  },
];

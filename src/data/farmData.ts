export type FishCategory =
  | "All"
  | "Guppies"
  | "Platies"
  | "Cichlids"
  | "Swordtails"
  | "Shrimp"
  | "Live Food & Feeds"
  | "Bettas & Zebras";

export interface CareSheet {
  tankSize: string;
  temperature: string;
  phHardness: string;
  temperament: string;
  diet: string;
  tip: string;
}

export interface FishItem {
  id: string;
  index: string;
  name: string;
  category: Exclude<FishCategory, "All">;
  shortDescription: string;
  careNote: string;
  availabilityLabel: string;
  imageSrc: string;
  hoverImageSrc: string;
  hasDedicatedStudioAlt: boolean;
  imageAlt: string;
  visualCaption: string;
  isRepresentativeVisual: boolean;
  featured?: boolean;
  careSheet: CareSheet;
}

export interface HeroScene {
  id: string;
  index: string;
  label: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface AtlasCategoryRow {
  index: string;
  category: Exclude<FishCategory, "All">;
  headline: string;
  subtitle: string;
  count: number;
  previewImage: string;
  studioImage: string;
}

export interface TrustHighlight {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface DeliveryStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface YouTubeGuide {
  id: string;
  /** Catalogue category slugs this guide relates to. Used for internal links to the shop. */
  categorySlugs: string[];
  videoId: string;
  topic: string;
  title: string;
  originalTitle: string;
  tags: string[];
  viewsLabel: string;
  url: string;
  summary: string;
}

export interface SocialPostItem {
  id: string;
  platform: "YouTube" | "YouTube Community" | "YouTube Shorts" | "Facebook";
  title: string;
  excerpt: string;
  url: string;
  ctaLabel: string;
  videoId?: string;
  fallbackImage: string;
  fallbackImageAlt: string;
  isRepresentativeVisual?: boolean;
  todoNote?: string;
}

export const WHATSAPP_NUMBER = "918129120437";

export function buildFishEnquiryMessage(fishName: string, qty = 1): string {
  const safeQty = Math.max(1, Math.min(99, Math.floor(qty) || 1));
  return `Hello Midhula Farm Hut, I am interested in ${fishName} × ${safeQty}. Could you please share current availability, price and delivery details?`;
}

export function buildBagEnquiryMessage(
  items: { name: string; qty: number }[]
): string {
  const lines = items
    .filter((item) => item.qty > 0)
    .map((item) => `• ${item.name} × ${item.qty}`);
  if (lines.length === 0) {
    return "Hello Midhula Farm Hut, I would like to enquire about current ornamental fish availability, prices and delivery details.";
  }
  return `Hello Midhula Farm Hut, I would like to enquire about:\n${lines.join("\n")}\n\nPlease share current availability, price and delivery details.`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const BRAND_INFO = {
  name: "Midhula Farm Hut",
  tagline: "Ornamental Fish Farm & Live Feeds · Thrissur, Kerala",
  founderHandle: "@t_a_l_l___b_u_d_d_y",
  founderInstagramUrl: "https://www.instagram.com/t_a_l_l___b_u_d_d_y/",
  storyQuote:
    "While others saw just fish, I saw my future. What started as a passion has now grown into my home, my dream, and my identity. Named with love in honour of my sister, Midhula, today that dream proudly stands as Midhula Farm Hut.",
  storyQuoteUrl:
    "https://www.youtube.com/post/Ugkxcpnm6u7WU8VyqiUPWY3wn8XP0TBix8P1",
  address:
    "Nooluvally, Mupliyam–Chembuchira Road, Chembuchira, Thrissur – 680684, Kerala, India",
  shortLocation: "Nooluvally, Chembuchira · Thrissur, Kerala",
  primaryPhoneDisplay: "+91 81291 20437",
  primaryPhoneHref: "tel:+918129120437",
  secondaryPhoneDisplay: "+91 86064 28768",
  secondaryPhoneHref: "tel:+918606428768",
  email: "midhulafarmhut@gmail.com",
  emailHref: "mailto:midhulafarmhut@gmail.com",
  googleMapsUrl: "https://maps.app.goo.gl/p2U7QPN2D6KcnkoA9",
  googleBusinessUrl: "https://g.page/midhula-farm-hut",
  whatsappBaseUrl: `https://wa.me/${WHATSAPP_NUMBER}`,
  defaultWhatsappUrl: buildWhatsAppUrl(
    "Hello Midhula Farm Hut, I would like to enquire about current ornamental fish availability, prices and delivery details."
  ),
  social: {
    youtube: {
      url: "https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkESfoQ",
      handle: "@Midhula_Farm_Hut",
      subscribers: "91.6K",
      videos: "729",
    },
    youtubeShorts: {
      url: "https://www.youtube.com/@Midhula_Farm_Hut/shorts",
      secondaryChannelUrl:
        "https://www.youtube.com/@midhulafarmhutshorts4050",
    },
    instagram: {
      url: "https://www.instagram.com/midhula_farm_hut/",
      handle: "@midhula_farm_hut",
      followers: "28.7K+",
      posts: "1,591",
    },
    facebook: {
      url: "https://www.facebook.com/people/Midhula-Farm-Hut/100064083908669/",
      followers: "28K+",
    },
  },
  shippingNote:
    "Live ornamental fish are packed with oxygen for Kerala & All-India courier dispatch. Exact dispatch days, minimum order requirements, courier charges, and live-arrival / DOA handling terms are confirmed directly via WhatsApp (+91 81291 20437) prior to dispatch.",
} as const;

export const HERO_SCENES: HeroScene[] = [
  {
    id: "guppies-stage",
    index: "01",
    label: "Fancy Guppies",
    caption: "Locally-bred ornamental strains in sunlit planted tanks",
    imageSrc: "/images/generated/hero-v2-guppies.jpg",
    imageAlt:
      "Vibrant ornamental fancy guppies swimming among lush aquatic Vallisneria plants in clear deep-teal water",
    objectPosition: "68% center",
  },
  {
    id: "betta-stage",
    index: "02",
    label: "Halfmoon Betta",
    caption: "Ruby-crimson & cobalt iridescent show-fin centrepiece",
    imageSrc: "/images/generated/hero-v2-betta.jpg",
    imageAlt:
      "Widescreen studio portrait of a Halfmoon Betta fish with sweeping ruby-crimson and cobalt iridescent fins against pure obsidian black water",
    objectPosition: "65% center",
  },
  {
    id: "zebra-stage",
    index: "03",
    label: "Green Zebra",
    caption: "Glowing acid-lime danios — our 235K+ view breeding guide star",
    imageSrc: "/images/generated/hero-v2-zebra.jpg",
    imageAlt:
      "School of glowing chartreuse-lime Green Zebra danios gliding across deep matte obsidian water",
    objectPosition: "center center",
  },
  {
    id: "cichlids-stage",
    index: "04",
    label: "Polar Blue",
    caption: "Icy-blue Polar Blue Parrot cichlids over volcanic rock",
    imageSrc: "/images/generated/hero-v2-cichlids.jpg",
    imageAlt:
      "Two icy-blue Polar Blue Parrot cichlids hovering above dark volcanic stone and emerald Java fern",
    objectPosition: "center center",
  },
  {
    id: "shrimp-stage",
    index: "05",
    label: "Red Sakura",
    caption: "Freshwater ornamental shrimp grazing on pearling moss",
    imageSrc: "/images/generated/hero-v2-shrimp.jpg",
    imageAlt:
      "Macro portrait of a vivid crimson Red Sakura freshwater shrimp grazing atop pearling lime-green moss on driftwood",
    objectPosition: "center center",
  },
  {
    id: "farm-stage",
    index: "06",
    label: "Thrissur Farm",
    caption: "Morning light over our shade-netted breeding ponds in Nooluvally",
    imageSrc: "/images/generated/hero-v2-farm.jpg",
    imageAlt:
      "Architectural dawn view of shade-netted freshwater ornamental fish breeding ponds framed by Kerala coconut palms",
    objectPosition: "center center",
  },
];

export const TRUST_HIGHLIGHTS: TrustHighlight[] = [
  {
    id: "kerala-farm",
    label: "Thrissur, Kerala",
    value: "Nooluvally Farm",
    detail: "Ornamental fish breeding farm in Chembuchira (680684)",
  },
  {
    id: "youtube",
    label: "YouTube Community",
    value: "91.6K Subscribers",
    detail:
      "729 Malayalam fish care, breeding & live-feed guides on @Midhula_Farm_Hut",
  },
  {
    id: "instagram",
    label: "Instagram & Facebook",
    value: "28.7K+ Followers",
    detail:
      "Regular farm updates, breeding reels & community posts on @midhula_farm_hut",
  },
  {
    id: "whatsapp",
    label: "Live Batch Support",
    value: "Direct WhatsApp",
    detail:
      "Real-time batch photos, pricing & stock confirmation on +91 81291 20437",
  },
  {
    id: "delivery",
    label: "Delivery Coverage",
    value: "Kerala & All-India",
    detail:
      "Oxygen-packed live fish courier; dispatch schedule confirmed on enquiry",
  },
];

export const FISH_CATEGORIES: FishCategory[] = [
  "All",
  "Guppies",
  "Platies",
  "Cichlids",
  "Swordtails",
  "Shrimp",
  "Live Food & Feeds",
  "Bettas & Zebras",
];

/**
 * Editable homepage catalogue.
 * Each item supports a primary habitat visual (`imageSrc`) and a secondary
 * transition image (`hoverImageSrc`) for the dual-layer curtain hover reveal.
 */
export const FISH_COLLECTION: FishItem[] = [
  {
    id: "fancy-guppies",
    index: "01",
    name: "Fancy Guppies",
    category: "Guppies",
    shortDescription:
      "Multiple fancy guppy varieties and healthy fry raised in natural Thrissur outdoor and tank conditions.",
    careNote: "Peaceful community livebearer · Beginner friendly",
    availabilityLabel: "Confirm current strains on WhatsApp",
    imageSrc: "/images/previews/guppies.jpg",
    hoverImageSrc: "/images/generated/alt-guppies.jpg",
    hasDedicatedStudioAlt: true,
    imageAlt:
      "Representative visual of colourful fancy guppies swimming in planted freshwater",
    visualCaption: "Representative visual · Enquire for current batch photos",
    isRepresentativeVisual: true,
    featured: true,
    careSheet: {
      tankSize: "20–40 L+ (5–10 gal)",
      temperature: "24–28 °C",
      phHardness: "pH 6.8–7.8 · Moderate",
      temperament: "Peaceful · Best in 1:2 male-to-female ratio",
      diet: "Live Moina, baby Artemia, Spirulina & fine flakes",
      tip: "Provide floating plants or moss so newborn fry can hide safely from adults.",
    },
  },
  {
    id: "red-platy-varieties",
    index: "02",
    name: "Red Platy & Varieties",
    category: "Platies",
    shortDescription:
      "Hardy, active platies including rich Red Platy batches suited for planted tanks and home aquariums.",
    careNote: "Peaceful community fish · Thrives in groups",
    availabilityLabel: "Confirm current batch on WhatsApp",
    imageSrc: "/images/previews/platies.jpg",
    hoverImageSrc: "/images/previews/platies.jpg",
    hasDedicatedStudioAlt: false,
    imageAlt:
      "Representative visual of vibrant red platies near green aquatic foliage",
    visualCaption: "Representative visual · Enquire for current batch photos",
    isRepresentativeVisual: true,
    careSheet: {
      tankSize: "40 L+ (10 gal)",
      temperature: "22–27 °C",
      phHardness: "pH 7.0–8.0 · Moderate to hard",
      temperament: "Peaceful · Ideal community tankmates",
      diet: "Omnivore · Spirulina flakes, blanched veggies & Moina",
      tip: "Platies graze lightly on soft algae and stay brightest in planted setups.",
    },
  },
  {
    id: "polar-blue-cichlids",
    index: "03",
    name: "Polar Blue Parrot & Cichlids",
    category: "Cichlids",
    shortDescription:
      "Featured farm varieties including Polar Blue Parrot Cichlid, Green Terror, Red Jewel, and periodic baby combo batches.",
    careNote: "Semi-aggressive · Best kept with compatible tankmates",
    availabilityLabel: "Confirm current batch on WhatsApp",
    imageSrc: "/images/previews/cichlids.jpg",
    hoverImageSrc: "/images/generated/alt-cichlids.jpg",
    hasDedicatedStudioAlt: true,
    imageAlt:
      "Representative visual of Polar Blue Parrot cichlids and colourful dwarf cichlids",
    visualCaption: "Representative visual · Enquire for current batch photos",
    isRepresentativeVisual: true,
    featured: true,
    careSheet: {
      tankSize: "75–120 L+ (20–30 gal)",
      temperature: "24–28 °C",
      phHardness: "pH 6.8–7.6 · Moderate",
      temperament: "Semi-aggressive · Territorial when breeding",
      diet: "Sinking pellets, Artemia, flakes & occasional live feed",
      tip: "Add smooth caves or volcanic rocks to give pairs secure resting territory.",
    },
  },
  {
    id: "swordtails",
    index: "04",
    name: "Swordtails",
    category: "Swordtails",
    shortDescription:
      "Graceful livebearers recognised by their vivid colouration and elongated lower tail sword fin.",
    careNote: "Active swimmer · Ideal for spacious planted tanks",
    availabilityLabel: "Confirm current batch on WhatsApp",
    imageSrc: "/images/previews/swordtails.jpg",
    hoverImageSrc: "/images/previews/swordtails.jpg",
    hasDedicatedStudioAlt: false,
    imageAlt:
      "Representative visual of vibrant orange-red swordtail fish beside aquatic plants",
    visualCaption: "Representative visual · Enquire for current batch photos",
    isRepresentativeVisual: true,
    careSheet: {
      tankSize: "60–75 L+ (15–20 gal)",
      temperature: "22–28 °C",
      phHardness: "pH 7.0–8.0 · Moderate to hard",
      temperament: "Peaceful to active · Avoid overcrowding males",
      diet: "Quality flakes, Spirulina, Moina & micro-pellets",
      tip: "Always use a fitted tank lid — swordtails are confident jumpers.",
    },
  },
  {
    id: "freshwater-shrimp-crayfish",
    index: "05",
    name: "Freshwater Shrimps & Crayfish",
    category: "Shrimp",
    shortDescription:
      "Freshwater ornamental shrimps and crayfish batches suited for moss-rich planted tanks and hobby setups.",
    careNote: "Keep shrimps apart from larger predatory fish",
    availabilityLabel: "Confirm current batch on WhatsApp",
    imageSrc: "/images/previews/shrimp.jpg",
    hoverImageSrc: "/images/generated/hero-shrimp-16x9.jpg",
    hasDedicatedStudioAlt: true,
    imageAlt:
      "Representative visual of red freshwater shrimp grazing on aquatic moss",
    visualCaption: "Representative visual · Enquire for current batch photos",
    isRepresentativeVisual: true,
    careSheet: {
      tankSize: "20 L+ (Shrimp) · 40 L+ (Crayfish)",
      temperature: "22–27 °C",
      phHardness: "pH 6.5–7.6 · Stable parameters",
      temperament: "Peaceful (Shrimp) · Solo/species tank (Crayfish)",
      diet: "Biofilm, decaying moss, Spirulina & sinking wafers",
      tip: "Use a sponge pre-filter so tiny baby shrimp are never pulled into the intake.",
    },
  },
  {
    id: "moina-live-culture",
    index: "06",
    name: "Moina Live Culture",
    category: "Live Food & Feeds",
    shortDescription:
      "Nutrient-rich live Moina starter culture for raising guppy fry, bettas, and small ornamental fish — paired with our papaya-leaf guide.",
    careNote: "Natural high-protein live food for fry & adults",
    availabilityLabel: "Confirm culture batch on WhatsApp",
    imageSrc: "/images/previews/live-food.jpg",
    hoverImageSrc: "/images/generated/alt-moina-live.jpg",
    hasDedicatedStudioAlt: true,
    imageAlt:
      "Representative visual of live food culture jars alongside papaya leaves",
    visualCaption:
      "Representative visual · Enquire for live culture availability",
    isRepresentativeVisual: true,
    careSheet: {
      tankSize: "Wide bucket / tub (10–25 L)",
      temperature: "24–30 °C (Thrissur ambient ideal)",
      phHardness: "Dechlorinated aged water · Soft–moderate",
      temperament: "Live starter culture · Non-parasitic",
      diet: "Green water, yeast suspension or dried papaya leaf tea",
      tip: "Harvest lightly every day and split cultures across two tubs as backup.",
    },
  },
  {
    id: "artemia-spirulina-feeds",
    index: "07",
    name: "Artemia Capsules & Spirulina Flakes",
    category: "Live Food & Feeds",
    shortDescription:
      "Peqon Artemia (brine shrimp) hatching capsules alongside Artemia and Spirulina flakes for vibrant colour and healthy growth.",
    careNote: "Easy fry hatching & daily conditioning diet",
    availabilityLabel: "Enquire anytime on WhatsApp",
    imageSrc: "/images/previews/artemia-feeds.jpg",
    hoverImageSrc: "/images/generated/alt-artemia-feeds.jpg",
    hasDedicatedStudioAlt: true,
    imageAlt:
      "Representative visual of Artemia cysts and Spirulina fish food flakes",
    visualCaption:
      "Representative visual · Confirm pack options on WhatsApp",
    isRepresentativeVisual: true,
    careSheet: {
      tankSize: "1 L bottle hatchery (for Artemia cysts)",
      temperature: "26–28 °C hatching water",
      phHardness: "pH 8.0 · Rock/marine salt mix",
      temperament: "All small & juvenile ornamental species",
      diet: "High-protein fry starter & daily colour-enhancing flakes",
      tip: "Keep flake tins sealed away from humidity; feed what fish finish in 2 minutes.",
    },
  },
  {
    id: "green-zebra-fish",
    index: "08",
    name: "Green Zebra / Glow Zebra Fish",
    category: "Bettas & Zebras",
    shortDescription:
      "Active, glowing Green Zebra danios — subject of Midhula Farm Hut's most-watched Malayalam breeding tutorial (235K+ views).",
    careNote: "Peaceful active schooler · Thrives in groups",
    availabilityLabel: "Confirm current batch on WhatsApp",
    imageSrc: "/images/previews/green-zebra.jpg",
    hoverImageSrc: "/images/generated/alt-green-zebra.jpg",
    hasDedicatedStudioAlt: true,
    imageAlt:
      "Representative visual of schooling green zebra danios in planted tank",
    visualCaption: "Representative visual · Enquire for current batch photos",
    isRepresentativeVisual: true,
    featured: true,
    careSheet: {
      tankSize: "40–60 L+ (horizontal swim room)",
      temperature: "20–27 °C",
      phHardness: "pH 6.5–7.5 · Soft to moderate",
      temperament: "Peaceful & energetic · Keep 5+ together",
      diet: "Micro-pellets, crushed flakes, live Moina & baby Artemia",
      tip: "Watch our Malayalam breeding guide below for egg-tray setup tips.",
    },
  },
  {
    id: "betta-fish",
    index: "09",
    name: "Ornamental Betta Fish",
    category: "Bettas & Zebras",
    shortDescription:
      "Showy, flowing-fin Betta varieties showcased across our farm updates — calm centrepiece fish for dedicated planted setups.",
    careNote: "Keep male Bettas solo · Gentle filtration preferred",
    availabilityLabel: "Confirm current batch on WhatsApp",
    imageSrc: "/images/generated/hero-betta-16x9.jpg",
    hoverImageSrc: "/images/generated/alt-betta.jpg",
    hasDedicatedStudioAlt: true,
    imageAlt:
      "Representative solo portrait of an ornamental Halfmoon Betta fish with sweeping ruby-crimson and cobalt fins",
    visualCaption: "Representative visual · Enquire for current batch photos",
    isRepresentativeVisual: true,
    featured: true,
    careSheet: {
      tankSize: "15–25 L+ per male (covered tank)",
      temperature: "25–29 °C",
      phHardness: "pH 6.5–7.5 · Soft to neutral",
      temperament: "Keep males solo · Calm, low-flow water",
      diet: "Betta pellets, live Moina, Artemia & occasional bloodworms",
      tip: "Indian almond (badam) leaves tint water lightly and help soothe delicate fins.",
    },
  },
];

export const ATLAS_CATEGORIES: AtlasCategoryRow[] = [
  {
    index: "01",
    category: "Guppies",
    headline: "Fancy Guppies",
    subtitle: "Vibrant strains & hardy outdoor-bred fry",
    count: 1,
    previewImage: "/images/previews/guppies.jpg",
    studioImage: "/images/generated/alt-guppies.jpg",
  },
  {
    index: "02",
    category: "Platies",
    headline: "Red Platies",
    subtitle: "Rich colour batches for planted tanks",
    count: 1,
    previewImage: "/images/previews/platies.jpg",
    studioImage: "/images/previews/platies.jpg",
  },
  {
    index: "03",
    category: "Cichlids",
    headline: "Polar Blue & Cichlids",
    subtitle: "Polar Blue Parrot, Green Terror & Red Jewel",
    count: 1,
    previewImage: "/images/previews/cichlids.jpg",
    studioImage: "/images/generated/alt-cichlids.jpg",
  },
  {
    index: "04",
    category: "Swordtails",
    headline: "Swordtails",
    subtitle: "Vivid livebearers with elongated sword fins",
    count: 1,
    previewImage: "/images/previews/swordtails.jpg",
    studioImage: "/images/previews/swordtails.jpg",
  },
  {
    index: "05",
    category: "Shrimp",
    headline: "Shrimps & Crayfish",
    subtitle: "Freshwater invertebrates for moss aquascapes",
    count: 1,
    previewImage: "/images/previews/shrimp.jpg",
    studioImage: "/images/generated/hero-shrimp-16x9.jpg",
  },
  {
    index: "06",
    category: "Live Food & Feeds",
    headline: "Moina & Artemia Feeds",
    subtitle: "Natural high-protein fry cultures & flakes",
    count: 2,
    previewImage: "/images/generated/alt-moina-live.jpg",
    studioImage: "/images/generated/alt-artemia-feeds.jpg",
  },
  {
    index: "07",
    category: "Bettas & Zebras",
    headline: "Bettas & Glow Zebras",
    subtitle: "Show-fin centrepieces & glowing schoolers",
    count: 2,
    previewImage: "/images/generated/alt-betta.jpg",
    studioImage: "/images/generated/alt-green-zebra.jpg",
  },
];

export const DELIVERY_STEPS: DeliveryStep[] = [
  {
    stepNumber: "01",
    title: "Choose Your Varieties",
    description:
      "Browse fish varieties, freshwater invertebrates, or live food cultures. Use the quick WhatsApp button or build a combined Enquiry List.",
  },
  {
    stepNumber: "02",
    title: "Contact the Farm Directly",
    description:
      "Message Midhula Farm Hut on WhatsApp (+91 81291 20437) with your selection and delivery city or PIN code in Kerala or across India.",
  },
  {
    stepNumber: "03",
    title: "Confirm Stock, Packing & Dispatch",
    description:
      "We share current batch availability, pricing, oxygen-packing dispatch days, courier fees, and handling terms with you before confirming your order.",
  },
];

export const YOUTUBE_GUIDES: YouTubeGuide[] = [
  {
    id: "green-zebra-breeding",
    categorySlugs: ["zebra"],
    videoId: "QX29cm7MyLs",
    topic: "Fish Breeding",
    title: "Green Zebra Breeding Guide",
    originalTitle:
      "Green Zebra breeding Malayalam — Kerala fish farm guide",
    tags: ["#GreenZebra", "#BreedingGuide", "#Malayalam"],
    viewsLabel: "235K+ views",
    url: "https://www.youtube.com/watch?v=QX29cm7MyLs",
    summary:
      "Step-by-step Malayalam breeding setup and egg-care tips for Green Zebra / Glow Zebra fish.",
  },
  {
    id: "moina-papaya-leaf",
    categorySlugs: ["other-accessories"],
    videoId: "NDsRFq-HTw4",
    topic: "Moina Culture",
    title: "Moina Live Culture — Papaya Leaf",
    originalTitle: "Moina live culture using papaya leaf — Midhula Farm Hut",
    tags: ["#MoinaCulture", "#PapayaLeaf", "#LiveFood"],
    viewsLabel: "185K+ views",
    url: "https://www.youtube.com/watch?v=NDsRFq-HTw4",
    summary:
      "Practical natural way to grow thriving Moina live food for healthy guppy and ornamental fry.",
  },
  {
    id: "artemia-hatching",
    categorySlugs: ["fish-food"],
    videoId: "gBHRU-Lm16I",
    topic: "Artemia Hatching",
    title: "Artemia Hatching Method",
    originalTitle: "Peqon Artemia capsule hatching method",
    tags: ["#ArtemiaHatching", "#FryFood", "#GuppyCare"],
    viewsLabel: "136K+ views",
    url: "https://www.youtube.com/watch?v=gBHRU-Lm16I",
    summary:
      "Reliable brine shrimp hatching steps for beginner and experienced breeders.",
  },
  {
    id: "guppy-buying-guide",
    categorySlugs: ["guppies"],
    videoId: "Kv2Ib_ttIMc",
    topic: "Guppy Care",
    title: "Guppy Buying & Tank Selection Guide",
    originalTitle: "ഗപ്പിയെ ഇങ്ങനെ വാങ്ങല്ലേ · Midhula Farm Hut",
    tags: ["#GuppyCare", "#TankSetup", "#Malayalam"],
    viewsLabel: "Malayalam Guide",
    url: "https://www.youtube.com/watch?v=Kv2Ib_ttIMc",
    summary:
      "What beginners should inspect before buying guppies and preparing a healthy tank.",
  },
  {
    id: "artemia-spirulina-flakes",
    categorySlugs: ["fish-food"],
    videoId: "fe6TWzJuCHg",
    topic: "Fish Feeds",
    title: "Artemia & Spirulina Flakes Fish Food Guide",
    originalTitle: "Artemia & Spirulina Flakes · ഗപ്പി ഫുഡ് / ഫിഷ് ഫുഡ്",
    tags: ["#SpirulinaFlakes", "#Artemia", "#FishFood"],
    viewsLabel: "14.8K+ views",
    url: "https://www.youtube.com/watch?v=fe6TWzJuCHg",
    summary:
      "Overview of balanced daily flake nutrition for guppies and small ornamental fish.",
  },
  {
    id: "multi-species-showcase",
    categorySlugs: ["platies", "swordtails", "betta", "zebra", "polar-parrot-fish"],
    videoId: "6mtpcGiUBJE",
    topic: "Farm Varieties",
    title: "Platy, Betta, Zebra, Swordtail & Polar Blue Showcase",
    originalTitle: "ഇങ്ങനെ വേണം ചെയ്യാൻ · Multi-species showcase",
    tags: ["#Platy", "#Betta", "#PolarBlue"],
    viewsLabel: "18.3K+ views",
    url: "https://www.youtube.com/watch?v=6mtpcGiUBJE",
    summary:
      "Multi-species care and management walkthrough across Midhula Farm Hut varieties.",
  },
];

export const COMMUNITY_HIGHLIGHTS: SocialPostItem[] = [
  {
    id: "post-origin-story",
    platform: "YouTube Community",
    title: "Named with love in honour of Midhula",
    excerpt:
      '"What started as a passion has now grown into my home, my dream, and my identity..."',
    url: "https://www.youtube.com/post/Ugkxcpnm6u7WU8VyqiUPWY3wn8XP0TBix8P1",
    ctaLabel: "Read original post",
    fallbackImage: "/images/generated/hero-studio-farm.jpg",
    fallbackImageAlt:
      "Shade-netted freshwater fish breeding ponds at Midhula Farm Hut in Thrissur at dawn",
    isRepresentativeVisual: true,
  },
  {
    id: "post-farm-updates",
    platform: "YouTube",
    title: "Farm Updates: Guppy, Shrimps, Platy & Crayfish",
    excerpt:
      "Direct tank & outdoor pond updates showcasing freshly hatched fry, shrimps, and platies.",
    url: "https://www.youtube.com/watch?v=okVYBoPCxpM",
    ctaLabel: "Watch farm update",
    videoId: "okVYBoPCxpM",
    fallbackImage: "/images/previews/shrimp.jpg",
    fallbackImageAlt: "Freshwater red ornamental shrimp grazing on moss",
  },
  {
    id: "post-new-farm",
    platform: "YouTube",
    title: "New Farm Setup with Lots of Fish",
    excerpt:
      "Walkthrough of expanded breeding setups for guppies, platies, and live Moina culture.",
    url: "https://www.youtube.com/watch?v=mbYrTBN6lGs",
    ctaLabel: "Watch walkthrough",
    videoId: "mbYrTBN6lGs",
    fallbackImage: "/images/generated/alt-guppies.jpg",
    fallbackImageAlt: "Pair of Dumbo Ear Mosaic guppies above lime-green moss",
  },
  {
    id: "post-all-india-courier",
    platform: "YouTube Community",
    title: "All-India Live Fish Courier Updates",
    excerpt:
      "Community announcement sharing live ornamental fish courier enquiries across India.",
    url: "https://www.youtube.com/post/UgkxSqtsuYdqYSjSiaY-O4sERXnPWJdiUuoP",
    ctaLabel: "View community post",
    fallbackImage: "/images/previews/oxygen-packing.jpg",
    fallbackImageAlt:
      "Oxygen-sealed live fish transport bags cushioned inside an insulated shipping box",
    isRepresentativeVisual: true,
  },
  {
    id: "post-tank-short",
    platform: "YouTube Shorts",
    title: "Breeding Tank Moments (#shorts)",
    excerpt:
      "Quick real-time glimpse from our breeding tanks shared with the YouTube Shorts community.",
    url: "https://www.youtube.com/shorts/M_rtnUbnCVU",
    ctaLabel: "Watch Short",
    videoId: "M_rtnUbnCVU",
    fallbackImage: "/images/generated/alt-cichlids.jpg",
    fallbackImageAlt: "Polar Blue Parrot cichlid hovering over volcanic stone",
  },
  {
    id: "post-facebook-reel",
    platform: "Facebook",
    title: "Farm Reel: Freshwater Crab Update",
    excerpt:
      "Short reel directly from Midhula Farm Hut's official Facebook page (28K+ followers).",
    url: "https://www.facebook.com/reel/1502279191833245/",
    ctaLabel: "View on Facebook",
    // TODO: Replace with authentic farm crab reel screenshot at /public/images/supplied/freshwater-crab-reel.jpg once supplied.
    fallbackImage: "/images/previews/farm-sanctuary.jpg",
    fallbackImageAlt:
      "Midhula Farm Hut outdoor Kerala breeding ponds — tap to view the freshwater crab reel on Facebook",
    isRepresentativeVisual: true,
    todoNote: "TODO: /public/images/supplied/freshwater-crab-reel.jpg",
  },
];

// Reviews are shown as quoted. Only a source link we can verify is attached. The Google entry
// links to the Google business listing, not to this individual review. Add a per-review URL
// only when the farm supplies it. Do not label a review as "verified" without proof.
export const REVIEWS: {
  quote: string;
  name: string;
  meta: string;
  source?: { label: string; url: string };
}[] = [
  {
    quote: "High quality fishes, safe courier, affordable price.",
    name: "Google reviewer",
    meta: "Google · 4.7★",
    source: { label: "Google business listing", url: BRAND_INFO.googleBusinessUrl },
  },
  {
    quote: "Different varieties of guppies — healthy and very beautiful.",
    name: "Fish keeper",
    meta: "Customer review",
  },
  {
    quote: "Fish and live plants received without damage due to quality packaging.",
    name: "Customer from Hyderabad",
    meta: "Courier delivery",
  },
  {
    quote: "Quality and variety are really awesome. Packing and delivery very professional.",
    name: "Customer (name not shared)",
    meta: "All-India dispatch",
  },
];

export const REVIEW_STATS = {
  google: "4.7★",
  justdial: "4.6★",
  justdialCount: "117 ratings",
};

export const FAQS = [
  {
    q: "How do I check current stock and exact prices?",
    a: "Listed prices are on each product. Live batches still move with season. Add what you want to your bag and send the list on WhatsApp (+91 81291 20437). We confirm photos, the current rate and dispatch before you pay. Opening chat is not a confirmed order.",
  },
  {
    q: "Do you ship live ornamental fish across India?",
    a: "Yes. Fish leave Chembuchira in oxygen-sealed bags via courier across India. Dispatch day, tracking and DOA terms are confirmed on WhatsApp before you pay.",
  },
  {
    q: "Are the photos on the website live batch photos?",
    a: "Some listings use a matched catalogue photo. Others use a category photo — those are labelled. Live batch photos are sent on WhatsApp before you pay.",
  },
  {
    q: "Can I keep Bettas, Cichlids, Guppies and shrimp together?",
    a: "Not as a default mix. Temperament and tank setup decide it. Message the farm on WhatsApp with your tank size — we will not pretend every variety is community-safe.",
  },
  {
    q: "How do I order?",
    a: "Add varieties to your bag, set the quantity, then send the list on WhatsApp. We confirm live batch photos, price and the next dispatch day before you pay.",
  },
  {
    q: "Are the prices on the site final?",
    a: "Those are listed prices from our catalogue. Live ornamental fish still move with batch size and season. We confirm the current rate and photos on WhatsApp before you pay.",
  },
  {
    q: "Can I visit the farm?",
    a: "Midhula Farm Hut is in Nooluvally, Chembuchira, Thrissur. Message us on WhatsApp before you come so we can show you the current batches.",
  },
  {
    q: "Do you sell live food as well?",
    a: "Yes — Moina starter cultures, Artemia capsules and Spirulina flakes, the same feeds we use in our own fry rooms. Add them from the Live Food & Feeds filter.",
  },
  {
    q: "What if a fish arrives unwell?",
    a: "Tell us on WhatsApp with a photo as soon as the box arrives. DOA cover and next steps are agreed before dispatch so you are not guessing after delivery.",
  },
];

export const MARQUEE_ITEMS = [
  "Fancy Guppies",
  "91.6K YouTube Subscribers",
  "Polar Blue Parrot Cichlids",
  "28.7K+ Instagram Community",
  "Moina Live Cultures",
  "729 Malayalam Farm Guides",
  "Halfmoon Ornamental Bettas",
  "Thrissur, Kerala — 680684",
  "Green Zebra Danios",
  "Oxygen-Packed All-India Courier",
  "Freshwater Shrimps & Crayfish",
  "Artemia & Spirulina Feeds",
];

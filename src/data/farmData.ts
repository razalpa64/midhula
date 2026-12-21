export type FishCategory =
  | "All"
  | "Guppies"
  | "Platies"
  | "Cichlids"
  | "Swordtails"
  | "Shrimp"
  | "Live Food & Feeds"
  | "Bettas & Zebras";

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
  videoId: string;
  topic: string;
  title: string;
  originalTitle: string;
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
  isRepresentativeVisual?: boolean;
}

export const WHATSAPP_NUMBER = "918129120437";

export function buildFishEnquiryMessage(fishName: string): string {
  return `Hello Midhula Farm Hut, I am interested in ${fishName}. Could you please share current availability, price and delivery details?`;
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
    "While others saw just fish, I saw my future. What started as a passion has now grown into my home, my dream, and my identity. Named with love in honor of my sister, Midhula, today that dream proudly stands as Midhula Farm Hut.",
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
    imageSrc: "/images/previews/hero-aquatic.jpg",
    imageAlt:
      "Vibrant ornamental fancy guppies swimming among lush aquatic Vallisneria plants in clear deep-teal water",
    objectPosition: "68% center",
  },
  {
    id: "betta-stage",
    index: "02",
    label: "Halfmoon Betta",
    caption: "Ruby-crimson & cobalt iridescent show-fin centerpiece",
    imageSrc: "/images/generated/hero-betta-16x9.jpg",
    imageAlt:
      "Widescreen studio portrait of a Halfmoon Betta fish with sweeping ruby-crimson and cobalt iridescent fins against pure obsidian black water",
    objectPosition: "65% center",
  },
  {
    id: "zebra-stage",
    index: "03",
    label: "Green Zebra",
    caption: "Glowing acid-lime danios — our 235K+ view breeding guide star",
    imageSrc: "/images/generated/hero-zebra-16x9.jpg",
    imageAlt:
      "School of glowing chartreuse-lime Green Zebra danios gliding across deep matte obsidian water",
    objectPosition: "center center",
  },
  {
    id: "cichlids-stage",
    index: "04",
    label: "Polar Blue",
    caption: "Icy-blue Polar Blue Parrot cichlids over volcanic rock",
    imageSrc: "/images/generated/hero-cichlids-16x9.jpg",
    imageAlt:
      "Two icy-blue Polar Blue Parrot cichlids hovering above dark volcanic stone and emerald Java fern",
    objectPosition: "center center",
  },
  {
    id: "shrimp-stage",
    index: "05",
    label: "Red Sakura",
    caption: "Freshwater ornamental shrimp grazing on pearling moss",
    imageSrc: "/images/generated/hero-shrimp-16x9.jpg",
    imageAlt:
      "Macro portrait of a vivid crimson Red Sakura freshwater shrimp grazing atop pearling lime-green moss on driftwood",
    objectPosition: "center center",
  },
  {
    id: "farm-stage",
    index: "06",
    label: "Thrissur Farm",
    caption: "Morning light over our shade-netted breeding ponds in Nooluvally",
    imageSrc: "/images/generated/hero-studio-farm.jpg",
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
    detail: "Ornamental & edible fish breeding farm in Chembuchira (680684)",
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
 * Editable homepage catalog.
 * Each item supports a primary habitat visual (`imageSrc`) and a secondary
 * transition image (`hoverImageSrc`) for the dual-layer curtain hover reveal.
 * To replace any representative visual with an authentic supplied farm photo,
 * drop the photo into `/public/images/supplied/` and update `imageSrc` /
 * `isRepresentativeVisual: false`.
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
      "Representative visual of colorful fancy guppies swimming in planted freshwater",
    visualCaption: "Representative visual · Enquire for current batch photos",
    isRepresentativeVisual: true,
    featured: true,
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
      "Representative visual of Polar Blue Parrot cichlids and colorful dwarf cichlids",
    visualCaption: "Representative visual · Enquire for current batch photos",
    isRepresentativeVisual: true,
  },
  {
    id: "swordtails",
    index: "04",
    name: "Swordtails",
    category: "Swordtails",
    shortDescription:
      "Graceful livebearers recognized by their vivid coloration and elongated lower tail sword fin.",
    careNote: "Active swimmer · Ideal for spacious planted tanks",
    availabilityLabel: "Confirm current batch on WhatsApp",
    imageSrc: "/images/previews/swordtails.jpg",
    hoverImageSrc: "/images/previews/swordtails.jpg",
    hasDedicatedStudioAlt: false,
    imageAlt:
      "Representative visual of vibrant orange-red swordtail fish beside aquatic plants",
    visualCaption: "Representative visual · Enquire for current batch photos",
    isRepresentativeVisual: true,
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
  },
  {
    id: "artemia-spirulina-feeds",
    index: "07",
    name: "Artemia Capsules & Spirulina Flakes",
    category: "Live Food & Feeds",
    shortDescription:
      "Peqon Artemia (brine shrimp) hatching capsules alongside Artemia and Spirulina flakes for vibrant color and healthy growth.",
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
  },
  {
    id: "betta-fish",
    index: "09",
    name: "Ornamental Betta Fish",
    category: "Bettas & Zebras",
    shortDescription:
      "Showy, flowing-fin Betta varieties showcased across our farm updates — calm centerpiece fish for dedicated planted setups.",
    careNote: "Keep male Bettas solo · Gentle filtration preferred",
    availabilityLabel: "Confirm current batch on WhatsApp",
    imageSrc: "/images/previews/betta-zebra.jpg",
    hoverImageSrc: "/images/generated/alt-betta.jpg",
    hasDedicatedStudioAlt: true,
    imageAlt:
      "Representative visual of ornamental crimson-and-teal betta fish",
    visualCaption: "Representative visual · Enquire for current batch photos",
    isRepresentativeVisual: true,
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
    subtitle: "Show-fin centerpieces & glowing schoolers",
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
      "Message Midhula Farm Hut on WhatsApp (+91 81291 20437) with your selection and delivery city or pin code in Kerala or across India.",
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
    videoId: "QX29cm7MyLs",
    topic: "Fish Breeding",
    title: "Green Zebra Breeding Guide (Malayalam)",
    originalTitle:
      "#Green Zebra breeding malayalam #green zebra #glow fish #fish farm in Kerala #guppy #zebra fish",
    viewsLabel: "235K+ views",
    url: "https://www.youtube.com/watch?v=QX29cm7MyLs",
    summary:
      "Step-by-step Malayalam breeding setup and egg-care tips for Green Zebra / Glow Zebra fish.",
  },
  {
    id: "moina-papaya-leaf",
    videoId: "NDsRFq-HTw4",
    topic: "Moina Culture",
    title: "Moina Live Culture Using Papaya Leaf",
    originalTitle:
      "#moina culture using pappaya leaf #guppy #guppy breeding malayalam #Midhula Farm Hut #zebra fish",
    viewsLabel: "185K+ views",
    url: "https://www.youtube.com/watch?v=NDsRFq-HTw4",
    summary:
      "Practical natural way to grow thriving Moina live food for healthy guppy and ornamental fry.",
  },
  {
    id: "artemia-hatching",
    videoId: "gBHRU-Lm16I",
    topic: "Artemia Hatching",
    title: "Peqon Artemia Capsule & Correct Hatching Method",
    originalTitle:
      "# Peqon Artemia capsule #Artemia hatching correct method #Artemia cyst #Artemia #guppy food #guppy",
    viewsLabel: "136K+ views",
    url: "https://www.youtube.com/watch?v=gBHRU-Lm16I",
    summary:
      "Reliable brine shrimp hatching steps for beginner and experienced breeders.",
  },
  {
    id: "guppy-buying-guide",
    videoId: "Kv2Ib_ttIMc",
    topic: "Guppy Care",
    title: "Guppy Buying & Tank Selection Guide",
    originalTitle:
      "ഗപ്പിയെ ഇങ്ങനെ വാങ്ങല്ലെ😮#guppy #guppy tank #fish #Midhula Farm Hut",
    viewsLabel: "Malayalam Guide",
    url: "https://www.youtube.com/watch?v=Kv2Ib_ttIMc",
    summary:
      "What beginners should inspect before buying guppies and preparing a healthy tank.",
  },
  {
    id: "artemia-spirulina-flakes",
    videoId: "fe6TWzJuCHg",
    topic: "Fish Feeds",
    title: "Artemia & Spirulina Flakes Fish Food Guide",
    originalTitle:
      "#Artemia, #Spirulina #Flakes #Price #ഗപ്പി ഫുഡ് # ഫിഷ് ഫുഡ്",
    viewsLabel: "14.8K+ views",
    url: "https://www.youtube.com/watch?v=fe6TWzJuCHg",
    summary:
      "Overview of balanced daily flake nutrition for guppies and small ornamental fish.",
  },
  {
    id: "multi-species-showcase",
    videoId: "6mtpcGiUBJE",
    topic: "Farm Varieties",
    title: "Platy, Betta, Zebra, Swordtail & Polar Blue Showcase",
    originalTitle:
      "| ഇങ്ങനെ വേണം ചെയ്യാൻ | guppy | Platy | betta | zebra | Swordtail | Polar blue |#guppy",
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
    title: "Named with love in honor of Midhula",
    excerpt:
      '"What started as a passion has now grown into my home, my dream, and my identity..."',
    url: "https://www.youtube.com/post/Ugkxcpnm6u7WU8VyqiUPWY3wn8XP0TBix8P1",
    ctaLabel: "Read original post",
    fallbackImage: "/images/generated/hero-studio-farm.jpg",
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
  },
  {
    id: "post-new-farm",
    platform: "YouTube",
    title: "New Farm Setup with Lots of Fishes",
    excerpt:
      "Walkthrough of expanded breeding setups for guppies, platies, and live Moina culture.",
    url: "https://www.youtube.com/watch?v=mbYrTBN6lGs",
    ctaLabel: "Watch walkthrough",
    videoId: "mbYrTBN6lGs",
    fallbackImage: "/images/generated/alt-guppies.jpg",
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
  },
  {
    id: "post-facebook-reel",
    platform: "Facebook",
    title: "Farm Reel: Freshwater Crab Update",
    excerpt:
      "Short reel directly from Midhula Farm Hut's official Facebook page (28K+ followers).",
    url: "https://www.facebook.com/reel/1502279191833245/",
    ctaLabel: "View on Facebook",
    fallbackImage: "/images/generated/alt-betta.jpg",
    isRepresentativeVisual: true,
  },
];

export const MARQUEE_ITEMS = [
  "Fancy Guppies",
  "91.6K YouTube Subscribers",
  "Polar Blue Parrot Cichlids",
  "28.7K+ Instagram Community",
  "Moina Live Cultures",
  "729 Malayalam Farm Guides",
  "Galaxy Ornamental Bettas",
  "Thrissur, Kerala — 680684",
  "Green Zebra Danios",
  "Oxygen-Packed All-India Courier",
  "Freshwater Shrimps & Crayfish",
  "Artemia & Spirulina Feeds",
];

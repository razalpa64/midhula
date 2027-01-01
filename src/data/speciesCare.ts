// Species-level care guidance, keyed by catalogue category slug.
//
// These describe the species, not the individual batch. Sex, exact size and batch health are
// confirmed by the farm on WhatsApp. Any category missing here shows "not confirmed yet".
// Every value below is taken from the sources listed on that entry; nothing is assumed.

export type Compatibility = "community" | "keep-alone" | "species-tank";

export type SpeciesCare = {
  species: string;
  adultSize: string;
  temperament: string;
  tankMinimum: string;
  grouping: string;
  compatibility: Compatibility;
  compatibilityNote: string;
  sources: { label: string; url: string }[];
};

export const COMPATIBILITY_LABEL: Record<Compatibility, string> = {
  community: "Community tank",
  "keep-alone": "Keep alone",
  "species-tank": "Species or large tank",
};

export const SPECIES_CARE: Record<string, SpeciesCare> = {
  swordtails: {
    species: "Swordtail (Xiphophorus hellerii)",
    adultSize: "Males about 10 cm plus the sword; females up to about 12.5 cm",
    temperament: "Peaceful with other species. Males spar and chase each other.",
    tankMinimum: "About 76 L (20 US gal) for a trio; 114–151 L (30–40 gal) for a community",
    grouping: "One male to 2–3 females. Several males need a long tank and sight breaks.",
    compatibility: "community",
    compatibilityNote: "Peaceful with other species. Avoid slow, long-finned fish that a male may harass.",
    sources: [
      { label: "DSS Aquatics: swordtail vs platy", url: "https://dssaquatics.com/resources/comparisons/swordtail-vs-platy/" },
      { label: "FishyHub: swordtail tank mates", url: "https://fishyhub.com/us/blogs/blog-detail/best-tank-mates-for-swordtail-compatible-fish-and-species-to-avoid" },
    ],
  },
  platies: {
    species: "Platy (Xiphophorus maculatus)",
    adultSize: "About 4–6.5 cm (1.5–2.5 in)",
    temperament: "Peaceful all round. Males are mild.",
    tankMinimum: "About 38 L (10 US gal); 76 L (20 gal) is better",
    grouping: "One male to 2–3 females.",
    compatibility: "community",
    compatibilityNote: "Gentle and safe with shy tank mates and long-finned fish.",
    sources: [
      { label: "DSS Aquatics: swordtail vs platy", url: "https://dssaquatics.com/resources/comparisons/swordtail-vs-platy/" },
      { label: "FishyHub: swordtail tank mates", url: "https://fishyhub.com/us/blogs/blog-detail/best-tank-mates-for-swordtail-compatible-fish-and-species-to-avoid" },
    ],
  },
  guppies: {
    species: "Guppy (Poecilia reticulata)",
    adultSize: "Males about 3–4 cm; females about 4–6 cm (not counting long fin extensions)",
    temperament: "Peaceful, active and social. Males chase females and display constantly.",
    tankMinimum: "About 38 L (10 US gal) for a starter group; 76 L (20 gal) once breeding",
    grouping: "2–3 females per male. Keep at least 4–6 together. Expect fry in a mixed group.",
    compatibility: "community",
    compatibilityNote: "Keep with peaceful fish only. Avoid aggressive species.",
    sources: [
      { label: "Hydro Habitats: guppy care", url: "https://hydrohabitats.com/guides/freshwater-fish-guppy" },
      { label: "FishyHub: guppy adult size and tank planning", url: "https://fishyhub.com/us/blogs/blog-detail/how-big-do-guppy-get-growth-rate-adult-size-and-tank-planning" },
    ],
  },
  zebra: {
    species: "Zebra danio (Danio rerio)",
    adultSize: "About 4–6 cm (1.5–2.5 in)",
    temperament: "Peaceful, active schooling fish. Can nip slow, long-finned tank mates.",
    tankMinimum: "About 76 L (20 US gal) long is recommended for a school",
    grouping: "Keep at least 6 together; 8–10 is better. Never keep one alone.",
    compatibility: "community",
    compatibilityNote: "Use fast, peaceful tank mates. Keep them away from slow, delicate fish.",
    sources: [
      { label: "The Aquarista: zebra danio care", url: "https://theaquarista.com/zebra-danios-care-breeding-and-unique-traits/" },
      { label: "Beginners Fish Keepers: zebra danio care", url: "https://beginnersfishkeepers.com/zebra-danio-care-guide/" },
    ],
  },
  betta: {
    species: "Betta (Betta splendens)",
    adultSize: "Not confirmed for this listing. Ask the farm.",
    temperament: "Solitary and highly territorial.",
    tankMinimum: "At least 19 L (5 US gal), filtered with a gentle flow. Not in a bowl.",
    grouping: "Never keep two males together. They fight and can die. Ask the farm before buying a pair.",
    compatibility: "keep-alone",
    compatibilityNote: "Keep alone. Two males in one tank will fight, sometimes to death.",
    sources: [
      { label: "Animalso: do betta fish like being alone?", url: "https://animalso.com/do-betta-fish-like-being-alone-what-their-behavior-and-welfare-tell-us/" },
      { label: "PetMD: betta fish facts", url: "https://www.petmd.com/fish/care/betta-fish-facts" },
    ],
  },
  angel: {
    species: "Angelfish (Pterophyllum scalare)",
    adultSize: "About 15 cm (6 in) body; up to 20–25 cm tall with fins",
    temperament: "Semi-aggressive. Calm with fish of its own size, territorial when breeding. Eats small fish.",
    tankMinimum: "About 110 L (29 US gal), at least 45–50 cm tall",
    grouping: "A bonded pair, or five or more in a large tank so no single fish takes all the aggression.",
    compatibility: "species-tank",
    compatibilityNote: "Eats small fish such as neon tetras. Choose tank mates too big to swallow.",
    sources: [
      { label: "Aquatropics: angelfish care guide", url: "https://aquatropics.co.uk/angelfish-care-guide/" },
      { label: "Callum's Aquariums: angelfish", url: "https://callumsaquariums.com/fish/angelfish/" },
    ],
  },
  "green-terror": {
    species: "Green terror (Andinoacara rivulatus)",
    adultSize: "Males 20–25 cm (8–10 in); females 15–20 cm",
    temperament: "Aggressive and territorial, more so when breeding.",
    tankMinimum: "About 208 L (55 US gal) for one adult; 284 L (75 gal) for a pair. Long tank, about 120 cm.",
    grouping: "A breeding pair needs its own tank. Keep smaller fish out.",
    compatibility: "species-tank",
    compatibilityNote: "Not a community fish. Keep only robust, similarly sized fish.",
    sources: [
      { label: "Tropical Fish and Aquariums: green terror", url: "https://tropicalfishandaquariums.com/south-american-cichlids/green-terror/" },
      { label: "FishyHub: green terror care guide", url: "https://fishyhub.com/us/blogs/blog-detail/green-terror-care-guide-tank-size-diet-water-parameters-and-temperament" },
    ],
  },
  "zebra-convict": {
    species: "Convict cichlid (Amatitlania nigrofasciata)",
    adultSize: "About 10–13 cm; males larger than females",
    temperament: "Not a community fish. Territorial, especially while breeding.",
    tankMinimum: "About 90 × 30 cm base (roughly 150 L) for a pair, with caves and sight breaks",
    grouping: "A pair will breed. Plan tank mates and fry management before buying.",
    compatibility: "species-tank",
    compatibilityNote: "A breeding pair attacks most tank mates. Best in a species tank.",
    sources: [
      { label: "Scale & Stem: convict cichlid", url: "https://scaleandstem.com/fish/ornamental/convict-cichlid/" },
      { label: "Aqua-fish: convict cichlid care", url: "https://en.aqua-fish.net/articles/how-care-convict-cichlids-pictures-forum" },
    ],
  },
};

// Categories with no sourced species data yet. They show "not confirmed" until the farm supplies it.
export function speciesCareFor(categorySlug: string): SpeciesCare | null {
  return SPECIES_CARE[categorySlug] ?? null;
}

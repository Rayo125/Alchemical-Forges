import { AlchemicalItem, Achievement } from "./types";

export const STARTER_ITEMS: AlchemicalItem[] = [
  {
    id: "rusty_spoon",
    name: "Rusty Spoon of Bean Sifting",
    description: "An ancient eating utensil coated in a decades-old layer of mysterious iron oxides. Rumored to hold the recipe for the perfect medieval porridge.",
    rarity: "Common",
    element: "Earth",
    bonusEffect: "+5 Porridge Savoryness",
    category: "Weapon",
    isStarter: true
  },
  {
    id: "burnt_match",
    name: "Burnt Match of Spark-Stirring",
    description: "A charred splinter of pine that spent its glory milliseconds providing brief illumination. Still radiates a warm, disappointingly faint aura of combustion.",
    rarity: "Common",
    element: "Fire",
    bonusEffect: "+1 Fireplace Ignitability",
    category: "Weapon",
    isStarter: true
  },
  {
    id: "soggy_sock",
    name: "Damp Sock of Moldering",
    description: "A heavy, wool foot-sleeve that lost its companion in an ancient battle against the washing basin. It squelches with persistent swamp-laden humidity.",
    rarity: "Common",
    element: "Water",
    bonusEffect: "-10 Foot Comfort, +12 Sludge Aura",
    category: "Armor",
    isStarter: true
  },
  {
    id: "dandelion_puff",
    name: "Dandelion Puff of Wishful Drifting",
    description: "A fragile cluster of seed umbrellas waiting on a strong exhale. It carries the weight of thousands of childhood dreams and allergy warnings.",
    rarity: "Common",
    element: "Air",
    bonusEffect: "+15 Sneeze Probability",
    category: "Consumable",
    isStarter: true
  },
  {
    id: "shiny_pebble",
    name: "Unusually Average Pebble",
    description: "Smooth, cold, and heavy. It does absolutely nothing but look slightly more important than the other rocks on the sidewalk.",
    rarity: "Common",
    element: "Earth",
    bonusEffect: "+2 Gravity Resistance (Self-defeating)",
    category: "Junk",
    isStarter: true
  },
  {
    id: "moldy_cheese",
    name: "Sentient Cheddar Wheel",
    description: "A yellow wedge covered in fuzzy green mold that has begun to whisper philosophical queries. It smells deeply of existential dread.",
    rarity: "Rare",
    element: "Nature",
    bonusEffect: "Whispers passive-aggressive advice during combat",
    category: "Consumable",
    isStarter: true
  },
  {
    id: "duct_tape",
    name: "Mystic Tape of binding Unity",
    description: "A silver roll of powerful adhesive fibers that can mend anything from a broken shield to a fractured spirit. Its binding force is legendary.",
    rarity: "Rare",
    element: "Tech",
    bonusEffect: "+40 Structural Soundness",
    category: "Artifact",
    isStarter: true
  },
  {
    id: "plastic_cup",
    name: "Eternal Cup of Disposable Hydration",
    description: "A light, red drinking goblet forged from indestructible molecular bonds. It is destined to outlive several geological eras.",
    rarity: "Common",
    element: "Junk",
    bonusEffect: "Holds exactly 8oz of hope or soda",
    category: "Accessory",
    isStarter: true
  },
  {
    id: "mysterious_dust",
    name: "Sparkling Sneezing Powder",
    description: "A fine dust gathered from the bedside of a slumbering nebula. Inhaling it causes minor fits of colorful, magical sparks.",
    rarity: "Common",
    element: "Chaos",
    bonusEffect: "+10 Arcane Unpredictability",
    category: "Consumable",
    isStarter: true
  },
  {
    id: "old_key",
    name: "Rusty Key of Forgotten Chests",
    description: "A heavy, brass key with complex notches that fit a padlock long since oxidized into eternity. Carrying it gives you hope that something exciting is locked.",
    rarity: "Rare",
    element: "Earth",
    bonusEffect: "+5 Mystery Factor",
    category: "Key Item",
    isStarter: true
  },
  {
    id: "coffee_mug",
    name: "Chipped Mug of Staved Fatigue",
    description: "A ceramic vessel seasoned with the coffee rings of past trials. Touching its handle fills your veins with the jittery speed of caffeine.",
    rarity: "Common",
    element: "Earth",
    bonusEffect: "+20 Jitteriness, +3 Focus",
    category: "Accessory",
    isStarter: true
  },
  {
    id: "rubber_band",
    name: "Dynamic Band of Snap Tension",
    description: "A stretchy loop of polymerized rubber capable of launching minor spitballs across the laboratory. Keeps folders together with sheer willpower.",
    rarity: "Common",
    element: "Tech",
    bonusEffect: "+8 Surprise Flung Attack Damage",
    category: "Weapon",
    isStarter: true
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_fusion",
    title: "Novice Apprentice",
    description: "Successfully fuse your first pair of alchemical ingredients.",
    iconName: "Sparkles",
    requirementType: "discover_count",
    requirementValue: 1,
    unlocked: false,
    flavorText: "And so, the ancient embers glow once more..."
  },
  {
    id: "fusion_10",
    title: "Adept Transmuter",
    description: "Fuse and discover 10 unique custom items.",
    iconName: "BookOpen",
    requirementType: "discover_count",
    requirementValue: 10,
    unlocked: false,
    flavorText: "Your spellbook is expanding with highly questionable crafts."
  },
  {
    id: "mythic_discovery",
    title: "Mythic Summoner",
    description: "Discover a fused item of Legendary rarity.",
    iconName: "Gift",
    requirementType: "rarity",
    requirementValue: "Legendary",
    unlocked: false,
    flavorText: "The stars align! Even the oldest wizards are scratching their heads."
  },
  {
    id: "nature_master",
    title: "Green Thumb Alchemist",
    description: "Discover an item with the 'Nature' element.",
    iconName: "Leaf",
    requirementType: "element",
    requirementValue: "Nature",
    unlocked: false,
    flavorText: "You have harnessed the power of compost and sentient shrubs."
  },
  {
    id: "cosmic_unlock",
    title: "Starchild",
    description: "Discover an item with the 'Cosmic' or 'Aether' element.",
    iconName: "Compass",
    requirementType: "element",
    requirementValue: "Cosmic", // Checked specially in code
    unlocked: false,
    flavorText: "Your forge now pulls stardust straight out of the troposphere."
  },
  {
    id: "tech_genius",
    title: "Technomancer",
    description: "Discover a 'Tech' element item of Epic status.",
    iconName: "Cpu",
    requirementType: "custom",
    requirementValue: "tech_epic",
    unlocked: false,
    flavorText: "Fusing gadgets with garbage. Absolutely revolutionary."
  }
];

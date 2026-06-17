export type RarityType = "Common" | "Rare" | "Epic" | "Legendary";

export type ElementType =
  | "Fire"
  | "Water"
  | "Earth"
  | "Air"
  | "Cosmic"
  | "Chaos"
  | "Aether"
  | "Tech"
  | "Nature"
  | "Shadow"
  | "Divine"
  | "Junk";

export type CategoryType =
  | "Weapon"
  | "Armor"
  | "Consumable"
  | "Accessory"
  | "Key Item"
  | "Artifact"
  | "Junk";

export interface AlchemicalItem {
  id: string; // e.g., 'rusty-spoon', or dynamic UUID
  name: string;
  description: string;
  rarity: RarityType;
  element: ElementType;
  bonusEffect: string;
  category: CategoryType;
  isStarter: boolean;
  fusedFrom?: string[]; // IDs of the ingredients used
  fusedAt?: number; // timestamp
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  requirementType: "discover_count" | "rarity" | "element" | "custom";
  requirementValue: number | string;
  unlocked: boolean;
  flavorText?: string;
}

export interface FusionHistoryItem {
  id: string;
  itemAName: string;
  itemBName: string;
  resultName: string;
  resultRarity: RarityType;
  timestamp: number;
}

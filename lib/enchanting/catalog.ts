export type ItemTag =
  | "armor"
  | "head_armor"
  | "chest_armor"
  | "foot_armor"
  | "sword"
  | "mining"
  | "mining_loot"
  | "durability"
  | "bow"
  | "fishing"
  | "trident"
  | "crossbow"
  | "mace";

export type ExclusiveGroup =
  | "armor"
  | "damage"
  | "mining"
  | "crossbow"
  | "riptide";

export type CostFormula = {
  base: number;
  perLevelAboveFirst: number;
};

export type ItemDefinition = {
  id: string;
  label: string;
  groupLabel: string;
  enchantability: number;
  tags: ItemTag[];
  isBook?: boolean;
};

export type EnchantmentDefinition = {
  id: string;
  label: string;
  maxLevel: number;
  weight: number;
  primaryTags: ItemTag[];
  minCost: CostFormula;
  maxCost: CostFormula;
  exclusiveGroup?: ExclusiveGroup;
};

type Material = {
  id: string;
  label: string;
  enchantability: number;
};

const TOOL_MATERIALS: Material[] = [
  { id: "wooden", label: "木", enchantability: 15 },
  { id: "stone", label: "石", enchantability: 5 },
  { id: "iron", label: "鉄", enchantability: 14 },
  { id: "diamond", label: "ダイヤ", enchantability: 10 },
  { id: "golden", label: "金", enchantability: 22 },
  { id: "netherite", label: "ネザライト", enchantability: 15 },
];

const ARMOR_MATERIALS: Material[] = [
  { id: "leather", label: "革", enchantability: 15 },
  { id: "chainmail", label: "チェーン", enchantability: 12 },
  { id: "iron", label: "鉄", enchantability: 9 },
  { id: "diamond", label: "ダイヤ", enchantability: 10 },
  { id: "golden", label: "金", enchantability: 25 },
  { id: "netherite", label: "ネザライト", enchantability: 15 },
];

const makeToolItems = (
  toolId: string,
  toolLabel: string,
  tags: ItemTag[],
): ItemDefinition[] =>
  TOOL_MATERIALS.map((material) => ({
    id: `${material.id}_${toolId}`,
    label: `${material.label}の${toolLabel}`,
    groupLabel: "道具 / 武器",
    enchantability: material.enchantability,
    tags,
  }));

const makeArmorItems = (
  armorId: string,
  armorLabel: string,
  extraTags: ItemTag[],
): ItemDefinition[] =>
  ARMOR_MATERIALS.map((material) => ({
    id: `${material.id}_${armorId}`,
    label: `${material.label}の${armorLabel}`,
    groupLabel: "防具",
    enchantability: material.enchantability,
    tags: ["armor", "durability", ...extraTags],
  }));

export const ITEM_OPTIONS: ItemDefinition[] = [
  ...makeToolItems("sword", "剣", ["sword", "durability"]),
  ...makeToolItems("pickaxe", "ツルハシ", [
    "mining",
    "mining_loot",
    "durability",
  ]),
  ...makeToolItems("axe", "斧", ["mining", "mining_loot", "durability"]),
  ...makeToolItems("shovel", "シャベル", [
    "mining",
    "mining_loot",
    "durability",
  ]),
  ...makeToolItems("hoe", "クワ", ["mining", "mining_loot", "durability"]),
  ...makeArmorItems("helmet", "ヘルメット", ["head_armor"]),
  ...makeArmorItems("chestplate", "チェストプレート", ["chest_armor"]),
  ...makeArmorItems("leggings", "レギンス", []),
  ...makeArmorItems("boots", "ブーツ", ["foot_armor"]),
  {
    id: "turtle_helmet",
    label: "カメの甲羅",
    groupLabel: "防具",
    enchantability: 9,
    tags: ["armor", "durability", "head_armor"],
  },
  {
    id: "bow",
    label: "弓",
    groupLabel: "特殊装備",
    enchantability: 1,
    tags: ["bow", "durability"],
  },
  {
    id: "crossbow",
    label: "クロスボウ",
    groupLabel: "特殊装備",
    enchantability: 1,
    tags: ["crossbow", "durability"],
  },
  {
    id: "fishing_rod",
    label: "釣り竿",
    groupLabel: "特殊装備",
    enchantability: 1,
    tags: ["fishing", "durability"],
  },
  {
    id: "trident",
    label: "トライデント",
    groupLabel: "特殊装備",
    enchantability: 1,
    tags: ["trident", "durability"],
  },
  {
    id: "mace",
    label: "メイス",
    groupLabel: "特殊装備",
    enchantability: 15,
    tags: ["mace", "durability"],
  },
  {
    id: "book",
    label: "本",
    groupLabel: "特殊装備",
    enchantability: 1,
    tags: [],
    isBook: true,
  },
];

export const TABLE_ENCHANTMENTS: EnchantmentDefinition[] = [
  {
    id: "protection",
    label: "ダメージ軽減",
    maxLevel: 4,
    weight: 10,
    primaryTags: ["armor"],
    minCost: { base: 1, perLevelAboveFirst: 11 },
    maxCost: { base: 12, perLevelAboveFirst: 11 },
    exclusiveGroup: "armor",
  },
  {
    id: "fire_protection",
    label: "火炎耐性",
    maxLevel: 4,
    weight: 5,
    primaryTags: ["armor"],
    minCost: { base: 10, perLevelAboveFirst: 8 },
    maxCost: { base: 18, perLevelAboveFirst: 8 },
    exclusiveGroup: "armor",
  },
  {
    id: "feather_falling",
    label: "落下耐性",
    maxLevel: 4,
    weight: 5,
    primaryTags: ["foot_armor"],
    minCost: { base: 5, perLevelAboveFirst: 6 },
    maxCost: { base: 11, perLevelAboveFirst: 6 },
  },
  {
    id: "blast_protection",
    label: "爆発耐性",
    maxLevel: 4,
    weight: 2,
    primaryTags: ["armor"],
    minCost: { base: 5, perLevelAboveFirst: 8 },
    maxCost: { base: 13, perLevelAboveFirst: 8 },
    exclusiveGroup: "armor",
  },
  {
    id: "projectile_protection",
    label: "飛び道具耐性",
    maxLevel: 4,
    weight: 5,
    primaryTags: ["armor"],
    minCost: { base: 3, perLevelAboveFirst: 6 },
    maxCost: { base: 9, perLevelAboveFirst: 6 },
    exclusiveGroup: "armor",
  },
  {
    id: "respiration",
    label: "水中呼吸",
    maxLevel: 3,
    weight: 2,
    primaryTags: ["head_armor"],
    minCost: { base: 10, perLevelAboveFirst: 10 },
    maxCost: { base: 40, perLevelAboveFirst: 10 },
  },
  {
    id: "aqua_affinity",
    label: "水中採掘",
    maxLevel: 1,
    weight: 2,
    primaryTags: ["head_armor"],
    minCost: { base: 1, perLevelAboveFirst: 0 },
    maxCost: { base: 41, perLevelAboveFirst: 0 },
  },
  {
    id: "thorns",
    label: "棘の鎧",
    maxLevel: 3,
    weight: 1,
    primaryTags: ["chest_armor"],
    minCost: { base: 10, perLevelAboveFirst: 20 },
    maxCost: { base: 60, perLevelAboveFirst: 20 },
  },
  {
    id: "depth_strider",
    label: "水中歩行",
    maxLevel: 3,
    weight: 2,
    primaryTags: ["foot_armor"],
    minCost: { base: 10, perLevelAboveFirst: 10 },
    maxCost: { base: 25, perLevelAboveFirst: 10 },
  },
  {
    id: "sharpness",
    label: "ダメージ増加",
    maxLevel: 5,
    weight: 10,
    primaryTags: ["sword"],
    minCost: { base: 1, perLevelAboveFirst: 11 },
    maxCost: { base: 21, perLevelAboveFirst: 11 },
    exclusiveGroup: "damage",
  },
  {
    id: "smite",
    label: "アンデッド特効",
    maxLevel: 5,
    weight: 5,
    primaryTags: ["sword"],
    minCost: { base: 5, perLevelAboveFirst: 8 },
    maxCost: { base: 25, perLevelAboveFirst: 8 },
    exclusiveGroup: "damage",
  },
  {
    id: "bane_of_arthropods",
    label: "虫特効",
    maxLevel: 5,
    weight: 5,
    primaryTags: ["sword"],
    minCost: { base: 5, perLevelAboveFirst: 8 },
    maxCost: { base: 25, perLevelAboveFirst: 8 },
    exclusiveGroup: "damage",
  },
  {
    id: "knockback",
    label: "ノックバック",
    maxLevel: 2,
    weight: 5,
    primaryTags: ["sword"],
    minCost: { base: 5, perLevelAboveFirst: 20 },
    maxCost: { base: 55, perLevelAboveFirst: 20 },
  },
  {
    id: "fire_aspect",
    label: "火属性",
    maxLevel: 2,
    weight: 2,
    primaryTags: ["sword"],
    minCost: { base: 10, perLevelAboveFirst: 20 },
    maxCost: { base: 60, perLevelAboveFirst: 20 },
  },
  {
    id: "looting",
    label: "ドロップ増加",
    maxLevel: 3,
    weight: 2,
    primaryTags: ["sword"],
    minCost: { base: 15, perLevelAboveFirst: 9 },
    maxCost: { base: 65, perLevelAboveFirst: 9 },
  },
  {
    id: "sweeping_edge",
    label: "範囲ダメージ増加",
    maxLevel: 3,
    weight: 2,
    primaryTags: ["sword"],
    minCost: { base: 5, perLevelAboveFirst: 9 },
    maxCost: { base: 20, perLevelAboveFirst: 9 },
  },
  {
    id: "efficiency",
    label: "効率強化",
    maxLevel: 5,
    weight: 10,
    primaryTags: ["mining"],
    minCost: { base: 1, perLevelAboveFirst: 10 },
    maxCost: { base: 51, perLevelAboveFirst: 10 },
  },
  {
    id: "silk_touch",
    label: "シルクタッチ",
    maxLevel: 1,
    weight: 1,
    primaryTags: ["mining_loot"],
    minCost: { base: 15, perLevelAboveFirst: 0 },
    maxCost: { base: 65, perLevelAboveFirst: 0 },
    exclusiveGroup: "mining",
  },
  {
    id: "unbreaking",
    label: "耐久力",
    maxLevel: 3,
    weight: 5,
    primaryTags: ["durability"],
    minCost: { base: 5, perLevelAboveFirst: 8 },
    maxCost: { base: 55, perLevelAboveFirst: 8 },
  },
  {
    id: "fortune",
    label: "幸運",
    maxLevel: 3,
    weight: 2,
    primaryTags: ["mining_loot"],
    minCost: { base: 15, perLevelAboveFirst: 9 },
    maxCost: { base: 65, perLevelAboveFirst: 9 },
    exclusiveGroup: "mining",
  },
  {
    id: "power",
    label: "射撃ダメージ増加",
    maxLevel: 5,
    weight: 10,
    primaryTags: ["bow"],
    minCost: { base: 1, perLevelAboveFirst: 10 },
    maxCost: { base: 16, perLevelAboveFirst: 10 },
  },
  {
    id: "punch",
    label: "パンチ",
    maxLevel: 2,
    weight: 2,
    primaryTags: ["bow"],
    minCost: { base: 12, perLevelAboveFirst: 20 },
    maxCost: { base: 37, perLevelAboveFirst: 20 },
  },
  {
    id: "flame",
    label: "フレイム",
    maxLevel: 1,
    weight: 2,
    primaryTags: ["bow"],
    minCost: { base: 20, perLevelAboveFirst: 0 },
    maxCost: { base: 50, perLevelAboveFirst: 0 },
  },
  {
    id: "infinity",
    label: "無限",
    maxLevel: 1,
    weight: 1,
    primaryTags: ["bow"],
    minCost: { base: 20, perLevelAboveFirst: 0 },
    maxCost: { base: 50, perLevelAboveFirst: 0 },
  },
  {
    id: "luck_of_the_sea",
    label: "宝釣り",
    maxLevel: 3,
    weight: 2,
    primaryTags: ["fishing"],
    minCost: { base: 15, perLevelAboveFirst: 9 },
    maxCost: { base: 65, perLevelAboveFirst: 9 },
  },
  {
    id: "lure",
    label: "入れ食い",
    maxLevel: 3,
    weight: 2,
    primaryTags: ["fishing"],
    minCost: { base: 15, perLevelAboveFirst: 9 },
    maxCost: { base: 65, perLevelAboveFirst: 9 },
  },
  {
    id: "loyalty",
    label: "忠誠",
    maxLevel: 3,
    weight: 5,
    primaryTags: ["trident"],
    minCost: { base: 12, perLevelAboveFirst: 7 },
    maxCost: { base: 50, perLevelAboveFirst: 0 },
    exclusiveGroup: "riptide",
  },
  {
    id: "impaling",
    label: "串刺し",
    maxLevel: 5,
    weight: 2,
    primaryTags: ["trident"],
    minCost: { base: 1, perLevelAboveFirst: 8 },
    maxCost: { base: 21, perLevelAboveFirst: 8 },
    exclusiveGroup: "damage",
  },
  {
    id: "riptide",
    label: "激流",
    maxLevel: 3,
    weight: 2,
    primaryTags: ["trident"],
    minCost: { base: 17, perLevelAboveFirst: 7 },
    maxCost: { base: 50, perLevelAboveFirst: 0 },
    exclusiveGroup: "riptide",
  },
  {
    id: "channeling",
    label: "召雷",
    maxLevel: 1,
    weight: 1,
    primaryTags: ["trident"],
    minCost: { base: 25, perLevelAboveFirst: 0 },
    maxCost: { base: 50, perLevelAboveFirst: 0 },
    exclusiveGroup: "riptide",
  },
  {
    id: "multishot",
    label: "拡散",
    maxLevel: 1,
    weight: 2,
    primaryTags: ["crossbow"],
    minCost: { base: 20, perLevelAboveFirst: 0 },
    maxCost: { base: 50, perLevelAboveFirst: 0 },
    exclusiveGroup: "crossbow",
  },
  {
    id: "quick_charge",
    label: "高速装填",
    maxLevel: 3,
    weight: 5,
    primaryTags: ["crossbow"],
    minCost: { base: 12, perLevelAboveFirst: 20 },
    maxCost: { base: 50, perLevelAboveFirst: 0 },
  },
  {
    id: "piercing",
    label: "貫通",
    maxLevel: 4,
    weight: 10,
    primaryTags: ["crossbow"],
    minCost: { base: 1, perLevelAboveFirst: 10 },
    maxCost: { base: 50, perLevelAboveFirst: 0 },
    exclusiveGroup: "crossbow",
  },
  {
    id: "density",
    label: "密度",
    maxLevel: 5,
    weight: 5,
    primaryTags: ["mace"],
    minCost: { base: 5, perLevelAboveFirst: 8 },
    maxCost: { base: 25, perLevelAboveFirst: 8 },
    exclusiveGroup: "damage",
  },
  {
    id: "breach",
    label: "防具貫通",
    maxLevel: 4,
    weight: 2,
    primaryTags: ["mace"],
    minCost: { base: 15, perLevelAboveFirst: 9 },
    maxCost: { base: 65, perLevelAboveFirst: 9 },
    exclusiveGroup: "damage",
  },
];

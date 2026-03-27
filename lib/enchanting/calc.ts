import {
  type EnchantmentDefinition,
  type ItemDefinition,
  ITEM_OPTIONS,
  TABLE_ENCHANTMENTS,
} from "@/lib/enchanting/catalog";
import { JavaRandom } from "@/lib/enchanting/java-random";

export type EnchantmentRoll = {
  id: string;
  label: string;
  level: number;
};

export type EnchantmentOffer = {
  slotIndex: number;
  requiredLevel: number;
  lapisCost: number;
  levelCost: number;
  clue: EnchantmentRoll | null;
  enchantments: EnchantmentRoll[];
};

const ROMAN_NUMERALS = ["", "I", "II", "III", "IV", "V"];

function getScaledCost(
  base: { base: number; perLevelAboveFirst: number },
  level: number,
) {
  return base.base + (level - 1) * base.perLevelAboveFirst;
}

function matchesPrimaryItem(
  item: ItemDefinition,
  enchantment: EnchantmentDefinition,
) {
  if (item.isBook) {
    return true;
  }

  return enchantment.primaryTags.some((tag) => item.tags.includes(tag));
}

function areCompatible(
  left: EnchantmentDefinition,
  right: EnchantmentDefinition,
) {
  if (left.id === right.id) {
    return false;
  }

  return (
    left.exclusiveGroup === undefined || left.exclusiveGroup !== right.exclusiveGroup
  );
}

function getAvailableEnchantments(power: number, item: ItemDefinition) {
  return TABLE_ENCHANTMENTS.flatMap((enchantment) => {
    if (!matchesPrimaryItem(item, enchantment)) {
      return [];
    }

    for (let level = enchantment.maxLevel; level >= 1; level -= 1) {
      const minCost = getScaledCost(enchantment.minCost, level);
      const maxCost = getScaledCost(enchantment.maxCost, level);

      if (power >= minCost && power <= maxCost) {
        return [{ enchantment, level }];
      }
    }

    return [];
  });
}

function pickWeightedEnchantment(
  random: JavaRandom,
  options: Array<{ enchantment: EnchantmentDefinition; level: number }>,
) {
  const totalWeight = options.reduce(
    (sum, option) => sum + option.enchantment.weight,
    0,
  );

  let cursor = random.nextInt(totalWeight);

  for (const option of options) {
    cursor -= option.enchantment.weight;
    if (cursor < 0) {
      return option;
    }
  }

  return options[options.length - 1];
}

function selectEnchantments(
  random: JavaRandom,
  item: ItemDefinition,
  baseLevel: number,
) {
  const selections: Array<{ enchantment: EnchantmentDefinition; level: number }> = [];
  let modifiedLevel = baseLevel;

  modifiedLevel +=
    1 +
    random.nextInt(Math.floor(item.enchantability / 4) + 1) +
    random.nextInt(Math.floor(item.enchantability / 4) + 1);

  const randomBonus = (random.nextFloat() + random.nextFloat() - 1) * 0.15;
  modifiedLevel = Math.max(
    Math.round(modifiedLevel + modifiedLevel * randomBonus),
    1,
  );

  let available = getAvailableEnchantments(modifiedLevel, item);
  if (available.length === 0) {
    return selections;
  }

  selections.push(pickWeightedEnchantment(random, available));

  while (random.nextInt(50) <= modifiedLevel) {
    available = available.filter((candidate) =>
      selections.every((selection) =>
        areCompatible(selection.enchantment, candidate.enchantment),
      ),
    );

    if (available.length === 0) {
      break;
    }

    selections.push(pickWeightedEnchantment(random, available));
    modifiedLevel = Math.floor(modifiedLevel / 2);
  }

  if (item.isBook && selections.length > 1) {
    selections.splice(random.nextInt(selections.length), 1);
  }

  return selections;
}

function getEnchantmentCost(
  random: JavaRandom,
  slotIndex: number,
  bookshelves: number,
) {
  const cappedShelves = Math.min(Math.max(bookshelves, 0), 15);
  const base =
    random.nextInt(8) + 1 + (cappedShelves >> 1) + random.nextInt(cappedShelves + 1);

  if (slotIndex === 0) {
    return Math.max(Math.floor(base / 3), 1);
  }

  if (slotIndex === 1) {
    return Math.floor((base * 2) / 3) + 1;
  }

  return Math.max(base, cappedShelves * 2);
}

function toRoll(
  entry: { enchantment: EnchantmentDefinition; level: number },
): EnchantmentRoll {
  return {
    id: entry.enchantment.id,
    label: entry.enchantment.label,
    level: entry.level,
  };
}

export function getItemById(itemId: string) {
  return ITEM_OPTIONS.find((item) => item.id === itemId) ?? ITEM_OPTIONS[0];
}

export function getEnchantingOffers(
  seed: number,
  bookshelves: number,
  itemId: string,
) {
  const item = getItemById(itemId);
  const menuRandom = new JavaRandom(seed);
  const requiredLevels = [0, 0, 0];

  for (let slotIndex = 0; slotIndex < 3; slotIndex += 1) {
    requiredLevels[slotIndex] = getEnchantmentCost(
      menuRandom,
      slotIndex,
      bookshelves,
    );
    if (requiredLevels[slotIndex] < slotIndex + 1) {
      requiredLevels[slotIndex] = 0;
    }
  }

  return requiredLevels.map((requiredLevel, slotIndex) => {
    if (requiredLevel === 0) {
      return {
        slotIndex,
        requiredLevel,
        lapisCost: slotIndex + 1,
        levelCost: slotIndex + 1,
        clue: null,
        enchantments: [],
      } satisfies EnchantmentOffer;
    }

    const listRandom = new JavaRandom(BigInt(seed) + BigInt(slotIndex));
    const rolledEnchantments = selectEnchantments(listRandom, item, requiredLevel);
    const clue =
      rolledEnchantments.length === 0
        ? null
        : toRoll(rolledEnchantments[listRandom.nextInt(rolledEnchantments.length)]);

    return {
      slotIndex,
      requiredLevel,
      lapisCost: slotIndex + 1,
      levelCost: slotIndex + 1,
      clue,
      enchantments: rolledEnchantments.map(toRoll),
    } satisfies EnchantmentOffer;
  });
}

export function getTableEnchantmentsForItem(itemId: string) {
  const item = getItemById(itemId);
  return TABLE_ENCHANTMENTS.filter((enchantment) => matchesPrimaryItem(item, enchantment)).sort(
    (left, right) => left.label.localeCompare(right.label, "ja"),
  );
}

export function parseSeedInput(input: string) {
  const text = input.trim();
  if (!text) {
    return null;
  }

  const decimalPattern = /^[+-]?\d+$/;
  const hexPattern = /^[+-]?0x[0-9a-f]+$/i;

  if (!decimalPattern.test(text) && !hexPattern.test(text)) {
    return null;
  }

  try {
    if (hexPattern.test(text)) {
      const sign = BigInt(text.startsWith("-") ? -1 : 1);
      const unsigned = text.replace(/^[+-]?0x/i, "");
      return Number(BigInt.asIntN(32, sign * BigInt(`0x${unsigned}`)));
    }

    return Number(BigInt.asIntN(32, BigInt(text)));
  } catch {
    return null;
  }
}

export function normalizeSeed(seed: number) {
  const unsigned = BigInt.asUintN(32, BigInt(seed));

  return {
    signed: seed.toString(10),
    hex: `0x${unsigned.toString(16).toUpperCase().padStart(8, "0")}`,
  };
}

export function formatEnchantment(enchantment: EnchantmentRoll) {
  const numeral = ROMAN_NUMERALS[enchantment.level] ?? enchantment.level.toString();
  return `${enchantment.label} ${numeral}`;
}

export function formatSlotName(slotIndex: number) {
  if (slotIndex === 0) {
    return "左スロット";
  }

  if (slotIndex === 1) {
    return "中央スロット";
  }

  return "右スロット";
}

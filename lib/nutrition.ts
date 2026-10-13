import type { OptionGroup, Product, RecipeItem } from "@/lib/catalog";
import {
  ALLERGEN_ORDER,
  EMPTY_NUTRIENTS,
  SHARED_KITCHEN_TRACES,
  getIngredient,
  type Allergen,
  type IngredientId,
  type NutrientKey,
  type Nutrients,
} from "@/lib/ingredients";

export type Config = Record<string, string[]>;

export type NutritionSource = "oficial" | "ajustado" | "estimado";

export type Nutrition = { nutrients: Nutrients; source: NutritionSource };

export type ResolvedItem = RecipeItem & { from: string };

const OFFICIAL_KEYS = ["kcal", "protein", "carbs", "fat"] as const;

export const CAFFEINE_THRESHOLD = 30;

export function defaultConfig(product: Product): Config {
  return Object.fromEntries(product.groups.map((group) => [group.id, [...group.defaults]]));
}

export function normalizeConfig(product: Product, config: Partial<Config>): Config {
  const result: Config = {};
  for (const group of product.groups) {
    const valid = new Set(group.options.map((option) => option.id));
    const picked = [...new Set((config[group.id] ?? group.defaults).filter((id) => valid.has(id)))];
    if (group.kind === "single") {
      result[group.id] = [picked[0] ?? group.defaults[0] ?? group.options[0].id];
    } else {
      result[group.id] = group.max ? picked.slice(0, group.max) : picked;
    }
  }
  return result;
}

export function toggleOption(product: Product, config: Config, groupId: string, optionId: string): Config {
  const group = product.groups.find((candidate) => candidate.id === groupId);
  if (!group) return config;
  const current = config[groupId] ?? [];
  if (group.kind === "single") return { ...config, [groupId]: [optionId] };
  if (current.includes(optionId)) return { ...config, [groupId]: current.filter((id) => id !== optionId) };
  const next = [...current, optionId];
  return { ...config, [groupId]: group.max && next.length > group.max ? next.slice(next.length - group.max) : next };
}

export function isDefaultConfig(product: Product, config: Config) {
  return product.groups.every((group) => {
    const selected = [...(config[group.id] ?? [])].sort();
    const defaults = [...group.defaults].sort();
    return selected.length === defaults.length && selected.every((id, index) => id === defaults[index]);
  });
}

export function interactiveGroups(product: Product) {
  return product.groups.filter((group) => group.options.length > 1);
}

function resolveGroup(product: Product, config: Config, groupId: string, depth = 0): RecipeItem[] {
  const group = product.groups.find((candidate) => candidate.id === groupId);
  if (!group || depth > 2) return [];
  return (config[groupId] ?? []).flatMap((optionId) => {
    const option = group.options.find((candidate) => candidate.id === optionId);
    if (!option) return [];
    return option.items.flatMap((item) => ("sameAs" in item ? resolveGroup(product, config, item.sameAs, depth + 1) : [item]));
  });
}

export function itemsFor(product: Product, config: Config): ResolvedItem[] {
  const items: ResolvedItem[] = product.base.map((item) => ({ ...item, from: "base" }));
  for (const group of product.groups) {
    for (const item of resolveGroup(product, config, group.id)) items.push({ ...item, from: group.id });
  }
  return items;
}

export function sumNutrients(items: RecipeItem[]): Nutrients {
  const total = { ...EMPTY_NUTRIENTS };
  const keys = Object.keys(total) as NutrientKey[];
  for (const item of items) {
    const nutrients = getIngredient(item.ingredient).nutrients;
    for (const key of keys) total[key] += (nutrients[key] ?? 0) * item.qty;
  }
  return total;
}

export function nutritionFor(product: Product, config: Config = defaultConfig(product)): Nutrition {
  const raw = sumNutrients(itemsFor(product, config));
  if (!product.official) return { nutrients: raw, source: "estimado" };
  const reference = sumNutrients(itemsFor(product, defaultConfig(product)));
  const nutrients = { ...raw };
  for (const key of OFFICIAL_KEYS) {
    nutrients[key] = Math.max(0, product.official[key] + raw[key] - reference[key]);
  }
  const ratio = raw.carbs > 0 ? nutrients.carbs / raw.carbs : 1;
  nutrients.sugars = raw.sugars * ratio;
  nutrients.fiber = raw.fiber * ratio;
  return { nutrients, source: isDefaultConfig(product, config) ? "oficial" : "ajustado" };
}

export function energySplit(nutrients: Nutrients) {
  const protein = nutrients.protein * 4;
  const carbs = nutrients.carbs * 4;
  const fat = nutrients.fat * 9;
  const total = protein + carbs + fat || 1;
  return { protein: protein / total, carbs: carbs / total, fat: fat / total };
}

export function allergensFor(product: Product, config: Config = defaultConfig(product)): Allergen[] {
  const found = new Set<Allergen>();
  for (const item of itemsFor(product, config)) {
    for (const allergen of getIngredient(item.ingredient).allergens ?? []) found.add(allergen);
  }
  return ALLERGEN_ORDER.filter((allergen) => found.has(allergen));
}

export function tracesFor(product: Product, config: Config = defaultConfig(product)): Allergen[] {
  const contained = allergensFor(product, config);
  return SHARED_KITCHEN_TRACES.filter((allergen) => !contained.includes(allergen));
}

export function isVeganFor(product: Product, config: Config = defaultConfig(product)) {
  return itemsFor(product, config).every((item) => !getIngredient(item.ingredient).animal);
}

function optionIsPlantBased(product: Product, group: OptionGroup, optionId: string) {
  const option = group.options.find((candidate) => candidate.id === optionId);
  if (!option) return false;
  return option.items.every((item) => "sameAs" in item || !getIngredient(item.ingredient).animal);
}

export function canBeVegan(product: Product) {
  if (product.base.some((item) => getIngredient(item.ingredient).animal)) return false;
  return product.groups.every(
    (group) => group.kind === "multi" || group.options.some((option) => optionIsPlantBased(product, group, option.id)),
  );
}

export function veganConfig(product: Product, config: Config): Config {
  const next: Config = { ...config };
  for (const group of product.groups) {
    const selected = config[group.id] ?? [];
    if (group.kind === "single") {
      if (!selected.every((id) => optionIsPlantBased(product, group, id))) {
        const plant = group.options.find((option) => optionIsPlantBased(product, group, option.id));
        if (plant) next[group.id] = [plant.id];
      }
    } else {
      next[group.id] = selected.filter((id) => optionIsPlantBased(product, group, id));
    }
  }
  return next;
}

export function hasCaffeine(product: Product, config: Config = defaultConfig(product)) {
  return nutritionFor(product, config).nutrients.caffeine >= CAFFEINE_THRESHOLD;
}

export function priceFor(product: Product, config: Config = defaultConfig(product)) {
  let total = product.price;
  for (const group of product.groups) {
    const selected = config[group.id] ?? [];
    for (const optionId of selected) {
      total += group.options.find((option) => option.id === optionId)?.extraPrice ?? 0;
    }
    if (group.included !== undefined && group.extraPrice) {
      total += Math.max(0, selected.length - group.included) * group.extraPrice;
    }
  }
  return total;
}

function decimal(value: number) {
  return (Math.round(value * 10) / 10).toString().replace(".", ",");
}

function portionLabel(id: IngredientId, qty: number) {
  const ingredient = getIngredient(id);
  if (ingredient.unit === "scoop") {
    const grams = ingredient.grams ? ` · ${Math.round(ingredient.grams * qty)} g` : "";
    return `${decimal(qty)} scoop${qty === 1 ? "" : "s"}${grams}`;
  }
  return `${decimal(ingredient.amount * qty)} ${ingredient.unit}`;
}

export type IngredientRow = {
  id: IngredientId;
  name: string;
  portion: string;
  kcal: number;
  protein: number;
  allergens: Allergen[];
  kind: string;
};

export function ingredientRows(product: Product, config: Config): IngredientRow[] {
  const merged = new Map<IngredientId, number>();
  for (const item of itemsFor(product, config)) {
    merged.set(item.ingredient, (merged.get(item.ingredient) ?? 0) + item.qty);
  }
  return [...merged].map(([id, qty]) => {
    const ingredient = getIngredient(id);
    return {
      id,
      name: ingredient.name,
      portion: portionLabel(id, qty),
      kcal: (ingredient.nutrients.kcal ?? 0) * qty,
      protein: (ingredient.nutrients.protein ?? 0) * qty,
      allergens: ingredient.allergens ?? [],
      kind: ingredient.kind,
    };
  });
}

export type ProteinSource = { id: string; name: string; grams: number; share: number };

export function proteinSources(product: Product, config: Config): ProteinSource[] {
  const rows = ingredientRows(product, config).filter((row) => row.protein > 0.05);
  const total = rows.reduce((sum, row) => sum + row.protein, 0) || 1;
  const sorted = rows.sort((a, b) => b.protein - a.protein);
  const main = sorted.slice(0, 3);
  const rest = sorted.slice(3);
  const sources: ProteinSource[] = main.map((row) => ({ id: row.id, name: row.name, grams: row.protein, share: row.protein / total }));
  if (rest.length) {
    const grams = rest.reduce((sum, row) => sum + row.protein, 0);
    sources.push({ id: "otros", name: rest.length === 1 ? rest[0].name : "otros ingredientes", grams, share: grams / total });
  }
  return sources;
}

export type Choice = { group: string; label: string; changed: boolean };

export function choicesFor(product: Product, config: Config): Choice[] {
  const choices: Choice[] = [];
  for (const group of interactiveGroups(product)) {
    const selected = config[group.id] ?? [];
    const labels = selected
      .map((id) => group.options.find((option) => option.id === id)?.label)
      .filter((label): label is string => Boolean(label));
    const changed = [...selected].sort().join() !== [...group.defaults].sort().join();
    if (!labels.length) continue;
    choices.push({ group: group.label, label: labels.join(" · "), changed });
  }
  return choices;
}

export function proteinLabel(product: Product, config: Config) {
  const rows = ingredientRows(product, config).filter((row) => row.kind === "proteina");
  return rows.map((row) => row.name.replace("proteína ", "")).join(" + ");
}

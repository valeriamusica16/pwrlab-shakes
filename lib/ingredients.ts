export type NutrientKey = "kcal" | "protein" | "carbs" | "fat" | "fiber" | "sugars" | "sodium" | "caffeine";

export type Nutrients = Record<NutrientKey, number>;

export type Allergen = "leche" | "mani" | "frutos-secos" | "soya" | "gluten";

export type IngredientKind = "proteina" | "fruta" | "verdura" | "base" | "lacteo" | "grasa" | "topping" | "salsa" | "infusion" | "suplemento" | "helado";

export type Ingredient = {
  name: string;
  kind: IngredientKind;
  amount: number;
  unit: string;
  grams?: number;
  nutrients: Partial<Nutrients>;
  allergens?: Allergen[];
  animal?: boolean;
  official?: boolean;
};

export const EMPTY_NUTRIENTS: Nutrients = {
  kcal: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
  fiber: 0,
  sugars: 0,
  sodium: 0,
  caffeine: 0,
};

export const INGREDIENTS = {
  "iso-vainilla": {
    name: "proteína iso vainilla",
    kind: "proteina",
    amount: 1,
    unit: "scoop",
    grams: 34,
    nutrients: { kcal: 124, protein: 29, carbs: 3.6, fat: 0.5, fiber: 1.1, sugars: 0, sodium: 99 },
    allergens: ["leche", "soya"],
    animal: true,
    official: true,
  },
  "iso-chocolate": {
    name: "proteína iso chocolate",
    kind: "proteina",
    amount: 1,
    unit: "scoop",
    grams: 35,
    nutrients: { kcal: 124, protein: 25, carbs: 4.5, fat: 2.1, fiber: 1.3, sugars: 2.5, sodium: 120 },
    allergens: ["leche"],
    animal: true,
    official: true,
  },
  vegana: {
    name: "proteína vegana",
    kind: "proteina",
    amount: 1,
    unit: "scoop",
    grams: 30,
    nutrients: { kcal: 118, protein: 23, carbs: 1.6, fat: 2.4, fiber: 1.1, sugars: 0, sodium: 71 },
    official: true,
  },
  creatina: {
    name: "creatina",
    kind: "suplemento",
    amount: 3,
    unit: "g",
    nutrients: {},
  },
  banano: {
    name: "banano",
    kind: "fruta",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 89, protein: 1.1, carbs: 22.8, fat: 0.3, fiber: 2.6, sugars: 12.2, sodium: 1 },
  },
  fresa: {
    name: "fresa",
    kind: "fruta",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 32, protein: 0.7, carbs: 7.7, fat: 0.3, fiber: 2, sugars: 4.9, sodium: 1 },
  },
  mora: {
    name: "mora",
    kind: "fruta",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 43, protein: 1.4, carbs: 9.6, fat: 0.5, fiber: 5.3, sugars: 4.9, sodium: 1 },
  },
  zarzamora: {
    name: "zarzamora",
    kind: "fruta",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 43, protein: 1.4, carbs: 9.6, fat: 0.5, fiber: 5.3, sugars: 4.9, sodium: 1 },
  },
  arandanos: {
    name: "arándanos",
    kind: "fruta",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 57, protein: 0.7, carbs: 14.5, fat: 0.3, fiber: 2.4, sugars: 10, sodium: 1 },
  },
  kiwi: {
    name: "kiwi",
    kind: "fruta",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 61, protein: 1.1, carbs: 14.7, fat: 0.5, fiber: 3, sugars: 9, sodium: 3 },
  },
  gulupa: {
    name: "gulupa",
    kind: "fruta",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 97, protein: 2.2, carbs: 23.4, fat: 0.7, fiber: 10.4, sugars: 11.2, sodium: 28 },
  },
  pina: {
    name: "piña",
    kind: "fruta",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 50, protein: 0.5, carbs: 13.1, fat: 0.1, fiber: 1.4, sugars: 9.9, sodium: 1 },
  },
  espinaca: {
    name: "espinaca",
    kind: "verdura",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2, sugars: 0.4, sodium: 79 },
  },
  jengibre: {
    name: "jengibre",
    kind: "verdura",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 80, protein: 1.8, carbs: 17.8, fat: 0.8, fiber: 2, sugars: 1.7, sodium: 13 },
  },
  espirulina: {
    name: "espirulina",
    kind: "verdura",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 290, protein: 57.5, carbs: 23.9, fat: 7.7, fiber: 3.6, sugars: 3.1, sodium: 1048 },
  },
  "jugo-naranja": {
    name: "jugo de naranja",
    kind: "base",
    amount: 100,
    unit: "ml",
    nutrients: { kcal: 45, protein: 0.7, carbs: 10.4, fat: 0.2, fiber: 0.2, sugars: 8.4, sodium: 1 },
  },
  "bebida-almendras": {
    name: "bebida de almendras",
    kind: "base",
    amount: 100,
    unit: "ml",
    nutrients: { kcal: 13, protein: 0.4, carbs: 0.3, fat: 1.1, fiber: 0.2, sugars: 0, sodium: 60 },
    allergens: ["frutos-secos"],
  },
  "bebida-coco": {
    name: "bebida de coco",
    kind: "base",
    amount: 100,
    unit: "ml",
    nutrients: { kcal: 19, protein: 0.1, carbs: 0.4, fat: 1.9, fiber: 0, sugars: 0, sodium: 20 },
  },
  agua: {
    name: "agua",
    kind: "base",
    amount: 100,
    unit: "ml",
    nutrients: {},
  },
  "yogurt-griego": {
    name: "yogurt griego",
    kind: "lacteo",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 73, protein: 10, carbs: 3.6, fat: 1.9, fiber: 0, sugars: 3.6, sodium: 36 },
    allergens: ["leche"],
    animal: true,
  },
  "mtq-mani": {
    name: "mantequilla de maní",
    kind: "grasa",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 588, protein: 25, carbs: 20, fat: 50, fiber: 6, sugars: 5, sodium: 17 },
    allergens: ["mani"],
  },
  "mtq-almendras": {
    name: "mantequilla de almendras",
    kind: "grasa",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 614, protein: 21, carbs: 19, fat: 56, fiber: 10, sugars: 4.4, sodium: 7 },
    allergens: ["frutos-secos"],
  },
  "mani-triturado": {
    name: "maní triturado",
    kind: "topping",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 567, protein: 25.8, carbs: 16.1, fat: 49.2, fiber: 8.5, sugars: 4.7, sodium: 18 },
    allergens: ["mani"],
  },
  "almendras-fileteadas": {
    name: "almendras fileteadas",
    kind: "topping",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 579, protein: 21, carbs: 21.6, fat: 49.9, fiber: 12.5, sugars: 4.4, sodium: 1 },
    allergens: ["frutos-secos"],
  },
  "nibs-cacao": {
    name: "nibs de cacao",
    kind: "topping",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 600, protein: 13.8, carbs: 35, fat: 48.8, fiber: 30, sugars: 0, sodium: 0 },
  },
  "semillas-calabaza": {
    name: "semillas de calabaza",
    kind: "topping",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 559, protein: 30, carbs: 10.7, fat: 49, fiber: 6, sugars: 1.4, sodium: 7 },
  },
  granola: {
    name: "granola",
    kind: "topping",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 450, protein: 10.7, carbs: 63, fat: 17.7, fiber: 8.3, sugars: 20, sodium: 25 },
    allergens: ["gluten"],
  },
  "bliss-bites": {
    name: "bliss bites",
    kind: "topping",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 413, protein: 10, carbs: 53, fat: 20, fiber: 8, sugars: 33, sodium: 5 },
    allergens: ["frutos-secos"],
  },
  trufa: {
    name: "trufa es un balance",
    kind: "topping",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 467, protein: 10, carbs: 40, fat: 30, fiber: 10, sugars: 20, sodium: 20 },
    allergens: ["frutos-secos"],
  },
  alfajor: {
    name: "alfajor es un balance",
    kind: "topping",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 420, protein: 8, carbs: 56, fat: 18, fiber: 4, sugars: 24, sodium: 120 },
    allergens: ["gluten", "leche"],
    animal: true,
  },
  "galleta-pistacho": {
    name: "galleta de pistacho",
    kind: "topping",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 480, protein: 9, carbs: 52, fat: 26, fiber: 4, sugars: 22, sodium: 150 },
    allergens: ["gluten", "frutos-secos"],
  },
  "salsa-chocolate": {
    name: "salsa de chocolate sin azúcar",
    kind: "salsa",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 167, protein: 3.3, carbs: 26.7, fat: 8, fiber: 10, sugars: 3.3, sodium: 40 },
  },
  arequipe: {
    name: "arequipe sin azúcar",
    kind: "salsa",
    amount: 100,
    unit: "g",
    nutrients: { kcal: 213, protein: 6.7, carbs: 36.7, fat: 6.7, fiber: 0, sugars: 10, sodium: 110 },
    allergens: ["leche"],
    animal: true,
  },
  espresso: {
    name: "espresso",
    kind: "infusion",
    amount: 1,
    unit: "shot",
    nutrients: { kcal: 2, protein: 0.1, carbs: 0.3, caffeine: 63 },
  },
  matcha: {
    name: "té matcha",
    kind: "infusion",
    amount: 2,
    unit: "g",
    nutrients: { kcal: 6, protein: 0.6, carbs: 0.8, fat: 0.1, fiber: 0.8, caffeine: 60 },
  },
  chai: {
    name: "té chai",
    kind: "infusion",
    amount: 1,
    unit: "porción",
    nutrients: { kcal: 5, carbs: 1, caffeine: 40 },
  },
  "chai-vainilla": {
    name: "té chai de vainilla",
    kind: "infusion",
    amount: 1,
    unit: "porción",
    nutrients: { kcal: 6, carbs: 1.3, caffeine: 40 },
  },
  "helado-vainilla": {
    name: "helado de proteína vainilla",
    kind: "helado",
    amount: 8,
    unit: "oz",
    nutrients: { kcal: 190, protein: 25, carbs: 14, fat: 3.5, fiber: 0.5, sugars: 10, sodium: 150 },
    allergens: ["leche", "soya"],
    animal: true,
  },
  "helado-chocolate": {
    name: "helado de proteína chocolate",
    kind: "helado",
    amount: 8,
    unit: "oz",
    nutrients: { kcal: 230, protein: 26, carbs: 15, fat: 7.5, fiber: 1.5, sugars: 10, sodium: 160 },
    allergens: ["leche", "mani"],
    animal: true,
  },
  "helado-mixto": {
    name: "helado de proteína mixto",
    kind: "helado",
    amount: 8,
    unit: "oz",
    nutrients: { kcal: 210, protein: 25.5, carbs: 14.5, fat: 5.5, fiber: 1, sugars: 10, sodium: 155 },
    allergens: ["leche", "mani", "soya"],
    animal: true,
  },
  "cono-galleta": {
    name: "cono de galleta",
    kind: "topping",
    amount: 1,
    unit: "cono",
    nutrients: { kcal: 50, protein: 1, carbs: 10, fat: 0.5, fiber: 0.3, sugars: 1.5, sodium: 20 },
    allergens: ["gluten"],
  },
} satisfies Record<string, Ingredient>;

export type IngredientId = keyof typeof INGREDIENTS;

export function getIngredient(id: IngredientId): Ingredient {
  return INGREDIENTS[id];
}

export const ALLERGEN_LABELS: Record<Allergen, string> = {
  leche: "leche",
  mani: "maní",
  "frutos-secos": "frutos secos",
  soya: "soya",
  gluten: "gluten",
};

export const ALLERGEN_ORDER: Allergen[] = ["mani", "frutos-secos", "leche", "soya", "gluten"];

export const SHARED_KITCHEN_TRACES: Allergen[] = ["mani", "frutos-secos"];

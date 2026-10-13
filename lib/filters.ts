import { PRODUCTS, getIntention, type Product } from "@/lib/catalog";
import { allergensFor, canBeVegan, defaultConfig, hasCaffeine, ingredientRows, nutritionFor } from "@/lib/nutrition";

export type FilterId = "vegano" | "sin-mani" | "sin-frutos-secos" | "sin-gluten" | "cafeina" | "proteina";

export const FILTERS: { id: FilterId; label: string; test: (product: Product) => boolean }[] = [
  { id: "vegano", label: "puede ser vegano", test: canBeVegan },
  { id: "sin-mani", label: "sin maní", test: (product) => !allergensFor(product).includes("mani") },
  { id: "sin-frutos-secos", label: "sin frutos secos", test: (product) => !allergensFor(product).includes("frutos-secos") },
  { id: "sin-gluten", label: "sin gluten", test: (product) => !allergensFor(product).includes("gluten") },
  { id: "cafeina", label: "con cafeína", test: (product) => hasCaffeine(product) },
  { id: "proteina", label: "30 g+ de proteína", test: (product) => nutritionFor(product).nutrients.protein >= 30 },
];

export type SortId = "carta" | "proteina" | "azucares" | "precio";

export const SORTS: { id: SortId; label: string }[] = [
  { id: "carta", label: "orden de la carta" },
  { id: "proteina", label: "más proteína" },
  { id: "azucares", label: "menos azúcares" },
  { id: "precio", label: "precio" },
];

export function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

const searchIndex = new Map<string, string>();

function searchableText(product: Product) {
  const cached = searchIndex.get(product.slug);
  if (cached) return cached;
  const intention = getIntention(product.intention);
  const ingredients = ingredientRows(product, defaultConfig(product)).map((row) => row.name);
  const text = normalizeText(
    [product.name, product.menuLine, product.tagline, product.description, intention.label, intention.title, ...ingredients].join(" "),
  );
  searchIndex.set(product.slug, text);
  return text;
}

export function matchesQuery(product: Product, query: string) {
  const needle = normalizeText(query);
  if (!needle) return true;
  const haystack = searchableText(product);
  return needle.split(/\s+/).every((word) => haystack.includes(word));
}

export function applyFilters(products: Product[], filters: FilterId[]) {
  const active = FILTERS.filter((filter) => filters.includes(filter.id));
  return products.filter((product) => active.every((filter) => filter.test(product)));
}

export function sortProducts(products: Product[], sort: SortId) {
  const order = new Map(PRODUCTS.map((product, index) => [product.slug, index]));
  const sorted = [...products];
  if (sort === "carta") return sorted.sort((a, b) => order.get(a.slug)! - order.get(b.slug)!);
  if (sort === "precio") return sorted.sort((a, b) => a.price - b.price);
  if (sort === "azucares") {
    return sorted.sort((a, b) => nutritionFor(a).nutrients.sugars - nutritionFor(b).nutrients.sugars);
  }
  return sorted.sort((a, b) => nutritionFor(b).nutrients.protein - nutritionFor(a).nutrients.protein);
}

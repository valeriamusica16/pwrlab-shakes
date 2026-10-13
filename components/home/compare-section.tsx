"use client";

import Link from "next/link";
import { ArrowRight, X } from "lucide-react";

import { PwrLabel } from "@/components/nutrition/pwr-label";
import { SectionHeading } from "@/components/site/section-heading";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { COMPARE_LIMIT, removeFromCompare, setCompareSlot, useCompareSelection } from "@/hooks/use-compare";
import { CATEGORIES, PRODUCTS, getProduct, type Product } from "@/lib/catalog";
import { formatGrams, formatWhole } from "@/lib/format";
import type { NutrientKey } from "@/lib/ingredients";
import { nutritionFor } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

const GLANCE: { key: NutrientKey; label: string; unit: string }[] = [
  { key: "protein", label: "proteína", unit: "g" },
  { key: "fiber", label: "fibra", unit: "g" },
  { key: "sugars", label: "azúcares totales", unit: "g" },
  { key: "kcal", label: "energía", unit: "kcal" },
];

export function ProductPicker({
  value,
  onChange,
  label,
  className,
}: {
  value?: string;
  onChange: (slug: string) => void;
  label: string;
  className?: string;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className={className}>
        <SelectValue placeholder="elige un producto" />
      </SelectTrigger>
      <SelectContent className="max-h-80">
        {CATEGORIES.map((category) => (
          <SelectGroup key={category.id}>
            <SelectLabel>{category.title}</SelectLabel>
            {PRODUCTS.filter((product) => product.category === category.id).map((product) => (
              <SelectItem key={product.slug} value={product.slug}>
                {product.name}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}

function Glance({ products }: { products: Product[] }) {
  if (products.length < 2) return null;
  const values = products.map((product) => nutritionFor(product).nutrients);
  return (
    <div className="mt-10 rounded-[1.5rem] bg-card p-5 sm:p-7">
      <p className="text-sm font-semibold">de un vistazo</p>
      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        {GLANCE.map((row) => {
          const max = Math.max(...values.map((nutrients) => nutrients[row.key])) || 1;
          return (
            <div key={row.key}>
              <p className="text-xs text-muted-foreground">{row.label}</p>
              <ul className="mt-2 space-y-1.5">
                {products.map((product, index) => {
                  const value = values[index][row.key];
                  return (
                    <li key={product.slug} className="grid grid-cols-[6.5rem_minmax(0,1fr)_3.5rem] items-center gap-3 text-xs">
                      <span className="truncate font-medium">{product.name}</span>
                      <span className="h-2 overflow-hidden rounded-full bg-foreground/[0.06]">
                        <span
                          className={cn(
                            "block h-full rounded-full transition-[width] duration-500",
                            row.key === "protein" ? "bg-macro-protein" : row.key === "kcal" ? "bg-foreground/70" : "bg-macro-carbs",
                          )}
                          style={{ width: `${(value / max) * 100}%` }}
                        />
                      </span>
                      <span className="text-right tabular">
                        {row.unit === "kcal" ? formatWhole(value) : formatGrams(value)} {row.unit}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CompareSection() {
  const selection = useCompareSelection();
  const products = selection.map((slug) => getProduct(slug)).filter((product): product is Product => Boolean(product));

  return (
    <section aria-labelledby="compara" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <SectionHeading
        id="compara"
        eyebrow="compara"
        title={
          <>
            compara <span className="font-light">sin hacer cuentas.</span>
          </>
        }
      >
        <p>
          Elige hasta tres y míralos lado a lado. Arranca con las tres etiquetas que pwr ya publicó; desde cualquier
          tarjeta de la carta puedes sumar otro con “comparar”.
        </p>
      </SectionHeading>
      <p className="mt-8 text-xs text-muted-foreground md:hidden">desliza para ver los tres →</p>
      <div className="scrollbar-none -mx-4 mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
        {Array.from({ length: COMPARE_LIMIT }, (_, index) => {
          const product = products[index];
          return (
            <div key={index} className="flex w-[86%] shrink-0 snap-center flex-col sm:w-[58%] md:w-auto">
              <div className="flex items-center gap-2">
                <ProductPicker
                  value={product?.slug}
                  onChange={(slug) => setCompareSlot(index, slug)}
                  label={`Producto ${index + 1} para comparar`}
                />
                {product && (
                  <button
                    type="button"
                    onClick={() => removeFromCompare(product.slug)}
                    className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-foreground/15 text-muted-foreground transition-colors hover:border-foreground/35 hover:text-foreground"
                    aria-label={`Quitar ${product.name} de la comparación`}
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>
              {product ? (
                <>
                  <PwrLabel product={product} size="sm" extended showDeltas={false} className="mt-4 flex-1" />
                  <Link
                    href={`/carta/${product.slug}`}
                    className="mt-3 inline-flex items-center gap-1.5 self-start text-sm font-medium underline-offset-4 hover:underline"
                  >
                    ver ficha de {product.name}
                    <ArrowRight className="size-3.5" />
                  </Link>
                </>
              ) : (
                <div className="mt-4 grid min-h-64 flex-1 place-items-center rounded-[1.25rem] border border-dashed border-foreground/20 p-6 text-center text-sm text-muted-foreground">
                  elige un producto para compararlo
                </div>
              )}
            </div>
          );
        })}
      </div>
      <Glance products={products} />
    </section>
  );
}

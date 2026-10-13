"use client";

import { useDeferredValue, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPin, Search, X } from "lucide-react";

import { AllergenIcon } from "@/components/brand/icons";
import { Wordmark } from "@/components/brand/logo";
import { LocalProductSheet } from "@/components/local/local-product-sheet";
import { ProductPhoto } from "@/components/product/product-photo";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { CATEGORIES, PRODUCTS, getIntention, type CategoryId, type Product } from "@/lib/catalog";
import { FILTERS, applyFilters, matchesQuery, type FilterId } from "@/lib/filters";
import { formatPriceShort, formatWhole } from "@/lib/format";
import { allergensFor, nutritionFor } from "@/lib/nutrition";
import { REGIONS, SEDES, type Sede } from "@/lib/sedes";
import { cn } from "@/lib/utils";

function SedePicker({ sede }: { sede?: Sede }) {
  const router = useRouter();
  return (
    <Select value={sede?.slug} onValueChange={(slug) => router.push(`/local/${slug}`)}>
      <SelectTrigger aria-label="Elige tu sede" className="h-9 max-w-[11rem] gap-1.5 px-3 text-[0.8125rem]">
        <MapPin className="size-3.5 shrink-0 text-muted-foreground" />
        <SelectValue placeholder="elige tu sede" />
      </SelectTrigger>
      <SelectContent align="end" className="max-h-80">
        {REGIONS.map((region) => (
          <SelectGroup key={region.id}>
            <SelectLabel>{region.label}</SelectLabel>
            {SEDES.filter((item) => item.region === region.id).map((item) => (
              <SelectItem key={item.slug} value={item.slug}>
                {item.name}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}

function Tile({ product, onOpen }: { product: Product; onOpen: (product: Product) => void }) {
  const { nutrients } = nutritionFor(product);
  const allergens = allergensFor(product);
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(product)}
        className="flex w-full cursor-pointer items-stretch gap-3 rounded-[1.25rem] bg-card p-2.5 text-left transition-transform outline-none focus-visible:ring-3 focus-visible:ring-ring/40 active:scale-[0.99]"
      >
        <span className="relative w-[5.25rem] shrink-0 overflow-hidden rounded-[0.9rem] bg-studio">
          <ProductPhoto product={product} sizes="84px" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col py-0.5 pr-1">
          <span className="flex items-baseline justify-between gap-2">
            <span className="eyebrow truncate text-muted-foreground">{getIntention(product.intention).label}</span>
            <span className="shrink-0 text-[0.8125rem] font-medium tabular">{formatPriceShort(product.price)}</span>
          </span>
          <span className="mt-0.5 font-display text-[1.85rem] leading-[0.95]">{product.name}</span>
          <span className="mt-auto flex items-center justify-between gap-2 pt-2">
            <span className="text-[0.8125rem] leading-none">
              <span className="text-lg font-semibold tracking-[-0.02em] tabular">{Math.round(nutrients.protein)} g</span>
              <span className="text-muted-foreground"> proteína · {formatWhole(nutrients.kcal)} kcal</span>
            </span>
            {allergens.length > 0 && (
              <span className="flex shrink-0 gap-0.5" aria-hidden="true">
                {allergens.map((allergen) => (
                  <span key={allergen} className="grid size-5 place-items-center rounded-full bg-foreground/[0.06]">
                    <AllergenIcon allergen={allergen} className="size-3" strokeWidth={1.8} />
                  </span>
                ))}
              </span>
            )}
          </span>
        </span>
      </button>
    </li>
  );
}

export function LocalMenu({ sede }: { sede?: Sede }) {
  const [category, setCategory] = useState<CategoryId>("shakes");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<FilterId[]>([]);
  const [selected, setSelected] = useState<Product | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const deferredQuery = useDeferredValue(query);
  const searching = deferredQuery.trim().length > 0;

  const results = applyFilters(
    PRODUCTS.filter((product) => (searching ? matchesQuery(product, deferredQuery) : product.category === category)),
    filters,
  );

  function toggleFilter(id: FilterId) {
    setFilters((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  function openProduct(product: Product) {
    setSelected(product);
    setSheetOpen(true);
  }

  return (
    <div className="mx-auto w-full max-w-xl flex-1 pb-10">
      <header className="sticky top-0 z-30 bg-background/90 backdrop-blur-lg">
        <div className="flex h-14 items-center justify-between gap-3 px-4">
          <Link href="/" aria-label="Ir a la web completa de pwr shakes" className="text-[1.05rem]">
            <Wordmark />
          </Link>
          <SedePicker sede={sede} />
        </div>
        <div className="px-4 pb-3">
          <fieldset disabled={searching} className="transition-opacity disabled:opacity-40">
            <legend className="sr-only">Categoría</legend>
            <div className="grid grid-cols-3 gap-1 rounded-full bg-foreground/[0.06] p-1">
              {CATEGORIES.map((item) => {
                const checked = item.id === category;
                return (
                  <label key={item.id} className="cursor-pointer">
                    <input
                      type="radio"
                      name="categoria-local"
                      value={item.id}
                      checked={checked}
                      onChange={() => setCategory(item.id)}
                      className="peer sr-only"
                    />
                    <span
                      className={cn(
                        "flex h-9 items-center justify-center rounded-full text-sm font-medium transition-colors peer-focus-visible:ring-3 peer-focus-visible:ring-ring/40",
                        checked ? "bg-card shadow-sm" : "text-foreground/60",
                      )}
                    >
                      {item.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>
      </header>

      <div className="px-4 pt-3">
        <h1 className="text-[1.65rem] leading-tight font-semibold tracking-[-0.03em]">
          ¿qué se te antoja <span className="font-light">hoy?</span>
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Toca cualquier producto para ver qué tiene{sede ? ` · sede ${sede.name}` : ""}.
        </p>

        <label className="relative mt-4 block">
          <span className="sr-only">Buscar en toda la carta</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="busca: fresa, maní, café…"
            className="h-11 w-full rounded-full border border-foreground/15 bg-card pr-10 pl-10 text-base outline-none placeholder:text-muted-foreground focus-visible:border-foreground/35 focus-visible:ring-3 focus-visible:ring-ring/30 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Borrar búsqueda"
              className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </label>

        <div className="scrollbar-none -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1">
          {FILTERS.map((filter) => {
            const active = filters.includes(filter.id);
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleFilter(filter.id)}
                className={cn(
                  "h-9 shrink-0 cursor-pointer rounded-full border px-3.5 text-[0.8125rem] font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
                  active ? "border-olive bg-olive text-olive-foreground" : "border-foreground/15 bg-card",
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-muted-foreground" aria-live="polite">
          {searching ? `resultados para “${deferredQuery.trim()}” en toda la carta` : CATEGORIES.find((item) => item.id === category)?.note}
        </p>

        {results.length ? (
          <ul className="mt-3 space-y-2.5">
            {results.map((product) => (
              <Tile key={product.slug} product={product} onOpen={openProduct} />
            ))}
          </ul>
        ) : (
          <div className="mt-3 rounded-[1.25rem] border border-dashed border-foreground/20 px-5 py-10 text-center">
            <p className="font-semibold">nada por aquí con esa combinación.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilters([]);
              }}
              className="mt-3 cursor-pointer text-sm font-medium underline underline-offset-4"
            >
              limpiar búsqueda y filtros
            </button>
          </div>
        )}

        <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
          Información nutricional de referencia. En pwr se preparan productos con maní y frutos secos: si tienes alergia,
          restricción o intolerancia, cuéntale al equipo antes de pedir.
        </p>
        <Link href="/" className="mt-3 inline-block text-xs font-medium underline underline-offset-4">
          ver la web completa
        </Link>
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="bottom" closeLabel="Cerrar producto" className="overflow-hidden">
          {selected && <LocalProductSheet key={selected.slug} product={selected} sede={sede} />}
        </SheetContent>
      </Sheet>
    </div>
  );
}

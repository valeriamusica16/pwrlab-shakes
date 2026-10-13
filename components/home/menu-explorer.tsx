"use client";

import { useDeferredValue, useState } from "react";
import { Search, X } from "lucide-react";

import { ProductCard } from "@/components/product/product-card";
import { ProductRow } from "@/components/product/product-row";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/lib/catalog";
import { FILTERS, SORTS, applyFilters, matchesQuery, sortProducts, type FilterId, type SortId } from "@/lib/filters";
import { cn } from "@/lib/utils";

type CategoryFilter = CategoryId | "todo";

export function MenuExplorer() {
  const [category, setCategory] = useState<CategoryFilter>("todo");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<FilterId[]>([]);
  const [sort, setSort] = useState<SortId>("carta");
  const deferredQuery = useDeferredValue(query);

  const results = sortProducts(
    applyFilters(
      PRODUCTS.filter((product) => category === "todo" || product.category === category).filter((product) =>
        matchesQuery(product, deferredQuery),
      ),
      filters,
    ),
    sort,
  );

  const groups =
    category === "todo" && sort === "carta"
      ? CATEGORIES.map((item) => ({ category: item, products: results.filter((product) => product.category === item.id) })).filter(
          (group) => group.products.length,
        )
      : [{ category: null, products: results }];

  const hasRefinements = Boolean(query) || filters.length > 0;

  function toggleFilter(id: FilterId) {
    setFilters((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  function clearAll() {
    setQuery("");
    setFilters([]);
  }

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <fieldset className="min-w-0">
          <legend className="sr-only">Categoría</legend>
          <div className="scrollbar-none -mx-4 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <div className="flex gap-1 rounded-full bg-foreground/[0.06] p-1">
              {[{ id: "todo" as const, label: "todo" }, ...CATEGORIES].map((item) => {
                const count = item.id === "todo" ? PRODUCTS.length : PRODUCTS.filter((product) => product.category === item.id).length;
                const checked = category === item.id;
                return (
                  <label key={item.id} className="cursor-pointer">
                    <input
                      type="radio"
                      name="categoria"
                      value={item.id}
                      checked={checked}
                      onChange={() => setCategory(item.id)}
                      className="peer sr-only"
                    />
                    <span
                      className={cn(
                        "flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors peer-focus-visible:ring-3 peer-focus-visible:ring-ring/40",
                        checked ? "bg-card text-foreground shadow-sm" : "text-foreground/65 hover:text-foreground",
                      )}
                    >
                      {item.label}
                      <span className="text-xs text-muted-foreground tabular">{count}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </fieldset>
        <div className="flex gap-2">
          <label className="relative flex-1 lg:w-72 lg:flex-none">
            <span className="sr-only">Buscar por nombre o ingrediente</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="busca: fresa, maní, matcha…"
              className="h-10 w-full rounded-full border border-foreground/15 bg-card pr-4 pl-10 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-foreground/35 focus-visible:ring-3 focus-visible:ring-ring/30 [&::-webkit-search-cancel-button]:hidden"
            />
          </label>
          <Select value={sort} onValueChange={(value) => setSort(value as SortId)}>
            <SelectTrigger className="w-auto min-w-0 shrink-0" aria-label="Ordenar">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              {SORTS.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="scrollbar-none -mx-4 mt-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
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
                active ? "border-olive bg-olive text-olive-foreground" : "border-foreground/15 hover:border-foreground/35",
              )}
            >
              {filter.label}
            </button>
          );
        })}
        {hasRefinements && (
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1 px-2 text-[0.8125rem] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            <X className="size-3.5" />
            limpiar
          </button>
        )}
      </div>

      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        {results.length === 1 ? "1 producto" : `${results.length} productos`}
        {filters.length > 0 && " con esos filtros"}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-[1.5rem] border border-dashed border-foreground/20 px-6 py-16 text-center">
          <p className="text-lg font-semibold">nada por aquí con esa combinación.</p>
          <p className="mt-2 text-sm text-muted-foreground">Quita algún filtro o busca otro ingrediente.</p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-6 inline-flex h-10 cursor-pointer items-center rounded-full bg-foreground px-5 text-sm font-medium text-background"
          >
            ver toda la carta
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-14">
          {groups.map((group) => (
            <div key={group.category?.id ?? "resultados"}>
              {group.category && (
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-foreground/10 pb-3">
                  <h3 className="text-xl font-semibold tracking-[-0.02em]">{group.category.title}</h3>
                  <p className="text-sm text-muted-foreground">{group.category.note}</p>
                </div>
              )}
              <ul className="space-y-2.5 sm:hidden">
                {group.products.map((product) => (
                  <ProductRow key={product.slug} product={product} />
                ))}
              </ul>
              <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {group.products.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted-foreground">
        “sin maní” y “sin frutos secos” indican que la receta no los lleva. Como dice su carta, en pwr se preparan
        productos que contienen maní y frutos secos, así que puede haber trazas: si tienes alergia, restricción o
        intolerancia, cuéntale al equipo antes de pedir.
      </p>
    </div>
  );
}

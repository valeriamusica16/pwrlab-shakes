import Link from "next/link";

import { AllergenIcon } from "@/components/brand/icons";
import { MacroBar } from "@/components/nutrition/macro-bar";
import { SourceDot } from "@/components/nutrition/pwr-label";
import { CompareToggle } from "@/components/product/compare-toggle";
import { ProductPhoto } from "@/components/product/product-photo";
import { getIntention, type Product } from "@/lib/catalog";
import { formatPriceShort, formatWhole } from "@/lib/format";
import { ALLERGEN_LABELS } from "@/lib/ingredients";
import { allergensFor, canBeVegan, hasCaffeine, nutritionFor } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

export function ProductCard({ product, className, sizes }: { product: Product; className?: string; sizes?: string }) {
  const { nutrients, source } = nutritionFor(product);
  const allergens = allergensFor(product);
  const intention = getIntention(product.intention);
  const tags = [canBeVegan(product) && "puede ser vegano", hasCaffeine(product) && "con cafeína"].filter(
    (tag): tag is string => Boolean(tag),
  );

  return (
    <article className={cn("group relative flex flex-col overflow-hidden rounded-[1.4rem] bg-card", className)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-studio">
        <ProductPhoto
          product={product}
          sizes={sizes ?? "(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          {source === "oficial" ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 text-[0.6875rem] font-medium backdrop-blur-md">
              <SourceDot source={source} />
              dato oficial pwr
            </span>
          ) : (
            <span />
          )}
          {product.badge && (
            <span className="rounded-full bg-olive px-2.5 py-1 text-[0.6875rem] font-medium text-olive-foreground">
              {product.badge}
            </span>
          )}
        </div>
        <CompareToggle
          product={product}
          className="absolute right-3 bottom-3 z-[2] transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 aria-pressed:opacity-100 [@media(hover:hover)]:opacity-0"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="eyebrow text-muted-foreground">{intention.label}</p>
          <p className="text-sm font-medium tabular">{formatPriceShort(product.price)}</p>
        </div>
        <h3 className="mt-1.5 font-display text-[2.1rem] leading-[0.95]">
          <Link
            href={`/carta/${product.slug}`}
            className="outline-none after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:underline"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[0.8125rem] leading-snug text-muted-foreground">{product.menuLine}</p>
        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between gap-3">
            <p className="leading-none">
              <span className="text-[2rem] font-semibold tracking-[-0.03em] tabular">{Math.round(nutrients.protein)}</span>
              <span className="ml-1 text-sm font-medium">g</span>
              <span className="mt-1 block text-[0.6875rem] text-muted-foreground">de proteína</span>
            </p>
            <div className="text-right leading-none">
              <p>
                <span className="text-base font-medium tabular">{formatWhole(nutrients.kcal)}</span>
                <span className="ml-1 text-xs text-muted-foreground">kcal</span>
              </p>
              {allergens.length > 0 && (
                <ul
                  className="mt-1.5 flex justify-end gap-1"
                  aria-label={`Contiene ${allergens.map((allergen) => ALLERGEN_LABELS[allergen]).join(", ")}`}
                >
                  {allergens.map((allergen) => (
                    <li
                      key={allergen}
                      title={ALLERGEN_LABELS[allergen]}
                      className="grid size-5 place-items-center rounded-full bg-foreground/[0.06]"
                    >
                      <AllergenIcon allergen={allergen} className="size-3" strokeWidth={1.8} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <MacroBar nutrients={nutrients} className="mt-3.5" />
          {tags.length > 0 && (
            <p className="mt-3 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span key={tag} className="rounded-full bg-olive-soft px-2 py-0.5 text-[0.6875rem] font-medium text-olive">
                  {tag}
                </span>
              ))}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

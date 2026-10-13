import Link from "next/link";

import { AllergenIcon } from "@/components/brand/icons";
import { ProductPhoto } from "@/components/product/product-photo";
import { getIntention, type Product } from "@/lib/catalog";
import { formatPriceShort, formatWhole, joinList } from "@/lib/format";
import { ALLERGEN_LABELS } from "@/lib/ingredients";
import { allergensFor, nutritionFor } from "@/lib/nutrition";

export function ProductRow({ product, className }: { product: Product; className?: string }) {
  const { nutrients, source } = nutritionFor(product);
  const allergens = allergensFor(product);
  return (
    <li className={className}>
      <Link
        href={`/carta/${product.slug}`}
        className="flex items-stretch gap-3 rounded-[1.25rem] bg-card p-2.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/40 active:scale-[0.99]"
      >
        <span className="relative w-[5.5rem] shrink-0 overflow-hidden rounded-[0.9rem] bg-studio">
          <ProductPhoto product={product} sizes="88px" />
          {source === "oficial" && (
            <span className="absolute inset-x-1 bottom-1 rounded-full bg-white/90 py-0.5 text-center text-[0.5625rem] font-semibold">
              dato oficial
            </span>
          )}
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
              <span className="flex shrink-0 gap-0.5">
                {allergens.map((allergen) => (
                  <span key={allergen} className="grid size-5 place-items-center rounded-full bg-foreground/[0.06]">
                    <AllergenIcon allergen={allergen} className="size-3" strokeWidth={1.8} />
                  </span>
                ))}
                <span className="sr-only">contiene {joinList(allergens.map((allergen) => ALLERGEN_LABELS[allergen]))}</span>
              </span>
            )}
          </span>
        </span>
      </Link>
    </li>
  );
}

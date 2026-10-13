"use client";

import type { ReactNode } from "react";

import { Bolt } from "@/components/brand/logo";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { Product } from "@/lib/catalog";
import { formatPrice, formatWhole, joinList } from "@/lib/format";
import { ALLERGEN_LABELS } from "@/lib/ingredients";
import { allergensFor, choicesFor, nutritionFor, priceFor, type Config } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

export function OrderSheet({
  product,
  config,
  children,
  sedeName,
}: {
  product: Product;
  config: Config;
  children: ReactNode;
  sedeName?: string;
}) {
  const choices = choicesFor(product, config);
  const { nutrients } = nutritionFor(product, config);
  const allergens = allergensFor(product, config);

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent side="full" closeLabel="Cerrar la tarjeta de pedido" className="bg-olive text-olive-foreground">
        <div className="mx-auto flex h-full w-full max-w-md flex-col justify-center overflow-y-auto px-6 py-16">
          <p className="eyebrow flex items-center gap-2 text-current/70">
            <Bolt filled className="h-3.5" />
            mi pedido{sedeName ? ` · ${sedeName}` : " · pwr shakes"}
          </p>
          <SheetTitle className="mt-4 font-display text-[4.75rem] leading-[0.85] font-normal break-words sm:text-[6rem]">
            {product.name}
          </SheetTitle>
          <SheetDescription className="mt-3 text-base text-current/75">
            {product.size} · {formatPrice(priceFor(product, config))}
          </SheetDescription>
          {choices.length > 0 && (
            <dl className="mt-8 space-y-3 border-t border-current/20 pt-6">
              {choices.map((choice) => (
                <div key={choice.group} className="flex items-baseline justify-between gap-4">
                  <dt className="text-sm text-current/65">{choice.group}</dt>
                  <dd className={cn("text-right text-lg font-semibold", choice.changed && "underline decoration-2 underline-offset-4")}>
                    {choice.label}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-8 flex items-end gap-8 border-t border-current/20 pt-6">
            <p className="leading-none">
              <span className="text-6xl font-semibold tracking-[-0.04em] tabular">{Math.round(nutrients.protein)}</span>
              <span className="ml-1 text-xl">g</span>
              <span className="mt-2 block text-sm text-current/70">de proteína</span>
            </p>
            <p className="leading-none">
              <span className="text-3xl font-medium tabular">{formatWhole(nutrients.kcal)}</span>
              <span className="ml-1 text-sm">kcal</span>
            </p>
          </div>
          <p className="mt-6 text-sm text-current/80">
            <span className="font-semibold text-current">contiene:</span>{" "}
            {allergens.length ? joinList(allergens.map((allergen) => ALLERGEN_LABELS[allergen])) : "ninguno de los alérgenos principales"}
          </p>
          <p className="mt-10 rounded-2xl bg-olive-foreground/10 px-4 py-3 text-center text-sm font-medium">
            muéstrale esta pantalla al equipo en caja
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}

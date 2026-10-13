"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Receipt, RotateCcw } from "lucide-react";

import { Customizer } from "@/components/nutrition/customizer";
import { PwrLabel } from "@/components/nutrition/pwr-label";
import { OrderSheet } from "@/components/product/order-sheet";
import { ProductPhoto } from "@/components/product/product-photo";
import { Button } from "@/components/ui/button";
import { SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { getIntention, type Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { defaultConfig, interactiveGroups, isDefaultConfig, priceFor } from "@/lib/nutrition";
import { rappiUrl, type Sede } from "@/lib/sedes";
import { SITE } from "@/lib/site";

export function LocalProductSheet({ product, sede }: { product: Product; sede?: Sede }) {
  const [config, setConfig] = useState(() => defaultConfig(product));
  const pristine = isDefaultConfig(product, config);
  const intention = getIntention(product.intention);
  const customizable = interactiveGroups(product).length > 0;

  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-3 pb-4">
      <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-foreground/15" aria-hidden="true" />
      <div className="flex items-center gap-3 pr-12">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-studio">
          <ProductPhoto product={product} sizes="64px" />
        </div>
        <div className="min-w-0">
          <p className="eyebrow text-muted-foreground">{intention.label}</p>
          <SheetTitle className="font-display text-[2.1rem] leading-[0.95] font-normal">{product.name}</SheetTitle>
          <SheetDescription className="truncate">{product.tagline}</SheetDescription>
        </div>
      </div>

      <PwrLabel product={product} config={config} size="sm" hideHeader className="mt-4 shadow-none ring-1 ring-foreground/10" />

      {customizable && (
        <div className="mt-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold">hazlo tuyo</p>
            {!pristine && (
              <button
                type="button"
                onClick={() => setConfig(defaultConfig(product))}
                className="inline-flex cursor-pointer items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="size-3" />
                receta original
              </button>
            )}
          </div>
          <Customizer product={product} config={config} onChange={setConfig} size="sm" />
        </div>
      )}

      <div className="sticky bottom-0 -mx-4 mt-6 border-t border-foreground/10 bg-background/95 px-4 pt-3 backdrop-blur">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm text-muted-foreground">{product.size}</p>
          <p className="text-xl font-semibold tracking-[-0.02em] tabular">{formatPrice(priceFor(product, config))}</p>
        </div>
        <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
          <OrderSheet product={product} config={config} sedeName={sede?.name}>
            <Button size="lg">
              <Receipt />
              muéstralo en caja
            </Button>
          </OrderSheet>
          <Button asChild size="lg" variant="outline" className="px-4">
            <a href={sede ? rappiUrl(sede) : SITE.rappiUrl} target="_blank" rel="noopener noreferrer">
              rappi
              <ArrowUpRight />
            </a>
          </Button>
        </div>
        <Link
          href={`/carta/${product.slug}`}
          className="mt-3 flex items-center justify-center gap-1 text-[0.8125rem] font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          ver ficha completa
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}

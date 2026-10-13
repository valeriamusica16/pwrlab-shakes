"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Customizer } from "@/components/nutrition/customizer";
import { PwrLabel } from "@/components/nutrition/pwr-label";
import { ProductPhoto } from "@/components/product/product-photo";
import { PRODUCTS, getProduct, type Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { defaultConfig, priceFor, type Config } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

export function EmbedWidget({
  initialSlug,
  products = PRODUCTS,
  openInNewTab = false,
  className,
}: {
  initialSlug: string;
  products?: Product[];
  openInNewTab?: boolean;
  className?: string;
}) {
  const [state, setState] = useState(() => {
    const product = getProduct(initialSlug) ?? products[0];
    return { product, config: defaultConfig(product) };
  });
  const { product, config } = state;

  function select(next: Product) {
    setState({ product: next, config: defaultConfig(next) });
  }

  function update(nextConfig: Config) {
    setState((current) => ({ ...current, config: nextConfig }));
  }

  const linkProps = openInNewTab ? { target: "_blank", rel: "noopener" } : {};

  return (
    <div className={cn("@container rounded-[1.5rem] bg-background text-foreground", className)}>
      <div className="scrollbar-none flex gap-1.5 overflow-x-auto px-4 pt-4 pb-1">
        {products.map((item) => {
          const active = item.slug === product.slug;
          return (
            <button
              key={item.slug}
              type="button"
              aria-pressed={active}
              onClick={() => select(item)}
              className={cn(
                "h-8 shrink-0 cursor-pointer rounded-full border px-3 text-xs font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
                active ? "border-foreground bg-foreground text-background" : "border-foreground/15 bg-card hover:border-foreground/35",
              )}
            >
              {item.name}
            </button>
          );
        })}
      </div>
      <div className="grid gap-4 p-4 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] @2xl:gap-6">
        <div className="flex flex-col gap-4">
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[1.1rem] bg-studio @2xl:block">
            <ProductPhoto product={product} sizes="(min-width: 1024px) 26rem, 50vw" />
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-sm text-muted-foreground">{product.menuLine}</p>
            <p className="shrink-0 text-sm font-semibold tabular">{formatPrice(priceFor(product, config))}</p>
          </div>
          <Customizer product={product} config={config} onChange={update} size="sm" />
          <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
            <Link href={`/carta/${product.slug}`} className="inline-flex items-center gap-1 underline-offset-4 hover:underline" {...linkProps}>
              ficha completa
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
        <PwrLabel product={product} config={config} size="sm" extended />
      </div>
    </div>
  );
}

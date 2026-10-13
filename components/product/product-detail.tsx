"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Leaf, Link2, RotateCcw, Receipt } from "lucide-react";

import { AllergenIcon } from "@/components/brand/icons";
import { AllergenChips } from "@/components/nutrition/allergen-chips";
import { Customizer } from "@/components/nutrition/customizer";
import { MacroBar } from "@/components/nutrition/macro-bar";
import { PwrLabel, SOURCE_COPY, SourceDot } from "@/components/nutrition/pwr-label";
import { CompareToggle } from "@/components/product/compare-toggle";
import { OrderSheet } from "@/components/product/order-sheet";
import { ProductPhoto } from "@/components/product/product-photo";
import { OriginQr } from "@/components/qr/qr-code";
import { Button } from "@/components/ui/button";
import { useOrigin } from "@/hooks/use-browser";
import { getCategory, getIntention, type Product } from "@/lib/catalog";
import { copyLink } from "@/lib/clipboard";
import { formatGrams, formatPrice, formatWhole, joinList } from "@/lib/format";
import { ALLERGEN_LABELS } from "@/lib/ingredients";
import {
  allergensFor,
  canBeVegan,
  defaultConfig,
  hasCaffeine,
  ingredientRows,
  isDefaultConfig,
  isVeganFor,
  nutritionFor,
  priceFor,
  proteinSources,
  tracesFor,
  veganConfig,
  type IngredientRow,
} from "@/lib/nutrition";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const SOURCE_COLORS = ["bg-macro-protein", "bg-macro-carbs", "bg-macro-fat", "bg-taupe"];

function proteinFirst(rows: IngredientRow[]) {
  return [...rows.filter((row) => row.kind === "proteina"), ...rows.filter((row) => row.kind !== "proteina")];
}

type Slide = { src: string; alt: string; label: string };

function Gallery({ product }: { product: Product }) {
  const slides: Slide[] = [
    ...product.images.map((src, index) => ({
      src,
      alt: `${product.name} de pwr shakes${index ? `, vista ${index + 1}` : ""}`,
      label: index ? `foto ${index + 1}` : "foto",
    })),
    ...(product.official
      ? [{ src: product.official.image, alt: `Etiqueta oficial de ${product.name} publicada por pwr shakes`, label: "etiqueta ig" }]
      : []),
  ];
  const [active, setActive] = useState(0);
  const current = slides[active];

  return (
    <div>
      <div className="relative overflow-hidden rounded-[1.75rem] bg-studio">
        <div
          className={cn(
            "relative mx-auto aspect-[4/5] w-full max-w-[26rem]",
            current?.label !== "etiqueta ig" && "sm:[mask-image:linear-gradient(to_right,transparent,#000_16%,#000_84%,transparent)]",
          )}
        >
          {current ? (
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 640px) 26rem, 100vw"
              className="animate-in object-cover duration-300 fade-in-0"
            />
          ) : (
            <ProductPhoto product={product} sizes="(min-width: 640px) 26rem, 100vw" eager />
          )}
        </div>
        {product.badge && (
          <span className="absolute top-4 left-4 rounded-full bg-olive px-3 py-1 text-xs font-medium text-olive-foreground">
            {product.badge}
          </span>
        )}
      </div>
      {slides.length > 1 && (
        <div className="mt-3 flex gap-2" role="group" aria-label="Fotos del producto">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={index === active}
              aria-label={`Ver ${slide.label}`}
              className={cn(
                "relative size-16 cursor-pointer overflow-hidden rounded-xl bg-studio outline-none ring-offset-2 ring-offset-background transition focus-visible:ring-3 focus-visible:ring-ring/40 sm:size-20",
                index === active ? "ring-2 ring-foreground" : "opacity-70 hover:opacity-100",
              )}
            >
              <Image src={slide.src} alt="" fill sizes="80px" className="object-cover" />
              {slide.label === "etiqueta ig" && (
                <span className="absolute inset-x-1 bottom-1 rounded-full bg-white/90 py-0.5 text-[0.5625rem] font-semibold">etiqueta</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ShareCard({ product }: { product: Product }) {
  const origin = useOrigin();
  const path = `/carta/${product.slug}`;
  return (
    <div className="flex items-center gap-4 rounded-[1.25rem] bg-card p-4">
      <div className="size-20 shrink-0 text-foreground">
        <OriginQr path={path} label={`Código QR de la ficha de ${product.name}`} />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold">el qr de esta ficha</p>
        <p className="mt-0.5 text-xs leading-snug text-muted-foreground">Para el vaso, la carta o el mostrador.</p>
        <button
          type="button"
          onClick={() => copyLink(`${origin}${path}`)}
          className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium underline-offset-4 hover:underline"
        >
          <Link2 className="size-3.5" />
          copiar enlace
        </button>
      </div>
    </div>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  const [config, setConfig] = useState(() => defaultConfig(product));
  const intention = getIntention(product.intention);
  const category = getCategory(product.category);
  const { nutrients, source } = nutritionFor(product, config);
  const price = priceFor(product, config);
  const pristine = isDefaultConfig(product, config);
  const vegan = isVeganFor(product, config);
  const veganPossible = canBeVegan(product);
  const allergens = allergensFor(product, config);
  const traces = tracesFor(product, config);
  const rows = proteinFirst(ingredientRows(product, config));
  const sources = proteinSources(product, config);
  const caffeinated = hasCaffeine(product, config);

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-x-14 xl:grid-cols-[minmax(0,1fr)_26rem]">
        <div className="lg:col-start-1 lg:row-start-1">
          <Gallery product={product} />
          <div className="mt-8">
            <p className="eyebrow text-muted-foreground">
              {intention.label} · {category.title}
            </p>
            <h1 className="mt-2 font-display text-[4.5rem] leading-[0.86] sm:text-[6rem]">{product.name}</h1>
            <p className="mt-3 text-lg font-medium tracking-[-0.01em]">{product.tagline}</p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">{product.description}</p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-foreground/[0.06] px-2.5 py-1 text-xs font-medium">{product.size}</span>
              {veganPossible && (
                <span className="rounded-full bg-olive-soft px-2.5 py-1 text-xs font-medium text-olive">
                  {vegan ? "vegano así como está" : "puede ser vegano"}
                </span>
              )}
              {caffeinated && (
                <span className="rounded-full bg-olive-soft px-2.5 py-1 text-xs font-medium text-olive">
                  con cafeína · {formatWhole(nutrients.caffeine)} mg
                </span>
              )}
            </div>
          </div>
        </div>

        <section aria-labelledby="personaliza" className="lg:col-start-1 lg:row-start-2">
          <div className="rounded-[1.5rem] border border-foreground/10 p-5 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 id="personaliza" className="text-xl font-semibold tracking-[-0.02em]">
                hazlo tuyo
              </h2>
              <div className="flex items-center gap-2">
                {veganPossible && !vegan && (
                  <Button size="sm" variant="olive" onClick={() => setConfig(veganConfig(product, config))}>
                    <Leaf />
                    hazlo vegano
                  </Button>
                )}
                {!pristine && (
                  <Button size="sm" variant="ghost" onClick={() => setConfig(defaultConfig(product))}>
                    <RotateCcw />
                    receta original
                  </Button>
                )}
              </div>
            </div>
            <Customizer product={product} config={config} onChange={setConfig} />
            {!product.groups.some((group) => group.options.length > 1) && (
              <p className="text-sm text-muted-foreground">Este se sirve tal cual, así lo diseñaron.</p>
            )}
          </div>
        </section>

        <aside aria-label="Etiqueta nutricional" className="lg:col-start-2 lg:row-span-3 lg:row-start-1">
          <div className="lg:sticky lg:top-24">
            <PwrLabel product={product} config={config} extended />
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <p className="text-sm text-muted-foreground">{pristine ? "precio en el local" : "con tus cambios"}</p>
              <p className="text-2xl font-semibold tracking-[-0.03em] tabular">{formatPrice(price)}</p>
            </div>
            <div className="mt-4 grid gap-2">
              <OrderSheet product={product} config={config}>
                <Button size="lg">
                  <Receipt />
                  muéstralo en caja
                </Button>
              </OrderSheet>
              <div className="grid grid-cols-2 gap-2">
                <Button asChild variant="outline">
                  <a href={SITE.rappiUrl} target="_blank" rel="noopener noreferrer">
                    pedir en rappi
                    <ArrowUpRight />
                  </a>
                </Button>
                <CompareToggle
                  product={product}
                  className="h-11 justify-center rounded-full border border-foreground/15 bg-transparent text-sm hover:bg-foreground/[0.04] aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
                />
              </div>
            </div>
          </div>
        </aside>

        <div className="space-y-6 lg:col-start-1 lg:row-start-3">
          <section aria-labelledby="ingredientes" className="rounded-[1.5rem] bg-card p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="ingredientes" className="text-xl font-semibold tracking-[-0.02em]">
                qué lleva
              </h2>
              <p className="text-xs text-muted-foreground">porciones de referencia</p>
            </div>
            <table className="mt-4 w-full text-sm">
              <thead className="sr-only">
                <tr>
                  <th>Ingrediente</th>
                  <th>Porción</th>
                  <th>Proteína</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-t border-foreground/10 first:border-t-0">
                    <td className="py-2.5 pr-3">
                      <span className="font-medium">{row.name}</span>
                      {row.allergens.length > 0 && (
                        <span className="ml-2 inline-flex translate-y-0.5 gap-1 align-baseline">
                          {row.allergens.map((allergen) => (
                            <AllergenIcon key={allergen} allergen={allergen} className="size-3.5 text-muted-foreground" strokeWidth={1.8} />
                          ))}
                          <span className="sr-only">contiene {joinList(row.allergens.map((allergen) => ALLERGEN_LABELS[allergen]))}</span>
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 pr-3 text-right whitespace-nowrap text-muted-foreground tabular">{row.portion}</td>
                    <td className="w-16 py-2.5 text-right whitespace-nowrap tabular">
                      {row.protein >= 0.5 ? `${formatGrams(row.protein)} g` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section aria-labelledby="proteina" className="rounded-[1.5rem] bg-card p-5 sm:p-6">
              <h2 id="proteina" className="text-xl font-semibold tracking-[-0.02em]">
                de dónde viene la proteína
              </h2>
              <div className="mt-4 flex h-2.5 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
                {sources.map((item, index) => (
                  <span
                    key={item.id}
                    className={cn("h-full transition-[width] duration-500", SOURCE_COLORS[index % SOURCE_COLORS.length])}
                    style={{ width: `${item.share * 100}%` }}
                  />
                ))}
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {sources.map((item, index) => (
                  <li key={item.id} className="flex items-center justify-between gap-3">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className={cn("size-2 shrink-0 rounded-full", SOURCE_COLORS[index % SOURCE_COLORS.length])} />
                      <span className="truncate">{item.name}</span>
                    </span>
                    <span className="shrink-0 text-muted-foreground tabular">{Math.round(item.share * 100)} %</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="energia" className="rounded-[1.5rem] bg-card p-5 sm:p-6">
              <h2 id="energia" className="text-xl font-semibold tracking-[-0.02em]">
                cómo se reparte la energía
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{formatWhole(nutrients.kcal)} kcal en total</p>
              <MacroBar nutrients={nutrients} showLegend className="mt-4" />
            </section>
          </div>

          <section aria-labelledby="alergenos" className="rounded-[1.5rem] bg-card p-5 sm:p-6">
            <h2 id="alergenos" className="text-xl font-semibold tracking-[-0.02em]">
              alérgenos
            </h2>
            {allergens.length === 0 && (
              <p className="mt-2 text-sm text-muted-foreground">Con esta combinación no lleva ninguno de los alérgenos principales.</p>
            )}
            <AllergenChips allergens={allergens} traces={traces} className="mt-4" />
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              En pwr se preparan productos con maní y frutos secos, así que puede haber trazas. Si tienes alergia,
              restricción o intolerancia, cuéntale al equipo antes de pedir.
            </p>
          </section>

          <section aria-labelledby="nota" className="rounded-[1.5rem] bg-olive p-5 text-olive-foreground sm:p-6">
            <h2 id="nota" className="eyebrow text-current/70">
              nota de nutricionista
            </h2>
            <p className="mt-3 text-lg leading-snug font-medium tracking-[-0.01em]">{intention.note}</p>
            <p className="mt-4 text-sm text-current/70">
              — {SITE.author.toLowerCase()}, {SITE.authorRole.split(" · ")[0]}
            </p>
          </section>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section aria-labelledby="fuente" className="rounded-[1.5rem] border border-foreground/10 p-5 sm:p-6">
              <h2 id="fuente" className="flex items-center gap-2 text-sm font-semibold">
                <SourceDot source={source} />
                {SOURCE_COPY[source].label}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {product.official
                  ? "Proteína, carbohidratos, grasa y energía salen de la etiqueta que publicó pwr shakes; si personalizas, se ajustan con la diferencia de ingredientes. Fibra, azúcares y sodio son estimados."
                  : "Estimado con las fichas de las proteínas pwrlab y tablas de composición, sobre porciones estándar. Antes de publicarse se valida con las recetas reales de cada sede."}
              </p>
            </section>
            <ShareCard product={product} />
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-foreground/10 bg-background/90 px-4 py-3 backdrop-blur-lg lg:hidden print-hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <p className="min-w-0 truncate text-sm">
            <span className="font-semibold tabular">{Math.round(nutrients.protein)} g</span>
            <span className="text-muted-foreground"> proteína · </span>
            <span className="tabular">{formatWhole(nutrients.kcal)} kcal</span>
            <span className="text-muted-foreground"> · </span>
            <span className="font-medium tabular">{formatPrice(price)}</span>
          </p>
          <OrderSheet product={product} config={config}>
            <Button size="sm">
              <Receipt />
              en caja
            </Button>
          </OrderSheet>
        </div>
      </div>
    </>
  );
}

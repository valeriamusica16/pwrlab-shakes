"use client";

import { useState } from "react";
import { Quote } from "lucide-react";

import { ProductCard } from "@/components/product/product-card";
import { ProductRow } from "@/components/product/product-row";
import { SectionHeading } from "@/components/site/section-heading";
import { INTENTIONS, PRODUCTS, getIntention, type IntentionId } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function Intentions() {
  const [active, setActive] = useState<IntentionId>("energia");
  const intention = getIntention(active);
  const products = PRODUCTS.filter((product) => product.intention === active);

  return (
    <section aria-labelledby="intenciones" className="bg-sand/70">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="intenciones"
              eyebrow="intenciones"
              title={
                <>
                  ¿cómo te quieres sentir <span className="font-light">hoy?</span>
                </>
              }
            >
              <p>Las mismas intenciones que ya usan en sus etiquetas, convertidas en una forma de elegir.</p>
            </SectionHeading>
            <fieldset className="mt-8">
              <legend className="sr-only">Elige una intención</legend>
              <div className="flex flex-wrap gap-2 lg:flex-col lg:items-stretch">
                {INTENTIONS.map((item) => {
                  const count = PRODUCTS.filter((product) => product.intention === item.id).length;
                  const checked = item.id === active;
                  return (
                    <label key={item.id} className="cursor-pointer">
                      <input
                        type="radio"
                        name="intencion"
                        value={item.id}
                        checked={checked}
                        onChange={() => setActive(item.id)}
                        className="peer sr-only"
                      />
                      <span
                        className={cn(
                          "flex items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-colors peer-focus-visible:ring-3 peer-focus-visible:ring-ring/40 lg:rounded-2xl lg:px-5 lg:py-3.5",
                          checked ? "border-foreground bg-foreground text-background" : "border-foreground/15 hover:border-foreground/35",
                        )}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="text-sm font-semibold lg:text-base">{item.label}</span>
                          <span className={cn("hidden text-sm lg:inline", checked ? "text-background/65" : "text-muted-foreground")}>
                            {item.title}
                          </span>
                        </span>
                        <span className={cn("text-xs tabular", checked ? "text-background/65" : "text-muted-foreground")}>
                          {count}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>
          <div aria-live="polite">
            <div className="flex flex-col gap-4 rounded-[1.5rem] bg-card p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-olive text-olive-foreground">
                <Quote className="size-4" />
              </span>
              <div>
                <p className="text-lg font-semibold tracking-[-0.02em]">
                  {intention.label} <span className="font-light text-muted-foreground">· {intention.description.toLowerCase()}</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">nota de nutricionista:</span> {intention.note}
                </p>
              </div>
            </div>
            <ul className="mt-4 space-y-2.5 sm:hidden">
              {products.map((product) => (
                <ProductRow key={product.slug} product={product} />
              ))}
            </ul>
            <div className="mt-4 hidden gap-4 sm:grid sm:grid-cols-2">
              {products.map((product) => (
                <ProductCard key={product.slug} product={product} sizes="(min-width: 1024px) 28vw, 45vw" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

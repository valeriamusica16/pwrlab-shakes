"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Printer } from "lucide-react";

import { Bolt, Wordmark } from "@/components/brand/logo";
import { OriginQr } from "@/components/qr/qr-code";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { formatPriceShort, formatWhole } from "@/lib/format";
import { nutritionFor } from "@/lib/nutrition";
import { REGIONS, SEDES, getSede } from "@/lib/sedes";

function CounterCard({ path, sedeName }: { path: string; sedeName?: string }) {
  return (
    <article className="flex aspect-[148/210] w-full max-w-[26rem] break-inside-avoid flex-col justify-between rounded-[1.5rem] bg-olive p-8 text-olive-foreground print:rounded-none">
      <div>
        <p className="text-[1.15rem]">
          <Wordmark />
        </p>
        <p className="mt-10 text-[2.6rem] leading-[0.98] font-semibold tracking-[-0.04em]">
          ¿qué tiene <span className="font-light">tu shake?</span>
        </p>
        <p className="mt-4 text-base leading-snug text-current/80">
          Escanea y mira proteína, macros y alérgenos de toda la carta en segundos.
        </p>
      </div>
      <div>
        <div className="mx-auto aspect-square w-[62%] rounded-[1.25rem] bg-white p-3 text-[#1b1915]">
          <OriginQr path={path} label="Código QR del modo local" />
        </div>
        <p className="mt-6 flex items-center justify-between text-sm text-current/75">
          <span>more protein, less drama.</span>
          <span>{sedeName ?? "pwr shakes"}</span>
        </p>
      </div>
    </article>
  );
}

function CupSticker({ path }: { path: string }) {
  return (
    <article className="grid aspect-square w-44 break-inside-avoid place-items-center rounded-full bg-white p-5 text-center text-[#1b1915] ring-1 ring-[#1b1915]/15">
      <div>
        <div className="mx-auto size-20">
          <OriginQr path={path} label="Código QR para el vaso" />
        </div>
        <p className="mt-2 flex items-center justify-center gap-1 text-[0.6875rem] font-semibold">
          <Bolt filled className="h-3" />
          nutrition facts
        </p>
      </div>
    </article>
  );
}

export function PrintKit() {
  const [sedeSlug, setSedeSlug] = useState<string>(SEDES[0].slug);
  const sede = getSede(sedeSlug);
  const localPath = `/local/${sedeSlug}`;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 print:max-w-none print:p-0">
      <div className="print-hidden flex flex-wrap items-center justify-between gap-4">
        <Link href="/#local" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-3.5" />
          volver a la muestra
        </Link>
        <div className="flex items-center gap-2">
          <Select value={sedeSlug} onValueChange={setSedeSlug}>
            <SelectTrigger aria-label="Sede para los QR" className="h-11 min-w-[12rem]">
              <MapPin className="size-3.5 text-muted-foreground" />
              <SelectValue />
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
          <Button onClick={() => window.print()}>
            <Printer />
            imprimir
          </Button>
        </div>
      </div>

      <header className="print-hidden mt-10 max-w-2xl">
        <p className="eyebrow text-muted-foreground">material para imprimir</p>
        <h1 className="mt-3 text-4xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-5xl">
          el qr, <span className="font-light">listo para el mostrador.</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          Tarjeta de mostrador en formato A5, sticker para vasos y fichas por producto. Cada QR apunta a la sede que
          elijas, para que el pedido por Rappi salga de la correcta.
        </p>
      </header>

      <section aria-label="Tarjeta de mostrador y sticker" className="mt-10 grid items-center gap-8 md:grid-cols-[auto_1fr] print:mt-0 print:block">
        <CounterCard path={localPath} sedeName={sede?.name} />
        <div className="flex flex-wrap gap-6 print:mt-8">
          <CupSticker path={localPath} />
          <CupSticker path={localPath} />
          <CupSticker path={localPath} />
        </div>
      </section>

      <section aria-labelledby="fichas" className="mt-16 break-before-page print:mt-0">
        <h2 id="fichas" className="text-2xl font-semibold tracking-[-0.03em]">
          fichas por producto
        </h2>
        <p className="print-hidden mt-1 text-sm text-muted-foreground">Para la carta impresa o junto a cada producto en vitrina.</p>
        {CATEGORIES.map((category) => (
          <div key={category.id} className="mt-8 break-inside-avoid">
            <p className="border-b border-foreground/15 pb-2 text-sm font-semibold">{category.title}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 print:grid-cols-4">
              {PRODUCTS.filter((product) => product.category === category.id).map((product) => {
                const { nutrients } = nutritionFor(product);
                return (
                  <article key={product.slug} className="flex break-inside-avoid items-center gap-3 rounded-2xl bg-card p-3 ring-1 ring-foreground/10">
                    <div className="size-16 shrink-0">
                      <OriginQr path={`/carta/${product.slug}`} label={`Código QR de ${product.name}`} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-[1.5rem] leading-[0.95]">{product.name}</p>
                      <p className="mt-1 text-[0.6875rem] leading-snug text-muted-foreground">
                        <span className="font-semibold text-foreground">{Math.round(nutrients.protein)} g</span> proteína ·{" "}
                        {formatWhole(nutrients.kcal)} kcal · {formatPriceShort(product.price)}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

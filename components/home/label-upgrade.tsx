"use client";

import { useState } from "react";
import Image from "next/image";

import { Customizer } from "@/components/nutrition/customizer";
import { PwrLabel } from "@/components/nutrition/pwr-label";
import type { Product } from "@/lib/catalog";
import { defaultConfig } from "@/lib/nutrition";

export function LabelUpgrade({ product }: { product: Product }) {
  const [config, setConfig] = useState(() => defaultConfig(product));
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
      <figure>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-muted">
          {product.official && (
            <Image
              src={product.official.image}
              alt={`Etiqueta de ${product.name} publicada por pwr shakes en Instagram`}
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          )}
        </div>
        <figcaption className="mt-3 text-sm">
          <span className="font-semibold">hoy · post de instagram.</span>{" "}
          <span className="text-muted-foreground">Bonita y clara, pero fija, solo para tres productos y fuera de la web.</span>
        </figcaption>
      </figure>
      <figure className="flex flex-col">
        <div className="flex flex-1 flex-col justify-center rounded-[1.5rem] bg-studio p-4 sm:p-6">
          <PwrLabel product={product} config={config} className="mx-auto w-full max-w-sm" />
          <Customizer
            product={product}
            config={config}
            onChange={setConfig}
            size="sm"
            groups={["proteina"]}
            className="mx-auto mt-4 w-full max-w-sm"
          />
        </div>
        <figcaption className="mt-3 text-sm">
          <span className="font-semibold">propuesta · ficha viva.</span>{" "}
          <span className="text-muted-foreground">
            La misma etiqueta, ahora reacciona a tus cambios y suma alérgenos, trazas y de dónde sale cada dato.
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { RotateCcw } from "lucide-react";

import { Customizer } from "@/components/nutrition/customizer";
import { PwrLabel } from "@/components/nutrition/pwr-label";
import type { Product } from "@/lib/catalog";
import { defaultConfig, isDefaultConfig, type Config } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

function TryPanel({
  product,
  config,
  onChange,
  className,
}: {
  product: Product;
  config: Config;
  onChange: (config: Config) => void;
  className?: string;
}) {
  const pristine = isDefaultConfig(product, config);
  return (
    <div className={cn("rounded-[1.25rem] bg-white/70 p-4 shadow-[0_20px_40px_-30px_rgb(27_25_21/0.5)] backdrop-blur-md", className)}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-[0.8125rem] font-medium">
          pruébalo en vivo <span className="text-muted-foreground">· la etiqueta cambia contigo</span>
        </p>
        <button
          type="button"
          onClick={() => onChange(defaultConfig(product))}
          disabled={pristine}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs text-muted-foreground transition-opacity hover:text-foreground disabled:pointer-events-none disabled:opacity-0"
        >
          <RotateCcw className="size-3" />
          original
        </button>
      </div>
      <Customizer product={product} config={config} onChange={onChange} size="sm" groups={["proteina", "suplementos"]} className="space-y-4" />
    </div>
  );
}

export function HeroStage({ product, intro }: { product: Product; intro: ReactNode }) {
  const [config, setConfig] = useState(() => defaultConfig(product));

  return (
    <>
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 px-4 sm:px-6 lg:min-h-[max(calc(100svh-6.25rem),calc(20vw+27rem))] lg:px-8">
        <div className="pt-12 sm:pt-16 lg:max-w-[34rem] lg:self-center lg:py-14 xl:max-w-[38rem]">
          {intro}
          <TryPanel product={product} config={config} onChange={setConfig} className="mt-8 hidden max-w-[30rem] lg:block" />
        </div>
      </div>
      <div className="relative lg:hidden">
        <div className="relative mx-auto mt-8 aspect-[4/3] max-w-xl overflow-hidden">
          <Image src="/images/hero-mobile.jpg" alt="" fill sizes="(min-width: 640px) 36rem, 100vw" className="object-cover object-[50%_62%]" />
        </div>
      </div>
      <div className="relative z-10 -mt-20 flex flex-col items-center gap-3 px-4 pb-14 sm:-mt-24 lg:absolute lg:top-6 lg:left-[calc(79%-10rem)] lg:mt-0 lg:block lg:w-[20rem] lg:px-0 lg:pb-0">
        <PwrLabel product={product} config={config} size="sm" className="w-full max-w-[20rem]" />
        <TryPanel product={product} config={config} onChange={setConfig} className="w-full max-w-[20rem] lg:hidden" />
      </div>
    </>
  );
}

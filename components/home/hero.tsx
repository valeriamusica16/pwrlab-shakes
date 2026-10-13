import Image from "next/image";
import Link from "next/link";
import { ArrowDown, QrCode } from "lucide-react";

import { HeroStage } from "@/components/home/hero-label";
import { Button } from "@/components/ui/button";
import { getProduct } from "@/lib/catalog";

export function Hero() {
  const product = getProduct("choco-pwr")!;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-[#b9aa9b]">
      <Image
        src="/images/hero.jpg"
        alt="Un choco pwr y un shake de vainilla de pwr shakes sobre una mesa café"
        fill
        preload
        sizes="100vw"
        className="hidden object-cover object-[50%_61%] lg:block"
      />
      <HeroStage
        product={product}
        intro={
          <>
            <p className="eyebrow text-foreground/70">pwr shakes · nutrition facts interactivos</p>
            <h1
              id="hero-title"
              className="mt-5 max-w-[13ch] text-[2.9rem] leading-[0.98] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[4.4rem] xl:text-[4.8rem]"
            >
              lo que hay en tu shake, <span className="font-light">a un toque.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/80 sm:text-lg">
              Ingredientes, macros, proteína y alérgenos de cada shake, bowl y helado, desde la web o escaneando el QR en
              el local. Más proteína, menos drama.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="#carta">
                  explorar la carta
                  <ArrowDown />
                </Link>
              </Button>
              <Button asChild size="lg" variant="light">
                <Link href="/local">
                  <QrCode />
                  probar el modo local
                </Link>
              </Button>
            </div>
          </>
        }
      />
    </section>
  );
}

import Image from "next/image";

import { MenuExplorer } from "@/components/home/menu-explorer";
import { SectionHeading } from "@/components/site/section-heading";

export function MenuSection() {
  return (
    <section aria-labelledby="carta">
      <div className="relative h-[52vw] max-h-[34rem] min-h-[16rem] overflow-hidden bg-latte">
        <Image
          src="/images/group.jpg"
          alt="Shakes, bowl y helados de pwr shakes sobre una mesa beige"
          fill
          sizes="100vw"
          className="object-cover object-[50%_45%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1b1915]/45 via-transparent to-transparent" />
        <p className="absolute right-4 bottom-5 left-4 mx-auto max-w-7xl text-[1.6rem] leading-tight font-light tracking-[-0.03em] text-white sm:right-6 sm:left-6 sm:text-4xl lg:right-8 lg:left-8 lg:text-5xl">
          goodies: <span className="font-semibold">shakes — bowls — ice cream</span>
        </p>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          id="carta"
          eyebrow="la carta"
          title={
            <>
              toda la carta, <span className="font-light">con todo a la vista.</span>
            </>
          }
          className="mb-10"
        >
          <p>
            Busca por ingrediente, filtra por lo que necesitas y abre cualquier producto para ver su ficha completa:
            porciones, de dónde viene la proteína y cómo cambia si lo personalizas.
          </p>
        </SectionHeading>
        <MenuExplorer />
      </div>
    </section>
  );
}

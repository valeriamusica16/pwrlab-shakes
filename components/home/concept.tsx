import Image from "next/image";

import { SectionHeading } from "@/components/site/section-heading";
import { OFFICIAL_SLUGS, PRODUCTS } from "@/lib/catalog";
import { SEDES } from "@/lib/sedes";

const PILLARS = [
  {
    title: "claro",
    text: "Proteína, macros y alérgenos visibles en segundos, con el mismo lenguaje y la misma estética de sus etiquetas.",
  },
  {
    title: "libre",
    text: "Se elige por intención —energía, glow, reset, antojo— y no por restricción. Sin semáforos, sin culpas, sin cuentas.",
  },
  {
    title: "conectado",
    text: "Una sola fuente de datos para la web, el QR del local, Rappi y la carta impresa. Cambia una receta y cambia todo.",
  },
];

export function Concept() {
  return (
    <section aria-labelledby="idea" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-latte">
            <Image
              src="/images/lifestyle.jpg"
              alt="Una persona con dos vasos de pwr shakes que dicen more protein, less drama"
              fill
              sizes="(min-width: 1024px) 42vw, 90vw"
              className="object-cover"
            />
          </div>
          <figcaption className="absolute -right-2 -bottom-6 max-w-[14rem] rounded-2xl bg-card px-4 py-3 text-sm leading-snug shadow-[0_24px_48px_-28px_rgb(27_25_21/0.45)] sm:-right-6">
            <span className="font-semibold">“more protein, less drama.”</span>
            <span className="mt-1 block text-xs text-muted-foreground">lo dicen sus vasos; la carta también puede decirlo.</span>
          </figcaption>
        </figure>
        <div>
          <SectionHeading
            id="idea"
            eyebrow="la idea"
            title={
              <>
                la información nutricional, <span className="font-light">también parte de la experiencia pwr.</span>
              </>
            }
          >
            <p>
              Cuando una marca trabaja alrededor de proteína y bienestar, queremos saber qué tiene cada producto antes de
              elegir, pero sin que la experiencia se vuelva restrictiva o llena de números. Esta muestra lo resuelve con
              sus propias etiquetas, convertidas en algo vivo.
            </p>
          </SectionHeading>
          <ol className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[1.5rem] bg-border sm:grid-cols-3">
            {PILLARS.map((pillar, index) => (
              <li key={pillar.title} className="bg-background p-5 sm:p-6">
                <span className="font-display text-4xl leading-none text-olive">0{index + 1}</span>
                <p className="mt-4 text-lg font-semibold tracking-[-0.02em]">{pillar.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
              </li>
            ))}
          </ol>
          <dl className="mt-8 grid grid-cols-3 gap-4">
            {[
              { value: PRODUCTS.length, label: "productos con su ficha" },
              { value: SEDES.length, label: "sedes con su propio qr" },
              { value: OFFICIAL_SLUGS.length, label: "etiquetas oficiales ya publicadas" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">{stat.label}</dt>
                <dd className="text-4xl font-semibold tracking-[-0.04em] tabular sm:text-5xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

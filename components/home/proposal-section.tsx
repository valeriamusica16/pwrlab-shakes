import Link from "next/link";
import { ArrowDown, QrCode } from "lucide-react";

import { Bolt } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

const STEPS = [
  {
    title: "estructurar",
    text: "Paso las recetas reales a porciones en gramos y calculo macros, fibra, azúcares, cafeína y alérgenos con criterio de nutricionista.",
  },
  {
    title: "diseñar",
    text: "Con su estética: sus etiquetas, sus intenciones y un lenguaje que informa sin juzgar, sin semáforos ni prohibidos.",
  },
  {
    title: "integrar",
    text: "La sección entra a su web actual, más el modo local con un QR por sede y el material impreso para el mostrador.",
  },
  {
    title: "mantener",
    text: "Nuevos sabores, temporadas y cambios de receta quedan actualizados en todos los canales a la vez.",
  },
];

const DELIVERABLES = [
  "ficha interactiva por producto",
  "modo local con qr por sede",
  "comparador y filtros sin restricciones",
  "embed para su web actual",
  "material para imprimir",
  "datos listos para rappi y carta",
];

const NEEDS = [
  "recetas con gramajes de cada producto",
  "fichas de toppings y salsas (granola, bliss bites, alfajor…)",
  "fotos y precios vigentes",
];

export function ProposalSection() {
  return (
    <section aria-labelledby="propuesta" className="relative overflow-hidden bg-olive text-olive-foreground">
      <Bolt className="pointer-events-none absolute -top-10 -right-16 h-[30rem] text-olive-foreground/[0.06] sm:-right-4" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <p className="eyebrow text-current/65">la propuesta</p>
            <h2 id="propuesta" className="mt-3 text-[2.15rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
              nutrición clara, <span className="font-light">con la estética pwr.</span>
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-current/80 sm:text-lg">
              <p>
                Sigo pwr shakes desde hace tiempo y soy de las que aman sus shakes y helados. Como nutricionista funcional
                y desarrolladora web, no puedo evitar mirar la marca desde esos dos mundos.
              </p>
              <p>
                Esta muestra es una forma de enseñarles lo que imagino: que la información nutricional también sea parte
                de la experiencia pwr, visual, sencilla y sin volverse restrictiva. Yo me encargo de estructurarla bien y
                de integrarla a lo que ya tienen.
              </p>
            </div>
            <div className="mt-8">
              <p className="text-2xl font-light tracking-[-0.02em]">{SITE.author.toLowerCase()}</p>
              <p className="mt-1 text-sm text-current/65">{SITE.authorRole}</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="light">
                <Link href="#carta">
                  volver a la carta
                  <ArrowDown className="rotate-180" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-olive-foreground/30 text-olive-foreground hover:border-olive-foreground/60 hover:bg-olive-foreground/[0.06]"
              >
                <Link href="/local">
                  <QrCode />
                  abrir el modo local
                </Link>
              </Button>
            </div>
          </div>
          <div>
            <ol className="grid gap-px overflow-hidden rounded-[1.5rem] bg-olive-foreground/15 sm:grid-cols-2">
              {STEPS.map((step, index) => (
                <li key={step.title} className="bg-olive p-6">
                  <span className="font-display text-4xl leading-none text-current/45">0{index + 1}</span>
                  <p className="mt-3 text-lg font-semibold tracking-[-0.02em]">{step.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-current/75">{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold">lo que incluye</p>
                <ul className="mt-3 space-y-2 text-sm text-current/80">
                  {DELIVERABLES.map((item) => (
                    <li key={item} className="flex gap-2">
                      <Bolt filled className="mt-0.5 h-3.5 shrink-0 text-current/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold">lo que necesitaría de ustedes</p>
                <ul className="mt-3 space-y-2 text-sm text-current/80">
                  {NEEDS.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-current/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

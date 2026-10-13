import Link from "next/link";
import { ArrowUpRight, Hand, Printer, Receipt, ScanLine, SlidersHorizontal } from "lucide-react";

import { OriginQr } from "@/components/qr/qr-code";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";

const STEPS = [
  { icon: ScanLine, title: "escanea", text: "El QR vive en el mostrador, en la mesa o en el vaso. Sin descargar nada ni crear cuentas." },
  { icon: Hand, title: "elige", text: "Toca el shake que te provoca y ves proteína, macros y alérgenos al instante." },
  {
    icon: SlidersHorizontal,
    title: "personaliza",
    text: "Cambia a proteína vegana, suma un scoop o tus toppings y mira cómo cambian los números.",
  },
  { icon: Receipt, title: "pide", text: "Muéstrale tu combinación al equipo en caja, o pídelo por Rappi desde ahí mismo." },
];

export function LocalSection() {
  return (
    <section aria-labelledby="local" className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20 lg:px-8">
        <div>
          <SectionHeading
            id="local"
            eyebrow="en el local"
            tone="inverse"
            title={
              <>
                escanea, elige <span className="font-light">y disfruta.</span>
              </>
            }
          >
            <p>
              Un modo pensado para el celular y para la fila: rápido, con fotos y con lo importante primero. Cada sede
              tiene su propio QR, así el pedido por Rappi sale de la sede correcta.
            </p>
          </SectionHeading>
          <ol className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-background/10">
                  <step.icon className="size-5" />
                </span>
                <div>
                  <p className="font-semibold">
                    <span className="mr-2 text-background/45 tabular">0{index + 1}</span>
                    {step.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-background/70">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="light">
              <Link href="/local">
                abrir el modo local
                <ArrowUpRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-background/25 text-background hover:border-background/50 hover:bg-background/[0.06]"
            >
              <Link href="/imprimir">
                <Printer />
                material para imprimir
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-md justify-center lg:justify-end">
          <div className="relative w-[300px] shrink-0">
            <div className="relative h-[620px] overflow-hidden rounded-[2.75rem] border-[10px] border-[#0d0c0a] bg-background shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-1 ring-background/15">
              <iframe
                src="/local"
                title="Vista previa del modo local en un celular"
                loading="lazy"
                className="absolute top-0 left-0 h-[750px] w-[350px] origin-top-left scale-[0.8] border-0"
              />
              <span className="pointer-events-none absolute top-2 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-[#0d0c0a]" />
            </div>
            <div className="absolute -bottom-8 -left-24 hidden w-44 rounded-[1.25rem] bg-card p-3 text-foreground shadow-[0_30px_60px_-24px_rgb(0_0_0/0.6)] sm:block">
              <div className="aspect-square">
                <OriginQr path="/local" label="Código QR para abrir el modo local" />
              </div>
              <p className="mt-2 text-center text-xs leading-snug font-medium">escanéalo con tu celular</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

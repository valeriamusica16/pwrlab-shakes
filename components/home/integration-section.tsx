import { Lock } from "lucide-react";

import { EmbedWidget } from "@/components/embed/embed-widget";
import { IntegrationSnippet } from "@/components/home/integration-snippet";
import { LabelUpgrade } from "@/components/home/label-upgrade";
import { SectionHeading } from "@/components/site/section-heading";
import { PRODUCTS, getProduct } from "@/lib/catalog";
import { SEDES } from "@/lib/sedes";
import { SITE } from "@/lib/site";

const SHAKES = PRODUCTS.filter((product) => product.category === "shakes");

const POINTS = [
  {
    title: "entra en la web que ya tienen",
    text: "Como sección de su tema de Shopify o como embed. La página de shakes sigue igual; solo gana su ficha nutricional.",
  },
  {
    title: "una sola fuente de verdad",
    text: `Hoy la web muestra 2 sedes y shakes a $22K, mientras la carta del local dice $27k y ya son ${SEDES.length} sedes. Con un único archivo de datos, web, QR, carta y Rappi se actualizan juntos.`,
  },
  {
    title: "qr por sede y por producto",
    text: "Cada sede tiene su enlace y su QR listos para imprimir, con el pedido por Rappi apuntando a la sede correcta.",
  },
  {
    title: "fácil de mantener",
    text: "Si cambia una receta, un topping o llega un nuevo sabor como blue energy, se edita en un lugar y todo se recalcula.",
  },
];

export function IntegrationSection() {
  const product = getProduct("pb-pink")!;
  return (
    <section aria-labelledby="integracion" className="bg-sand/70">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <SectionHeading
          id="integracion"
          eyebrow="integración"
          title={
            <>
              se suma a lo que ya funciona, <span className="font-light">sin reinventarlo.</span>
            </>
          }
        >
          <p>
            Sus etiquetas ya tienen el tono perfecto. La propuesta las lleva a todos los productos, las conecta con la
            web y les da vida.
          </p>
        </SectionHeading>

        <div className="mt-12">
          <LabelUpgrade product={product} />
        </div>

        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-14">
          <div className="min-w-0">
            <div className="overflow-hidden rounded-[1.5rem] bg-card shadow-[0_40px_80px_-40px_rgb(27_25_21/0.45)] ring-1 ring-foreground/10">
              <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-foreground/15" />
                  <span className="size-2.5 rounded-full bg-foreground/15" />
                  <span className="size-2.5 rounded-full bg-foreground/15" />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                  <Lock className="size-3 shrink-0" />
                  <span className="truncate">{SITE.webLabel}</span>
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3 text-[0.6875rem] tracking-[0.14em] text-foreground/60 uppercase">
                <span className="font-semibold text-foreground">power club</span>
                <span className="hidden gap-5 sm:flex">
                  <span>metodologías</span>
                  <span>sedes</span>
                  <span>pwrlab</span>
                  <span className="text-foreground underline underline-offset-4">pwrshakes</span>
                </span>
              </div>
              <div className="px-5 pt-6 pb-2">
                <p className="eyebrow text-muted-foreground">nueva sección · nutrition facts</p>
                <p className="mt-1 text-2xl font-semibold tracking-[-0.03em]">elige tu shake y mira qué tiene.</p>
              </div>
              <EmbedWidget initialSlug="greens-fresh" products={SHAKES} />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Así se vería dentro de su página de shakes: es el mismo componente, funcionando de verdad.
            </p>
          </div>
          <div className="min-w-0">
            <ul className="space-y-6">
              {POINTS.map((point, index) => (
                <li key={point.title} className="flex gap-4">
                  <span className="font-display text-3xl leading-none text-olive">0{index + 1}</span>
                  <div>
                    <p className="font-semibold">{point.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{point.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <IntegrationSnippet slug="pb-pink" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

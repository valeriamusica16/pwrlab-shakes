import Link from "next/link";
import { ArrowUpRight, MapPin, QrCode } from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";
import { REGIONS, SEDES, mapsUrl, rappiUrl } from "@/lib/sedes";

export function SedesSection() {
  return (
    <section aria-labelledby="sedes" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <SectionHeading
        id="sedes"
        eyebrow="sedes"
        title={
          <>
            {SEDES.length} sedes, <span className="font-light">un mismo menú a la vista.</span>
          </>
        }
      >
        <p>Cada sede tiene su propio modo local: el QR del mostrador abre la carta con el pedido por Rappi de esa sede.</p>
      </SectionHeading>
      <div className="mt-12 space-y-12">
        {REGIONS.map((region) => {
          const sedes = SEDES.filter((sede) => sede.region === region.id);
          return (
            <div key={region.id}>
              <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-foreground/10 pb-3">
                <h3 className="text-xl font-semibold tracking-[-0.02em]">{region.label}</h3>
                <span className="text-sm text-muted-foreground tabular">{sedes.length} sedes</span>
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {sedes.map((sede) => (
                  <li key={sede.slug} className="flex flex-col rounded-[1.25rem] bg-card p-5">
                    <p className="text-lg font-semibold tracking-[-0.02em]">{sede.name}</p>
                    <p className="mt-1 flex items-start gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="mt-0.5 size-3.5 shrink-0" />
                      <span>
                        {sede.address}
                        {sede.detail && ` · ${sede.detail}`}
                        <span className="block capitalize">{sede.city}</span>
                      </span>
                    </p>
                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 pt-1 text-[0.8125rem] font-medium">
                      <Link href={`/local/${sede.slug}`} className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
                        <QrCode className="size-3.5" />
                        modo local
                      </Link>
                      <a
                        href={mapsUrl(sede)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                      >
                        cómo llegar
                        <ArrowUpRight className="size-3" />
                      </a>
                      <a
                        href={rappiUrl(sede)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                      >
                        rappi
                        <ArrowUpRight className="size-3" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

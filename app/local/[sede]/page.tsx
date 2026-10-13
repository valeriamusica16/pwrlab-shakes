import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LocalMenu } from "@/components/local/local-menu";
import { SEDES, getSede } from "@/lib/sedes";

export function generateStaticParams() {
  return SEDES.map((sede) => ({ sede: sede.slug }));
}

export async function generateMetadata({ params }: PageProps<"/local/[sede]">): Promise<Metadata> {
  const { sede: slug } = await params;
  const sede = getSede(slug);
  if (!sede) return { title: "Sede no encontrada" };
  return {
    title: `modo local · ${sede.name}`,
    description: `La carta de pwr shakes ${sede.name} para el celular: proteína, macros y alérgenos en segundos.`,
  };
}

export default async function LocalSedePage({ params }: PageProps<"/local/[sede]">) {
  const { sede: slug } = await params;
  const sede = getSede(slug);
  if (!sede) notFound();
  return <LocalMenu sede={sede} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Bolt } from "@/components/brand/logo";
import { EmbedWidget } from "@/components/embed/embed-widget";
import { PRODUCTS, getProduct } from "@/lib/catalog";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/embed/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product ? `nutrition facts · ${product.name}` : "Producto no encontrado" };
}

export default async function EmbedPage({ params }: PageProps<"/embed/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return (
    <div className="mx-auto w-full max-w-5xl p-3 sm:p-4">
      <EmbedWidget initialSlug={product.slug} openInNewTab className="bg-card ring-1 ring-foreground/10" />
      <p className="mt-2 flex items-center justify-center gap-1.5 text-[0.6875rem] text-muted-foreground">
        <Bolt className="h-3" />
        nutrition facts · pwr shakes
      </p>
    </div>
  );
}

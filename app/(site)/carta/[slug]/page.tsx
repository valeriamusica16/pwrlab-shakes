import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { ProductCard } from "@/components/product/product-card";
import { ProductDetail } from "@/components/product/product-detail";
import { PRODUCTS, getProduct, type Product } from "@/lib/catalog";
import { formatWhole } from "@/lib/format";
import { nutritionFor } from "@/lib/nutrition";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/carta/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Producto no encontrado" };
  const { nutrients } = nutritionFor(product);
  const description = `${product.name}: ${product.menuLine}. ${Math.round(nutrients.protein)} g de proteína y ${formatWhole(nutrients.kcal)} kcal, con ingredientes, macros y alérgenos a la vista.`;
  return {
    title: product.name,
    description,
    openGraph: { title: `${product.name} · pwr shakes`, description },
  };
}

function relatedTo(product: Product) {
  const sameIntention = PRODUCTS.filter((other) => other.intention === product.intention && other.slug !== product.slug);
  const sameCategory = PRODUCTS.filter(
    (other) => other.category === product.category && other.slug !== product.slug && !sameIntention.includes(other),
  );
  return [...sameIntention, ...sameCategory].slice(0, 4);
}

export default async function ProductPage({ params }: PageProps<"/carta/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-28 sm:px-6 lg:px-8 lg:pt-10 lg:pb-32">
      <nav aria-label="Ruta de navegación" className="mb-6 flex items-center gap-2 text-sm">
        <Link href="/#carta" className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="size-3.5" />
          la carta
        </Link>
        <span className="text-foreground/25" aria-hidden="true">
          /
        </span>
        <span className="font-medium" aria-current="page">
          {product.name}
        </span>
      </nav>

      <ProductDetail product={product} />

      <section aria-labelledby="relacionados" className="mt-24 border-t border-border pt-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2 id="relacionados" className="text-3xl font-semibold tracking-[-0.03em]">
            sigue <span className="font-light">explorando.</span>
          </h2>
          <Link href="/#carta" className="inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline">
            toda la carta
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {relatedTo(product).map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

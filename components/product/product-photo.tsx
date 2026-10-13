import Image from "next/image";

import { ProductArt } from "@/components/product/product-art";
import type { Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function ProductPhoto({
  product,
  index = 0,
  sizes,
  className,
  eager = false,
}: {
  product: Product;
  index?: number;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  const src = product.images[index];
  if (!src) return <ProductArt product={product} className={cn("absolute inset-0", className)} />;
  return (
    <Image
      src={src}
      alt={`${product.name} de pwr shakes`}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={cn("object-cover", className)}
    />
  );
}

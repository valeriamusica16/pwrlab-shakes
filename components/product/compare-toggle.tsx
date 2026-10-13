"use client";

import { useRouter } from "next/navigation";
import { Check, Plus } from "lucide-react";
import { toast } from "sonner";

import { toggleCompare, useCompareSelection } from "@/hooks/use-compare";
import type { Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function CompareToggle({
  product,
  className,
  onAdded,
}: {
  product: Product;
  className?: string;
  onAdded?: () => void;
}) {
  const router = useRouter();
  const selection = useCompareSelection();
  const active = selection.includes(product.slug);

  function goToCompare() {
    const section = document.getElementById("compara");
    if (section) section.scrollIntoView({ behavior: "smooth" });
    else router.push("/#compara");
  }

  function handleClick() {
    const added = toggleCompare(product.slug);
    if (!added) return;
    if (onAdded) {
      onAdded();
      return;
    }
    toast.success(`${product.name} está en tu comparación`, {
      action: { label: "comparar", onClick: goToCompare },
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      className={cn(
        "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full pr-3 pl-2.5 text-xs font-medium backdrop-blur-md transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
        active ? "bg-foreground text-background" : "bg-white/80 text-foreground hover:bg-white",
        className,
      )}
    >
      {active ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}
      {active ? "comparando" : "comparar"}
    </button>
  );
}

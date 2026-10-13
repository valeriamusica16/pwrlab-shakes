"use client";

import { Copy } from "lucide-react";

import { useOrigin } from "@/hooks/use-browser";
import { copyLink } from "@/lib/clipboard";

export function IntegrationSnippet({ slug }: { slug: string }) {
  const origin = useOrigin() || "https://tu-dominio.com";
  const url = `${origin}/embed/${slug}`;
  const code = `<iframe src="${url}" title="nutrition facts pwr" loading="lazy" style="width:100%;height:760px;border:0"></iframe>`;
  return (
    <div className="overflow-hidden rounded-[1.25rem] bg-foreground text-background">
      <div className="flex items-center justify-between gap-3 border-b border-background/10 px-4 py-2.5">
        <p className="text-xs text-background/60">un embed, sin tocar el resto de la web</p>
        <button
          type="button"
          onClick={() => copyLink(code)}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-background/80 hover:text-background"
        >
          <Copy className="size-3.5" />
          copiar
        </button>
      </div>
      <pre className="scrollbar-none overflow-x-auto px-4 py-4 text-[0.75rem] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

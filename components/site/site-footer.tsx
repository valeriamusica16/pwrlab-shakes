import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/brand/icons";
import { Wordmark } from "@/components/brand/logo";
import { NAV_LINKS, SITE } from "@/lib/site";

const SOCIAL = [
  { href: SITE.instagramUrl, label: SITE.instagramHandle, Icon: InstagramIcon },
  { href: SITE.tiktokUrl, label: "@pwrshakes", Icon: TikTokIcon },
  { href: SITE.whatsappUrl, label: "whatsapp", Icon: WhatsAppIcon },
];

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Wordmark className="text-[2rem] sm:text-[2.4rem]" tagline="protein — goodies" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-background/60">{SITE.tagline} {SITE.motto}.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {SOCIAL.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-background/15 px-3.5 py-2 text-xs transition-colors hover:border-background/40"
                  >
                    <Icon className="size-3.5" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-background/45">explora</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-background/75 transition-colors hover:text-background">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/local" className="text-background/75 transition-colors hover:text-background">
                  modo local (qr)
                </Link>
              </li>
              <li>
                <Link href="/imprimir" className="text-background/75 transition-colors hover:text-background">
                  material para imprimir
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-background/45">pwr</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: SITE.rappiUrl, label: "pedir en rappi" },
                { href: SITE.webUrl, label: "web actual de shakes" },
                { href: SITE.pwrlabUrl, label: "proteínas pwrlab" },
                { href: SITE.instagramPostUrl, label: "post de macros" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-background/75 transition-colors hover:text-background"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-background/45">sobre esta muestra</p>
            <p className="mt-4 text-sm leading-relaxed text-background/65">
              Valores de choco pwr, pb pink y greens fresh tomados de las etiquetas que publicó pwr shakes. El resto
              son estimaciones con la tabla de las proteínas pwrlab y porciones estándar de cada ingrediente: se
              validan con las recetas reales antes de publicar.
            </p>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-background/10 pt-6 text-xs text-background/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Propuesta, contenido nutricional y desarrollo: <span className="text-background/80">{SITE.author}</span> ·{" "}
            {SITE.authorRole}
          </p>
          <p>Fotos y marca: pwr shakes · muestra sin fines comerciales</p>
        </div>
      </div>
    </footer>
  );
}

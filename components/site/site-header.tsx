import Link from "next/link";
import { QrCode } from "lucide-react";

import { Wordmark } from "@/components/brand/logo";
import { MobileNav } from "@/components/site/mobile-nav";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SITE } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-foreground/[0.07] bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-[1.3rem] outline-none focus-visible:underline" aria-label="Inicio de pwrlab shakes">
          <Wordmark />
        </Link>
        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-foreground/70 transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
            <Link href="/local">
              <QrCode />
              modo local
            </Link>
          </Button>
          <Button asChild variant="olive" size="sm" className="hidden sm:inline-flex">
            <a href={SITE.rappiUrl} target="_blank" rel="noreferrer">
              pedir en rappi
            </a>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

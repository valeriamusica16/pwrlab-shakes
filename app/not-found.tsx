import Link from "next/link";
import { QrCode } from "lucide-react";

import { Wordmark } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <Link href="/" className="text-xl" aria-label="Volver al inicio de pwr shakes">
        <Wordmark />
      </Link>
      <p className="mt-12 font-display text-[7rem] leading-none text-olive">404</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
        esto no está <span className="font-light">en la carta.</span>
      </h1>
      <p className="mt-3 max-w-sm text-muted-foreground">Puede que el enlace haya cambiado. Todo lo demás sigue aquí.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/#carta">ver la carta</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/local">
            <QrCode />
            modo local
          </Link>
        </Button>
      </div>
    </main>
  );
}

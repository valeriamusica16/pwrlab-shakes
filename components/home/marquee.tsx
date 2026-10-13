import { Bolt } from "@/components/brand/logo";

const PHRASES = [
  "more protein, less drama",
  "good shakes — good vibes",
  "29 g de proteína por scoop iso",
  "endulzada con stevia",
  "nutrition facts a un toque",
  "medellín — bogotá",
  "elige por intención, no por restricción",
];

function MarqueeRow() {
  return (
    <ul className="flex shrink-0 items-center">
      {PHRASES.map((phrase) => (
        <li key={phrase} className="flex items-center gap-8 pr-8 whitespace-nowrap sm:gap-12 sm:pr-12">
          <span className="text-lg font-medium tracking-[-0.01em] sm:text-xl">{phrase}</span>
          <Bolt className="h-5 opacity-60" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <section aria-label="Lo que dice pwr" className="overflow-hidden bg-olive py-4 text-olive-foreground sm:py-5">
      <p className="sr-only">{PHRASES.join(". ")}.</p>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]" aria-hidden="true">
        <MarqueeRow />
        <MarqueeRow />
      </div>
    </section>
  );
}

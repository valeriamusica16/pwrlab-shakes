import type { Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function ProductArt({ product, className }: { product: Product; className?: string }) {
  const liquid = product.art?.liquid ?? "#c9b39b";
  const foam = product.art?.foam ?? "#efe6da";
  const id = `art-${product.slug}`;
  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`Ilustración de ${product.name}`}
      className={cn("size-full", className)}
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef0f4" />
          <stop offset="1" stopColor="#e1e4ea" />
        </linearGradient>
        <linearGradient id={`${id}-liquid`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={liquid} stopOpacity="0.92" />
          <stop offset="0.55" stopColor={liquid} />
          <stop offset="1" stopColor={liquid} stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-cup`}>
          <path d="M118 128h164l-17 268a14 14 0 0 1-14 13H149a14 14 0 0 1-14-13Z" />
        </clipPath>
      </defs>
      <rect width="400" height="500" fill={`url(#${id}-bg)`} />
      <ellipse cx="200" cy="420" rx="96" ry="13" fill="#1b1915" opacity="0.1" />
      <g clipPath={`url(#${id}-cup)`}>
        <rect x="100" y="150" width="200" height="270" fill={`url(#${id}-liquid)`} />
        <rect x="100" y="128" width="200" height="30" fill={foam} />
        <path d="M100 158c22 7 44 7 66 0s44-7 66 0 44 7 68 0v6H100Z" fill={foam} opacity="0.9" />
        <rect x="140" y="128" width="26" height="290" fill={`url(#${id}-shine)`} opacity="0.7" />
        <circle cx="168" cy="226" r="3" fill="#ffffff" opacity="0.35" />
        <circle cx="236" cy="300" r="2.4" fill="#ffffff" opacity="0.3" />
        <circle cx="198" cy="350" r="2" fill="#ffffff" opacity="0.3" />
      </g>
      <path d="M118 128h164l-17 268a14 14 0 0 1-14 13H149a14 14 0 0 1-14-13Z" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="2" />
      <rect x="112" y="120" width="176" height="12" rx="6" fill="#ffffff" opacity="0.85" />
      <text x="200" y="268" textAnchor="middle" fontFamily="var(--font-figtree), sans-serif" fontSize="25" fontWeight="600" letterSpacing="1" fill="#1b1915" opacity="0.82">
        pwrshakes
      </text>
      <text x="200" y="288" textAnchor="middle" fontFamily="var(--font-figtree), sans-serif" fontSize="10.5" fontWeight="500" letterSpacing="0.6" fill="#1b1915" opacity="0.7">
        good shakes — good vibes
      </text>
    </svg>
  );
}

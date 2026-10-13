import type { Metadata } from "next";

import { PrintKit } from "@/components/print/print-kit";

export const metadata: Metadata = {
  title: "material para imprimir",
  description: "Tarjeta de mostrador, sticker para vasos y fichas por producto con su QR.",
};

export default function PrintPage() {
  return <PrintKit />;
}

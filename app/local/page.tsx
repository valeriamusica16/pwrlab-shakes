import type { Metadata } from "next";

import { LocalMenu } from "@/components/local/local-menu";

export const metadata: Metadata = {
  title: "modo local",
  description: "La carta de pwr shakes para el celular: escanea, elige y mira proteína, macros y alérgenos en segundos.",
};

export default function LocalPage() {
  return <LocalMenu />;
}

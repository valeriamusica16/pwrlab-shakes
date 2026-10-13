export type Region = "antioquia" | "bogota";

export type Sede = {
  slug: string;
  name: string;
  region: Region;
  city: string;
  address: string;
  detail?: string;
  mapsQuery: string;
  rappiPath: string;
};

const RAPPI_BASE = "https://www.rappi.com.co/restaurantes/";

export const REGIONS: { id: Region; label: string }[] = [
  { id: "antioquia", label: "medellín y envigado" },
  { id: "bogota", label: "bogotá" },
];

export const SEDES: Sede[] = [
  {
    slug: "amsterdam",
    name: "amsterdam plaza",
    region: "antioquia",
    city: "medellín",
    address: "Cra. 25 #4-165, El Poblado",
    detail: "sótano 4",
    mapsQuery: "Amsterdam Plaza, Cra. 25 #4-165, El Poblado, Medellín",
    rappiPath: "900431539-pwrshakes-sede-amsterdam",
  },
  {
    slug: "wake",
    name: "wake",
    region: "antioquia",
    city: "medellín",
    address: "Cra. 35 #10B-66, El Poblado",
    detail: "piso 2",
    mapsQuery: "Wake Hotel, Cra. 35 #10B-66, El Poblado, Medellín",
    rappiPath: "900431540-pwrshakes-sede-wake",
  },
  {
    slug: "el-tesoro",
    name: "el tesoro",
    region: "antioquia",
    city: "medellín",
    address: "El Tesoro Parque Comercial, Cra. 25A",
    mapsQuery: "El Tesoro Parque Comercial, Medellín",
    rappiPath: "900449711-pwr-shakes-sede-el-tesoro",
  },
  {
    slug: "mall-zona-dos",
    name: "mall zona dos",
    region: "antioquia",
    city: "medellín",
    address: "Cra. 32 #2 Sur-47, El Poblado",
    mapsQuery: "Cra. 32 #2 Sur-47, El Poblado, Medellín",
    rappiPath: "900442676-pwr-shakes-sede-mall-zona-dos",
  },
  {
    slug: "san-lucas",
    name: "san lucas",
    region: "antioquia",
    city: "medellín",
    address: "Calle 20 Sur #27-115",
    detail: "mall",
    mapsQuery: "Calle 20 Sur #27-115, Medellín",
    rappiPath: "900491007-pwr-shakes-san-nicolas",
  },
  {
    slug: "aguacatala",
    name: "aguacatala",
    region: "antioquia",
    city: "medellín",
    address: "Diagonal 47 #45-86",
    mapsQuery: "Diagonal 47 #45-86, Medellín",
    rappiPath: "900479328-pwr-shakes-aguacatela",
  },
  {
    slug: "laureles",
    name: "laureles",
    region: "antioquia",
    city: "medellín",
    address: "Transversal 39B #70-159",
    detail: "av. nutibara",
    mapsQuery: "Transversal 39B #70-159, Laureles, Medellín",
    rappiPath: "900474245-pwr-shakes-sede-laureles-avenida-nu",
  },
  {
    slug: "escobero",
    name: "escobero",
    region: "antioquia",
    city: "envigado",
    address: "Loma El Escobero",
    mapsQuery: "5C6M+35 Envigado, Antioquia",
    rappiPath: "900437004-pwr-shakes-sede-escobero",
  },
  {
    slug: "viva-envigado",
    name: "viva envigado",
    region: "antioquia",
    city: "envigado",
    address: "Cra. 48 #32B Sur-139",
    detail: "cc viva",
    mapsQuery: "Centro Comercial Viva Envigado, Cra. 48 #32B Sur-139, Envigado",
    rappiPath: "900481948-pwr-shakes-cc-viva-envigado",
  },
  {
    slug: "parque-93",
    name: "parque de la 93",
    region: "bogota",
    city: "bogotá",
    address: "Cra. 13 #94-45",
    mapsQuery: "Cra. 13 #94-45, Bogotá",
    rappiPath: "900462377-pwr-shakes-sede-parque-la",
  },
  {
    slug: "santa-barbara",
    name: "santa bárbara",
    region: "bogota",
    city: "bogotá",
    address: "Cra. 18 #118-18",
    mapsQuery: "Cra. 18 #118-18, Bogotá",
    rappiPath: "900462378-pwr-shakes-sede-santa-barbara",
  },
];

export function getSede(slug: string) {
  return SEDES.find((sede) => sede.slug === slug);
}

export function rappiUrl(sede: Sede) {
  return `${RAPPI_BASE}${sede.rappiPath}`;
}

export function mapsUrl(sede: Sede) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sede.mapsQuery)}`;
}

import type { IngredientId } from "@/lib/ingredients";

export type CategoryId = "shakes" | "bowls" | "helados";

export type IntentionId = "energia" | "glow" | "reset" | "focus" | "cozy" | "antojo";

export type RecipeItem = { ingredient: IngredientId; qty: number };

export type OptionItem = RecipeItem | { sameAs: string };

export type ProductOption = {
  id: string;
  label: string;
  detail?: string;
  items: OptionItem[];
  extraPrice?: number;
};

export type OptionGroup = {
  id: string;
  label: string;
  hint?: string;
  kind: "single" | "multi";
  options: ProductOption[];
  defaults: string[];
  included?: number;
  extraPrice?: number;
  max?: number;
};

export type OfficialLabel = {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  image: string;
};

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  intention: IntentionId;
  tagline: string;
  description: string;
  menuLine: string;
  price: number;
  size: string;
  base: RecipeItem[];
  groups: OptionGroup[];
  official?: OfficialLabel;
  images: string[];
  art?: { liquid: string; foam: string };
  badge?: string;
};

export const CATEGORIES: { id: CategoryId; label: string; title: string; note: string }[] = [
  { id: "shakes", label: "shakes", title: "protein — shakes", note: "14 oz · $27k · cambia la iso por vegana cuando quieras" },
  { id: "bowls", label: "bowls", title: "protein — bowls", note: "base de yogurt griego · $35k" },
  { id: "helados", label: "ice cream", title: "protein — ice cream", note: "helado de proteína · vainilla, chocolate o mixto" },
];

export const INTENTIONS: { id: IntentionId; label: string; title: string; description: string; note: string }[] = [
  {
    id: "energia",
    label: "energy/recovery",
    title: "para entrenar",
    description: "Proteína con el carbohidrato de la fruta: antes o después de moverte.",
    note: "Buen post-entreno: la proteína acompaña la recuperación y el banano repone energía. Si entrenas temprano, también funciona como desayuno.",
  },
  {
    id: "glow",
    label: "glow",
    title: "frutal y cremoso",
    description: "Frutos rojos y morados con la grasa buena de los frutos secos.",
    note: "Fruta de color intenso más grasa de frutos secos: un snack que sostiene. Ideal a media tarde, cuando el antojo llega.",
  },
  {
    id: "reset",
    label: "reset",
    title: "fresco y ligero",
    description: "Verdes, cítricos y tropicales para refrescarte.",
    note: "Ligero y fresco. Si lo tomas como comida, súmale algo con grasa buena o carbohidrato para que te sostenga más tiempo.",
  },
  {
    id: "focus",
    label: "focus",
    title: "con cafeína",
    description: "Espresso o matcha con proteína para arrancar.",
    note: "Lleva cafeína. Si eres sensible a ella, disfrútalo en la mañana o antes de las 3 p. m.",
  },
  {
    id: "cozy",
    label: "cozy",
    title: "aromático",
    description: "Especias de chai, suave y sin afán.",
    note: "Aromático y con muy poco azúcar. El té negro del chai aporta algo de cafeína, menos que un espresso.",
  },
  {
    id: "antojo",
    label: "treat",
    title: "el antojo",
    description: "Lo cremoso de siempre, ahora con proteína.",
    note: "Un antojo con proteína también suma. Sin culpas y sin cuentas: disfrútalo.",
  },
];

const VEGAN_OPTION: ProductOption = {
  id: "vegana",
  label: "vegana",
  detail: "sabor vainilla",
  items: [{ ingredient: "vegana", qty: 1 }],
};

function proteinGroup(flavor: "vainilla" | "chocolate", vegan = true): OptionGroup {
  const iso: ProductOption = {
    id: `iso-${flavor}`,
    label: `iso ${flavor}`,
    detail: "suero de leche",
    items: [{ ingredient: `iso-${flavor}`, qty: 1 }],
  };
  return {
    id: "proteina",
    label: "proteína pwrlab",
    hint: vegan ? "puedes cambiar la iso por vegana" : undefined,
    kind: "single",
    options: vegan ? [iso, VEGAN_OPTION] : [iso],
    defaults: [iso.id],
  };
}

function liquidGroup(defaultId: "bebida-almendras" | "bebida-coco" | "agua" = "bebida-almendras"): OptionGroup {
  return {
    id: "base",
    label: "base",
    kind: "single",
    options: [
      { id: "bebida-almendras", label: "almendras", items: [{ ingredient: "bebida-almendras", qty: 2.5 }] },
      { id: "bebida-coco", label: "coco", items: [{ ingredient: "bebida-coco", qty: 2.5 }] },
      { id: "agua", label: "agua", items: [{ ingredient: "agua", qty: 2.5 }] },
    ],
    defaults: [defaultId],
  };
}

function supplementsGroup(scoop: OptionItem = { sameAs: "proteina" }): OptionGroup {
  return {
    id: "suplementos",
    label: "supplements",
    hint: "opcional",
    kind: "multi",
    options: [
      { id: "creatina", label: "+ creatina", detail: "3 g", items: [{ ingredient: "creatina", qty: 1 }], extraPrice: 3500 },
      { id: "scoop", label: "+ scoop de proteína", detail: "doble", items: [scoop], extraPrice: 6000 },
    ],
    defaults: [],
  };
}

const FRUIT_OPTIONS: ProductOption[] = [
  { id: "fresa", label: "fresa", items: [{ ingredient: "fresa", qty: 0.4 }] },
  { id: "banano", label: "banano", items: [{ ingredient: "banano", qty: 0.4 }] },
  { id: "mora", label: "mora", items: [{ ingredient: "mora", qty: 0.4 }] },
  { id: "arandanos", label: "arándanos", items: [{ ingredient: "arandanos", qty: 0.4 }] },
  { id: "kiwi", label: "kiwi", items: [{ ingredient: "kiwi", qty: 0.4 }] },
];

const CRUNCH_OPTIONS: ProductOption[] = [
  { id: "almendras", label: "almendras", items: [{ ingredient: "almendras-fileteadas", qty: 0.1 }] },
  { id: "mani", label: "maní", items: [{ ingredient: "mani-triturado", qty: 0.1 }] },
  { id: "semillas", label: "semillas de calabaza", items: [{ ingredient: "semillas-calabaza", qty: 0.1 }] },
  { id: "nibs", label: "nibs de cacao", items: [{ ingredient: "nibs-cacao", qty: 0.08 }] },
  { id: "granola", label: "granola", items: [{ ingredient: "granola", qty: 0.3 }] },
];

function bowlGroups(fruits: string[], crunch: string[]): OptionGroup[] {
  return [
    {
      id: "frutas",
      label: "toppings de fruta",
      hint: "2 incluidos",
      kind: "multi",
      options: FRUIT_OPTIONS,
      defaults: fruits,
      included: 2,
      extraPrice: 3500,
      max: 4,
    },
    {
      id: "crunch",
      label: "frutos secos y crocantes",
      hint: "2 incluidos",
      kind: "multi",
      options: CRUNCH_OPTIONS,
      defaults: crunch,
      included: 2,
      extraPrice: 3500,
      max: 4,
    },
  ];
}

function flavorGroup(qty: number): OptionGroup {
  return {
    id: "sabor",
    label: "sabor",
    kind: "single",
    options: [
      { id: "vainilla", label: "vainilla", items: [{ ingredient: "helado-vainilla", qty }] },
      { id: "chocolate", label: "chocolate", detail: "con mtq. de maní", items: [{ ingredient: "helado-chocolate", qty }] },
      { id: "mixto", label: "mixed", items: [{ ingredient: "helado-mixto", qty }] },
    ],
    defaults: ["vainilla"],
  };
}

function iceCreamToppings(included: { regular: number; premium: number; salsa: number }, defaults: { regular: string[]; premium: string[]; salsa: string[] }): OptionGroup[] {
  return [
    {
      id: "regular",
      label: "regular toppings",
      hint: included.regular ? `${included.regular} incluido${included.regular > 1 ? "s" : ""} · extra $3.5k` : "$3.5k c/u",
      kind: "multi",
      options: [
        { id: "fresa", label: "fresa", items: [{ ingredient: "fresa", qty: 0.4 }] },
        { id: "banano", label: "banano", items: [{ ingredient: "banano", qty: 0.4 }] },
        { id: "mora", label: "mora", items: [{ ingredient: "mora", qty: 0.4 }] },
        { id: "mani", label: "maní", items: [{ ingredient: "mani-triturado", qty: 0.1 }] },
        { id: "almendras", label: "almendras", items: [{ ingredient: "almendras-fileteadas", qty: 0.1 }] },
        { id: "semillas", label: "semillas de calabaza", items: [{ ingredient: "semillas-calabaza", qty: 0.1 }] },
        { id: "nibs", label: "nibs de cacao", items: [{ ingredient: "nibs-cacao", qty: 0.08 }] },
        { id: "granola", label: "granola", items: [{ ingredient: "granola", qty: 0.2 }] },
      ],
      defaults: defaults.regular,
      included: included.regular,
      extraPrice: 3500,
      max: 4,
    },
    {
      id: "premium",
      label: "premium toppings",
      hint: included.premium ? `${included.premium} incluido · extra $4.5k` : "$4.5k c/u",
      kind: "multi",
      options: [
        { id: "arandanos", label: "arándanos", items: [{ ingredient: "arandanos", qty: 0.4 }] },
        { id: "kiwi", label: "kiwi", items: [{ ingredient: "kiwi", qty: 0.4 }] },
        { id: "trufa", label: "trufa", detail: "es un balance", items: [{ ingredient: "trufa", qty: 0.15 }] },
        { id: "alfajor", label: "alfajor", detail: "es un balance", items: [{ ingredient: "alfajor", qty: 0.25 }] },
        { id: "galleta-pistacho", label: "galleta de pistacho", detail: "es un balance", items: [{ ingredient: "galleta-pistacho", qty: 0.2 }] },
      ],
      defaults: defaults.premium,
      included: included.premium,
      extraPrice: 4500,
      max: 3,
    },
    {
      id: "salsa",
      label: "salsa",
      hint: included.salsa ? "1 incluida" : "$3.5k c/u",
      kind: "multi",
      options: [
        { id: "chocolate", label: "chocolate s/a", items: [{ ingredient: "salsa-chocolate", qty: 0.15 }] },
        { id: "arequipe", label: "arequipe s/a", items: [{ ingredient: "arequipe", qty: 0.15 }] },
        { id: "mtq-mani", label: "mtq. de maní", items: [{ ingredient: "mtq-mani", qty: 0.15 }] },
        { id: "mtq-almendras", label: "mtq. de almendras", items: [{ ingredient: "mtq-almendras", qty: 0.15 }] },
      ],
      defaults: defaults.salsa,
      included: included.salsa,
      extraPrice: 3500,
      max: 2,
    },
  ];
}

const SHAKE = { category: "shakes" as const, price: 27000, size: "14 oz" };
const BOWL = { category: "bowls" as const, price: 35000, size: "bowl" };

export const PRODUCTS: Product[] = [
  {
    ...SHAKE,
    slug: "choco-pwr",
    name: "choco pwr",
    intention: "energia",
    tagline: "aumenta la energía y la recuperación",
    description: "Chocolate, banano y mantequilla de maní, con nibs de cacao encima. El clásico para después de entrenar.",
    menuLine: "proteína chocolate · banano · mtq. de maní · topping de nibs de cacao",
    base: [
      { ingredient: "banano", qty: 0.6 },
      { ingredient: "mtq-mani", qty: 0.16 },
      { ingredient: "nibs-cacao", qty: 0.08 },
    ],
    groups: [proteinGroup("chocolate"), supplementsGroup()],
    official: { kcal: 300, protein: 25, carbs: 21.5, fat: 12.7, image: "/images/labels/choco-pwr.jpg" },
    images: ["/images/products/choco-pwr.jpg"],
  },
  {
    ...SHAKE,
    slug: "pb-pink",
    name: "pb pink",
    intention: "glow",
    tagline: "mejora el estado de ánimo y el glow",
    description: "Fresa y banano con bebida de coco y mantequilla de maní, terminado con maní triturado.",
    menuLine: "proteína vainilla · banano · fresa · bebida de coco · mtq. de maní · topping de maní",
    base: [
      { ingredient: "banano", qty: 0.6 },
      { ingredient: "fresa", qty: 0.8 },
      { ingredient: "bebida-coco", qty: 2.5 },
      { ingredient: "mtq-mani", qty: 0.16 },
      { ingredient: "mani-triturado", qty: 0.1 },
    ],
    groups: [proteinGroup("vainilla"), supplementsGroup()],
    official: { kcal: 350, protein: 30, carbs: 28.3, fat: 13, image: "/images/labels/pb-pink.jpg" },
    images: ["/images/products/pb-pink.jpg", "/images/products/pb-pink-2.jpg"],
  },
  {
    ...SHAKE,
    slug: "greens-fresh",
    name: "greens fresh",
    intention: "reset",
    tagline: "refresca y reequilibra el cuerpo",
    description: "Espinaca, kiwi y jengibre con jugo de naranja. Verde, cítrico y ligero.",
    menuLine: "proteína vainilla · espinaca · jengibre · kiwi · jugo de naranja",
    base: [
      { ingredient: "espinaca", qty: 0.3 },
      { ingredient: "jengibre", qty: 0.05 },
      { ingredient: "kiwi", qty: 0.7 },
      { ingredient: "jugo-naranja", qty: 1 },
    ],
    groups: [proteinGroup("vainilla"), supplementsGroup()],
    official: { kcal: 176, protein: 25.2, carbs: 15.8, fat: 1.3, image: "/images/labels/greens-fresh.jpg" },
    images: ["/images/products/greens-fresh.jpg", "/images/products/greens-fresh-2.jpg"],
  },
  {
    ...SHAKE,
    slug: "berrieslicious",
    name: "berrieslicious",
    intention: "glow",
    tagline: "mora, cacao y maní: frutal y cremoso",
    description: "Mora con proteína de chocolate, mantequilla de maní y bebida de almendras.",
    menuLine: "proteína chocolate · mora · mtq. de maní · beb. de almendras",
    base: [
      { ingredient: "mora", qty: 1 },
      { ingredient: "mtq-mani", qty: 0.16 },
      { ingredient: "bebida-almendras", qty: 2.5 },
    ],
    groups: [proteinGroup("chocolate"), supplementsGroup()],
    images: ["/images/products/berrieslicious.jpg", "/images/products/berrieslicious-2.jpg"],
  },
  {
    ...SHAKE,
    slug: "pb-brown",
    name: "pb brown",
    intention: "energia",
    tagline: "chocolate, fresa y maní para recargar",
    description: "La versión chocolate del pb pink: fresa, banano, bebida de coco y doble maní.",
    menuLine: "proteína chocolate · banano · fresa · bebida de coco · mtq. de maní · topping de maní",
    base: [
      { ingredient: "banano", qty: 0.6 },
      { ingredient: "fresa", qty: 0.8 },
      { ingredient: "bebida-coco", qty: 2.5 },
      { ingredient: "mtq-mani", qty: 0.16 },
      { ingredient: "mani-triturado", qty: 0.1 },
    ],
    groups: [proteinGroup("chocolate"), supplementsGroup()],
    images: ["/images/products/pb-brown.jpg", "/images/products/pb-brown-2.jpg"],
  },
  {
    ...SHAKE,
    slug: "blueberries-dream",
    name: "blueberries dream",
    intention: "glow",
    tagline: "arándanos y almendra, suave y cremoso",
    description: "Arándanos y banano con bebida de coco y mantequilla de almendras.",
    menuLine: "proteína vainilla · arándanos · banano · bebida de coco · mtq. de almendras",
    base: [
      { ingredient: "arandanos", qty: 0.8 },
      { ingredient: "banano", qty: 0.6 },
      { ingredient: "bebida-coco", qty: 2.5 },
      { ingredient: "mtq-almendras", qty: 0.16 },
    ],
    groups: [proteinGroup("vainilla"), supplementsGroup()],
    images: ["/images/products/blueberries-dream.jpg", "/images/products/blueberries-dream-2.jpg"],
  },
  {
    ...SHAKE,
    slug: "blackberries",
    name: "blackberries",
    intention: "antojo",
    tagline: "zarzamora, yogurt griego y chocolate",
    description: "Zarzamoras con yogurt griego, salsa de chocolate y bliss bites encima. Proteína doble: scoop + yogurt.",
    menuLine: "proteína vainilla · zarzamoras · yogurt griego · salsa de chocolate · topping de bliss bites",
    base: [
      { ingredient: "zarzamora", qty: 0.8 },
      { ingredient: "yogurt-griego", qty: 1 },
      { ingredient: "salsa-chocolate", qty: 0.15 },
      { ingredient: "bliss-bites", qty: 0.15 },
    ],
    groups: [proteinGroup("vainilla", false), supplementsGroup()],
    images: ["/images/products/blackberries.jpg", "/images/products/blackberries-2.jpg"],
  },
  {
    ...SHAKE,
    slug: "vainilla-frozen",
    name: "vainilla frozen",
    intention: "antojo",
    tagline: "cremoso como un helado, en vaso",
    description: "Proteína de vainilla y yogurt griego bien frío, con la salsa que elijas.",
    menuLine: "proteína vainilla · yogurt griego · escoge 1 salsa: mtq. de almendras, mtq. de maní, salsa de chocolate o arequipe (sin azúcar)",
    base: [{ ingredient: "yogurt-griego", qty: 1.5 }],
    groups: [
      proteinGroup("vainilla", false),
      {
        id: "salsa",
        label: "escoge 1 salsa",
        kind: "single",
        options: [
          { id: "arequipe", label: "arequipe s/a", items: [{ ingredient: "arequipe", qty: 0.2 }] },
          { id: "chocolate", label: "chocolate s/a", items: [{ ingredient: "salsa-chocolate", qty: 0.2 }] },
          { id: "mtq-mani", label: "mtq. de maní", items: [{ ingredient: "mtq-mani", qty: 0.16 }] },
          { id: "mtq-almendras", label: "mtq. de almendras", items: [{ ingredient: "mtq-almendras", qty: 0.16 }] },
        ],
        defaults: ["arequipe"],
      },
      supplementsGroup(),
    ],
    images: ["/images/products/vainilla-frozen.jpg", "/images/products/vainilla-frozen-2.jpg"],
  },
  {
    ...SHAKE,
    slug: "coffee-rush",
    name: "coffee rush",
    intention: "focus",
    tagline: "tu espresso de la mañana, con proteína",
    description: "Espresso con proteína de vainilla y bebida de almendras. Café y desayuno en un solo vaso.",
    menuLine: "proteína vainilla · espresso · beb. de almendras",
    base: [
      { ingredient: "espresso", qty: 1 },
      { ingredient: "bebida-almendras", qty: 2.5 },
    ],
    groups: [proteinGroup("vainilla"), supplementsGroup()],
    images: ["/images/products/coffee-rush.jpg"],
  },
  {
    ...SHAKE,
    slug: "protein-matcha",
    name: "protein matcha",
    intention: "focus",
    tagline: "matcha para una energía suave y sostenida",
    description: "Té matcha con proteína de vainilla, en la base que prefieras.",
    menuLine: "proteína vainilla · té matcha · beb. de almendras, coco o agua",
    base: [{ ingredient: "matcha", qty: 1 }],
    groups: [proteinGroup("vainilla"), liquidGroup(), supplementsGroup()],
    images: [],
    art: { liquid: "#a9b866", foam: "#dfe4c4" },
  },
  {
    ...SHAKE,
    slug: "protein-chai",
    name: "protein chai",
    intention: "cozy",
    tagline: "especias tibias de chai, sin afán",
    description: "Té chai con proteína de vainilla: canela, cardamomo y jengibre en la base que elijas.",
    menuLine: "proteína vainilla · té chai · beb. de almendras, coco o agua",
    base: [{ ingredient: "chai", qty: 1 }],
    groups: [proteinGroup("vainilla"), liquidGroup(), supplementsGroup()],
    images: [],
    art: { liquid: "#c49a72", foam: "#ead8c3" },
  },
  {
    ...SHAKE,
    slug: "protein-vainilla-chai",
    name: "protein vainilla chai",
    intention: "cozy",
    tagline: "chai con vainilla, aromático y suave",
    description: "La versión más suave del chai, con notas de vainilla y proteína.",
    menuLine: "proteína vainilla · té chai de vainilla · beb. de almendras, coco o agua",
    base: [{ ingredient: "chai-vainilla", qty: 1 }],
    groups: [proteinGroup("vainilla"), liquidGroup(), supplementsGroup()],
    images: [],
    art: { liquid: "#d8bd98", foam: "#f1e6d6" },
  },
  {
    ...SHAKE,
    slug: "blue-energy",
    name: "blue energy",
    intention: "reset",
    tagline: "tropical: gulupa, piña y espirulina",
    description: "Gulupa y piña con bebida de coco, yogurt y espirulina azul. El nuevo de la carta en Rappi.",
    menuLine: "proteína vainilla · bebida de coco · yogurt · gulupa · piña · espirulina",
    base: [
      { ingredient: "bebida-coco", qty: 2 },
      { ingredient: "yogurt-griego", qty: 0.8 },
      { ingredient: "gulupa", qty: 0.5 },
      { ingredient: "pina", qty: 0.8 },
      { ingredient: "espirulina", qty: 0.02 },
    ],
    groups: [proteinGroup("vainilla", false), supplementsGroup()],
    images: ["/images/products/blue-energy.jpg"],
    badge: "nuevo",
  },
  {
    ...BOWL,
    slug: "vainilla-greek",
    name: "vainilla greek",
    intention: "reset",
    tagline: "yogurt griego con fruta y crocante a tu gusto",
    description: "Base de yogurt griego con proteína de vainilla. Tú eliges dos frutas y dos crocantes.",
    menuLine: "proteína vainilla · base yogurt griego · + 2 toppings de fruta · + 2 toppings de frutos secos",
    base: [{ ingredient: "yogurt-griego", qty: 1.5 }],
    groups: [proteinGroup("vainilla", false), ...bowlGroups(["fresa", "kiwi"], ["granola", "almendras"]), supplementsGroup()],
    images: ["/images/products/vainilla-greek.jpg", "/images/products/vainilla-greek-2.jpg"],
  },
  {
    ...BOWL,
    slug: "choco-berries",
    name: "choco berries",
    intention: "antojo",
    tagline: "chocolate, mora y maní, con toppings a tu gusto",
    description: "Yogurt griego batido con mora, mantequilla de maní y proteína de chocolate. Dos frutas y dos crocantes encima.",
    menuLine: "proteína chocolate · base yogurt griego con mora y mtq. de maní · + 2 toppings de fruta · + 2 toppings de frutos secos",
    base: [
      { ingredient: "yogurt-griego", qty: 1.5 },
      { ingredient: "mora", qty: 0.5 },
      { ingredient: "mtq-mani", qty: 0.16 },
    ],
    groups: [proteinGroup("chocolate", false), ...bowlGroups(["fresa", "banano"], ["almendras", "nibs"]), supplementsGroup()],
    images: ["/images/products/choco-berries.jpg"],
  },
  {
    ...BOWL,
    slug: "berries-wild",
    name: "berries wild",
    intention: "glow",
    tagline: "banano, fresa, arándanos y granola",
    description: "Yogurt griego batido con banano, fresa y maní; encima banano, granola, arándanos y semillas de calabaza.",
    menuLine: "proteína vainilla · base yogurt griego con banano, fresa y mtq. de maní · banano · granola · arándanos · sem. de calabaza",
    base: [
      { ingredient: "yogurt-griego", qty: 1.5 },
      { ingredient: "banano", qty: 0.5 },
      { ingredient: "fresa", qty: 0.5 },
      { ingredient: "mtq-mani", qty: 0.16 },
      { ingredient: "banano", qty: 0.4 },
      { ingredient: "granola", qty: 0.3 },
      { ingredient: "arandanos", qty: 0.4 },
      { ingredient: "semillas-calabaza", qty: 0.1 },
    ],
    groups: [proteinGroup("vainilla", false), supplementsGroup()],
    images: ["/images/products/berries-wild.jpg", "/images/products/berries-wild-2.jpg"],
  },
  {
    ...BOWL,
    slug: "choco-crunch",
    name: "choco crunch",
    intention: "energia",
    tagline: "cacao, banano y granola crocante",
    description: "Yogurt griego con banano, maní y proteína de chocolate; encima banano, nibs de cacao, granola y más maní.",
    menuLine: "proteína chocolate · base yogurt griego, banano y mtq. de maní · banano · nibs de cacao · granola · mtq. de maní",
    base: [
      { ingredient: "yogurt-griego", qty: 1.5 },
      { ingredient: "banano", qty: 0.5 },
      { ingredient: "mtq-mani", qty: 0.16 },
      { ingredient: "banano", qty: 0.4 },
      { ingredient: "nibs-cacao", qty: 0.08 },
      { ingredient: "granola", qty: 0.3 },
      { ingredient: "mtq-mani", qty: 0.1 },
    ],
    groups: [proteinGroup("chocolate", false), supplementsGroup()],
    images: ["/images/products/choco-crunch.jpg"],
  },
  {
    category: "helados",
    slug: "cono",
    name: "cono",
    intention: "antojo",
    price: 10000,
    size: "cono",
    tagline: "el clásico, en cono de galleta",
    description: "Helado de proteína en cono de galleta. Vainilla, chocolate o mixed.",
    menuLine: "helado de proteína · cono de galleta",
    base: [{ ingredient: "cono-galleta", qty: 1 }],
    groups: [flavorGroup(0.5)],
    images: ["/images/products/cono.jpg"],
  },
  {
    category: "helados",
    slug: "blank-8-oz",
    name: "blank 8 oz",
    intention: "antojo",
    price: 20000,
    size: "8 oz",
    tagline: "helado de proteína, solo y sin toppings",
    description: "Ocho onzas de helado de proteína pwrlab, sin toppings. Súmale los que quieras.",
    menuLine: "helado de proteína 8 oz · sin toppings",
    base: [],
    groups: [flavorGroup(1), ...iceCreamToppings({ regular: 0, premium: 0, salsa: 0 }, { regular: [], premium: [], salsa: [] }), supplementsGroup({ ingredient: "iso-vainilla", qty: 1 })],
    images: ["/images/products/blank-8-oz.jpg"],
  },
  {
    category: "helados",
    slug: "standard-8-oz",
    name: "standard 8 oz",
    intention: "antojo",
    price: 28000,
    size: "8 oz",
    tagline: "1 topping regular, 1 premium y 1 salsa",
    description: "Helado de proteína de ocho onzas con un topping regular, uno premium y una salsa.",
    menuLine: "helado de proteína 8 oz · + 1 regular topping · + 1 premium topping · + 1 salsa",
    base: [],
    groups: [
      flavorGroup(1),
      ...iceCreamToppings({ regular: 1, premium: 1, salsa: 1 }, { regular: ["fresa"], premium: ["arandanos"], salsa: ["chocolate"] }),
      supplementsGroup({ ingredient: "iso-vainilla", qty: 1 }),
    ],
    images: ["/images/products/standard-8-oz.jpg"],
  },
  {
    category: "helados",
    slug: "pwr-size",
    name: "pwr size 12 oz",
    intention: "antojo",
    price: 30000,
    size: "12 oz",
    tagline: "el grande: 2 regulares, 1 premium y 1 salsa",
    description: "Doce onzas de helado de proteína con dos toppings regulares, uno premium y una salsa.",
    menuLine: "helado de proteína 12 oz · + 2 regular toppings · + 1 premium topping · + 1 salsa",
    base: [],
    groups: [
      flavorGroup(1.5),
      ...iceCreamToppings({ regular: 2, premium: 1, salsa: 1 }, { regular: ["fresa", "mani"], premium: ["galleta-pistacho"], salsa: ["arequipe"] }),
      supplementsGroup({ ingredient: "iso-vainilla", qty: 1 }),
    ],
    images: ["/images/products/pwr-size.jpg"],
  },
];

export const OFFICIAL_SLUGS = PRODUCTS.filter((product) => product.official).map((product) => product.slug);

export function getProduct(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getIntention(id: IntentionId) {
  return INTENTIONS.find((intention) => intention.id === id)!;
}

export function getCategory(id: CategoryId) {
  return CATEGORIES.find((category) => category.id === id)!;
}

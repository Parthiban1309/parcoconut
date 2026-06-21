import freshImg from "@/assets/division-fresh.jpg";
import processingImg from "@/assets/division-processing.jpg";
import coirImg from "@/assets/division-coir.jpg";
import shellImg from "@/assets/division-shell.jpg";

export type Division = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  icon: "sprout" | "factory" | "spool" | "flame";
};

export type Product = {
  slug: string;
  name: string;
  divisionId: string;
  teaser: string;
  description: string;
  applications: string[];
  specs: { label: string; value: string }[];
  packaging: string;
  useCase: ("export" | "domestic" | "industrial")[];
};

export const divisions: Division[] = [
  {
    id: "fresh",
    name: "Fresh Coconut",
    tagline: "Hand-picked, export-graded whole coconuts",
    description:
      "Tender, semi-husked and mature coconuts selected at peak quality and graded for domestic distribution and international shipping.",
    image: freshImg,
    icon: "sprout",
  },
  {
    id: "processing",
    name: "Coconut Processing",
    tagline: "Value-added coconut food ingredients",
    description:
      "Copra, cold-handled coconut oil and desiccated coconut powder produced in a hygienic, export-ready facility.",
    image: processingImg,
    icon: "factory",
  },
  {
    id: "coir",
    name: "Coir Division",
    tagline: "Sustainable coir fibre & growing media",
    description:
      "Coir fibre, twisted coir rope and compressed coco peat blocks — natural, renewable raw materials for horticulture and industry.",
    image: coirImg,
    icon: "spool",
  },
  {
    id: "shell",
    name: "Shell Division",
    tagline: "High-carbon shell & charcoal products",
    description:
      "Coconut shells, fine shell powder and clean-burning charcoal products engineered for industrial and energy applications.",
    image: shellImg,
    icon: "flame",
  },
];

export const products: Product[] = [
  // Fresh
  {
    slug: "semi-husked-coconut",
    name: "Semi Husked Coconut",
    divisionId: "fresh",
    teaser: "Partially de-husked mature coconuts for longer shelf life in transit.",
    description:
      "Mature coconuts with the outer husk partially removed to reduce weight and extend shelf life during long-haul export, while protecting the kernel.",
    applications: ["Retail & wholesale resale", "Coconut water extraction", "Kernel processing"],
    specs: [
      { label: "Grade", value: "Export A / B" },
      { label: "Average Weight", value: "450–650 g" },
      { label: "Moisture", value: "Natural" },
      { label: "Shelf Life", value: "30–45 days" },
      { label: "MOQ", value: "1 x 20ft container" },
    ],
    packaging: "Mesh bags or loose-loaded; ~12,000–15,000 nuts per 20ft container.",
    useCase: ["export", "domestic"],
  },
  {
    slug: "mature-coconut",
    name: "Mature Coconut",
    divisionId: "fresh",
    teaser: "Fully matured, high-copra-content coconuts for processing.",
    description:
      "Fully mature whole coconuts with high kernel and copra content, ideal for oil extraction, desiccated powder and culinary use.",
    applications: ["Oil extraction", "Desiccated coconut", "Culinary use"],
    specs: [
      { label: "Grade", value: "Export A" },
      { label: "Average Weight", value: "500–750 g" },
      { label: "Copra Content", value: "High" },
      { label: "Shelf Life", value: "45–60 days" },
      { label: "MOQ", value: "1 x 20ft container" },
    ],
    packaging: "Gunny / mesh bags; loaded to buyer specification.",
    useCase: ["export", "domestic", "industrial"],
  },
  {
    slug: "tender-coconut",
    name: "Tender Coconut",
    divisionId: "fresh",
    teaser: "Young green coconuts rich in natural, refreshing water.",
    description:
      "Young, green tender coconuts harvested for maximum sweet water content — supplied diamond-cut or trimmed for the fresh-drinking market.",
    applications: ["Fresh coconut water", "Hospitality & retail", "Beverage industry"],
    specs: [
      { label: "Type", value: "Green / Diamond-cut" },
      { label: "Water Volume", value: "300–500 ml" },
      { label: "Harvest", value: "6–7 months" },
      { label: "Shelf Life", value: "15–25 days" },
      { label: "MOQ", value: "1 x 20ft reefer" },
    ],
    packaging: "Reefer container, temperature-controlled; foam-net protected.",
    useCase: ["export", "domestic"],
  },
  // Processing
  {
    slug: "copra",
    name: "Copra",
    divisionId: "processing",
    teaser: "Sun & kiln-dried coconut kernel for oil milling.",
    description:
      "Dried coconut kernel (copra) with controlled moisture, milling-grade and ready for crushing into coconut oil.",
    applications: ["Coconut oil milling", "Animal feed", "Industrial use"],
    specs: [
      { label: "Type", value: "Milling / Edible" },
      { label: "Moisture", value: "≤ 6%" },
      { label: "Oil Content", value: "62–65%" },
      { label: "FFA", value: "Low" },
      { label: "MOQ", value: "5 MT" },
    ],
    packaging: "50 kg PP bags or jumbo bags; up to ~18 MT per container.",
    useCase: ["export", "industrial"],
  },
  {
    slug: "coconut-oil",
    name: "Coconut Oil",
    divisionId: "processing",
    teaser: "Pure, expeller-pressed coconut oil for food & cosmetics.",
    description:
      "Expeller-pressed coconut oil with clean aroma and consistent quality, available in bulk for food, cosmetic and industrial buyers.",
    applications: ["Food & cooking", "Cosmetics & personal care", "Soaps & industry"],
    specs: [
      { label: "Type", value: "Crude / RBD" },
      { label: "FFA", value: "≤ 0.2% (RBD)" },
      { label: "Moisture", value: "≤ 0.1%" },
      { label: "Colour", value: "Water-white (RBD)" },
      { label: "MOQ", value: "5 MT" },
    ],
    packaging: "200 kg drums, IBC totes or flexitank.",
    useCase: ["export", "domestic", "industrial"],
  },
  {
    slug: "desiccated-coconut-powder",
    name: "Desiccated Coconut Powder",
    divisionId: "processing",
    teaser: "Fine & medium grade dried coconut for bakery & confectionery.",
    description:
      "Hygienically processed desiccated coconut in fine and medium grades, low in moisture and high in fat — a staple bakery and confectionery ingredient.",
    applications: ["Bakery & confectionery", "Snacks & cereals", "Dairy & desserts"],
    specs: [
      { label: "Grade", value: "Fine / Medium" },
      { label: "Moisture", value: "≤ 3%" },
      { label: "Fat Content", value: "60–68%" },
      { label: "Shelf Life", value: "12 months" },
      { label: "MOQ", value: "3 MT" },
    ],
    packaging: "25 kg multi-wall food-grade bags with liner.",
    useCase: ["export", "domestic"],
  },
  // Coir
  {
    slug: "coir-fibre",
    name: "Coir Fibre",
    divisionId: "coir",
    teaser: "Natural coconut husk fibre for industry & horticulture.",
    description:
      "Strong, durable coir fibre extracted from coconut husk — a renewable raw material for mattresses, ropes, geotextiles and growing media.",
    applications: ["Mattress & upholstery", "Geotextiles & erosion control", "Brush & rope making"],
    specs: [
      { label: "Type", value: "Bristle / Mattress" },
      { label: "Moisture", value: "≤ 18%" },
      { label: "Impurity", value: "≤ 3%" },
      { label: "Bale Weight", value: "110–120 kg" },
      { label: "MOQ", value: "10 MT" },
    ],
    packaging: "Compressed baled fibre; container-loaded.",
    useCase: ["export", "industrial"],
  },
  {
    slug: "coir-rope",
    name: "Coir Rope",
    divisionId: "coir",
    teaser: "Hand-twisted, biodegradable coconut fibre rope.",
    description:
      "Traditionally twisted coir rope — biodegradable, weather-resistant and ideal for agriculture, packaging and eco-friendly applications.",
    applications: ["Agriculture & nurseries", "Eco packaging", "Handicrafts & décor"],
    specs: [
      { label: "Diameter", value: "3–16 mm" },
      { label: "Twist", value: "Single / Double" },
      { label: "Form", value: "Coils / Spools" },
      { label: "Biodegradable", value: "100%" },
      { label: "MOQ", value: "2 MT" },
    ],
    packaging: "Coiled bundles or wound spools, palletised.",
    useCase: ["export", "domestic"],
  },
  {
    slug: "coco-peat-blocks",
    name: "Coco Peat Blocks",
    divisionId: "coir",
    teaser: "Low-EC compressed coir pith for soil-free growing.",
    description:
      "Washed and buffered coco peat compressed into 5 kg blocks — a high-expansion, low-EC growing medium for horticulture and hydroponics.",
    applications: ["Horticulture & nurseries", "Hydroponics", "Soil conditioning"],
    specs: [
      { label: "Block Weight", value: "5 kg" },
      { label: "EC", value: "≤ 0.5 mS/cm (washed)" },
      { label: "Expansion", value: "~75 L" },
      { label: "pH", value: "5.8–6.8" },
      { label: "MOQ", value: "1 x 20ft container" },
    ],
    packaging: "5 kg blocks, ~21 MT per 20ft container.",
    useCase: ["export", "industrial"],
  },
  // Shell
  {
    slug: "coconut-shell",
    name: "Coconut Shell",
    divisionId: "shell",
    teaser: "Clean, dried coconut shells for charcoal & activated carbon.",
    description:
      "Whole and half coconut shells, cleaned and dried — the primary feedstock for charcoal and high-grade activated carbon production.",
    applications: ["Charcoal production", "Activated carbon", "Handicrafts"],
    specs: [
      { label: "Form", value: "Whole / Half cut" },
      { label: "Moisture", value: "≤ 10%" },
      { label: "Impurity", value: "Minimal" },
      { label: "Carbon", value: "High" },
      { label: "MOQ", value: "10 MT" },
    ],
    packaging: "PP jumbo bags or loose-loaded.",
    useCase: ["export", "industrial"],
  },
  {
    slug: "coconut-shell-powder",
    name: "Coconut Shell Powder",
    divisionId: "shell",
    teaser: "Fine shell powder for resins, mosquito coils & industry.",
    description:
      "Finely ground coconut shell powder used as a natural filler and extender in resins, plywood adhesives, mosquito coils and abrasives.",
    applications: ["Phenolic resins & plywood", "Mosquito coils", "Abrasives & fillers"],
    specs: [
      { label: "Mesh", value: "80 / 100 / 200" },
      { label: "Moisture", value: "≤ 8%" },
      { label: "Ash", value: "Low" },
      { label: "Colour", value: "Light brown" },
      { label: "MOQ", value: "5 MT" },
    ],
    packaging: "25–50 kg PP bags, palletised.",
    useCase: ["export", "industrial"],
  },
  {
    slug: "charcoal-products",
    name: "Charcoal Products",
    divisionId: "shell",
    teaser: "High-calorific coconut shell charcoal & briquettes.",
    description:
      "Coconut shell charcoal and briquettes with high fixed carbon and low ash — clean-burning fuel for shisha, BBQ and industrial heat.",
    applications: ["Shisha & BBQ", "Activated carbon feedstock", "Industrial fuel"],
    specs: [
      { label: "Fixed Carbon", value: "≥ 75%" },
      { label: "Ash", value: "≤ 3%" },
      { label: "Moisture", value: "≤ 8%" },
      { label: "Calorific", value: "≥ 7000 kcal/kg" },
      { label: "MOQ", value: "5 MT" },
    ],
    packaging: "Cartons or PP bags to buyer specification.",
    useCase: ["export", "industrial"],
  },
];

export const getDivision = (id: string) => divisions.find((d) => d.id === id);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsByDivision = (id: string) => products.filter((p) => p.divisionId === id);

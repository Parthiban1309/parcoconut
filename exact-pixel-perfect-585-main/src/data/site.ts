export const site = {
  name: "PAR COCO Products",
  tagline: "From Farm to Global Markets",
  origin: "Palani, Tamil Nadu, India",
  founded: 1987,
  phone: "+91 90000 00000",
  whatsapp: "919000000000",
  emails: {
    sales: "sales@parcoco.example",
    exports: "exports@parcoco.example",
    info: "info@parcoco.example",
  },
  address: "PAR COCO Products, Coconut Processing Estate, Palani, Tamil Nadu 624601, India",
  hours: "Mon–Sat, 9:00 AM – 6:00 PM IST",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
  },
};

export const whatsappLink = (msg = "Hello PAR COCO, I'd like to enquire about your coconut products.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export type Stat = { value: string; label: string; icon: string };

// NOTE: Draft figures from the blueprint — verify with client before publishing.
export const stats: Stat[] = [
  { value: "38+ Years", label: "Experience", icon: "clock" },
  { value: "250+", label: "Employees", icon: "users" },
  { value: "50,000+", label: "Instagram Community", icon: "instagram" },
  { value: "Pan India", label: "Supply Network", icon: "map-pin" },
  { value: "Export Ready", label: "Products", icon: "container" },
];

export const storyPillars = [
  {
    title: "Started in Palani",
    body: "Founded in 1987 in the coconut heartland of Palani, our journey began with a single processing yard and a commitment to honest quality.",
  },
  {
    title: "Direct Farmer Network",
    body: "We source directly from a trusted network of local coconut farmers — ensuring traceability, fair pricing and consistent raw material.",
  },
  {
    title: "Quality Control Process",
    body: "Every batch passes incoming inspection, grading and packing standards built for export-grade reliability.",
  },
  {
    title: "Manufacturing Capability",
    body: "A 250-strong team and integrated facility lets us process fresh nuts, oil, coir and shell products under one roof.",
  },
  {
    title: "Export Vision",
    body: "From Tamil Nadu to the Middle East, South-East Asia, Africa and Europe — we are building a global coconut supply brand.",
  },
];

export type Country = { name: string; flag: string; product: string };
export const exportRegions: { region: string; countries: Country[] }[] = [
  {
    region: "Middle East",
    countries: [
      { name: "United Arab Emirates", flag: "🇦🇪", product: "Tender Coconut, Charcoal" },
      { name: "Saudi Arabia", flag: "🇸🇦", product: "Coconut Oil, Charcoal" },
      { name: "Qatar", flag: "🇶🇦", product: "Fresh Coconut" },
      { name: "Kuwait", flag: "🇰🇼", product: "Desiccated Coconut" },
      { name: "Oman", flag: "🇴🇲", product: "Coir Products" },
    ],
  },
  {
    region: "South-East Asia",
    countries: [
      { name: "Malaysia", flag: "🇲🇾", product: "Copra, Coconut Oil" },
      { name: "Singapore", flag: "🇸🇬", product: "Tender Coconut" },
      { name: "Vietnam", flag: "🇻🇳", product: "Coco Peat" },
    ],
  },
  {
    region: "Europe",
    countries: [
      { name: "Netherlands", flag: "🇳🇱", product: "Coco Peat, Coir Fibre" },
      { name: "United Kingdom", flag: "🇬🇧", product: "Desiccated Coconut" },
      { name: "Germany", flag: "🇩🇪", product: "Coconut Oil" },
    ],
  },
  {
    region: "Africa",
    countries: [
      { name: "Kenya", flag: "🇰🇪", product: "Coir Rope, Fibre" },
      { name: "South Africa", flag: "🇿🇦", product: "Charcoal Products" },
      { name: "Egypt", flag: "🇪🇬", product: "Coconut Shell" },
    ],
  },
  {
    region: "Americas",
    countries: [
      { name: "United States", flag: "🇺🇸", product: "Coconut Oil, Coco Peat" },
      { name: "Canada", flag: "🇨🇦", product: "Desiccated Coconut" },
    ],
  },
];

export type Testimonial = {
  type: "dealer" | "wholesale" | "export";
  quote: string;
  name: string;
  company: string;
  location: string;
  flag?: string;
};

export const testimonials: Testimonial[] = [
  {
    type: "dealer",
    quote:
      "Consistent grading and on-time dispatch every single order. PAR COCO has been our most reliable coconut supplier for years.",
    name: "Ramesh K.",
    company: "Sri Balaji Distributors",
    location: "Madurai, India",
  },
  {
    type: "dealer",
    quote: "Their team understands the domestic market and never compromises on freshness.",
    name: "Anita V.",
    company: "Green Valley Traders",
    location: "Coimbatore, India",
  },
  {
    type: "wholesale",
    quote:
      "We move large monthly volumes of copra and oil — pricing is fair and quality stays uniform batch after batch.",
    name: "Suresh M.",
    company: "Annapurna Wholesale",
    location: "Chennai, India",
  },
  {
    type: "wholesale",
    quote: "Bulk desiccated coconut supply that our bakery clients trust. Dependable partner.",
    name: "Farhan A.",
    company: "Metro Bulk Foods",
    location: "Hyderabad, India",
  },
  {
    type: "export",
    quote:
      "Documentation was flawless and the container arrived exactly as specified. A truly export-ready manufacturer.",
    name: "Khalid R.",
    company: "Gulf Coir Imports",
    location: "Dubai, UAE",
    flag: "🇦🇪",
  },
  {
    type: "export",
    quote: "Their coco peat quality and EC levels are excellent — we re-order every season.",
    name: "Pieter D.",
    company: "Hollandia Horti BV",
    location: "Rotterdam, Netherlands",
    flag: "🇳🇱",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  date: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "choosing-coconut-oil-grade",
    title: "How to Choose the Right Coconut Oil Grade for Export",
    category: "Export Guides",
    excerpt:
      "Crude, RBD or virgin? A practical guide for international buyers comparing coconut oil grades, FFA levels and packaging options.",
    readTime: "6 min read",
    date: "2026-05-28",
  },
  {
    slug: "coco-peat-hydroponics",
    title: "Why Coco Peat Is Replacing Soil in Modern Hydroponics",
    category: "Product Deep-Dives",
    excerpt:
      "Low EC, high water retention and full renewability make buffered coco peat the growing medium of choice worldwide.",
    readTime: "5 min read",
    date: "2026-05-12",
  },
  {
    slug: "coconut-export-incoterms",
    title: "Incoterms Explained for First-Time Coconut Importers",
    category: "Export Guides",
    excerpt:
      "FOB, CIF or CFR? Understand who pays for what before you place your first coconut container order.",
    readTime: "7 min read",
    date: "2026-04-30",
  },
  {
    slug: "inside-our-factory",
    title: "Inside Our Palani Facility: From Husk to Container",
    category: "Factory Updates",
    excerpt:
      "A behind-the-scenes look at how raw coconuts move through procurement, grading, processing and dispatch.",
    readTime: "4 min read",
    date: "2026-04-15",
  },
  {
    slug: "coconut-charcoal-demand",
    title: "The Global Rise in Coconut Shell Charcoal Demand",
    category: "Industry Insights",
    excerpt:
      "Cleaner burning and renewable, coconut shell charcoal is reshaping the shisha, BBQ and activated-carbon markets.",
    readTime: "6 min read",
    date: "2026-03-29",
  },
  {
    slug: "sustainable-coir",
    title: "Coir: The Sustainable Fibre Powering Eco-Industry",
    category: "Industry Insights",
    excerpt:
      "From geotextiles to packaging, coconut coir is a renewable answer to plastic-heavy industrial materials.",
    readTime: "5 min read",
    date: "2026-03-10",
  },
];

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Products" },
  { to: "/manufacturing", label: "Manufacturing" },
  { to: "/export", label: "Export" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export const certifications = ["ISO 22000", "FSSAI", "Organic", "APEDA Registered"];

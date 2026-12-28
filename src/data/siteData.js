export const contact = {
  name: "Santosh Jadhav",
  role: "Director",
  phone: "+91 97636 32424",
  wa: "919763632424",
  email: "santoshjadhav@realstonemines.com",
  address:
    "Shri Laxmi Apartment, Second Floor, Opp. ZP, Sangli-Miraj Road, Sangli 416416",
};
export const nav = [
  ["Home", "/"],
  [
    "About Us",
    [
      ["Who We Are", "/about/who-we-are"],
      ["Our Team", "/about/our-team"],
      ["Mission & Vision", "/about/mission-vision"],
      ["Why Choose Us", "/about/why-choose-us"],
    ],
  ],
  [
    "What We Do",
    [
      ["Mining", "/mining-quarrying"],
      ["Crushing & Washing", "/crushing-screening-washing"],
      ["Ready Mix Concrete", "/ready-mix-concrete"],
      ["Our Solutions", "/solutions"],
    ],
  ],
  ["Products", "/products"],
  ["Projects", "/projects"],
  ["Safety", "/safety-sustainability"],
  ["Process", "/process"],
  ["Gallery", "/gallery"],
  ["Infrastructure & Roads", "/infrastructure-roads"],
  ["Contact", "/contact"],
];
const s = (t) => t.split("|");
export const steps = s(
  "Raw Material Inspection|Computerized Batching|Automatic Mixing|Quality Testing|Transit Mixer Dispatch|On-Time Site Delivery|Concrete Placement|Customer Satisfaction",
);
export const why = [
  [
    "Premium Raw Materials",
    "High-quality cement, graded aggregates, clean sand and treated water.",
    "aggregate",
  ],
  ["Consistent Quality", "Every batch is tested before dispatch.", "lab"],
  [
    "Fast Delivery",
    "A fleet of transit mixers supports on-time supply.",
    "mixer",
  ],
  [
    "Expert Technical Support",
    "Qualified engineers help you select the right mix.",
    "crew",
  ],
  [
    "Cost Effective",
    "Less material wastage and better construction efficiency.",
    "pour",
  ],
  [
    "Fully Automated Plant",
    "Computerized batching keeps every mix accurate.",
    "plant",
  ],
];
export const apps = s(
  "Residential Buildings|Commercial Buildings|Industrial Plants|Road Construction|Bridges|Flyovers|Hospitals|Schools|Warehouses|Factories|Government Projects|Infrastructure Development",
);
export const sectors = s(
  "Residential Projects|Commercial Buildings|Industrial Projects|Educational Institutions|Healthcare Facilities|Infrastructure Projects|Government Works",
);
export const faqs = [
  [
    "Which concrete grades do you supply?",
    "M10 to M60. Higher grades are available on request.",
  ],
  [
    "Do you offer pumping?",
    "Yes, with stationary pumps and boom pumps for high-rise casting.",
  ],
  [
    "How is quality checked?",
    "Slump, cube compression, cement, aggregate and water tests, plus mix design verification.",
  ],
  [
    "How do I order?",
    "Send the quote form or message us on WhatsApp with grade, quantity and site location.",
  ],
];
const grade = (g) => ({
  slug: g.toLowerCase(),
  name: g + " Concrete",
  img: "pour",
  text: `${g} grade ready mix concrete. Mix design is confirmed for your project before supply.`,
});
const sp = (name, text, img = "mixer") => ({
  slug: name.toLowerCase().replace(/ /g, "-"),
  name,
  text,
  img,
});
export const products = [
  ...s("M10|M15|M20|M25|M30|M35|M40|M45|M50|M60").map(grade),
  sp(
    "Pumpable Concrete",
    "Flows through pumps for high-rise and hard-to-reach pours.",
    "pump",
  ),
  sp("High Strength Concrete", "For heavily loaded structural members."),
  sp(
    "Waterproof Concrete",
    "Reduced permeability for tanks, basements and roofs.",
  ),
  sp(
    "Self Compacting Concrete",
    "Fills congested reinforcement without vibration.",
  ),
  sp("Fiber Reinforced Concrete", "Fibres help control cracking."),
  sp("Rapid Setting Concrete", "For work that needs early strength."),
  sp("Custom Mix Designs", "Designed around your specification.", "lab"),
  sp(
    "Aggregates",
    "Crushed, screened and washed graded aggregates.",
    "aggregate",
  ),
  sp("M Sand", "Manufactured sand for concrete and masonry.", "aggregate"),
];
export const projects = [
  "Residential",
  "Commercial",
  "Industrial",
  "Infrastructure",
].map((c, i) => ({
  slug: "demo-" + c.toLowerCase(),
  name: `Demo ${c} Project`,
  cat: c,
  img: "app" + [0, 1, 2, 4][i],
  isPlaceholder: true,
  text: "Sample entry. Replace with a real project name, location, grade and quantity.",
}));
const list = (t) => s(t).map((x) => [x]);
export const social = { LinkedIn: "", Facebook: "", X: "", Instagram: "" };
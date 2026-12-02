// Product data shared by the server-rendered sections and the client stage.
// Nova is a design concept: specs describe the concept, not a real shoe.

export const product = {
  name: "Nova",
  category: "Road running",
  price: "$180",
  summary:
    "A daily trainer for long, easy miles. Soft foam, a knit upper and a gentle rocker that keeps you rolling when your legs get tired.",
};

// `tint` multiplies each material's texture, so white keeps the original
// render and darker values shift the shoe toward that colour.
export const colorways = [
  {
    id: "sea-salt",
    name: "Sea Salt",
    swatch: "#d9d6cc",
    tint: { outer: "#ffffff", sole: "#ffffff", laces: "#ffffff", inner: "#ffffff" },
  },
  {
    id: "phantom",
    name: "Phantom",
    swatch: "#3b3c3a",
    tint: { outer: "#8c8d91", sole: "#a3a4a8", laces: "#76777b", inner: "#9a9ba0" },
  },
  {
    id: "solar",
    name: "Solar Orange",
    swatch: "#e9874f",
    tint: { outer: "#ffad7a", sole: "#fff0e2", laces: "#ffcfae", inner: "#ffb98f" },
  },
];

export const sizes = ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "13"];

export const quickSpecs = [
  { value: "248 g", label: "Weight, US M 9" },
  { value: "6 mm", label: "Heel-to-toe drop" },
  { value: "38 / 32", label: "Stack height, mm" },
];

export const chapters = [
  {
    id: "upper",
    index: "01",
    title: "A knit upper zoned for stretch",
    body: "The knit is tighter over the midfoot to hold you in place and opens up across the toes, where feet swell late in a run. There are no stitched overlays to rub.",
  },
  {
    id: "midsole",
    index: "02",
    title: "38 mm of foam under the heel",
    body: "A nitrogen-infused foam compresses on landing and returns quickly. A 6 mm drop and a gentle rocker move you from heel to toe without extra effort.",
    note: "Blown rubber covers only the heel and forefoot strike zones, which keeps the weight down.",
  },
  {
    id: "fit",
    index: "03",
    title: "True to size, standard width",
    body: "A padded heel collar and a gusseted tongue keep the fit steady over 30 km. If you are between sizes, go half a size up.",
  },
];

export const specs = [
  ["Weight", "248 g (US M 9)"],
  ["Heel stack", "38 mm"],
  ["Forefoot stack", "32 mm"],
  ["Drop", "6 mm"],
  ["Midsole", "Nitrogen-infused foam"],
  ["Upper", "Engineered knit"],
  ["Outsole", "Blown rubber, heel and forefoot"],
  ["Best for", "Daily training, long runs"],
];

export const faqs = [
  {
    q: "Can I buy Nova?",
    a: "Not yet. Nova is an independent design concept. Choose a colorway and size above to send a launch-update request, and you will hear first if it is produced.",
  },
  {
    q: "How does it fit?",
    a: "True to size with a standard width. Runners between sizes, or who wear thick socks, should go half a size up.",
  },
  {
    q: "Is it a racing shoe?",
    a: "No. Nova is built for daily mileage and long runs. The foam favours comfort over the stiffness you would want for racing.",
  },
];

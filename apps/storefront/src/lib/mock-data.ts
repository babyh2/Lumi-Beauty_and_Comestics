export interface Review {
  name: string;
  rating: number;
  date: string;
  text: string;
}

export const SHADE_FAMILIES = [
  { name: "Red", hex: "#C0392B" },
  { name: "Pink", hex: "#E48BA0" },
  { name: "Nude", hex: "#D9B79A" },
  { name: "Berry", hex: "#8E3B58" },
  { name: "Coral", hex: "#E9765B" },
  { name: "Brown", hex: "#8B5E3C" },
  { name: "Plum", hex: "#5C2E4A" },
  { name: "Peach", hex: "#F0A98C" },
  { name: "Black", hex: "#1B1B1B" },
  { name: "Gold", hex: "#C9A227" },
];

export const TESTIMONIALS = [
  {
    quote:
      "The shade filter is the reason I keep coming back — I found my exact foundation match in two clicks.",
    product: "True Match Fluid",
    name: "Sarah Kim",
  },
  {
    quote:
      "Asked the assistant for a matte red under $20 and it just gave me the list. No scrolling through 900 products.",
    product: "Matte Lip Whip",
    name: "Jessica Chen",
  },
  {
    quote:
      "Orders arrive in two days and the reviews on each product are actually from people who bought it.",
    product: "Lash Sensational",
    name: "Emily Park",
  },
];

export const PDP_REVIEWS: Review[] = [
  {
    name: "Jane Doe",
    rating: 5,
    date: "2 days ago",
    text: "Love this product. Long-lasting, does not dry out, and the colour is exactly what the swatch shows.",
  },
  {
    name: "Mai Nguyen",
    rating: 5,
    date: "1 week ago",
    text: "Bought a couple of shades. This is my everyday one — full coverage in a single coat.",
  },
  {
    name: "Priya S.",
    rating: 4,
    date: "3 weeks ago",
    text: "Great formula but the applicator is a little wide for precise edges. Still repurchasing.",
  },
];

export interface MockOrder {
  id: string;
  date: string;
  items: string;
  status: string;
  total: string;
  action: string;
}

export const ORDERS: MockOrder[] = [
  { id: "#12345", date: "Jan 15, 2026", items: "3 items · Mosaic Powder Blush, Biggy Bronzer…", status: "Out for delivery", total: "$72.99", action: "Track" },
  { id: "#12344", date: "Jan 10, 2026", items: "2 items · BB InstaReady Bronzer, Lippie Pencil", status: "Delivered", total: "$45.00", action: "Reorder" },
  { id: "#12343", date: "Jan 04, 2026", items: "1 item · Serum Foundation", status: "Order placed", total: "$30.00", action: "Cancel order" },
  { id: "#12330", date: "Dec 28, 2025", items: "2 items · Mosaic Powder Blush, Biggy Bronzer", status: "Preparing", total: "$21.49", action: "Cancel order" },
  { id: "#12318", date: "Dec 24, 2025", items: "1 item · Serum Foundation", status: "Returned", total: "$5.99", action: "See details" },
  { id: "#12310", date: "Dec 22, 2025", items: "4 items · Lippie Pencil, BB InstaReady…", status: "Cancelled", total: "$28.40", action: "See reason" },
];

export const ORDER_TIMELINE = [
  { label: "Order placed", time: "Jan 15, 10:00", on: true },
  { label: "Preparing", time: "Jan 15, 11:30", on: true },
  { label: "Picked up by carrier", time: "Jan 16, 08:15", on: true },
  { label: "Out for delivery", time: "Jan 16, 09:00", on: true },
  { label: "Delivered", time: "Est. Jan 20", on: false },
];

export const MY_REVIEWS = [
  { product: "Serum Foundation", stars: "★★★★★", status: "Approved", badgeBg: "#E8F4EC", badgeFg: "#3F8A63", date: "Jan 10, 2026", text: "Great product, love the colour and how long it lasts. Will buy again in two more shades." },
  { product: "Mosaic Powder Blush Paradise", stars: "★★★★☆", status: "Approved", badgeBg: "#E8F4EC", badgeFg: "#3F8A63", date: "Jan 05, 2026", text: "Good coverage but slightly darker than the swatch suggested. Still a solid everyday product." },
  { product: "Biggy Bronzer Haute Gold", stars: "★★★★★", status: "Pending", badgeBg: "#FDF1DF", badgeFg: "#9A6B12", date: "Jan 02, 2026", text: "Sharpest bronzer I have used at this price. Does not fade even on humid days." },
];

export const MY_SUGGESTIONS = [
  { name: "Pro Filt'r Soft Matte Foundation", brand: "Fenty Beauty", status: "Reviewing", badgeBg: "#E8F0FB", badgeFg: "#2F5D9E", date: "Jan 10, 2026", note: "Great coverage across a wide shade range — would love to see the full 50 shades stocked." },
  { name: "Soft Pinch Liquid Blush", brand: "Rare Beauty", status: "Approved", badgeBg: "#E8F4EC", badgeFg: "#3F8A63", date: "Dec 28, 2025", note: "Admin note: added to the catalog, thank you for the suggestion!" },
  { name: "Cloud Paint", brand: "Glossier", status: "Rejected", badgeBg: "#FBEAEE", badgeFg: "#A03A52", date: "Dec 12, 2025", note: "Admin note: not available from our distributors yet — we will revisit next quarter." },
];

export const FOOTER_COLUMNS = [
  { title: "Shop", links: ["All products", "Bestsellers", "New arrivals", "Brands"] },
  { title: "Account", links: ["Sign in", "Order history", "My reviews", "Suggest a product"] },
  { title: "Support", links: ["Contact us", "Shipping", "Returns", "FAQ"] },
];

export const NAV_ITEMS = [
  { label: "Face", href: "/products?type=foundation,blush,bronzer" },
  { label: "Lips", href: "/products?type=lipstick,lip_liner" },
  { label: "Eyes", href: "/products?type=eyeliner,mascara,eyeshadow,eyebrow" },
  { label: "Nails", href: "/products?type=nail_polish" },
  { label: "Brands", href: "/brands" },
];

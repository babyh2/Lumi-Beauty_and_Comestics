export type BadgeTone = "green" | "blue" | "amber" | "rose" | "grey";

export const TONE_STYLES: Record<BadgeTone, { bg: string; fg: string }> = {
  green: { bg: "#E8F4EC", fg: "#2F7350" },
  blue: { bg: "#E8F0FB", fg: "#2F5D9E" },
  amber: { bg: "#FDF1DF", fg: "#9A6B12" },
  rose: { bg: "#FBEAEE", fg: "#A03A52" },
  grey: { bg: "#F2EDEE", fg: "#7C6670" },
};

export const DELTA_UP_FG = "#178A4C";
export const DELTA_DOWN_FG = "#DC2626";

// ---------------------------------------------------------------------------
// Thống kê theo tháng
//
// Dashboard cho phép bấm vào từng cột trong biểu đồ để xem lại tháng đó, nên mọi
// con số trên màn hình đều phải tra được theo tháng chứ không thể để hằng số.
// Toàn bộ dữ liệu dưới đây sinh ra một lần lúc load module bằng PRNG có seed cố
// định — cùng input thì server và client ra cùng kết quả, không lệch hydration.
// ---------------------------------------------------------------------------

/** LCG nhỏ, có seed — thay cho Math.random() để kết quả ổn định giữa các lần render. */
function seeded(seed: number) {
  let s = (seed * 2654435761) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTH_SHORT = MONTH_NAMES.map((m) => m.slice(0, 3));

/** Doanh thu (nghìn USD) 12 tháng, Feb 2025 → Jan 2026. */
const MONTH_REVENUE_K = [22, 26, 31, 29, 35, 38, 34, 41, 45, 43, 48, 52];

const PRODUCT_POOL = [
  { name: "Matte Lip Whip", price: 15.99, weight: 1.0 },
  { name: "True Match Fluid", price: 12.99, weight: 0.92 },
  { name: "Lash Sensational", price: 9.99, weight: 0.86 },
  { name: "Cloud Paint Blush", price: 20.0, weight: 0.71 },
  { name: "Epic Ink Liner", price: 8.5, weight: 0.68 },
  { name: "Velvet Teddy Lipstick", price: 19.0, weight: 0.6 },
  { name: "Dew Drop Serum", price: 34.0, weight: 0.52 },
  { name: "Hydro Boost Primer", price: 24.5, weight: 0.45 },
];

const CUSTOMER_POOL = [
  "John Doe", "Jane Cooper", "Mai Tran", "Emily Park", "Sara Kim",
  "Luna Martinez", "Zoe Wang", "Bob Nguyen", "Nina Patel",
];

const emailOf = (name: string) => `${name.split(" ")[0].toLowerCase()}@mail.com`;
const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

export interface MonthSeller {
  name: string;
  sales: number;
  revenue: string;
  /** Số tháng (trong 12 tháng) sản phẩm này lọt top 4 — để thấy hàng bán chạy bền. */
  monthsInTop: number;
}

export interface MonthCustomer {
  name: string;
  orders: number;
  spend: string;
}

export interface MonthPoint {
  key: string;          // "2026-01"
  short: string;        // "Jan"
  label: string;        // "January 2026"
  revenue: number;      // USD
  orders: number;
  newCustomers: number;
  outOfStock: number;
  topCustomers: MonthCustomer[];
  bestSellers: MonthSeller[];
}

function buildMonths(): MonthPoint[] {
  // Vòng 1: tính doanh số từng sản phẩm mỗi tháng để biết ai lọt top 4 bao nhiêu lần.
  const unitsByMonth = MONTH_REVENUE_K.map((k, i) => {
    const rand = seeded(i + 1);
    return PRODUCT_POOL.map((p) => ({
      ...p,
      units: Math.max(12, Math.round(p.weight * k * 2.9 * (0.68 + rand() * 0.72))),
    })).sort((a, b) => b.units - a.units);
  });

  const topCount = new Map<string, number>();
  for (const month of unitsByMonth) {
    for (const p of month.slice(0, 4)) {
      topCount.set(p.name, (topCount.get(p.name) ?? 0) + 1);
    }
  }

  // Vòng 2: dựng bản ghi đầy đủ của từng tháng.
  return MONTH_REVENUE_K.map((k, i) => {
    const rand = seeded(500 + i);
    const monthIndex = (1 + i) % 12;            // bắt đầu từ tháng 2 (February)
    const year = 2025 + Math.floor((1 + i) / 12);

    const customers = CUSTOMER_POOL.map((name) => {
      const orders = 3 + Math.round(rand() * 10);
      return { name, orders, spend: money(orders * (34 + rand() * 28)) };
    })
      .sort((a, b) => b.orders - a.orders)
      .slice(0, 5);

    const bestSellers: MonthSeller[] = unitsByMonth[i].slice(0, 4).map((p) => ({
      name: p.name,
      sales: p.units,
      revenue: money(p.units * p.price),
      monthsInTop: topCount.get(p.name) ?? 0,
    }));

    return {
      key: `${year}-${String(monthIndex + 1).padStart(2, "0")}`,
      short: MONTH_SHORT[monthIndex],
      label: `${MONTH_NAMES[monthIndex]} ${year}`,
      revenue: k * 1000 + Math.round(rand() * 980),
      orders: Math.round((k * 1000) / 213 + rand() * 12),
      newCustomers: 58 + Math.round(rand() * 52),
      outOfStock: 4 + Math.round(rand() * 16),
      topCustomers: customers,
      bestSellers,
    };
  });
}

export const MONTHS = buildMonths();
export const CURRENT_MONTH = MONTHS[MONTHS.length - 1];

export function getMonth(key: string): MonthPoint {
  return MONTHS.find((m) => m.key === key) ?? CURRENT_MONTH;
}

export interface KpiCard {
  label: string;
  value: string;
  delta: string;
  deltaFg: string;
  bar: string;
}

/** Phần trăm thay đổi so với tháng liền trước; tháng đầu chuỗi thì không có gì để so. */
function pctDelta(current: number, prev: number | undefined) {
  if (prev == null) return { text: "no prior month", up: true };
  const pct = ((current - prev) / prev) * 100;
  return { text: `${pct >= 0 ? "+" : "−"}${Math.abs(pct).toFixed(1)}%`, up: pct >= 0 };
}

function countDelta(current: number, prev: number | undefined, unit: string) {
  if (prev == null) return { text: "no prior month", up: true };
  const diff = current - prev;
  return { text: `${diff >= 0 ? "+" : "−"}${Math.abs(diff)} ${unit}`, up: diff >= 0 };
}

/** 4 thẻ KPI của đúng tháng được chọn, delta luôn so với tháng liền trước nó. */
export function monthKpis(key: string): KpiCard[] {
  const i = MONTHS.findIndex((m) => m.key === key);
  const m = MONTHS[i] ?? CURRENT_MONTH;
  const prev = i > 0 ? MONTHS[i - 1] : undefined;
  const isCurrent = i === MONTHS.length - 1;

  const maxRevenue = Math.max(...MONTHS.map((x) => x.revenue));
  const maxOrders = Math.max(...MONTHS.map((x) => x.orders));
  const maxNew = Math.max(...MONTHS.map((x) => x.newCustomers));
  const maxOos = Math.max(...MONTHS.map((x) => x.outOfStock));
  const pct = (v: number, max: number) => `${Math.round((v / max) * 100)}%`;

  const revenue = pctDelta(m.revenue, prev?.revenue);
  const orders = pctDelta(m.orders, prev?.orders);
  const newCustomers = countDelta(m.newCustomers, prev?.newCustomers, "new");
  // Hết hàng thì tăng là xấu — đảo màu so với 3 thẻ kia.
  const oos = countDelta(m.outOfStock, prev?.outOfStock, "vs prev month");

  return [
    {
      label: isCurrent ? "Revenue this month" : `Revenue · ${m.short} ${m.label.slice(-4)}`,
      value: money(m.revenue),
      delta: revenue.text,
      deltaFg: revenue.up ? DELTA_UP_FG : DELTA_DOWN_FG,
      bar: pct(m.revenue, maxRevenue),
    },
    {
      label: "Orders",
      value: m.orders.toLocaleString("en-US"),
      delta: orders.text,
      deltaFg: orders.up ? DELTA_UP_FG : DELTA_DOWN_FG,
      bar: pct(m.orders, maxOrders),
    },
    {
      label: "New customers",
      value: `+${m.newCustomers}`,
      delta: newCustomers.text,
      deltaFg: newCustomers.up ? DELTA_UP_FG : DELTA_DOWN_FG,
      bar: pct(m.newCustomers, maxNew),
    },
    {
      label: "Out of stock",
      value: String(m.outOfStock),
      delta: oos.text,
      deltaFg: oos.up ? DELTA_DOWN_FG : DELTA_UP_FG,
      bar: pct(m.outOfStock, maxOos),
    },
  ];
}

export type RevenueRange = "30D" | "90D" | "6M" | "1Y";
export const RANGE_MONTHS: Record<RevenueRange, number> = { "30D": 1, "90D": 3, "6M": 6, "1Y": 12 };

export interface RevenueBar {
  key: string;
  label: string;
  monthLabel: string;
  value: string;
  heightPct: number;
  isSelected: boolean;
}

/** Các cột của biểu đồ trong khoảng `range`, cột `selectedKey` được đánh dấu. */
export function revenueSeries(range: RevenueRange, selectedKey: string): RevenueBar[] {
  const months = MONTHS.slice(-RANGE_MONTHS[range]);
  const max = Math.max(...months.map((m) => m.revenue));
  return months.map((m) => ({
    key: m.key,
    label: m.short,
    monthLabel: m.label,
    value: `$${Math.floor(m.revenue / 1000)}K`,
    heightPct: Math.round((m.revenue / max) * 100),
    isSelected: m.key === selectedKey,
  }));
}

/**
 * Tháng đang chọn có nằm trong khoảng `range` không. Mọi range đều là phần đuôi
 * của MONTHS nên tháng hiện tại luôn nằm trong — đổi range mà lọt ra ngoài thì
 * cứ nhảy về CURRENT_MONTH.
 */
export function monthInRange(key: string, range: RevenueRange) {
  return MONTHS.slice(-RANGE_MONTHS[range]).some((m) => m.key === key);
}

// Trang Statistics (Task 4.6) vẫn dùng dạng cũ — dựng lại từ MONTHS để chỉ có
// một nguồn dữ liệu duy nhất, giá trị xuất ra không đổi.
function revenueBars(months: number) {
  const slice = MONTHS.slice(-months);
  const max = Math.max(...slice.map((m) => m.revenue));
  return slice.map((m, i) => ({
    label: m.short,
    value: `$${Math.floor(m.revenue / 1000)}K`,
    heightPct: Math.round((m.revenue / max) * 100),
    isLast: i === slice.length - 1,
  }));
}

export const REVENUE_BARS = revenueBars(12);

export const REVENUE_BARS_BY_RANGE: Record<RevenueRange, typeof REVENUE_BARS> = {
  "30D": revenueBars(1),
  "90D": revenueBars(3),
  "6M": revenueBars(6),
  "1Y": revenueBars(12),
};

export const KPIS = monthKpis(CURRENT_MONTH.key);

export interface AdminOrder {
  id: string;
  customer: string;
  email: string;
  date: string;
  payment: string;
  payTone: BadgeTone;
  status: string;
  statusTone: BadgeTone;
  total: string;
}

export const ALL_ORDERS: AdminOrder[] = [
  { id: "#12345", customer: "John Doe", email: "john@mail.com", date: "Jan 15, 2026", payment: "Captured", payTone: "green", status: "Pending", statusTone: "amber", total: "$72.99" },
  { id: "#12344", customer: "Jane Cooper", email: "jane@mail.com", date: "Jan 14, 2026", payment: "Captured", payTone: "green", status: "Shipped", statusTone: "blue", total: "$45.00" },
  { id: "#12343", customer: "Bob Nguyen", email: "bob@mail.com", date: "Jan 13, 2026", payment: "Refunded", payTone: "rose", status: "Rejected", statusTone: "rose", total: "$30.00" },
  { id: "#12342", customer: "Mai Tran", email: "mai@mail.com", date: "Jan 13, 2026", payment: "Captured", payTone: "green", status: "Delivered", statusTone: "green", total: "$118.40" },
  { id: "#12341", customer: "Emily Park", email: "emily@mail.com", date: "Jan 12, 2026", payment: "Captured", payTone: "green", status: "Confirmed", statusTone: "blue", total: "$26.50" },
  { id: "#12340", customer: "Sara Kim", email: "sara@mail.com", date: "Jan 12, 2026", payment: "Pending", payTone: "amber", status: "Pending", statusTone: "amber", total: "$64.20" },
  { id: "#12339", customer: "Luna Martinez", email: "luna@mail.com", date: "Jan 11, 2026", payment: "Captured", payTone: "green", status: "Delivered", statusTone: "green", total: "$39.90" },
  { id: "#12338", customer: "Zoe Wang", email: "zoe@mail.com", date: "Jan 10, 2026", payment: "Captured", payTone: "green", status: "Shipped", statusTone: "blue", total: "$51.75" },
];

export const ORDER_TABS = ["All", "Pending", "Confirmed", "Shipped", "Delivered", "Rejected"];

/**
 * Đơn hàng của các tháng đã qua. Tháng cũ thì mọi đơn đều đã chốt (Delivered /
 * Rejected) — nên số badge "đang chờ xác nhận" ở Sidebar và trang Orders vẫn chỉ
 * đếm đơn của tháng hiện tại, không bị lịch sử làm phồng lên.
 */
function buildMonthOrders(monthIndex: number, month: MonthPoint): AdminOrder[] {
  const rand = seeded(900 + monthIndex);
  const base = 11800 + monthIndex * 40;
  const [year, mm] = month.key.split("-");

  return Array.from({ length: 6 }, (_, n) => {
    const customer = CUSTOMER_POOL[Math.floor(rand() * CUSTOMER_POOL.length)];
    const rejected = n === 4;
    const day = 3 + n * 4;
    return {
      id: `#${base + (5 - n)}`,
      customer,
      email: emailOf(customer),
      date: `${MONTH_SHORT[Number(mm) - 1]} ${day}, ${year}`,
      payment: rejected ? "Refunded" : "Captured",
      payTone: (rejected ? "rose" : "green") as BadgeTone,
      status: rejected ? "Rejected" : "Delivered",
      statusTone: (rejected ? "rose" : "green") as BadgeTone,
      total: `$${(18 + rand() * 130).toFixed(2)}`,
    };
  });
}

/** Đơn hàng tra theo tháng. Tháng hiện tại dùng thẳng ALL_ORDERS (hàng đợi đang chạy). */
export const MONTH_ORDERS: Record<string, AdminOrder[]> = Object.fromEntries(
  MONTHS.map((m, i) => [m.key, i === MONTHS.length - 1 ? ALL_ORDERS : buildMonthOrders(i, m)])
);

/**
 * Toàn bộ đơn của 12 tháng. Trang chi tiết đơn tra ở đây để nút View trên
 * dashboard vẫn mở được đơn của tháng cũ; trang danh sách Orders thì vẫn chỉ
 * hiển thị ALL_ORDERS vì nó là hàng đợi cần xử lý, không phải sổ lịch sử.
 */
export const ORDER_HISTORY: AdminOrder[] = MONTHS.flatMap((m) => MONTH_ORDERS[m.key]);

export const ORDER_ITEMS = [
  { name: "Matte Lip Whip", brand: "Colourpop", shade: "Trap", qty: 2, total: "$31.98" },
  { name: "True Match Fluid", brand: "L'Oréal", shade: "N4 Buff Beige", qty: 1, total: "$12.99" },
  { name: "Lash Sensational", brand: "Maybelline", shade: "Blackest Black", qty: 1, total: "$9.99" },
];

export const STATUS_OPTIONS = [
  { label: "Confirm order — start preparing", active: true },
  { label: "Mark picked up by carrier", active: false },
  { label: "Mark out for delivery", active: false },
  { label: "Mark delivered", active: false },
  { label: "Cancel order", active: false, danger: true },
  { label: "Mark returned", active: false, danger: true },
];

export const STATUS_HISTORY = [
  { label: "Order placed", meta: "Jan 15, 10:00 · customer" },
  { label: "Payment method selected — COD", meta: "Jan 15, 10:00 · system" },
  { label: "Preparing — confirmed by admin", meta: "Jan 15, 10:01 · Lorrayne M." },
  { label: "Awaiting carrier pickup", meta: "Jan 15, 10:01 · system" },
];

export const PENDING_ACTIONS = [
  { count: ALL_ORDERS.filter((o) => o.status === "Pending").length, label: "orders awaiting confirmation", href: "/orders" },
  { count: 12, label: "reviews awaiting moderation", href: "/reviews" },
  { count: 3, label: "product suggestions to review", href: "/suggestions" },
];

// Hai bảng này giờ đổi theo tháng đang chọn trên dashboard — bản export ở đây là
// của tháng hiện tại, giữ lại cho chỗ nào cần số "mặc định".
export const TOP_CUSTOMERS = CURRENT_MONTH.topCustomers;
export const BEST_SELLERS = CURRENT_MONTH.bestSellers;

export interface AdminCustomer {
  name: string;
  initials: string;
  email: string;
  orders: number;
  spend: string;
  status: "Active" | "Inactive" | "Unverified";
  tone: BadgeTone;
  action: string;
}

export const CUSTOMERS: AdminCustomer[] = [
  { name: "John Doe", initials: "JD", email: "john@mail.com", orders: 12, spend: "$567", status: "Active", tone: "green", action: "Deactivate" },
  { name: "Jane Cooper", initials: "JC", email: "jane@mail.com", orders: 10, spend: "$450", status: "Active", tone: "green", action: "Deactivate" },
  { name: "Mai Tran", initials: "MT", email: "mai@mail.com", orders: 9, spend: "$412", status: "Active", tone: "green", action: "Deactivate" },
  { name: "Bob Nguyen", initials: "BN", email: "bob@mail.com", orders: 0, spend: "$0", status: "Inactive", tone: "grey", action: "Activate" },
  { name: "Emily Park", initials: "EP", email: "emily@mail.com", orders: 7, spend: "$338", status: "Active", tone: "green", action: "Deactivate" },
  { name: "Sara Kim", initials: "SK", email: "sara@mail.com", orders: 6, spend: "$290", status: "Active", tone: "green", action: "Deactivate" },
  { name: "Zoe Wang", initials: "ZW", email: "zoe@mail.com", orders: 2, spend: "$88", status: "Unverified", tone: "amber", action: "Resend email" },
];

export const REVIEW_TABS = ["Pending", "Approved", "Rejected", "All"];

export interface ModReview {
  product: string;
  stars: string;
  status: "Pending" | "Approved" | "Rejected";
  tone: BadgeTone;
  author: string;
  date: string;
  text: string;
}

export const MOD_REVIEWS: ModReview[] = [
  { product: "Matte Lip Whip", stars: "★★★★★", status: "Pending", tone: "amber", author: "John Doe", date: "Jan 15, 2026", text: "Great product! Love the colour and the quality — it stays on through lunch and does not feel drying at all." },
  { product: "True Match Fluid", stars: "★★★★☆", status: "Pending", tone: "amber", author: "Mai Tran", date: "Jan 14, 2026", text: "Good coverage, slightly darker than the swatch. Would recommend going one shade lighter than you think." },
  { product: "Epic Ink Liner", stars: "★★★★★", status: "Approved", tone: "green", author: "Zoe Wang", date: "Jan 12, 2026", text: "Sharpest liner I have used at this price. No smudging even on humid days." },
  { product: "Baked Bronzer", stars: "★☆☆☆☆", status: "Rejected", tone: "rose", author: "anon_9931", date: "Jan 11, 2026", text: "Contains an external promotional link — flagged automatically as spam." },
];

export const SUGGESTION_TABS = ["Pending", "Reviewing", "Approved", "Rejected"];

export interface Suggestion {
  name: string;
  brand: string;
  by: string;
  status: "Pending" | "Reviewing" | "Approved" | "Rejected";
  tone: BadgeTone;
  note: string;
}

export const SUGGESTIONS: Suggestion[] = [
  { name: "Pro Filt'r Soft Matte Foundation", brand: "Fenty Beauty", by: "Jane Cooper", status: "Pending", tone: "amber", note: "Great coverage for all skin tones — the 50-shade range would fill the gap in our deep shades." },
  { name: "Soft Pinch Liquid Blush", brand: "Rare Beauty", by: "Mai Tran", status: "Reviewing", tone: "blue", note: "Most-requested blush on social right now. Distributor confirmed stock for Q2." },
  { name: "Cloud Paint", brand: "Glossier", by: "Emily Park", status: "Pending", tone: "amber", note: "Cream blush, six shades. Customers keep asking in the chatbot." },
  { name: "Airwrap Styler", brand: "Dyson", by: "anon_2211", status: "Rejected", tone: "rose", note: "Out of category — we only sell makeup, not styling tools." },
];

export interface ConversationMsg {
  who: "bot" | "user";
  text: string;
}

export interface Conversation {
  id: number;
  name: string;
  last: string;
  time: string;
  unread: number;
  msgs: ConversationMsg[];
}

export const CONVERSATIONS: Conversation[] = [
  {
    id: 0,
    name: "John Doe",
    last: "Tìm son môi đỏ dưới 20 đô",
    time: "2m",
    unread: 2,
    msgs: [
      { who: "bot", text: "Hi! Tell me what you are looking for — a shade, a brand, a budget." },
      { who: "user", text: "Tìm son môi đỏ dưới 20 đô" },
      { who: "bot", text: "Mình tìm thấy 25 sản phẩm lipstick màu đỏ dưới $20. Gợi ý: Matte Lip Whip, Super Stay Ink." },
      { who: "user", text: "Cho mình hỏi thêm — shop có ship nhanh không?" },
    ],
  },
  {
    id: 1,
    name: "Mai Tran",
    last: "Sản phẩm này có ship về Cần Thơ không?",
    time: "18m",
    unread: 0,
    msgs: [
      { who: "user", text: "Sản phẩm này có ship về Cần Thơ không?" },
      { who: "bot", text: "Có, giao hàng toàn quốc trong 3–5 ngày." },
    ],
  },
  {
    id: 2,
    name: "Emily Park",
    last: "Phấn nền cho da dầu thì nên chọn cái nào?",
    time: "1h",
    unread: 1,
    msgs: [
      { who: "user", text: "Phấn nền cho da dầu thì nên chọn cái nào?" },
      { who: "bot", text: "True Match Fluid có bản kiềm dầu, bạn xem thử nhé." },
    ],
  },
  {
    id: 3,
    name: "Zoe Wang",
    last: "Cảm ơn shop nhiều!",
    time: "3h",
    unread: 0,
    msgs: [{ who: "user", text: "Cảm ơn shop nhiều!" }],
  },
];

export const STAT_CARDS = [
  { label: "Revenue", value: "$45,678", delta: "+11.0% vs last month", deltaFg: DELTA_UP_FG },
  { label: "Orders", value: "245", delta: "+6.4% vs last month", deltaFg: DELTA_UP_FG },
  { label: "Avg. order value", value: "$186.44", delta: "+2.1%", deltaFg: DELTA_UP_FG },
  { label: "Refund rate", value: "1.8%", delta: "−0.4%", deltaFg: DELTA_DOWN_FG },
];

export const TYPE_SHARE = [
  { name: "Lipstick", value: "$12,480", pct: 86 },
  { name: "Foundation", value: "$9,910", pct: 68 },
  { name: "Eyeshadow", value: "$7,240", pct: 50 },
  { name: "Mascara", value: "$5,820", pct: 40 },
  { name: "Nail polish", value: "$4,110", pct: 28 },
  { name: "Blush", value: "$3,020", pct: 21 },
];

export const BEST_TABLE = [
  { rank: 1, name: "Matte Lip Whip", brand: "Colourpop", units: 150, revenue: "$2,398", returns: "2%" },
  { rank: 2, name: "True Match Fluid", brand: "L'Oréal", units: 132, revenue: "$1,715", returns: "4%" },
  { rank: 3, name: "Lash Sensational", brand: "Maybelline", units: 121, revenue: "$1,209", returns: "1%" },
  { rank: 4, name: "Epic Ink Liner", brand: "NYX", units: 98, revenue: "$833", returns: "3%" },
  { rank: 5, name: "Color Icon Palette", brand: "Wet n Wild", units: 86, revenue: "$515", returns: "5%" },
];

export const ACTIVITY_LOGS = [
  { time: "Jan 15, 11:42", action: "order.update", detail: "Order #12344 → shipped", admin: "Lorrayne M." },
  { time: "Jan 15, 11:10", action: "product.create", detail: "Naturel Nail Lacquer (Zoya)", admin: "Lorrayne M." },
  { time: "Jan 15, 10:36", action: "review.approve", detail: "Review #8821 on Epic Ink Liner", admin: "Dat P." },
  { time: "Jan 15, 09:58", action: "customer.deactivate", detail: "bob@mail.com — spam orders", admin: "Dat P." },
  { time: "Jan 14, 17:22", action: "suggestion.reject", detail: "Dyson Airwrap — out of category", admin: "Lorrayne M." },
  { time: "Jan 14, 16:04", action: "product.update", detail: "Lash Sensational → inactive (0 stock)", admin: "Lorrayne M." },
  { time: "Jan 14, 14:31", action: "order.reject", detail: "Order #12343 — shade unavailable", admin: "Dat P." },
  { time: "Jan 14, 09:12", action: "settings.update", detail: "Free shipping threshold $40 → $50", admin: "Lorrayne M." },
];

export const NOTIFICATION_TOGGLES = [
  { label: "Order confirmation email", note: "Sent to the customer when an order is placed", on: true },
  { label: "Order status update email", note: "Sent on confirm, ship, deliver and reject", on: true },
  { label: "Monthly revenue report", note: "Emailed to all admins on the 1st", on: true },
  { label: "Auto-approve 4★ and 5★ reviews", note: "Lower ratings still need moderation", on: false },
  { label: "Low stock alerts", note: "Notify when a shade drops below 10 units", on: true },
];

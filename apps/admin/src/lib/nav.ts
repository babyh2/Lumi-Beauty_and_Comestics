export interface NavItem {
  label: string;
  href: string;
  /** Route prefixes that should also highlight this item (detail/sub-pages). */
  match: string[];
  countKey?: "inventory" | "orders" | "reviews" | "suggestions" | "conversations";
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/", match: ["/"] },
  { label: "Products", href: "/products", match: ["/products"] },
  { label: "Categories", href: "/categories", match: ["/categories"] },
  { label: "Inventory", href: "/inventory", match: ["/inventory"], countKey: "inventory" },
  { label: "Orders", href: "/orders", match: ["/orders"], countKey: "orders" },
  { label: "Customers", href: "/customers", match: ["/customers"] },
  { label: "Reviews", href: "/reviews", match: ["/reviews"], countKey: "reviews" },
  { label: "Suggestions", href: "/suggestions", match: ["/suggestions"], countKey: "suggestions" },
  { label: "Conversations", href: "/conversations", match: ["/conversations"], countKey: "conversations" },
  { label: "Statistics", href: "/stats", match: ["/stats"] },
  { label: "Activity log", href: "/logs", match: ["/logs"] },
  { label: "Settings", href: "/settings", match: ["/settings"] },
];

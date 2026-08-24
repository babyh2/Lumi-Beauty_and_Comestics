import type { StorefrontOrder } from "@lumi/shared";
import { formatPrice } from "@/lib/format";

export interface OrderListItem {
  id: string;
  orderId: string;
  date: string;
  items: string;
  status: string;
  total: string;
  action: string;
}

const displayStatus = (order: StorefrontOrder): string => {
  if (order.status === "canceled") return "Cancelled";
  if (order.fulfillment_status === "fulfilled") return "Delivered";
  return "Order placed";
};

const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

export function toDisplayOrder(order: StorefrontOrder): OrderListItem {
  const quantity = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const names = order.items.map((item) => item.title).join(", ");
  const items = `${quantity} item${quantity === 1 ? "" : "s"}${names ? ` · ${names}` : ""}`;

  return {
    id: `#${order.display_id}`,
    orderId: order.id,
    date: formatDate(order.created_at),
    items: items.length > 58 ? `${items.slice(0, 57)}…` : items,
    status: displayStatus(order),
    total: formatPrice(order.total / 100),
    action: "View details",
  };
}

export { displayStatus };

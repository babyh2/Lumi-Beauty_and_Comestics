import Badge from "@/components/common/Badge";

const STATUS_COLORS: Record<string, { bg: string; fg: string }> = {
  "Out for delivery": { bg: "#E8F0FB", fg: "#2F5D9E" },
  Delivered: { bg: "#E8F4EC", fg: "#3F8A63" },
  "Order placed": { bg: "#FDF1DF", fg: "#9A6B12" },
  Preparing: { bg: "#FDF1DF", fg: "#9A6B12" },
  Returned: { bg: "#F2EDEE", fg: "#7C6670" },
  Cancelled: { bg: "#FBEAEE", fg: "#A03A52" },
};

export default function OrderStatusBadge({ status }: { status: string }) {
  const colors = STATUS_COLORS[status] ?? { bg: "#F2EDEE", fg: "#7C6670" };
  return (
    <Badge bg={colors.bg} color={colors.fg}>
      {status}
    </Badge>
  );
}

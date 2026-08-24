"use client";

import Button from "@/components/common/Button";
import { useCartAction } from "@/hooks/useCartAction";

export default function AddToCartButton({
  productId,
  brand,
  name,
  price,
  shade,
  hex,
  image,
  qty = 1,
  label = "Add to cart",
  variant = "primary",
  fullWidth = false,
  navigateTo,
  buyNow = false,
  stopPropagation = false,
  className,
  icon,
}: {
  productId: string;
  brand: string;
  name: string;
  price: number;
  shade: string;
  hex: string;
  image?: string;
  qty?: number;
  label?: string;
  variant?: "primary" | "tint";
  fullWidth?: boolean;
  navigateTo?: string;
  /** "Buy now": check out only this product, ignoring whatever else is in the cart. */
  buyNow?: boolean;
  stopPropagation?: boolean;
  className?: string;
  icon?: React.ReactNode;
}) {
  const cartAction = useCartAction();

  const handleClick = (e: React.MouseEvent) => {
    if (stopPropagation) e.stopPropagation();
    cartAction({ productId, brand, name, shade, hex, price, image }, qty, { buyNow, navigateTo });
  };

  return (
    <Button variant={variant} fullWidth={fullWidth} onClick={handleClick} className={className}>
      {icon}
      {label}
    </Button>
  );
}

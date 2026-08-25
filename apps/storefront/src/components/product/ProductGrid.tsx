import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";

const COLS: Record<number, string> = {
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-3 lg:grid-cols-4",
};

export default function ProductGrid({
  products,
  columns = 4,
  showRating = true,
  showWishlist = false,
  showQuickAdd = false,
}: {
  products: Product[];
  columns?: 3 | 4;
  showRating?: boolean;
  showWishlist?: boolean;
  showQuickAdd?: boolean;
}) {
  return (
    <div className={`grid grid-cols-2 gap-3.5 sm:gap-6 ${COLS[columns]}`}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} showRating={showRating} showWishlist={showWishlist} showQuickAdd={showQuickAdd} />
      ))}
    </div>
  );
}

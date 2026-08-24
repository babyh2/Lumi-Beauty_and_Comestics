import type { Product } from "@/types/product";
import ProductGrid from "./ProductGrid";

export default function RelatedProducts({ products, title = "You may also like" }: { products: Product[]; title?: string }) {
  if (products.length === 0) return null;
  return (
    <div className="mt-[70px]">
      <h2 className="mb-6 text-[28px] font-extrabold tracking-[-0.02em] text-[#1A1013]">{title}</h2>
      <ProductGrid products={products} showRating={false} />
    </div>
  );
}

import { useRouter } from "next/navigation";
import ProductImage from "@/components/product/ProductImage";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";

export default function ChatProductCard({ product }: { product: Product }) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/products/${product.id}`)}
      className="flex cursor-pointer items-center gap-3 rounded-[13px] border border-[#F2E4E7] bg-white p-2.5 hover:border-[#E85D93]"
    >
      <div className="h-[46px] w-[46px] flex-none overflow-hidden rounded-[9px] bg-white">
        <ProductImage src={product.image} alt={product.name} className="h-full w-full" />
      </div>
      <span className="flex-1">
        <span className="block text-[13px] font-bold text-[#1A1013]">{product.name}</span>
        <span className="block text-xs font-medium text-[#7C6670]">
          {product.brand}
          {product.rating != null ? ` · ★ ${product.rating}` : ""}
        </span>
      </span>
      <span className="text-sm font-extrabold text-[#1A1013]">{formatPrice(product.price)}</span>
    </div>
  );
}

import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import ProductForm from "@/components/products/ProductForm";
import { getProduct } from "@lumi/shared";

export default function EditProductPage({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);
  if (!product) notFound();

  return (
    <PageShell title="Edit product" subtitle={`${product.brand} · ${product.name}`}>
      <ProductForm product={product} />
    </PageShell>
  );
}

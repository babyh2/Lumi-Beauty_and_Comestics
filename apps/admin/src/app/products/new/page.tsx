import PageShell from "@/components/layout/PageShell";
import ProductForm from "@/components/products/ProductForm";

export default function NewProductPage() {
  return (
    <PageShell title="Add product" subtitle="Create a new product">
      <ProductForm />
    </PageShell>
  );
}

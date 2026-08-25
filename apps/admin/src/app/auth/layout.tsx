import { AuthLayout } from "@lumi/shared";

export default function AdminAuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthLayout
      fullHeight
      panelTitle="Lumi Admin"
      panelSubtitle="Manage products, orders and customers in one place."
    >
      {children}
    </AuthLayout>
  );
}

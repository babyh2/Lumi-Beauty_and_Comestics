<<<<<<< HEAD
export default function StorefrontAuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-72px)] items-center justify-center bg-[#F9F5F6] py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-10 shadow-lg">
        {children}
      </div>
    </div>
  );
}
=======
"use client";

import { usePathname } from "next/navigation";
import PageBack from "@/components/layout/PageBack";
import StepIndicator from "@/components/checkout/StepIndicator";
import OrderSummary from "@/components/checkout/OrderSummary";
import { useCartStore, computeTotals, checkoutItems } from "@/store/cartStore";
import { useHydrated } from "@/hooks/useHydrated";

const STEPS = [
  { key: "shipping", n: "1", name: "Delivery & payment" },
  { key: "confirmation", n: "2", name: "Confirmation" },
];

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const current = STEPS.findIndex((s) => pathname.includes(s.key));
  const curIdx = current === -1 ? 0 : current;

  const hydrated = useHydrated();
  const allItems = useCartStore((s) => s.items);
  const checkoutSelection = useCartStore((s) => s.checkoutSelection);
  const lastOrder = useCartStore((s) => s.lastOrder);
  const isConfirmation = STEPS[curIdx].key === "confirmation";

  // Must use the same subset as the shipping step, otherwise the summary lists
  // the whole cart while the Place order button charges for a "Buy now" line.
  const liveItems = checkoutItems(allItems, checkoutSelection);
  const items = isConfirmation && lastOrder ? lastOrder.items : liveItems;
  const totals =
    isConfirmation && lastOrder
      ? { subtotal: lastOrder.subtotal, shipping: lastOrder.shipping, tax: lastOrder.tax, total: lastOrder.total }
      : computeTotals(liveItems);

  return (
    <div className="bg-white px-6 pb-14 pt-6 sm:px-10 sm:pb-[90px] sm:pt-9">
      <div className="mx-auto max-w-[1080px]">
        {/* No way back off the confirmation screen — the order is already placed.
            From md the link inside carries its own bottom margin. */}
        {isConfirmation ? null : (
          <div className="mb-3 flex items-center gap-2 sm:mb-4 md:mb-0">
            <PageBack href="/cart" label="Back to cart" />
          </div>
        )}
        <StepIndicator steps={STEPS} currentIndex={curIdx} />

        {/* Below lg the order recap must come before the payment form — otherwise
            "Place order" sits right under the payment fields and above the
            summary, so a user can pay without ever scrolling down to check
            what's in the order. From lg the summary is a side panel that's
            visible the whole time regardless of DOM order. */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_352px]">
          <div className={isConfirmation ? undefined : "order-2 lg:order-1"}>{children}</div>
          {hydrated ? (
            <div className={isConfirmation ? undefined : "order-1 lg:order-2"}>
              <OrderSummary items={items} {...totals} />
            </div>
          ) : (
            <div className={isConfirmation ? undefined : "lg:order-2"} />
          )}
        </div>
      </div>
    </div>
  );
}
>>>>>>> e1e338425016245bfa5ebbd14c2573bd8def9e45

import React from "react";
import { ShoppingCartWidget } from "@/widgets/shopping-cart";
import { OrderSummaryWidget } from "@/widgets/order-summary";
import { SiteHeader } from "@/widgets/order-form/ui/SiteHeader";
import { PageTitle } from "@/widgets/order-form/ui/PageTitle";
import { SiteFooter } from "@/widgets/order-form/ui/SiteFooter";
import { DesktopDesignArea } from "@/widgets/order-form/ui/DesktopDesignArea";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <SiteHeader />

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-3 py-4">
        <PageTitle />

        {/* Desktop: 3-column layout. Mobile: single column stack */}
        <div className="flex flex-col lg:flex-row gap-4 mt-4">
          {/* Left: Shopping Cart */}
          <div className="lg:w-[340px] xl:w-[380px] flex-shrink-0">
            <ShoppingCartWidget />
          </div>

          {/* Center: Design Tool (desktop only) */}
          <DesktopDesignArea />

          {/* Right: Order Summary */}
          <div className="lg:w-[280px] xl:w-[300px] flex-shrink-0">
            <OrderSummaryWidget />
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

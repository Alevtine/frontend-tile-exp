"use client";

import React from "react";
import { CheckoutForm } from "./ui/CheckoutForm";
import { PaymentMethodSelector } from "./ui/PaymentMethodSelector";
import { OrderTotals } from "./ui/OrderTotals";

export function OrderSummaryWidget() {
  return (
    <section
      aria-label="Order Summary"
      className="bg-cream border-drawn rounded p-3 flex flex-col gap-3"
    >
      <h2 className="font-display text-base font-bold uppercase tracking-wide text-brown border-b-2 border-brown pb-1">
        Order Summary
      </h2>
      <CheckoutForm />
      <PaymentMethodSelector />
      <OrderTotals />
    </section>
  );
}

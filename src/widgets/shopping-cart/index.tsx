"use client";

import React from "react";
import { CartTable } from "./ui/CartTable";
import { CartTotals } from "./ui/CartTotals";
import { AddTileButton } from "./ui/AddTileButton";

export function ShoppingCartWidget() {
  return (
    <section
      aria-label="Shopping Cart & Design Tool"
      className="bg-cream border-drawn rounded p-3"
    >
      <h2 className="font-display text-base font-bold uppercase tracking-wide text-brown mb-3 border-b-2 border-brown pb-1">
        Shopping Cart &amp; Design Tool
      </h2>
      <CartTable />
      <AddTileButton />
      <CartTotals />
    </section>
  );
}

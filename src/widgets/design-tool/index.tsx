"use client";

import React from "react";
import { DesignGrid } from "./ui/DesignGrid";

export function DesignToolWidget() {
  return (
    <section
      aria-label="Visualize Your Order"
      className="bg-cream border-drawn rounded p-3 flex flex-col h-full"
    >
      <DesignGrid />
    </section>
  );
}

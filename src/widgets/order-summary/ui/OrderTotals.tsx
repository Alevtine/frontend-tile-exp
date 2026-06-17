"use client";

import React from "react";
import { motion } from "framer-motion";
import { useAppSelector } from "@/app/_providers/hooks";
import {
  selectSubtotal,
  selectShipping,
  selectGrandTotal,
} from "@/entities/cart";
import { formatCurrency } from "@/shared/lib";

export function OrderTotals() {
  const subtotal = useAppSelector(selectSubtotal);
  const shipping = useAppSelector(selectShipping);
  const grandTotal = useAppSelector(selectGrandTotal);

  return (
    <div className="flex flex-col gap-0.5 text-sm mt-2">
      <div className="flex justify-between">
        <span className="font-display text-xs uppercase text-brown">Subtotal:</span>
        <AnimatedValue value={subtotal} />
      </div>
      <div className="flex justify-between">
        <span className="font-display text-xs uppercase text-brown">Shipping:</span>
        <AnimatedValue value={shipping} />
      </div>
      <div className="flex justify-between border-t border-brown pt-0.5 mt-0.5">
        <span className="font-display text-xs uppercase text-brown font-bold">Grand Total:</span>
        <AnimatedValue value={grandTotal} />
      </div>
    </div>
  );
}

function AnimatedValue({ value }: { value: number }) {
  return (
    <motion.span
      key={value}
      initial={{ color: "#c4622d" }}
      animate={{ color: "#4a2f1a" }}
      transition={{ duration: 0.4 }}
      className="font-body font-semibold text-brown text-xs"
    >
      [{formatCurrency(value)}]
    </motion.span>
  );
}

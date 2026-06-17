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

export function CartTotals() {
  const subtotal = useAppSelector(selectSubtotal);
  const shipping = useAppSelector(selectShipping);
  const grandTotal = useAppSelector(selectGrandTotal);

  return (
    <div className="mt-3 flex flex-col gap-1 text-sm">
      <div className="flex items-center justify-between gap-2">
        <span className="font-display uppercase tracking-wide text-brown text-xs">Subtotal:</span>
        <AnimatedMoney value={subtotal} />
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="font-display uppercase tracking-wide text-brown text-xs">Shipping:</span>
        {shipping === 0 ? (
          <motion.span
            key="free"
            initial={{ scale: 1.2, color: "#5a7a42" }}
            animate={{ scale: 1, color: "#5a7a42" }}
            transition={{ duration: 0.3 }}
            className="font-body font-semibold text-olive text-sm"
          >
            FREE
          </motion.span>
        ) : (
          <AnimatedMoney value={shipping} />
        )}
      </div>
      <div className="flex items-center justify-between gap-2 border-t-2 border-brown pt-1 mt-1">
        <span className="font-display uppercase tracking-wide text-brown font-bold text-xs">Grand Total:</span>
        <AnimatedMoney value={grandTotal} />
      </div>
    </div>
  );
}

function AnimatedMoney({ value }: { value: number }) {
  return (
    <motion.span
      key={value}
      initial={{ scale: 1.2, color: "#c4622d" }}
      animate={{ scale: 1, color: "#4a2f1a" }}
      transition={{ duration: 0.3 }}
      className="font-body font-semibold text-brown text-sm"
    >
      [{formatCurrency(value)}]
    </motion.span>
  );
}

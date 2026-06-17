"use client";

import React from "react";

interface QuantityInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  id: string;
  label?: string;
}

export function QuantityInput({ value, onChange, min = 0, max = 99999, id, label }: QuantityInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseInt(e.target.value, 10);
    if (!isNaN(parsed)) {
      onChange(Math.max(min, Math.min(max, parsed)));
    }
  };

  return (
    <div className="flex items-center gap-0.5" role="group" aria-label={label ?? "Quantity"}>
      <span className="text-brown font-body text-sm">[</span>
      <input
        id={id}
        type="number"
        value={value}
        onChange={handleChange}
        min={min}
        max={max}
        aria-label={label ?? "Quantity"}
        className="
          w-14 text-center bg-transparent border-0
          text-sm font-body text-brown
          focus:outline-none focus:ring-1 focus:ring-navy rounded
          [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none
        "
      />
      <span className="text-brown font-body text-sm">]</span>
    </div>
  );
}

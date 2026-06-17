"use client";

import React from "react";
import { CreditCardIcon, BuildingLibraryIcon } from "@heroicons/react/24/outline";
import { useAppDispatch, useAppSelector } from "@/app/_providers/hooks";
import { setPaymentMethod, selectPaymentMethod } from "@/entities/order";
import { PaymentMethod } from "@/shared/types";

interface Method {
  value: PaymentMethod;
  label: string;
  icon: React.ReactNode;
}

function PayPalIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7.144 19.532l1.049-5.751A.887.887 0 0 1 9.06 13h2.456c2.578 0 4.494-1.058 5.08-3.567.467-1.978-.178-3.525-1.762-4.311C14.28 4.84 13.513 4.66 12.624 4.66H7.22a.887.887 0 0 0-.876.749L4.183 18.784a.532.532 0 0 0 .526.622h2.436Zm1.77-9.714.501-2.746h2.18c.98 0 1.615.394 1.52 1.426-.108 1.186-.964 1.75-2.087 1.75H8.914v-.43Zm7.327 1.057c-.614 2.756-2.478 4.39-5.543 4.39H9.225l-.706 3.865h-2.44l-.092.498a.532.532 0 0 0 .526.622h3.37l.501-2.748h1.566c2.578 0 4.495-1.058 5.08-3.567.467-1.977-.178-3.525-1.78-4.06Z"/>
    </svg>
  );
}

function ApplePayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09ZM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701Z"/>
    </svg>
  );
}

const PAYMENT_METHODS: Method[] = [
  {
    value: "credit-card",
    label: "Credit/Debit Card",
    icon: <CreditCardIcon className="w-5 h-5" />,
  },
  {
    value: "paypal",
    label: "PayPal",
    icon: <PayPalIcon className="w-5 h-5" />,
  },
  {
    value: "apple-pay",
    label: "Apple Pay",
    icon: <ApplePayIcon className="w-5 h-5" />,
  },
  {
    value: "bank-transfer",
    label: "Bank Transfer",
    icon: <BuildingLibraryIcon className="w-5 h-5" />,
  },
];

export function PaymentMethodSelector() {
  const dispatch = useAppDispatch();
  const selected = useAppSelector(selectPaymentMethod);

  return (
    <fieldset>
      <legend className="font-display text-xs uppercase tracking-wide text-brown border-2 border-brown px-2 py-0.5 mb-2 inline-block">
        Select Payment Method:
      </legend>
      <div className="grid grid-cols-2 gap-2">
        {PAYMENT_METHODS.map(({ value, label, icon }) => (
          <label
            key={value}
            htmlFor={`payment-${value}`}
            className={`
              flex flex-col items-center justify-center gap-1 p-2 cursor-pointer
              border-2 rounded text-center transition-all duration-150
              ${
                selected === value
                  ? "border-navy bg-navy text-cream shadow-[2px_2px_0_#1e2d52]"
                  : "border-brown bg-cream text-brown hover:bg-cream-dark shadow-[1px_1px_0_#4a2f1a]"
              }
            `}
          >
            <input
              type="radio"
              id={`payment-${value}`}
              name="payment-method"
              value={value}
              checked={selected === value}
              onChange={() => dispatch(setPaymentMethod(value))}
              className="sr-only"
            />
            {icon}
            <span className="text-xs font-display font-bold uppercase tracking-wide leading-tight">
              {label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

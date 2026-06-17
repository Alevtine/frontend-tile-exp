"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { LockClosedIcon } from "@heroicons/react/24/solid";
import { useAppDispatch, useAppSelector } from "@/app/_providers/hooks";
import { setOrderStatus, selectOrderStatus, selectPaymentMethod } from "@/entities/order";
import { Input, Button } from "@/shared/ui";

function luhnCheck(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\s/g, "").split("").map(Number);
  let sum = 0;
  let isEven = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = digits[i];
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    isEven = !isEven;
  }
  return sum % 10 === 0;
}

function isExpirationValid(value: string): boolean {
  const match = value.match(/^(\d{2})\/(\d{2})$/);
  if (!match) return false;
  const month = parseInt(match[1], 10);
  const year = 2000 + parseInt(match[2], 10);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  const expDate = new Date(year, month - 1, 1);
  return expDate >= new Date(now.getFullYear(), now.getMonth(), 1);
}

const formSchema = z
  .object({
    customerName: z.string().min(2, "Name is required (min 2 chars)"),
    phone: z.string().min(5, "Phone is required"),
    email: z.string().email("Enter a valid email address"),
    address: z.string().min(5, "Shipping address is required"),
    notes: z.string().optional(),
    cardNumber: z.string().optional(),
    expiration: z.string().optional(),
    cvv: z.string().optional(),
    paymentMethod: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.paymentMethod !== "credit-card") return;
    if (!data.cardNumber || !luhnCheck(data.cardNumber.replace(/\s/g, ""))) {
      ctx.addIssue({ path: ["cardNumber"], code: z.ZodIssueCode.custom, message: "Invalid card number" });
    }
    if (!data.expiration || !isExpirationValid(data.expiration)) {
      ctx.addIssue({ path: ["expiration"], code: z.ZodIssueCode.custom, message: "Expiration must be MM/YY and not in the past" });
    }
    if (!data.cvv || !/^\d{3,4}$/.test(data.cvv)) {
      ctx.addIssue({ path: ["cvv"], code: z.ZodIssueCode.custom, message: "CVV must be 3–4 digits" });
    }
  });

type FormValues = z.infer<typeof formSchema>;

export function CheckoutForm() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectOrderStatus);
  const paymentMethod = useAppSelector(selectPaymentMethod);
  const [showSuccess, setShowSuccess] = useState(false);

  const isCreditCard = paymentMethod === "credit-card";

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerName: "",
      phone: "",
      email: "",
      address: "",
      notes: "",
      cardNumber: "",
      expiration: "",
      cvv: "",
      paymentMethod,
    },
  });

  // Keep paymentMethod field in sync with Redux
  React.useEffect(() => {
    setValue("paymentMethod", paymentMethod);
  }, [paymentMethod, setValue]);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const onSubmit = (_formData: FormValues) => {
    dispatch(setOrderStatus("submitting"));
    setTimeout(() => {
      dispatch(setOrderStatus("success"));
      setShowSuccess(true);
      reset();
    }, 800);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-2"
        noValidate
        aria-label="Checkout form"
      >
        <Input
          id="customerName"
          label="Customer Name"
          placeholder="Your full name"
          {...register("customerName")}
          error={errors.customerName?.message}
        />

        <div className="grid grid-cols-2 gap-2">
          <Input
            id="phone"
            label="Phone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            {...register("phone")}
            error={errors.phone?.message}
          />
          <Input
            id="email"
            label="Email"
            type="email"
            placeholder="you@email.com"
            {...register("email")}
            error={errors.email?.message}
          />
        </div>

        <Input
          id="address"
          label="Shipping Address"
          placeholder="123 Main St, City, State"
          {...register("address")}
          error={errors.address?.message}
        />

        <Input
          id="notes"
          label="Project Notes"
          placeholder="Any special requests..."
          {...register("notes")}
          error={errors.notes?.message}
        />

        <AnimatePresence>
          {isCreditCard && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col gap-2 overflow-hidden"
            >
              <Input
                id="cardNumber"
                label="Card Number"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                {...register("cardNumber")}
                  error={errors.cardNumber?.message}
                  onChange={(e) => {
                    const raw = e.target.value.replace(/\D/g, "").slice(0, 16);
                    const formatted = raw.replace(/(.{4})/g, "$1 ").trim();
                    e.target.value = formatted;
                    register("cardNumber").onChange(e);
                  }}
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  id="expiration"
                  label="Expiration (MM/YY)"
                  placeholder="MM/YY"
                  maxLength={5}
                  {...register("expiration")}
                  error={errors.expiration?.message}
                  onChange={(e) => {
                    let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                    if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
                    e.target.value = v;
                    register("expiration").onChange(e);
                  }}
                />
                <Input
                  id="cvv"
                  label="CVV"
                  placeholder="•••"
                  maxLength={4}
                  {...register("cvv")}
                  error={errors.cvv?.message}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className="mt-2 w-full"
        >
          {status === "submitting" ? (
            "Processing..."
          ) : (
            <>
              <LockClosedIcon className="w-4 h-4" />
              Place Secure Order
            </>
          )}
        </Button>
      </form>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-brown/60 backdrop-blur-sm"
            onClick={() => {
              setShowSuccess(false);
              dispatch(setOrderStatus("idle"));
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Order placed successfully"
          >
            <div
              className="bg-cream border-drawn rounded-lg p-8 max-w-sm w-full mx-4 text-center shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-4xl mb-3">🎉</div>
              <h2 className="font-display text-xl font-bold uppercase text-navy mb-2">
                Order Placed!
              </h2>
              <p className="font-body text-sm text-brown mb-4">
                Thank you for your order. We&apos;ll be in touch soon with confirmation.
              </p>
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  setShowSuccess(false);
                  dispatch(setOrderStatus("idle"));
                }}
              >
                Close
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

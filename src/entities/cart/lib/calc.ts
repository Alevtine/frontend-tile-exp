import { SHIPPING_THRESHOLD_CENTS, SHIPPING_FEE_CENTS } from "@/shared/config";

export interface CartItemForCalc {
  quantity: number;
  pricePerUnit: number; // cents
}

/** Σ(quantity * pricePerUnit) in cents */
export function calcSubtotal(items: CartItemForCalc[]): number {
  return items.reduce((sum, item) => sum + item.quantity * item.pricePerUnit, 0);
}

/** Free shipping when subtotal > threshold */
export function calcShipping(subtotalCents: number): number {
  return subtotalCents > SHIPPING_THRESHOLD_CENTS ? 0 : SHIPPING_FEE_CENTS;
}

export function calcGrandTotal(subtotalCents: number, shippingCents: number): number {
  return subtotalCents + shippingCents;
}

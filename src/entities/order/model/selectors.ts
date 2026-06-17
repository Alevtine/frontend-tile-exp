import type { RootState } from "@/app/_providers/store";

export const selectPaymentMethod = (state: RootState) => state.order.paymentMethod;
export const selectOrderStatus = (state: RootState) => state.order.status;

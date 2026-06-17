import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PaymentMethod } from "@/shared/types";

type OrderStatus = "idle" | "submitting" | "success" | "error";

interface OrderState {
  paymentMethod: PaymentMethod;
  status: OrderStatus;
}

const initialState: OrderState = {
  paymentMethod: "credit-card",
  status: "idle",
};

export const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    setPaymentMethod(state, action: PayloadAction<PaymentMethod>) {
      state.paymentMethod = action.payload;
    },
    setOrderStatus(state, action: PayloadAction<OrderStatus>) {
      state.status = action.payload;
    },
  },
});

export const { setPaymentMethod, setOrderStatus } = orderSlice.actions;

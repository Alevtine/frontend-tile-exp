import { configureStore } from "@reduxjs/toolkit";
import { cartSlice } from "@/entities/cart/model/cartSlice";
import { gridSlice } from "@/entities/grid/model/gridSlice";
import { orderSlice } from "@/entities/order/model/orderSlice";

export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
    grid: gridSlice.reducer,
    order: orderSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

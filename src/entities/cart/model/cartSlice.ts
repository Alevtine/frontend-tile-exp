import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem } from "./types";

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [
    { tileId: "ocean-wave", quantity: 150 },
    { tileId: "forest-fern", quantity: 75 },
    { tileId: "terracotta-dot", quantity: 200 },
    { tileId: "yellow-star", quantity: 50 },
  ],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<string>) {
      const tileId = action.payload;
      const existing = state.items.find((i) => i.tileId === tileId);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ tileId, quantity: 1 });
      }
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.tileId !== action.payload);
    },
    updateQuantity(
      state,
      action: PayloadAction<{ tileId: string; quantity: number }>
    ) {
      const item = state.items.find((i) => i.tileId === action.payload.tileId);
      if (item) {
        item.quantity = Math.max(0, action.payload.quantity);
      }
    },
    addNewTile(state, action: PayloadAction<string>) {
      const tileId = action.payload;
      const existing = state.items.find((i) => i.tileId === tileId);
      if (!existing) {
        state.items.push({ tileId, quantity: 0 });
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity, addNewTile } = cartSlice.actions;

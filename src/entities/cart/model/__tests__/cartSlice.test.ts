import { describe, it, expect } from "vitest";
import { cartSlice, addItem, removeItem, updateQuantity, addNewTile } from "../cartSlice";

const { reducer } = cartSlice;

const initialState = {
  items: [
    { tileId: "ocean-wave", quantity: 150 },
    { tileId: "forest-fern", quantity: 75 },
    { tileId: "terracotta-dot", quantity: 200 },
    { tileId: "yellow-star", quantity: 50 },
  ],
};

describe("cartSlice", () => {
  it("increments quantity when adding existing item", () => {
    const state = reducer(initialState, addItem("ocean-wave"));
    expect(state.items.find((i) => i.tileId === "ocean-wave")?.quantity).toBe(151);
  });

  it("adds new item with quantity 1 when tile not in cart", () => {
    const state = reducer(initialState, addItem("blue-diamond"));
    const item = state.items.find((i) => i.tileId === "blue-diamond");
    expect(item?.quantity).toBe(1);
  });

  it("removes item from cart", () => {
    const state = reducer(initialState, removeItem("forest-fern"));
    expect(state.items.find((i) => i.tileId === "forest-fern")).toBeUndefined();
    expect(state.items).toHaveLength(3);
  });

  it("updates quantity", () => {
    const state = reducer(initialState, updateQuantity({ tileId: "yellow-star", quantity: 100 }));
    expect(state.items.find((i) => i.tileId === "yellow-star")?.quantity).toBe(100);
  });

  it("prevents negative quantity (clamps to 0)", () => {
    const state = reducer(initialState, updateQuantity({ tileId: "ocean-wave", quantity: -5 }));
    expect(state.items.find((i) => i.tileId === "ocean-wave")?.quantity).toBe(0);
  });

  it("adds new tile with quantity 0 if not in cart", () => {
    const state = reducer(initialState, addNewTile("mosaic"));
    const item = state.items.find((i) => i.tileId === "mosaic");
    expect(item?.quantity).toBe(0);
  });

  it("does not duplicate tile when calling addNewTile for existing tile", () => {
    const state = reducer(initialState, addNewTile("ocean-wave"));
    const count = state.items.filter((i) => i.tileId === "ocean-wave").length;
    expect(count).toBe(1);
  });
});

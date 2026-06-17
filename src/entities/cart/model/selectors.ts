import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/app/_providers/store";
import { TILE_CATALOG } from "@/entities/tile/model/catalog";
import { calcSubtotal, calcShipping, calcGrandTotal } from "../lib/calc";

export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartItemsWithTile = createSelector(selectCartItems, (items) =>
  items
    .map((item) => {
      const tile = TILE_CATALOG.find((t) => t.id === item.tileId);
      return tile ? { ...item, tile } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
);

export const selectSubtotal = createSelector(selectCartItemsWithTile, (items) =>
  calcSubtotal(items.map((i) => ({ quantity: i.quantity, pricePerUnit: i.tile.pricePerUnit })))
);

export const selectShipping = createSelector(selectSubtotal, calcShipping);

export const selectGrandTotal = createSelector(
  selectSubtotal,
  selectShipping,
  calcGrandTotal
);

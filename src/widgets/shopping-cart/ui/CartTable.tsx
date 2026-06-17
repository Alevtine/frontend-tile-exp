"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PlusIcon, MinusIcon, TrashIcon } from "@heroicons/react/24/solid";
import { useAppDispatch, useAppSelector } from "@/app/_providers/hooks";
import {
  selectCartItemsWithTile,
  removeItem,
  updateQuantity,
} from "@/entities/cart";
import { TilePatternRenderer } from "@/shared/assets/tile-patterns/TilePatternRenderer";
import { formatCurrency } from "@/shared/lib";
import { Button, QuantityInput } from "@/shared/ui";

export function CartTable() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItemsWithTile);

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b-2 border-brown">
            <th className="text-left font-display text-xs uppercase tracking-wide py-1 px-1 text-brown">
              Tile Collection
            </th>
            <th className="text-left font-display text-xs uppercase tracking-wide py-1 px-1 text-brown">
              Item
            </th>
            <th className="text-center font-display text-xs uppercase tracking-wide py-1 px-1 text-brown">
              Qty (sq.ft.)
            </th>
            <th className="text-center font-display text-xs uppercase tracking-wide py-1 px-1 text-brown">
              Unit Price ($)
            </th>
            <th className="text-center font-display text-xs uppercase tracking-wide py-1 px-1 text-brown">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          <AnimatePresence initial={false}>
            {items.map(({ tileId, quantity, tile }) => (
              <motion.tr
                key={tileId}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20, height: 0 }}
                transition={{ duration: 0.25 }}
                className="border-b border-cream-border"
              >
                <td className="py-2 px-1 align-middle">
                  <div className="flex flex-col items-center gap-0.5">
                    <div className="border-drawn-sm overflow-hidden w-10 h-10 flex-shrink-0">
                      <TilePatternRenderer pattern={tile.pattern} size={40} />
                    </div>
                    <span className="text-xs font-display uppercase text-brown text-center leading-tight hidden sm:block">
                      {tile.name}
                    </span>
                  </div>
                </td>
                <td className="py-2 px-1 align-middle">
                  <div className="border-drawn-sm overflow-hidden w-12 h-12 mx-auto">
                    <TilePatternRenderer pattern={tile.pattern} size={48} />
                  </div>
                </td>
                <td className="py-2 px-1 text-center align-middle">
                  <QuantityInput
                    id={`qty-${tileId}`}
                    value={quantity}
                    onChange={(val) =>
                      dispatch(updateQuantity({ tileId, quantity: val }))
                    }
                    label={`Quantity for ${tile.name}`}
                  />
                </td>
                <td className="py-2 px-1 text-center align-middle">
                  <span className="font-body text-brown text-sm">[{formatCurrency(tile.pricePerUnit)}]</span>
                </td>
                <td className="py-2 px-1 align-middle">
                  <div className="flex flex-col items-center gap-1">
                    <div className="flex items-center gap-1">
                      <Button
                        variant="add"
                        size="icon"
                        onClick={() =>
                          dispatch(updateQuantity({ tileId, quantity: quantity + 1 }))
                        }
                        aria-label={`Increase quantity of ${tile.name}`}
                        title="Increase"
                      >
                        <PlusIcon className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          dispatch(updateQuantity({ tileId, quantity: Math.max(0, quantity - 1) }))
                        }
                        aria-label={`Decrease quantity of ${tile.name}`}
                        title="Decrease"
                      >
                        <MinusIcon className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                    <Button
                      variant="danger"
                      size="icon"
                      onClick={() => dispatch(removeItem(tileId))}
                      aria-label={`Remove ${tile.name} from cart`}
                      title="Remove from cart"
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
}

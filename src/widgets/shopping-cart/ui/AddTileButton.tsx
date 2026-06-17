"use client";

import React, { useState, useRef, useEffect } from "react";
import { PlusIcon } from "@heroicons/react/24/solid";
import { useAppDispatch, useAppSelector } from "@/app/_providers/hooks";
import { addNewTile, selectCartItems } from "@/entities/cart";
import { TILE_CATALOG } from "@/entities/tile";
import { Button } from "@/shared/ui";

export function AddTileButton() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const availableTiles = TILE_CATALOG.filter(
    (tile) => !cartItems.some((item) => item.tileId === tile.id)
  );

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [open]);

  if (availableTiles.length === 0 && !open) {
    return null;
  }

  return (
    <div className="mt-2 relative" ref={containerRef}>
      <Button
        variant="terracotta"
        size="sm"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <PlusIcon className="w-3.5 h-3.5" /> Add new tile to cart
      </Button>

      {open && (
        <div
          role="listbox"
          aria-label="Select tile to add"
          className="absolute left-0 top-full mt-1 z-20 bg-cream border-drawn rounded shadow-lg min-w-[180px] max-h-60 overflow-y-auto"
        >
          {availableTiles.length === 0 ? (
            <p className="px-3 py-2 text-xs font-body text-brown/60">
              All tiles already in cart
            </p>
          ) : (
            availableTiles.map((tile) => (
              <button
                key={tile.id}
                role="option"
                aria-selected={false}
                className="w-full text-left px-3 py-1.5 text-xs font-display uppercase hover:bg-cream-dark transition-colors"
                onClick={() => {
                  dispatch(addNewTile(tile.id));
                  setOpen(false);
                }}
              >
                {tile.name}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

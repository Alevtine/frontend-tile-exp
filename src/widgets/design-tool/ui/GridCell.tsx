"use client";

import React from "react";
import { useDroppable } from "@dnd-kit/core";
import { motion } from "framer-motion";
import { TilePatternRenderer } from "@/shared/assets/tile-patterns/TilePatternRenderer";
import { getTileById } from "@/entities/tile";

interface GridCellProps {
  index: number;
  tileId: string | null;
  onCellClick: (index: number) => void;
}

export function GridCell({ index, tileId, onCellClick }: GridCellProps) {
  const { isOver, setNodeRef } = useDroppable({
    id: `cell-${index}`,
    data: { index },
  });

  const tile = tileId ? getTileById(tileId) : null;

  return (
    <motion.div
      ref={setNodeRef}
      onClick={() => onCellClick(index)}
      role="button"
      tabIndex={0}
      aria-label={`Grid cell ${index + 1}${tile ? `, contains ${tile.name}` : ", empty"}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onCellClick(index);
        }
      }}
      animate={isOver ? { scale: 1.05 } : { scale: 1 }}
      transition={{ duration: 0.1 }}
      className={`
        w-full aspect-square border overflow-hidden cursor-pointer
        focus-visible:outline-2 focus-visible:outline-navy focus-visible:outline-offset-1
        transition-colors duration-100
        ${isOver
          ? "border-2 border-navy bg-navy/10"
          : tile
          ? "border border-brown/40"
          : "border border-brown/20 bg-cream-dark/30 hover:bg-cream-dark/60"
        }
      `}
    >
      {tile ? (
        <TilePatternRenderer pattern={tile.pattern} size={100} className="w-full h-full" />
      ) : (
        <div className="w-full h-full" />
      )}
    </motion.div>
  );
}

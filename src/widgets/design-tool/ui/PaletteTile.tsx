"use client";

import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { motion } from "framer-motion";
import { Tile } from "@/entities/tile";
import { TilePatternRenderer } from "@/shared/assets/tile-patterns/TilePatternRenderer";

interface PaletteTileProps {
  tile: Tile;
  isSelected: boolean;
  onSelect: (tileId: string) => void;
}

export function PaletteTile({ tile, isSelected, onSelect }: PaletteTileProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${tile.id}`,
    data: { tileId: tile.id },
  });

  return (
    <motion.div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      style={{ opacity: isDragging ? 0.5 : 1 }}
      onClick={() => onSelect(tile.id)}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`Select ${tile.name} tile`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(tile.id);
        }
      }}
      className={`
        cursor-grab active:cursor-grabbing border-2 rounded overflow-hidden
        aspect-square w-full
        focus-visible:outline-2 focus-visible:outline-navy
        transition-shadow duration-150
        ${isSelected
          ? "border-navy shadow-[3px_3px_0_#2d3e6c]"
          : "border-brown shadow-[2px_2px_0_#4a2f1a] hover:shadow-[3px_3px_0_#4a2f1a]"
        }
      `}
    >
      <TilePatternRenderer pattern={tile.pattern} size={100} className="w-full h-full" />
    </motion.div>
  );
}

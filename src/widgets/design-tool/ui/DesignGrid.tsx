"use client";

import React, { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useAppDispatch, useAppSelector } from "@/app/_providers/hooks";
import { selectGridCells, placeTile, clearCell } from "@/entities/grid";
import { TILE_CATALOG, getTileById } from "@/entities/tile";
import { GRID_SIZE } from "@/shared/config";
import { TilePatternRenderer } from "@/shared/assets/tile-patterns/TilePatternRenderer";
import { Button } from "@/shared/ui";
import { GridCell } from "./GridCell";
import { PaletteTile } from "./PaletteTile";

export function DesignGrid() {
  const dispatch = useAppDispatch();
  const cells = useAppSelector(selectGridCells);
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);
  const [activeDragTileId, setActiveDragTileId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor)
  );

  const handleDragStart = (event: DragStartEvent) => {
    const tileId = event.active.data.current?.tileId as string | undefined;
    if (tileId) setActiveDragTileId(tileId);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveDragTileId(null);
    const { over, active } = event;
    if (!over) return;
    const index = over.data.current?.index as number | undefined;
    const tileId = active.data.current?.tileId as string | undefined;
    if (index !== undefined && tileId) {
      dispatch(placeTile({ index, tileId }));
    }
  };

  const handleCellClick = (index: number) => {
    if (selectedTileId) {
      dispatch(placeTile({ index, tileId: selectedTileId }));
    } else if (cells[index]) {
      dispatch(clearCell(index));
    }
  };

  const handleTileSelect = (tileId: string) => {
    setSelectedTileId((prev) => (prev === tileId ? null : tileId));
  };

  const activeTile = activeDragTileId ? getTileById(activeDragTileId) : null;

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex gap-3 h-full">
        {/* Grid */}
        <div className="flex flex-col flex-1 min-w-0">
          <div className="text-center mb-2">
            <p className="font-display text-xs uppercase text-brown/60 tracking-wide">
              Visualize Your Order:
            </p>
            <p className="text-xs font-body text-brown/50">
              Drag and drop tiles here to create patterns.
            </p>
          </div>
          <div
            className="grid border-drawn bg-cream-dark/20"
            style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
            role="grid"
            aria-label="Tile visualization grid 7x7"
          >
            {cells.map((tileId, index) => (
              <GridCell
                key={index}
                index={index}
                tileId={tileId}
                onCellClick={handleCellClick}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => dispatch({ type: "grid/resetGrid" })}
              className="text-xs"
            >
              Clear Grid
            </Button>
          </div>
        </div>

        {/* Palette */}
        <div className="w-[110px] flex-shrink-0 flex flex-col gap-1">
          <h3 className="font-display text-xs uppercase tracking-wide text-brown text-center border-b border-brown pb-1">
            Design Palette
          </h3>
          <div className="grid grid-cols-2 gap-1.5">
            {TILE_CATALOG.map((tile) => (
              <PaletteTile
                key={tile.id}
                tile={tile}
                isSelected={selectedTileId === tile.id}
                onSelect={handleTileSelect}
              />
            ))}
          </div>
          {selectedTileId && (
            <p className="text-xs font-body text-navy text-center mt-1">
              Click cell to place
            </p>
          )}
        </div>
      </div>

      <DragOverlay>
        {activeTile ? (
          <div className="border-2 border-navy shadow-[4px_4px_0_#2d3e6c] opacity-90 rounded overflow-hidden">
            <TilePatternRenderer pattern={activeTile.pattern} size={50} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

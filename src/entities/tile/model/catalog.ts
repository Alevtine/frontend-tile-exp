import { Tile } from "./types";

export const TILE_CATALOG: Tile[] = [
  { id: "ocean-wave", name: "Ocean Wave", pricePerUnit: 2800, pattern: "ocean-wave" },
  { id: "forest-fern", name: "Forest Fern", pricePerUnit: 3000, pattern: "forest-fern" },
  { id: "terracotta-dot", name: "Terracotta Dot", pricePerUnit: 2600, pattern: "terracotta-dot" },
  { id: "yellow-star", name: "Yellow Star", pricePerUnit: 2900, pattern: "yellow-star" },
  { id: "blue-diamond", name: "Blue Diamond", pricePerUnit: 3200, pattern: "blue-diamond" },
  { id: "green-leaf", name: "Green Leaf", pricePerUnit: 2750, pattern: "green-leaf" },
  { id: "floral-burst", name: "Floral Burst", pricePerUnit: 3100, pattern: "floral-burst" },
  { id: "chevron", name: "Chevron", pricePerUnit: 2650, pattern: "chevron" },
  { id: "mosaic", name: "Mosaic", pricePerUnit: 3300, pattern: "mosaic" },
  { id: "red-cross", name: "Red Cross", pricePerUnit: 2500, pattern: "red-cross" },
];

export function getTileById(id: string): Tile | undefined {
  return TILE_CATALOG.find((t) => t.id === id);
}

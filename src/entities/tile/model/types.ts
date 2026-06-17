import { TilePatternKey } from "@/shared/types";

export interface Tile {
  id: string;
  name: string;
  /** Price per square foot in cents */
  pricePerUnit: number;
  pattern: TilePatternKey;
}

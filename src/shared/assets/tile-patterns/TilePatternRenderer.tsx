import React from "react";
import { TilePatternKey } from "@/shared/types";
import { OceanWavePattern } from "./OceanWavePattern";
import { ForestFernPattern } from "./ForestFernPattern";
import { TerracottaDotPattern } from "./TerracottaDotPattern";
import { YellowStarPattern } from "./YellowStarPattern";
import { BlueDiamondPattern } from "./BlueDiamondPattern";
import { GreenLeafPattern } from "./GreenLeafPattern";
import { FloralBurstPattern } from "./FloralBurstPattern";
import { ChevronPattern } from "./ChevronPattern";
import { MosaicPattern } from "./MosaicPattern";
import { RedCrossPattern } from "./RedCrossPattern";

interface Props {
  pattern: TilePatternKey;
  size?: number;
  className?: string;
}

export function TilePatternRenderer({ pattern, size = 60, className }: Props) {
  switch (pattern) {
    case "ocean-wave":
      return <OceanWavePattern size={size} className={className} />;
    case "forest-fern":
      return <ForestFernPattern size={size} className={className} />;
    case "terracotta-dot":
      return <TerracottaDotPattern size={size} className={className} />;
    case "yellow-star":
      return <YellowStarPattern size={size} className={className} />;
    case "blue-diamond":
      return <BlueDiamondPattern size={size} className={className} />;
    case "green-leaf":
      return <GreenLeafPattern size={size} className={className} />;
    case "floral-burst":
      return <FloralBurstPattern size={size} className={className} />;
    case "chevron":
      return <ChevronPattern size={size} className={className} />;
    case "mosaic":
      return <MosaicPattern size={size} className={className} />;
    case "red-cross":
      return <RedCrossPattern size={size} className={className} />;
    default:
      return <MosaicPattern size={size} className={className} />;
  }
}

import type { RootState } from "@/app/_providers/store";

export const selectGridCells = (state: RootState) => state.grid.cells;

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { GRID_CELLS } from "@/shared/config";

interface GridState {
  cells: (string | null)[];
}

const initialState: GridState = {
  cells: Array<string | null>(GRID_CELLS).fill(null),
};

export const gridSlice = createSlice({
  name: "grid",
  initialState,
  reducers: {
    placeTile(state, action: PayloadAction<{ index: number; tileId: string }>) {
      const { index, tileId } = action.payload;
      if (index >= 0 && index < state.cells.length) {
        state.cells[index] = tileId;
      }
    },
    clearCell(state, action: PayloadAction<number>) {
      const index = action.payload;
      if (index >= 0 && index < state.cells.length) {
        state.cells[index] = null;
      }
    },
    resetGrid(state) {
      state.cells = Array<string | null>(GRID_CELLS).fill(null);
    },
  },
});

export const { placeTile, clearCell, resetGrid } = gridSlice.actions;

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Bank {
  name: string;
  // ...any other fields you need
}

interface ComparisonState {
  selectedBanks: Bank[];
}

const initialState: ComparisonState = {
  selectedBanks: [],
};

const comparisonSlice = createSlice({
  name: "comparison",
  initialState,
  reducers: {
    addBank: (state, action: PayloadAction<Bank>) => {
      const exists = state.selectedBanks.find(
        (b) => b.name === action.payload.name
      );
      if (!exists) {
        state.selectedBanks.push(action.payload);
      }
    },
    removeBank: (state, action: PayloadAction<string>) => {
      state.selectedBanks = state.selectedBanks.filter(
        (b) => b.name !== action.payload
      );
    },
    clearComparison: (state) => {
      state.selectedBanks = [];
    },
  },
});

export const { addBank, removeBank, clearComparison } = comparisonSlice.actions;
export default comparisonSlice.reducer;

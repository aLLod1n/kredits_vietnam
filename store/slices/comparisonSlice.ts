import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Bank {
  organization?: string;
  name: string;
  icon?: string;
  rating?: string;
  slug: string;
  details?: {
    product?: string;
    description?: string;
    amount?: string; // e.g., "20 000 – 300 000 ₸"
    term?: string; // e.g., "5 – 30 дн.", "до 30 дн."
    rate?: string;
    GESV?: string;
    repayment?: string;
    advantages?: string[];
    organization_info?: {
      phone?: string;
      address?: string;
      website?: string;
      license?: string;
      BIN?: string;
    };
    updated_at?: string;
  };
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

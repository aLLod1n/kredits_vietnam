import { configureStore } from "@reduxjs/toolkit";
// Import your slice reducer(s):
import comparisonReducer from "./slices/comparisonSlice";

// Create the store
export const store = configureStore({
  reducer: {
    // Add any reducers here:
    comparison: comparisonReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

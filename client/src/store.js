import { configureStore } from "@reduxjs/toolkit";
import transactionReducer from "./slices/transactionSlice";
import aiReducer from "./slices/aiSlice";

export const store = configureStore({
  reducer: {
    transactions: transactionReducer,
    ai: aiReducer,
  },
});

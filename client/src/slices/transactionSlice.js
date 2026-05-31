import { createSlice } from "@reduxjs/toolkit";

let nextId = 1;

const transactionSlice = createSlice({
  name: "transactions",
  initialState: {
    items: [],
  },
  reducers: {
    addTransaction: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare({ description, amount, category, type }) {
        return {
          payload: {
            id: nextId++,
            description,
            amount: parseFloat(amount),
            category,
            type,
            date: new Date().toISOString(),
          },
        };
      },
    },
    removeTransaction(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addTransaction, removeTransaction } = transactionSlice.actions;
export const selectTransactions = (state) => state.transactions.items;
export default transactionSlice.reducer;

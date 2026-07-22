import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchInsights = createAsyncThunk(
  "ai/fetchInsights",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { transactions } = getState();
      const response = await axios.post("http://localhost:5001/api/ai/insights", {
        transactions: transactions.items,
      });
      return response.data;
    } catch (err) {
      console.error("Error fetching insights:", err);
      return rejectWithValue(
        err.response?.data?.error || "Failed to fetch insights"
      );
    }
  }
);

const aiSlice = createSlice({
  name: "ai",
  initialState: {
    insights: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearInsights(state) {
      state.insights = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInsights.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInsights.fulfilled, (state, action) => {
        state.loading = false;
        state.insights = action.payload;
      })
      .addCase(fetchInsights.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearInsights } = aiSlice.actions;
export default aiSlice.reducer;

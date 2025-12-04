import { Tool } from "@/types";
import { loadToolState } from "../../utils/localStorage";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchTools = createAsyncThunk(
  'fetchTools', 
  async ({ page = 1, limit = 10 }: { page?: number; limit?: number } = {}) => {
    const response = await fetch(`http://localhost:3000/api/tool/recent?page=${page}&limit=${limit}`);
    const data = await response.json();
    return {
      tools: data.tools,
      pagination: data.pagination,
    }
  }
)

type ToolState = {
  tools: Tool[];
  error: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  pagination: { page: number; limit: number; totalTools: number, totalPages: number } | null;
}

const initialState: ToolState = {
  tools: [],
  error: null,
  status: 'idle',
  pagination: null,
}

// Load initial state from localStorage
const persistedState = loadToolState();
const initialToolState: ToolState = persistedState ? { ...initialState, ...persistedState } : initialState;

export const toolSlice = createSlice({
  name: "tool",
  initialState: initialToolState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchTools.pending, (state) => {
      state.status = 'loading';
    })
    builder.addCase(fetchTools.fulfilled, (state, action) => {
      state.status = 'succeeded';
      state.tools = action.payload.tools;
      state.pagination = action.payload.pagination;
    })
    builder.addCase(fetchTools.rejected, (state, action) => {
      state.status = 'failed';
      console.log(action);
      state.error = action?.error?.message || 'Failed to fetch tools';
    })
  }
});

export default toolSlice.reducer;
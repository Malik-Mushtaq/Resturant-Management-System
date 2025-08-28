// src/redux/Slices/BranchSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = 'http://localhost:3000/branches';

export const fetchBranches = createAsyncThunk('branches/fetchBranches', async (_, thunkAPI) => {
  try {
    const response = await axios.get(API);
    return response.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
});

export const updateBranchInventory = createAsyncThunk(
  'branches/updateBranchInventory',
  async ({ branchId, newInventory }, thunkAPI) => {
    try {
      const response = await axios.patch(`${API}/${branchId}`, { inventory: newInventory });
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

const branchSlice = createSlice({
  name: 'branches',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBranches.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBranches.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchBranches.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateBranchInventory.fulfilled, (state, action) => {
        const index = state.list.findIndex(b => b.id === action.payload.id);
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      });
  },
});

export default branchSlice.reducer;

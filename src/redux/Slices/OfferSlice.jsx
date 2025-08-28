import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../../firebase/Firebase";

// 🔄 Fetch all offers
export const fetchOffers = createAsyncThunk("offers/fetchAll", async (_, { rejectWithValue }) => {
  try {
    const snapshot = await getDocs(collection(db, "offers"));
    const offers = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    return offers;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// ➕ Add an offer
export const addOffer = createAsyncThunk("offers/add", async (offerData, { rejectWithValue }) => {
  try {
    const docRef = await addDoc(collection(db, "offers"), offerData);
    return { id: docRef.id, ...offerData };
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// ✏️ Update an offer
export const updateOffer = createAsyncThunk("offers/update", async ({ id, data }, { rejectWithValue }) => {
  try {
    const docRef = doc(db, "offers", id);
    await updateDoc(docRef, data);
    return { id, data };
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// 🗑️ Delete an offer
export const deleteOffer = createAsyncThunk("offers/delete", async (id, { rejectWithValue }) => {
  try {
    await deleteDoc(doc(db, "offers", id));
    return id;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// Slice
const offerSlice = createSlice({
  name: "offers",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearOffers: (state) => {
      state.list = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOffers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.list = action.payload;
        state.loading = false;
      })
      .addCase(fetchOffers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addOffer.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(updateOffer.fulfilled, (state, action) => {
        const idx = state.list.findIndex((o) => o.id === action.payload.id);
        if (idx !== -1) {
          state.list[idx] = { id: action.payload.id, ...action.payload.data };
        }
      })
      .addCase(deleteOffer.fulfilled, (state, action) => {
        state.list = state.list.filter((o) => o.id !== action.payload);
      });
  },
});

export const { clearOffers } = offerSlice.actions;
export default offerSlice.reducer;

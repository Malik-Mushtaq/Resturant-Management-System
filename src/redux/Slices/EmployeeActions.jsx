// src/redux/Slices/EmployeeSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../../firebase/Firebase";

// Async actions
export const fetchEmployees = createAsyncThunk("employees/fetchEmployees", async () => {
  const snapshot = await getDocs(collection(db, "employees"));
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
});

export const addEmployee = createAsyncThunk("employees/addEmployee", async (employee) => {
  const docRef = await addDoc(collection(db, "employees"), employee);
  return { id: docRef.id, ...employee };
});

export const updateEmployee = createAsyncThunk("employees/updateEmployee", async ({ docId, updates }) => {
  await updateDoc(doc(db, "employees", docId), updates);
  return { id: docId, ...updates };
});

export const removeEmployee = createAsyncThunk("employees/removeEmployee", async (docId) => {
  await deleteDoc(doc(db, "employees", docId));
  return docId;
});

// Slice
const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchEmployees.pending, state => { state.loading = true; state.error = null; })
      .addCase(fetchEmployees.fulfilled, (state, action) => { state.items = action.payload; state.loading = false; })
      .addCase(fetchEmployees.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(addEmployee.fulfilled, (state, action) => { state.items.push(action.payload); })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        const index = state.items.findIndex(emp => emp.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(removeEmployee.fulfilled, (state, action) => {
        state.items = state.items.filter(emp => emp.id !== action.payload);
      });
  },
});

export default employeeSlice.reducer;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { collection, getDocs } from "firebase/firestore";

import { useEffect } from "react";
import { db } from "../../firebase/Firebase";

const initialState = {
  authUsers: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
};

const authSlice = createSlice({
  name: "users",
  initialState,
  reducers:{ logout: (state) => {
      state.authUsers = [];
      state.isLoading = false;
      state.isError = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.pending, (state, action)=>{
        state.authUsers = [];
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
    })
    builder.addCase(fetchUsers.fulfilled, (state, action)=>{
        state.authUsers = action.payload;
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;
    })
    builder.addCase(fetchUsers.rejected, (state, action)=>{
        state.authUsers = [];
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;
    })
  },
});

export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const querySnapshot = await getDocs(collection(db, "users"));
  let usersArray = [];
  querySnapshot.forEach((doc) => {
    usersArray.push(doc.data())
    
  });
  return usersArray
});

export const { logout } = authSlice.actions;
const {actions, reducer} = authSlice;
export default reducer;
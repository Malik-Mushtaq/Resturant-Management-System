  import { configureStore } from "@reduxjs/toolkit";
  import authReducer from "./Slices/authSlice";
  import branchreducer from './Slices/BranchManageSlice'
  import employeereducer from './Slices/EmployeeSlice'
  import offerreducer from './Slices/OfferSlice'
   import inventoryreducer from './Slices/InventorySlice'
  import cartreducer from './Slices/CartSlice'
  import employeesreducer from './Slices/EmployeeActions'
  export const store = configureStore({
    reducer: {
      auth: authReducer,
      branches: branchreducer,
      employees:employeereducer,
      offers:offerreducer,
       inventory:inventoryreducer,
      cart:cartreducer,
      employee:employeesreducer,
    },
  });

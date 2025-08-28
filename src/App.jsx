import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Screens/Login";
import SignUp from "./Screens/Signup";
import Dashboard from "./Screens/Admin/Dashboard";
import ProtectedRoute from "./Routes/ProtectedRoute";
import GetAuth from "./Routes/GetAuth";
import Settings from "./Screens/Setting";
import BranchManagement from "./Screens/Admin/BranchManage";
import EmployeeList from "./Screens/Admin/EmployeeManage";
import Offer from "./Screens/Admin/OfferScreen";
import InventoryManagementScreen from "./Screens/Admin/InventoryScreen";
import ProductList from "./Screens/User/Products";
import ProductDetail from "./Screens/User/ProductDescription";
import Cart from "./Screens/User/Cart";
import DashboardUser from './Screens/User/DashboardUser'
 import BranchReview from'./Screens/User/BranchReviews'
import ProductCurd from './Screens/Admin/ProductCurd'
import Notfound from "./Screens/Notfound";
import BranchDash from './Screens/BranchManager/Dashboard'
import BranchInventory from "./Screens/BranchManager/BranchInventory";
import Products from './Screens/User/Product'
import Employee from './Screens/User/EmployeeScreen'
import Review from './Screens/BranchManager/Review'
import Orders from './Screens/BranchManager/Orders'

function App() {
 

  return (
    <Router>
      <Routes>
        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route element={<GetAuth/>}>
       
        <Route
          path="/login"
          element={
              <Login />
          }
        />
        <Route
          path="/signup"
          element={
              <SignUp />
          }
        />
        </Route>
        <Route element={<ProtectedRoute/>}>
        <Route
          path="/Home" element={<DashboardUser/>}>
          <Route path="products" element={<ProductList/>}></Route>
             <Route path="products/:id" element={<ProductDetail/>}/>
             <Route path="cart" element={<Cart/>}></Route>
             <Route path="review" element={<BranchReview/>}></Route>
        </Route>

        <Route path="Admin">
          <Route>
             <Route path="dashboard" element={<Dashboard />}>
             <Route path="branch" element={<BranchManagement/>}></Route>
             <Route path="employees" element={<EmployeeList/>}></Route>
             <Route path="offers" element={<Offer/>}></Route>
             <Route path="inventory" element={<InventoryManagementScreen/>}></Route>
             <Route path="products" element={<ProductCurd/>}></Route>
             </Route>
          </Route>
          </Route>
          <Route path="branch" element={<BranchDash/>}>
            <Route path="inventory" element={<BranchInventory/>}></Route>
             <Route path="productlist" element={<Products/>}></Route>
             <Route path="employee" element={<Employee/>}></Route>
             <Route path="review" element={<Review/>}></Route>
             <Route path="orders" element={<Orders/>}></Route>
          </Route>
        </Route>
          <Route path="/*" element={<Notfound/>}/>
      </Routes>
    </Router>
  );
}

export default App;

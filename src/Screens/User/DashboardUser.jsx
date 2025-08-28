import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Drawer from "../Components/Drawer";
import Footer from "../Components/Footer";
import "./Dashboard.css";

// Simulate getting user role (replace with your own logic, e.g., from Redux or localStorage)
const getUserRole = () => {
  // Example: return "admin" | "branchManager" | "user"
  return localStorage.getItem("role") || "user";
};

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const role = getUserRole(); // Get current user's role

  const menuItems = [
    {
      label: "Product",
      icon: "🛍️",
      path: "/home/products",
      roles: ["admin", "branchManager", "user"], // accessible by all
    },
    {
      label: "Reviews",
      icon: "👥",
      path: "/home/review",
      roles: ["admin", "user"], // both admin & user
    },
    {
      label: "Cart",
      icon: "🛒",
      path: "/home/cart",
      roles: ["admin", "user"], // both admin & user
    },
    
  ];

  // Filter menu items by user role
  const allowedItems = menuItems.filter((item) => item.roles.includes(role));

  return (
    <div className="dashboard-container">
      <Drawer
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        menuItems={allowedItems}
        appPath="/home/products"
      />

      <main className={`dashboard-main ${isSidebarOpen ? "shifted" : ""}`}>
        <div className="content-area">
          <Outlet />
        </div>
        <Footer />
      </main>
    </div>
  );
}

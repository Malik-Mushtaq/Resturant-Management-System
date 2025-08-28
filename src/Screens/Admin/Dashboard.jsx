import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Drawer from "../Components/Drawer";
import Footer from "../Components/Footer";
import "./Dashboard.css";

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  

  const menuItems = [
   
    {
      label: "Branch Management",
      icon: "🏢",
      path: "/admin/dashboard/branch",
      roles: ["admin"],
    },
    {
      label: "Product Management",
      icon: "🛍️",
      path: "/admin/dashboard/products",
      roles: ["admin", "branchManager"],
    },
    {
      label: "Inventory Management",
      icon: "📦",
      path: "/admin/dashboard/inventory",
      roles: ["admin", "branchManager"],
    },
    {
      label: "Employee List",
      icon: "👥",
      path: "/admin/dashboard/employees",
      roles: ["admin"],
    },
    {
      label: "Offers & Discounts",
      icon: "🎁",
      path: "/admin/dashboard/offers",
      roles: ["admin", "branchManager"],
    },
  ];

  return (
    <div className="dashboard-container">
      <Drawer
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        menuItems={menuItems}
        appPath="/admin/dashboard/branch"
      />

      {/* Main content area */}
      <main className={`dashboard-main ${isSidebarOpen ? "shifted" : ""}`}>
        <div className="content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

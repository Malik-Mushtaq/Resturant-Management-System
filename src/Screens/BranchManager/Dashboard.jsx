import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Drawer from "../Components/Drawer";
import Footer from "../Components/Footer";
import "./Dashboard.css";

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
   
    {
      label: "Branch Inventory",
      icon: "🏢",
      path: "/branch/inventory",
      roles: ["branchManager"],
    },
    {
      label: "Orders",
      icon: "🛍️",
      path: "/branch/orders",
      roles: ["branchManager"],
    },
    {
      label: "Product List",
      icon: "🛍️",
      path: "/branch/productlist",
      roles: ["admin", "branchManager"],
    },
    {
      label: "Employee Management ",
      icon: "👥",
      path: "/branch/employee",
      roles: ["admin"],
    },
    {
      label: "Review",
      icon: "✍️",
      path: "/branch/review",
      roles: ["admin", "branchManager"],
    },
  ];

  return (
    <div className="dashboard-container">
      <Drawer
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        menuItems={menuItems}
        appPath="/branch/inventory"
      />

      {/* Main content area */}
      <main className={`dashboard-main ${isSidebarOpen ? "shifted" : ""}`}>
        <div className="content-area">
          <Outlet />
        </div>
        <Footer />
      </main>
    </div>
  );
}

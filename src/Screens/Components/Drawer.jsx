import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Drawer.css";

export default function Drawer({ isSidebarOpen, setIsSidebarOpen, menuItems = [], appPath }) {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState({});

  const role = localStorage.getItem("role") || "guest";
  const branchName = localStorage.getItem("name") || "Guest";

  const appName = role.toLowerCase() === "user" ? "🍔 Foodie's Hub" : branchName.toUpperCase();

  const user = {
    name: branchName,
    avatar: branchName.charAt(0).toUpperCase(),
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const toggleSubmenu = (label) => {
    setSubmenuOpen((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <div className="drawer-layout">
      {/* Top Navbar */}
      <header className="top-navbar">
        <button
          aria-label="Toggle sidebar"
          className="menu-btn"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          ☰
        </button>

        <h2 className="drawer-title">
          <NavLink to={appPath} onClick={() => setIsSidebarOpen(false)} style={{ textDecoration: "none", color: "inherit" }}>
            {appName}
          </NavLink>
        </h2>

        <div
          className="user-profile"
          onClick={() => setDropdownOpen(!dropdownOpen)}
          tabIndex={0}
          role="button"
          aria-haspopup="true"
          aria-expanded={dropdownOpen}
        >
          <div className="user-avatar">{user.avatar}</div>
          <span className="user-name">{user.name}</span>

          {dropdownOpen && (
            <div className="dropdown-menu">
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </header>

      {/* Sidebar */}
      <aside className={`drawer-sidebar ${isSidebarOpen ? "open" : ""}`} role="navigation">
        {menuItems.map((item, index) => {
          const hasChildren = Array.isArray(item.children) && item.children.length > 0;

          if (hasChildren) {
            const isOpen = submenuOpen[item.label] || false;
            return (
              <div className="submenu" key={index}>
                <button
                  className="submenu-toggle"
                  onClick={() => toggleSubmenu(item.label)}
                  aria-expanded={isOpen}
                >
                  {item.icon} {item.label} {isOpen ? "▲" : "▼"}
                </button>
                {isOpen && (
                  <div className="submenu-items">
                    {item.children.map((child, childIdx) => (
                      <NavLink
                        key={childIdx}
                        to={child.path}
                        onClick={() => setIsSidebarOpen(false)}
                        className={({ isActive }) => (isActive ? "active-link" : "")}
                      >
                        {child.icon} {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink
              key={index}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              {item.icon} {item.label}
            </NavLink>
          );
        })}
      </aside>

      {/* Mobile Backdrop */}
      {isSidebarOpen && <div className="backdrop" onClick={() => setIsSidebarOpen(false)}></div>}
    </div>
  );
}

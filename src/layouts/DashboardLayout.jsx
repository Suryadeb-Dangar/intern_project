import React, { useContext, useState } from "react";
import { Outlet, Navigate } from "react-router-dom";
import Sidebar from "../components/dashboard/sidebar/Sidebar";
import { ThemeContext } from "../context/ThemeContext";
import { Menu } from "lucide-react";
import "../styles/dashboard.css";

const DashboardLayout = () => {
  const { darkMode } = useContext(ThemeContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={darkMode ? "App dark" : "App"}>
      {/* Sidebar backdrop for mobile viewports */}
      {sidebarOpen && (
        <div 
          className="sidebar-backdrop" 
          onClick={() => setSidebarOpen(false)} 
        />
      )}

      {/* Sidebar Drawer Wrapper */}
      <div className={`sidebar-wrapper ${sidebarOpen ? "open" : ""}`}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      <div className="MainContainer">
        {/* Mobile top header (visible only on mobile/tablet) */}
        <header className="mobile-header">
          <button 
            className="menu-toggle-btn" 
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={24} />
          </button>
          <div className="mobile-logo">Vinayak CRM</div>
          <div style={{ width: 24 }}></div> {/* Spacer to align title centered */}
        </header>

        <main className="Main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
export default DashboardLayout;
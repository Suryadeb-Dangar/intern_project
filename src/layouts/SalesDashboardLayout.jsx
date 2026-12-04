import React, { useContext, useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import Sidebar from "../components/dashboard/sidebar/Sidebar";
import Navbar from "../components/dashboard/Navbar/Navbar";
import { ThemeContext } from "../context/ThemeContext";
import { SalesSidebarData } from "../data/SalesSidebarData";
import "../styles/dashboard.css";

const SalesDashboardLayout = () => {
  const { darkMode } = useContext(ThemeContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={darkMode ? "App dark" : "App"}>
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className={`sidebar-wrapper ${sidebarOpen ? "open" : ""}`}>
        <Sidebar
          onClose={() => setSidebarOpen(false)}
          menuData={SalesSidebarData}
          basePath="/sales-dashboard"
        />
      </div>

      <div className="MainContainer">
        <header className="mobile-header">
          <button
            className="menu-toggle-btn"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>

          <div className="mobile-logo">Vinayak CRM</div>

          <div style={{ width: 24 }} />
        </header>

        <main className="Main min-w-0 w-full overflow-x-hidden">
          <Navbar />

          <div className="w-full min-w-0 overflow-x-hidden">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default SalesDashboardLayout;

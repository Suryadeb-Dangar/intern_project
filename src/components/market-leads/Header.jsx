import React from "react";
import { Search, Bell, HelpCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="ml-header">
      <h2 className="ml-header-title">Market Lead Manager</h2>

      <div className="ml-header-actions">
        <div className="ml-search-box">
          <Search className="ml-search-icon" size={16} />
          <input
            type="text"
            placeholder="Search leads, sources..."
            className="ml-search-input"
          />
        </div>

        <button className="ml-btn-outline">TEAM VIEW</button>
        <button className="ml-btn-outline">EXPORT CSV</button>

        <button className="ml-icon-btn">
          <Bell size={18} />
        </button>
        <button className="ml-icon-btn">
          <HelpCircle size={18} />
        </button>
      </div>
    </header>
  );
}

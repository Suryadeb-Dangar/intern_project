// src/components/market-leads-seller/ProfileHeader.jsx
import React from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProfileHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="top-header">
      <div className="header-left">
        <button
          className="back-btn"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>
        <div className="breadcrumbs">
          Leads <span>&gt;</span> <strong>Julianne Sterling</strong>
        </div>
      </div>
      <div className="header-actions">
        <button className="btn-outline">TEAM VIEW</button>
        <button className="btn-outline">EXPORT CSV</button>
      </div>
    </header>
  );
};

export default ProfileHeader;

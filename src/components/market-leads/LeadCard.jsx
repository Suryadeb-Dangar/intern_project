// src/components/market-leads/LeadCard.jsx
import React from "react";
import { ChevronRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function LeadCard({
  icon: Icon,
  name,
  email,
  badgeText,
  badgeType = "red",
  interestText,
  interestIcon: InterestIcon,
  sourceText,
  sourceIcon: SourceIcon,
  timeText,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleActionProfile = () => {
    const isSales = location.pathname.startsWith("/sales-dashboard");
    navigate(isSales ? "/sales-dashboard/lead-profile" : "/dashboard/lead-profile");
  };

  return (
    <div className="ml-lead-card">
      <div>
        <div className="ml-card-header">
          <div className="ml-user-info">
            <div className="ml-avatar-box">{Icon && <Icon size={20} />}</div>
            <div>
              <h4 className="ml-user-name">{name}</h4>
              <p className="ml-user-email">{email}</p>
            </div>
          </div>
          <span
            className={`ml-status-badge ${
              badgeType === "gray"
                ? "ml-status-badge-gray"
                : "ml-status-badge-red"
            }`}
          >
            {badgeText}
          </span>
        </div>
        <div className="ml-card-details">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontStyle: "italic",
            }}
          >
            {InterestIcon && <InterestIcon size={14} color="#888" />}
            <span>{interestText}</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "11px",
              color: "#888",
              textTransform: "uppercase",
            }}
          >
            {SourceIcon && <SourceIcon size={14} color="#888" />}
            <span>SOURCE: {sourceText}</span>
          </div>
        </div>
      </div>
      <div className="ml-card-footer">
        <span
          style={{
            fontSize: "10px",
            fontWeight: "800",
            color: "#aaa",
            textTransform: "uppercase",
          }}
        >
          {timeText}
        </span>
        <button className="ml-btn-tile-action" onClick={handleActionProfile}>
          VIEW PROFILE <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

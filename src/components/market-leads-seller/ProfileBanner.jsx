import React from "react";
import {
  Building,
  Phone,
  MessageCircle,
  FileText,
  Calendar,
} from "lucide-react";

const ProfileBanner = () => {
  return (
    <section className="profile-banner-card">
      <div className="profile-info-section">
        <img
          src="https://i.pravatar.cc/150?img=47"
          alt="Julianne Sterling"
          className="profile-avatar"
        />
        <div className="profile-details">
          <div className="name-row">
            <h1>Julianne Sterling</h1>
            <span className="badge high-value">☆ HIGH VALUE</span>
          </div>
          <div className="job-title">
            <Building size={16} /> CEO, Lux Industries
          </div>

          <div className="stats-row">
            <div className="stat-box">
              <span className="stat-label">BUDGET</span>
              <span className="stat-value">₹5 Cr</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">CAPTURE DATE</span>
              <span className="stat-value">Oct 12, 2023</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">TIMELINE</span>
              <span className="stat-value">3 Months</span>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-action-buttons">
        <button className="action-btn call-btn">
          <Phone size={16} /> Call
        </button>
        <button className="action-btn whatsapp-btn">
          <MessageCircle size={16} /> WhatsApp
        </button>
        <button className="action-btn note-btn">
          <FileText size={16} /> Note
        </button>
        <button className="action-btn followup-btn">
          <Calendar size={16} /> Follow-up
        </button>
      </div>
    </section>
  );
};

export default ProfileBanner;

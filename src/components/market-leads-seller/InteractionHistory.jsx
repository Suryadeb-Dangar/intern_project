import React from "react";
import { Calendar, Plus } from "lucide-react";

const InteractionHistory = () => {
  return (
    <div className="info-card history-card">
      <div className="card-header space-between">
        <div className="header-left">
          <Calendar size={18} className="card-icon" />
          <h3>Interaction History</h3>
        </div>
        <button className="btn-text">
          <Plus size={14} /> Add Note
        </button>
      </div>

      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-marker"></div>
          <div className="timeline-content">
            <div className="timeline-meta">
              <strong>Yesterday • 16:45</strong> | Note by Marcus
            </div>
            <div className="timeline-box">
              Client requested a virtual tour of the Vineyard Estate. Arranged
              for tomorrow at 10 AM. Emphasized interest in the wine cellar
              capacity.
            </div>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-marker automated"></div>
          <div className="timeline-content">
            <div className="timeline-meta">
              <strong>Oct 12 • 14:30</strong> | Automated
            </div>
            <div className="timeline-text">
              Lead captured via Facebook Ads campaign (Luxury Estates Q4).
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractionHistory;

import React from "react";
import { Building } from "lucide-react";

const InterestProfile = () => {
  return (
    <div className="info-card">
      <div className="card-header">
        <Building size={18} className="card-icon" />
        <h3>Interest Profile</h3>
      </div>
      <div className="card-body">
        <div className="target-property">
          <span className="item-label">TARGET PROPERTY</span>
          <h4>Vineyard Estate - Plot #42</h4>
        </div>
        <button className="btn-suggestions">
          <Building size={16} /> View Property Suggestions
        </button>
      </div>
    </div>
  );
};

export default InterestProfile;

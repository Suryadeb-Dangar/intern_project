import React from "react";
import { CheckCircle2, CircleDot, ChevronDown } from "lucide-react";

const PipelineStatus = () => {
  return (
    <div className="info-card pipeline-card">
      <div className="card-header">
        <h3 className="small-heading">PIPELINE STATUS</h3>
      </div>

      <div className="stepper">
        <div className="step completed">
          <CheckCircle2 size={20} className="step-icon" />
          <span>New Lead</span>
        </div>
        <div className="step-connector"></div>
        <div className="step active">
          <CircleDot size={20} className="step-icon" />
          <span>Contacted</span>
        </div>
        <div className="step-connector"></div>
        <div className="step pending">
          <div className="empty-circle"></div>
          <span>Negotiating</span>
        </div>
        <div className="step-connector"></div>
        <div className="step pending">
          <div className="empty-circle"></div>
          <span>Won</span>
        </div>
      </div>

      <div className="update-status">
        <span className="item-label">UPDATE STATUS</span>
        <div className="dropdown">Contacted</div>
      </div>
    </div>
  );
};

export default PipelineStatus;

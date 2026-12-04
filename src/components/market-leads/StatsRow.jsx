import React from "react";
import { TrendingUp, CheckCircle2 } from "lucide-react";

export default function StatsRow() {
  return (
    <div className="ml-stats-grid">
      <div className="ml-stat-card">
        <div>
          <p className="ml-stat-label">TOTAL ACTIVE LEADS</p>
          <h3 className="ml-stat-value">1,284</h3>
        </div>
        <div className="ml-stat-footer ml-stat-footer-red">
          <TrendingUp size={14} />
          <span>+12% from last month</span>
        </div>
      </div>

      <div className="ml-stat-card">
        <div>
          <p className="ml-stat-label">CONVERSION RATE</p>
          <h3 className="ml-stat-value ml-stat-value-dark">4.82%</h3>
        </div>
        <div className="ml-stat-footer ml-stat-footer-blue">
          <CheckCircle2 size={14} />
          <span>Benchmark: 3.5%</span>
        </div>
      </div>

      <div className="ml-stat-card">
        <div>
          <p className="ml-stat-label">TOP LEAD SOURCE</p>
          <h3 className="ml-stat-title-text">Facebook Ads</h3>
        </div>
        <div className="ml-stat-footer" style={{ color: "#666" }}>
          <span>642 new leads</span>
        </div>
      </div>

      <div className="ml-stat-card ml-stat-card-highlight">
        <div>
          <p className="ml-stat-label">PROJECTED REVENUE</p>
          <h3 className="ml-stat-value">₹35 Cr</h3>
        </div>
        <p className="ml-stat-footer-italic">High-Confidence Pipeline</p>
      </div>
    </div>
  );
}

import React from "react";
import "./CallHistory.css";

function CallHistory() {
  return (
    <div className="callCard">
      <div className="callHeader">
        <h3>Call History</h3>
        <span className="today">Today</span>
      </div>

      <div className="callRow">
        <div>
          <h4>Advisor Consultation</h4>
          <p>Elena Rodriguez</p>
        </div>

        <div className="callStatus">
          <span>18m 42s</span>
          <small>Completed</small>
        </div>
      </div>

      <div className="callRow">
        <div>
          <h4>Priority Support</h4>
          <p>Michael Johnson</p>
        </div>

        <div className="callStatus">
          <span>04m 12s</span>
          <small>Resolved</small>
        </div>
      </div>

      <div className="callRow">
        <div>
          <h4>Portfolio Review</h4>
          <p>Investment Team</p>
        </div>

        <div className="callStatus">
          <span>12m 18s</span>
          <small>Completed</small>
        </div>
      </div>

      <div className="totalCall">
        <p>Total Talk Time</p>
        <h2>2h 45m</h2>
      </div>
    </div>
  );
}

export default CallHistory;
          
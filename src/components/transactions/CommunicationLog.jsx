import React from "react";
import "./CommunicationLog.css";

function CommunicationLog() {
  return (
    <div className="communicationCard">
      <div className="cardHeader">
        <h3>Communication Log</h3>
        <span className="status">LIVE</span>
      </div>

      <div className="logItem">
        <div>
          <h4>Support Ticket #921</h4>
          <p>Opened 2 hours ago</p>
        </div>
        <span className="badge open">Open</span>
      </div>

      <div className="logItem">
        <div>
          <h4>Advisor Chat</h4>
          <p>Elena Rodriguez</p>
        </div>
        <span className="badge-active">Active</span>
      </div>

      <div className="logItem">
        <div>
          <h4>Archive</h4>
          <p>Last updated yesterday</p>
        </div>
        <span className="badge archive">View</span>
      </div>

      <button className="supportBtn">Open Support Hub</button>
    </div>
  );
}

export default CommunicationLog;

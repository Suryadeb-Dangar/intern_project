import React from "react";
import "./SummaryCards.css";

function SummaryCards() {
  return (
    <div className="summaryCards">

      <div className="summaryCard">
        <h4>Total Balance</h4>
        <h2>₹1,48,250</h2>
        <span className="positive">+8.4%</span>
      </div>

      <div className="summaryCard">
        <h4>Total Transactions</h4>
        <h2>1,248</h2>
        <span>Last 30 Days</span>
      </div>

      <div className="summaryCard">
        <h4>Pending</h4>
        <h2>12</h2>
        <span className="pendingText">Requires Action</span>
      </div>

    </div>
  );
}

export default SummaryCards;
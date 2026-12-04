import React from "react";
import "./Transactions.css";
import { Search, Bell, CircleHelp, Grid2x2 } from "lucide-react";
import SummaryCards from "../../components/transactions/SummaryCards";
import PaymentHistory from "../../components/transactions/PaymentHistory";
import CommunicationLog from "../../components/transactions/CommunicationLog";
import CallHistory from "../../components/transactions/CallHistory";

function Transactions() {
  return (
    <div className="transactions">
      <div className="topBar">
        <div className="title">
          <h1>Transactions</h1>
        </div>

        <div className="searchBox">
          <Search size={18} />
          <input type="text" placeholder="Search entries..." />
        </div>

        <div className="topIcons">
          <Bell />
          <CircleHelp />
          <Grid2x2 />
        </div>
      </div>

      {/* Dynamic Summary Cards Overview */}
      <SummaryCards />

      <div className="transactionContent">
        <div className="leftSide">
          <PaymentHistory />
        </div>

        <div className="rightSide">
          <CommunicationLog />
          <CallHistory />
        </div>
      </div>
    </div>
  );
}

export default Transactions;

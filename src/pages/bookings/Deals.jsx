import React from "react";
import "./Deals.css";
import { Plus, Filter, IndianRupee, TrendingUp, Handshake } from "lucide-react";

export default function Deals() {
  const pipeline = {
    negotiation: [
      { id: 1, title: "Green Valley Villa 4B", value: "₹2,50,00,000", client: "Ramesh K.", date: "Aug 15" },
      { id: 2, title: "Skyline Heights, Plot #42", value: "₹85,00,000", client: "Ananya S.", date: "Aug 18" }
    ],
    agreement: [
      { id: 3, title: "Crimson Commercial Space", value: "₹5,20,00,000", client: "Vikram D.", date: "Aug 10" }
    ],
    closing: [
      { id: 4, title: "Riverside Condos - 302", value: "₹1,15,00,000", client: "Sneha P.", date: "Aug 05" },
      { id: 5, title: "Palm Grove Estate", value: "₹3,40,00,000", client: "Rajesh M.", date: "Aug 08" }
    ],
    won: [
      { id: 6, title: "Ocean View Penthouse", value: "₹8,50,00,000", client: "Karan B.", date: "Jul 28" }
    ]
  };

  return (
    <div className="deals-page">
      <div className="deals-header">
        <div>
          <h1>Deals & Commission Pipeline</h1>
          <p>Track your active properties and potential payouts</p>
        </div>
        <div className="deals-actions">
          <button className="deals-btn">
            <Filter size={16} /> Filter
          </button>
          <button className="deals-btn primary">
            <Plus size={16} /> New Deal
          </button>
        </div>
      </div>

      <div className="deals-metrics">
        <div className="deal-metric-card">
          <div className="metric-info">
            <h4>Total Pipeline Value</h4>
            <h2>₹21,60,00,000</h2>
          </div>
          <div className="metric-icon" style={{ background: "#e8f0ff", color: "#3b5bdb" }}>
            <TrendingUp size={26} />
          </div>
        </div>

        <div className="deal-metric-card">
          <div className="metric-info">
            <h4>Expected Commission</h4>
            <h2>₹4,32,000</h2>
          </div>
          <div className="metric-icon" style={{ background: "#fff4dc", color: "#d98a00" }}>
            <IndianRupee size={26} />
          </div>
        </div>

        <div className="deal-metric-card">
          <div className="metric-info">
            <h4>Deals Won (This Month)</h4>
            <h2>1</h2>
          </div>
          <div className="metric-icon" style={{ background: "#e8f8ec", color: "#1f9d4c" }}>
            <Handshake size={26} />
          </div>
        </div>
      </div>

      <div className="kanban-board">
        {/* Negotiation */}
        <div className="kanban-column">
          <div className="column-header">
            <h3>
              <span className="column-badge" style={{ color: "#3b5bdb" }}>2</span>
              Negotiation
            </h3>
          </div>
          {pipeline.negotiation.map(deal => (
            <div className="deal-card" key={deal.id}>
              <div className="deal-value">{deal.value}</div>
              <div className="deal-title">{deal.title}</div>
              <div className="deal-meta">
                <div className="deal-client">
                  <div className="client-av">{deal.client.charAt(0)}</div>
                  {deal.client}
                </div>
                <span>{deal.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Agreement */}
        <div className="kanban-column">
          <div className="column-header">
            <h3>
              <span className="column-badge" style={{ color: "#d98a00" }}>1</span>
              Agreement Draft
            </h3>
          </div>
          {pipeline.agreement.map(deal => (
            <div className="deal-card" key={deal.id}>
              <div className="deal-value">{deal.value}</div>
              <div className="deal-title">{deal.title}</div>
              <div className="deal-meta">
                <div className="deal-client">
                  <div className="client-av">{deal.client.charAt(0)}</div>
                  {deal.client}
                </div>
                <span>{deal.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Closing */}
        <div className="kanban-column">
          <div className="column-header">
            <h3>
              <span className="column-badge" style={{ color: "#c2185b" }}>2</span>
              Closing & Payment
            </h3>
          </div>
          {pipeline.closing.map(deal => (
            <div className="deal-card" key={deal.id}>
              <div className="deal-value">{deal.value}</div>
              <div className="deal-title">{deal.title}</div>
              <div className="deal-meta">
                <div className="deal-client">
                  <div className="client-av">{deal.client.charAt(0)}</div>
                  {deal.client}
                </div>
                <span>{deal.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Won */}
        <div className="kanban-column">
          <div className="column-header">
            <h3>
              <span className="column-badge" style={{ color: "#1f9d4c" }}>1</span>
              Closed Won
            </h3>
          </div>
          {pipeline.won.map(deal => (
            <div className="deal-card" key={deal.id}>
              <div className="deal-value">{deal.value}</div>
              <div className="deal-title">{deal.title}</div>
              <div className="deal-meta">
                <div className="deal-client">
                  <div className="client-av" style={{ background: "#e8f8ec", color: "#1f9d4c" }}>
                    {deal.client.charAt(0)}
                  </div>
                  {deal.client}
                </div>
                <span>{deal.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

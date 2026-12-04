import React from "react";
import "./SiteVisits.css";
import { Plus, MapPin, Calendar, Clock, PhoneCall, CheckCircle, Clock3 } from "lucide-react";

export default function SiteVisits() {
  const visits = [
    {
      id: 1,
      clientName: "Ramesh Kumar",
      clientType: "Direct Buyer",
      property: "Green Valley Villa 4B",
      location: "North Estate",
      time: "10:30 AM",
      duration: "45 mins",
      status: "completed",
    },
    {
      id: 2,
      clientName: "Ananya Sharma",
      clientType: "Investor",
      property: "Skyline Heights, Plot #42",
      location: "West End",
      time: "02:00 PM",
      duration: "1 hour",
      status: "pending",
    },
    {
      id: 3,
      clientName: "Vikram Desai",
      clientType: "Corporate",
      property: "Crimson Commercial Space",
      location: "Downtown Park",
      time: "04:15 PM",
      duration: "30 mins",
      status: "confirmed",
    },
    {
      id: 4,
      clientName: "Sneha Pillai",
      clientType: "First-time Buyer",
      property: "Riverside Condos",
      location: "East Riverside",
      time: "09:00 AM",
      duration: "45 mins",
      status: "cancelled",
    },
  ];

  return (
    <div className="sv-page">
      {/* Top Header */}
      <div className="sv-topBar">
        <div>
          <h1>Site Visits & Showings</h1>
          <p>Manage your daily schedule and property tours</p>
        </div>
        <button className="sv-addBtn">
          <Plus size={18} /> Schedule Visit
        </button>
      </div>

      {/* KPI Cards */}
      <div className="sv-kpiRow">
        <div className="sv-kpiCard">
          <div className="sv-kpiIcon" style={{ background: "#e8f0ff", color: "#3b5bdb" }}>
            <Calendar size={24} />
          </div>
          <div className="sv-kpiInfo">
            <h3>12</h3>
            <p>Total This Week</p>
          </div>
        </div>
        <div className="sv-kpiCard">
          <div className="sv-kpiIcon" style={{ background: "#fff4dc", color: "#d98a00" }}>
            <Clock3 size={24} />
          </div>
          <div className="sv-kpiInfo">
            <h3>3</h3>
            <p>Pending Today</p>
          </div>
        </div>
        <div className="sv-kpiCard">
          <div className="sv-kpiIcon" style={{ background: "#e8f8ec", color: "#1f9d4c" }}>
            <CheckCircle size={24} />
          </div>
          <div className="sv-kpiInfo">
            <h3>8</h3>
            <p>Completed (7 Days)</p>
          </div>
        </div>
        <div className="sv-kpiCard">
          <div className="sv-kpiIcon" style={{ background: "#f3e5f5", color: "#7b1fa2" }}>
            <PhoneCall size={24} />
          </div>
          <div className="sv-kpiInfo">
            <h3>5</h3>
            <p>Follow-ups Needed</p>
          </div>
        </div>
      </div>

      {/* Content Layout */}
      <div className="sv-contentGrid">
        {/* Left Side: Today's Visits Table */}
        <div className="sv-card">
          <div className="sv-cardHeader">
            <h2>Today's Schedule</h2>
            <span className="sv-badge">{visits.length} Appointments</span>
          </div>

          <div className="sv-tableHeader">
            <span>CLIENT</span>
            <span>PROPERTY</span>
            <span>TIME</span>
            <span>STATUS</span>
          </div>

          <div>
            {visits.map((v) => (
              <div className="sv-visitRow" key={v.id}>
                <div className="sv-clientInfo">
                  <div className="sv-avatar" style={{ background: "var(--bg-surface-high)", color: "var(--color-primary)" }}>
                    {v.clientName.charAt(0)}
                  </div>
                  <div>
                    <h4>{v.clientName}</h4>
                    <p>{v.clientType}</p>
                  </div>
                </div>

                <div className="sv-property">
                  {v.property}
                  <span>
                    <MapPin size={10} style={{ display: "inline", marginRight: 2 }} />
                    {v.location}
                  </span>
                </div>

                <div className="sv-time">
                  {v.time}
                  <span>{v.duration}</span>
                </div>

                <div>
                  <span className={`sv-status ${v.status}`}>
                    {v.status.charAt(0).toUpperCase() + v.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Upcoming & Agent Stats */}
        <div className="sv-rightPanel">
          <div className="sv-upcomingCard">
            <h3>Upcoming This Week</h3>
            
            <div className="sv-upcomingItem">
              <div className="sv-dateBox">
                <span className="sv-day">12</span>
                <span className="sv-mon">AUG</span>
              </div>
              <div className="sv-upcomingInfo">
                <h4>Open House Event</h4>
                <p>Aspen Heights Luxury · 10:00 AM</p>
              </div>
            </div>

            <div className="sv-upcomingItem">
              <div className="sv-dateBox">
                <span className="sv-day">14</span>
                <span className="sv-mon">AUG</span>
              </div>
              <div className="sv-upcomingInfo">
                <h4>VIP Client Tour</h4>
                <p>Industrial Zone X · 02:30 PM</p>
              </div>
            </div>
          </div>

          <div className="sv-agentCard">
            <h3>My Performance</h3>
            <div className="sv-agentStat">
              <span>Showings Completed</span>
              <strong>42</strong>
            </div>
            <div className="sv-agentStat">
              <span>Conversion Rate</span>
              <strong>18.5%</strong>
            </div>
            <div className="sv-agentStat">
              <span>Client Rating</span>
              <strong>4.9 / 5</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

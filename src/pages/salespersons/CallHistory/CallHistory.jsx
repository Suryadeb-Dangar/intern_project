import React, { useContext, useState } from "react";
import {
  Search,
  Bell,
  Plus,
  Filter,
  Download,
  Phone,
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
} from "lucide-react";
import { ThemeContext } from "../../../context/ThemeContext";
import "../../../styles/callHistory.css";


const calls = [
  {
    name: "Marcus Thorne",
    phone: "(555) 012-9934",
    type: "Missed",
    duration: "--",
    date: "Oct 24, 2023, 10:30 AM",
    status: "NO ANSWER",
  },
  {
    name: "Sarah Jenkins",
    phone: "(555) 044-2211",
    type: "Incoming",
    duration: "12m 45s",
    date: "Oct 24, 2023, 09:15 AM",
    status: "COMPLETED",
  },
  {
    name: "The Millers",
    phone: "(555) 088-3344",
    type: "Outgoing",
    duration: "02m 10s",
    date: "Oct 23, 2023, 04:50 PM",
    status: "VOICEMAIL",
  },
  {
    name: "David Chen",
    phone: "(555) 011-5588",
    type: "Missed",
    duration: "--",
    date: "Oct 23, 2023, 02:12 PM",
    status: "NO ANSWER",
  },
  {
    name: "Elena Wagner",
    phone: "(555) 099-1122",
    type: "Incoming",
    duration: "08m 22s",
    date: "Oct 23, 2023, 11:05 AM",
    status: "COMPLETED",
  },
];

const CallHistory = () => {
  const { darkMode } = useContext(ThemeContext);
  const [selectedCall, setSelectedCall] = useState(null);
  return (
    
    <div className={`call-history-page ${darkMode ? "dark" : ""}`}>
      
      {/* Header */}
      <header className="call-header">
        <h1>Call History</h1>

        <div className="call-header-right">
          <div className="call-search">
            <Search size={18} />
            <input placeholder="Search callers, notes, or numbers..." />
          </div>

          <div className="call-notification">
  <Bell size={20} />
</div>

          <button className="new-log-btn">
            <Plus size={18} />
            New Log
          </button>
        </div>
      </header>

      {/* Statistics */}
      <section className="call-stats">
        <div className="call-stat-card">
          <p>TOTAL CALLS</p>
          <h2>1,284</h2>
          <span className="growth">↑ 12% from last month</span>
        </div>

        <div className="call-stat-card">
          <p>MISSED CALLS</p>
          <h2 className="danger">42</h2>
          <span>Requires attention</span>
        </div>

        <div className="call-stat-card">
          <p>AVG DURATION</p>
          <h2>04:12</h2>
          <span>Per connection</span>
        </div>

        <div className="call-stat-card">
          <p>SUCCESS RATE</p>
          <h2>88%</h2>
          <div className="success-line"></div>
        </div>
      </section>

      {/* Table */}
      <section className="calls-table-card">

        <div className="table-toolbar">

          <div className="call-tabs">
            <button className="active">All Calls</button>
            <button>Incoming</button>
            <button>Outgoing</button>
            <button>Missed</button>
          </div>

          <div className="table-actions">
            <button>
              <Filter size={16} />
              Filter
            </button>

            <button>
              <Download size={16} />
              Export
            </button>
          </div>

        </div>

        <div className="calls-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>CUSTOMER</th>
                <th>PHONE</th>
                <th>TYPE</th>
                <th>DURATION</th>
                <th>DATE & TIME</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {calls.map((call, index) => (
                <tr
  key={index}
  className="call-row"
  onClick={() => setSelectedCall(call)}
>

<td className="customer-name">
  <div className="call-avatar">
    {call.name.charAt(0)}
  </div>

  <span className="customer-name-text">
    {call.name}
  </span>
</td>
<td>{call.phone}</td>

<td>
  <span className={`call-type ${call.type.toLowerCase()}`}>
   {call.type === "Missed" && <PhoneMissed size={16} />}
   {call.type === "Incoming" && <PhoneIncoming size={16} />}
   {call.type === "Outgoing" && <PhoneOutgoing size={16} />}
   {call.type}
  </span>
   </td>

    <td>{call.duration}</td>

    <td>{call.date}</td>

     <td>
      <span className={`call-status ${call.status.toLowerCase().replace(" ", "-")}`}>
         {call.status}
          </span>
     </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="table-footer">
          <p>
            Showing <strong>1-5</strong> of <strong>1,284</strong> calls
          </p>

          <div className="pagination">
            <button>‹</button>
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <span>...</span>
            <button>45</button>
            <button>›</button>
          </div>
        </div>

      </section>
    </div>
  );
};

export default CallHistory;
import "../../../styles/customers.css";
import { useContext } from "react";
import { ThemeContext } from "../../../context/ThemeContext";
import CustomerCard from "../customer/CustomerCard";
import {
  MapPin,
  PhoneCall,
  MessageCircle,
  ArrowUpRight,
  Mail,
} from "lucide-react";

const customers = [
  {
    id: 1,
    name: "Alexander Vance",
    initials: "AV",
    location: "Manhattan, NY",
    email: "a.vance@enterprise.com",
    phone: "+1 (212) 555-0198",
    status: "INTERESTED",
    activity: "2h ago",
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    initials: "SJ",
    location: "Brooklyn, NY",
    email: "s.jenkins@enterprise.com",
    phone: "+1 (212) 555-0111",
    status: "NEGOTIATION",
    activity: "1d ago",
  },
  {
    id: 3,
    name: "Michael Rossi",
    initials: "MR",
    location: "Greenwich, CT",
    email: "m.rossi@enterprise.com",
    phone: "+1 (212) 555-0222",
    status: "QUALIFIED",
    activity: "3d ago",
  },
];
const Customers = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <div className={`customers-page ${darkMode ? "dark" : ""}`}>

      {/* LEFT PANEL */}
      <div className="customers-left">

        <div className="left-header">
          <h2>Active Leads</h2>
        </div>

        <input
          type="text"
          className="search-box"
          placeholder="Filter by name or status..."
        />
<div className="lead-stats">

  <div className="stat-box">
    <h3>24</h3>
    <p>Total Leads</p>
  </div>

  <div className="stat-box">
    <h3>8</h3>
    <p>Interested</p>
  </div>

  <div className="stat-box">
    <h3>5</h3>
    <p>Site Visits</p>
  </div>

</div>
      {customers.map((customer, index) => (
  <CustomerCard
    key={customer.id}
    customer={customer}
    active={index === 0}
  />
))}   
      </div>

      {/* RIGHT PANEL */}
      <div className="customers-right">

        <div className="customer-header">

          <div>
            <h2>Alexander Vance</h2>
            <p>📧 a.vance@enterprise.com</p>
            <p>📞 +1 (212) 555-0198</p>
          </div>
          <div className="customer-buttons">
            <button className="whatsapp-btn">WhatsApp</button>
            <button className="call-btn">Call Customer</button>
          </div>

        </div>
<div className="customer-stats">

    <div className="customer-stat-card">
      <h3>$4.5M</h3>
      <p>Budget</p>
    </div>

    <div className="customer-stat-card">
      <h3>8</h3>
      <p>Site Visits</p>
    </div>

    <div className="customer-stat-card">
      <h3>92%</h3>
      <p>Lead Score</p>
    </div>

    <div className="customer-stat-card">
      <h3>Today</h3>
      <p>Last Contact</p>
    </div>

  </div>

  <h2 className="section-title">Interested Properties</h2>

  <div className="property-section">

  </div>

        <div className="property-section">

          <div className="property-card">

  <img
    src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600"
    alt="property"
  />

  <div className="property-info">
    <h4>The Sky Loft, Manhattan</h4>
    <h3>$4,250,000</h3>
    <p>📍 New York, NY</p>
  </div>

</div>

<div className="property-card">

  <img
    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600"
    alt="property"
  />

  <div className="property-info">
    <h4>Coastal Point Villa</h4>
    <h3>$3,800,000</h3>
    <p>📍 Greenwich, CT</p>
  </div>

</div>

        </div>

        <div className="history-section">

          <div className="history-box">
            <h3>Activity History</h3>

        <p>
         <MapPin size={16} color="#b71c1c" />
          <strong> Site Visit Completed</strong>
         </p>
            <small>The Sky Loft - Today</small>

            <br />
            <br />

            <p>
            <Mail size={16} color="#f59e0b" />
              <strong> Price Negotiation Email</strong>
           </p>
            <small>Yesterday</small>
          </div>

          <div className="history-box">
            <h3>Follow-up History</h3>

            <p>
          <PhoneCall size={16} color="#2563eb" />
            <strong> Outbound Call</strong>
              <ArrowUpRight size={15} style={{ marginLeft: "6px" }} />
            </p>
            <small>12m 40s</small>

            <br />
            <br />

            <p>
            <MessageCircle size={16} color="#25D366" />
            <strong> WhatsApp Thread</strong>
            </p>
            <small>8 messages</small>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Customers;
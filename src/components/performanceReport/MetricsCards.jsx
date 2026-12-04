import {
  UserPlus,
  BadgeCheck,
  Eye,
  CalendarCheck,
  TrendingUp,
  BadgeDollarSign,
} from "lucide-react";

const MetricsCards = () => {
  return (
    <div className="metrics-container">

      <div className="metric-card">
        <UserPlus size={22} />
        <h4>Total Leads</h4>
        <h2>248</h2>
        <p>+18 this month</p>
      </div>

      <div className="metric-card">
        <BadgeCheck size={22} />
        <h4>Converted Leads</h4>
        <h2>82</h2>
        <p>33% Conversion</p>
      </div>

      <div className="metric-card">
        <Eye size={22} />
        <h4>Site Visits</h4>
        <h2>64</h2>
        <p>12 Pending</p>
      </div>

      <div className="metric-card">
        <CalendarCheck size={22} />
        <h4>Bookings</h4>
        <h2>27</h2>
        <p>This Month</p>
      </div>

      <div className="metric-card">
        <TrendingUp size={22} />
        <h4>Conversion Rate</h4>
        <h2>32%</h2>
        <p>↑ 5%</p>
      </div>

      <div className="metric-card">
        <BadgeDollarSign size={22} />
        <h4>Monthly Sales</h4>
        <h2>₹18.6L</h2>
        <p>Target 90%</p>
      </div>

    </div>
  );
};

export default MetricsCards;
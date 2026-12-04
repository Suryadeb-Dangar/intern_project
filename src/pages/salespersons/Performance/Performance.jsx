import React from "react";
import "./Performance.css";
import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  UserPlus,
  CircleCheck,
  Eye,
  CalendarCheck,
  TrendingUp,
  WalletCards,
} from "lucide-react";

const chartData = [
  { month: "Jan", sales: 18 },
  { month: "Feb", sales: 28 },
  { month: "Mar", sales: 22 },
  { month: "Apr", sales: 35 },
  { month: "May", sales: 42 },
  { month: "Jun", sales: 38 },
  { month: "Jul", sales: 52 },
];

const Performance = () => {
  return (
    <div className="performance-page">

      {/* ================= HEADER ================= */}
      <div className="performance-header">
        <div>
          <h1>My Performance</h1>
          <p>
            Track your sales performance and productivity in real time.
          </p>
        </div>

        <div className="performance-actions">
          <button className="export-btn">
            Export Report
          </button>

          <button className="filter-btn">
            Filter (This Month)
          </button>
        </div>
      </div>


      {/* ================= 6 STATISTICS CARDS ================= */}
      <div className="stats-grid">

{/* Total Leads */}
<div className="stat-card">
  <div className="stat-icon">
    <UserPlus size={18} />
  </div>

  <span className="stat-change">+12% ↗</span>

  <h5>TOTAL LEADS</h5>
  <h2>2,482</h2>
</div>


{/* Converted */}
<div className="stat-card">
  <div className="stat-icon">
    <CircleCheck size={18} />
  </div>

  <span className="stat-change">+8% ↗</span>

  <h5>CONVERTED</h5>
  <h2>842</h2>
</div>


{/* Site Visits */}
<div className="stat-card">
  <div className="stat-icon">
    <Eye size={18} />
  </div>

  <span className="stat-change">+15% ↗</span>

  <h5>SITE VISITS</h5>
  <h2>315</h2>
</div>


{/* Bookings */}
<div className="stat-card">
  <div className="stat-icon">
    <CalendarCheck size={18} />
  </div>

  <span className="stat-change">+6% ↗</span>

  <h5>BOOKINGS</h5>
  <h2>156</h2>
</div>


{/* Conversion */}
<div className="stat-card">
  <div className="stat-icon">
    <TrendingUp size={18} />
  </div>

  <span className="stat-change">+3.1% ↗</span>

  <h5>CONVERSION</h5>
  <h2>33.9%</h2>
</div>


{/* Monthly Sales */}
<div className="stat-card">
  <div className="stat-icon">
    <WalletCards size={18} />
  </div>

  <span className="stat-change">+15% ↗</span>

  <h5>MONTHLY SALES</h5>
  <h2>₹428k</h2>
</div>

</div>
      {/* ================= CHART + RECENT ACTIVITY ================= */}
      <div className="performance-middle">

        {/* ================= SALES TREND ================= */}
        <div className="chart-card">

  <div className="chart-header">

    <div className="chart-left">
      <h3>Sales Trend</h3>
      <p>Revenue performance across the current quarter</p>
    </div>

    <div className="chart-toggle">
      <button className="active">Current</button>
      <button>Previous</button>
    </div>

  </div>

  <div className="performance-chart">

    <ResponsiveContainer width="100%" height={300}>

    <LineChart
  data={chartData}
  margin={{
    top: 10,
    right: 10,
    left: 5,
    bottom: 25,
  }}
>

<XAxis
  dataKey="month"
  type="category"
  interval={0}
  axisLine={{
    stroke: "#dedede",
    strokeWidth: 1,
  }}
  tickLine={false}
  tickMargin={14}
  padding={{ left: 5, right: 5 }}
  tick={{
    fontSize: 11,
    fill: "#777",
  }}
/>
  

  <Tooltip cursor={false} />

  <Line
    type="monotone"
    dataKey="sales"
    stroke="#8b0d14"
    strokeWidth={3}
    dot={false}
  activeDot={false}
  />

</LineChart>

    </ResponsiveContainer>

  </div>

</div>

        {/* ================= RECENT ACTIVITY ================= */}
        <div className="recent-activity-card">

          <div className="recent-activity-header">
            <h3>Recent Activity</h3>
          </div>


          <div className="activity-list">

            {/* Activity 1 */}
            <div className="activity-row">

              <div className="activity-icon">
                ☎
              </div>

              <div className="activity-details">

                <div className="activity-title">
                  <strong>
                    Call with Sarah Jenkins
                  </strong>

                  <span>
                    10:30 AM
                  </span>
                </div>

                <small className="completed">
                  COMPLETED
                </small>

              </div>

            </div>


            {/* Activity 2 */}
            <div className="activity-row">

              <div className="activity-icon">
                ✉
              </div>

              <div className="activity-details">

                <div className="activity-title">
                  <strong>
                    Proposal Sent - Acme Inc.
                  </strong>

                  <span>
                    09:15 AM
                  </span>
                </div>

                <small className="pending">
                  PENDING
                </small>

              </div>

            </div>


            {/* Activity 3 */}
            <div className="activity-row">

              <div className="activity-icon">
                ✓
              </div>

              <div className="activity-details">

                <div className="activity-title">
                  <strong>
                    Contract Signed - Global X
                  </strong>

                  <span>
                    Yesterday
                  </span>
                </div>

                <small className="won">
                  WON
                </small>

              </div>

            </div>

          </div>


          <button className="view-activities-btn">
            View All Activities
          </button>

        </div>

      </div>


      {/* ================= BOTTOM 4 CARDS ================= */}
      <div className="bottom-performance-grid">

        {/* Sales Target */}
        <div className="bottom-card">

          <h5>SALES TARGET</h5>

          <div className="target-value">
            <strong>₹1.2M</strong>
            <span>75% of ₹1.6M</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: "75%" }}
            ></div>
          </div>

        </div>


        {/* Achievements */}
        <div className="bottom-card">

          <h5>ACHIEVEMENTS</h5>

          <div className="target-value">
            <strong>12 / 15</strong>
            <span>80%</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: "80%" }}
            ></div>
          </div>

        </div>


        {/* Productivity Score */}
        <div className="bottom-card productivity-card">

          <div className="score-circle">
            <span>92</span>
          </div>

          <h5>PRODUCTIVITY SCORE</h5>

        </div>


        {/* Next Milestone */}
        <div className="bottom-card milestone-card">

          <h3>Next Milestone</h3>

          <p>
            Platinum Circle Recognition
          </p>

          <button>
            View Roadmap
          </button>

        </div>

      </div>

    </div>
  );
};

export default Performance;
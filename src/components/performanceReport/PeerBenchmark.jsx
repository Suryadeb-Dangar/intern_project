import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { performanceData } from "../../data/PerformanceChartData";

const PeerBenchmark = () => {
  return (
    <div className="peer-card">
      <div className="section-header">
        <div>
          <h2>Performance Trend</h2>
          <p>Monthly Sales Overview</p>
        </div>

        <div className="toggle-buttons">
          <button className="active">6 Months</button>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={performanceData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />
          <YAxis />

          <Tooltip />
          <Legend />

          <Line
            type="monotone"
            dataKey="leads"
            stroke="#8b0d14"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            dataKey="bookings"
            stroke="#0d6efd"
            strokeWidth={3}
          />

          <Line
            type="monotone"
            dataKey="visits"
            stroke="#22c55e"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PeerBenchmark;
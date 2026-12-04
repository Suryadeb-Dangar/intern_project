import { useState } from "react";
import styles from "./Performance.module.css";
import { PerformanceData } from "../../../data/PerformanceData";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className={styles.customTooltip}>
        <p className={styles.tooltipLabel}>{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color, margin: "2px 0", fontSize: "12px" }}>
            {p.name === "closed" ? "✅ Closed" : "🎯 Target"}: <strong>{p.value}</strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Performance = ({ data = PerformanceData }) => {
  const [activeRange, setActiveRange] = useState("1M");
  const ranges = ["1D", "1W", "1M", "1Y"];

  return (
    <div className={styles.performance}>
      <div className={styles.performanceHeader}>
        <div>
          <h2>Sales &amp; Booking Performance</h2>
          <p className={styles.subtitle}>Monthly closed deals vs target</p>
        </div>

        <div className={styles.buttons}>
          {ranges.map((r) => (
            <button
              key={r}
              className={activeRange === r ? styles.activeRange : ""}
              onClick={() => setActiveRange(r)}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={210}>
       <LineChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "var(--color-on-surface-variant)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--color-on-surface-variant)" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={7}
            formatter={(v) => (v === "closed" ? "Closed Deals" : "Target")}
            wrapperStyle={{ fontSize: "11px", paddingTop: "4px" }}
          />
          <ReferenceLine y={30} stroke="var(--color-outline-variant)" strokeDasharray="4 4" />
          <Line
            dataKey="closed"
            name="closed"
            stroke="#d32f2f"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#d32f2f", strokeWidth: 0 }}
            activeDot={{ r: 6 }}
          />
          <Line
            dataKey="target"
            name="target"
            stroke="#f3a0a0"
            strokeWidth={2}
            strokeDasharray="5 4"
            dot={{ r: 3, fill: "#f3a0a0", strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Performance;
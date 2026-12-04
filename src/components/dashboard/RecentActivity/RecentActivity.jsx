import styles from "./RecentActivity.module.css";
import { RecentActivityData } from "../../../data/RecentActivityData";

const activityColors = [
  { bg: "#fff3e0", color: "#e65100" }, // orange — site visit
  { bg: "#e8f8ec", color: "#1f9d4c" }, // green — token deposit
  { bg: "#e8f0ff", color: "#3b5bdb" }, // blue — inquiry
  { bg: "#fce4ec", color: "#c2185b" }, // pink — agreement
  { bg: "#f3e5f5", color: "#7b1fa2" }, // purple — follow-up
];

const RecentActivity = ({ data = RecentActivityData }) => {
  return (
    <div className={styles.recentActivity}>
      <div className={styles.activityHeader}>
        <div>
          <h3>Recent Activity</h3>
          <p className={styles.activitySubtitle}>Latest CRM events</p>
        </div>
        <button>View All</button>
      </div>

      {data.map((item, index) => {
        const Icon = item.icon;
        const clr = activityColors[index % activityColors.length];

        return (
          <div className={styles.activityItem} key={index}>
            <div className={styles.leftSide}>
              <div
                className={styles.iconWrap}
                style={{ background: clr.bg, color: clr.color }}
              >
                <Icon size={16} />
              </div>

              <div>
                <h4>{item.title}</h4>
                <p>{item.type}</p>
              </div>
            </div>

            <div className={styles.activityRight}>
              <span className={styles.activityValue}>{item.amount}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RecentActivity;

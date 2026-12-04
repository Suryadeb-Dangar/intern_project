import styles from "./QuickActions.module.css";
import { QuickActionsData } from "../../../data/QuickActionsData";

const QuickActions = ({ data = QuickActionsData }) => {
  return (
    <div className={styles.QuickActions}>
      <h2>Quick Actions</h2>

      <div className={styles.actions}>
        {data.map((action, index) => {
          const Icon = action.icon;

          return (
            <div className={styles.actionCard} key={index}>
              <Icon />
              <span>{action.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;
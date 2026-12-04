import styles from "./AlertCard.module.css";

const AlertCard = ({
  data,
  variant = "broker",
}) => {
  return (
    <div className={styles.card}>
      {/* Header */}
      <div className={styles.header}>
        <h2>{data.title}</h2>
      </div>

      {/* Alert Sections */}
      {data.sections.map((section, sectionIndex) => (
        <div
          className={styles.section}
          key={sectionIndex}
        >
          <h4>{section.title}</h4>

          {section.items.map((item, itemIndex) => (
            <label
              className={styles.option}
              key={itemIndex}
            >
              <span>{item.title}</span>

              <input
                type="checkbox"
                defaultChecked={item.enabled}
              />
            </label>
          ))}
        </div>
      ))}
    </div>
  );
};

export default AlertCard;
import styles from "./SupportCard.module.css";

const SupportCard = ({
  data,
  variant = "broker",
}) => {
 return (
  <div className={styles.card}>
    <h2>{data.title}</h2>

    <p className={styles.subtitle}>
      {data.subtitle}
    </p>

    {data.items.map((item, index) => (
      <div
        className={styles.option}
        key={index}
      >
        <div>
          <h4>{item.title}</h4>
          <p>{item.subtitle}</p>
        </div>

        <button>{item.button}</button>
      </div>
    ))}
  </div>
);
};

export default SupportCard;
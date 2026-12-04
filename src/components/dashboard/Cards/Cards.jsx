import React from "react";
import styles from "./Cards.module.css";
import { CardsData } from "../../../data/CardsData";
const Cards = ({
  data = CardsData,
  variant = "broker",
}) => {
  return (
    <div
      className={`${styles.Cards} ${variant === "sales" ? styles.sales : styles.broker
        }`}>
      {data.map((card, index) => {
        const Icon = card.icon;
        return (
          <div className={styles.card} key={index}>
            <div className={styles.cardHeader}>
              <div>
                <span className={styles.badge}>{card.badge}</span>
                <h5>{card.title}</h5>
              </div>
              <div
                className={styles.cardIcon}
                style={{
                  background: card.color.iconBg,
                  color: card.color.iconColor,
                }}>
                <Icon />
              </div>
            </div>
            <h2>{card.value}</h2>
            <p>
              <span className={styles.changePositive}>{card.change}</span>{" "}
              {card.subtitle}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default Cards;
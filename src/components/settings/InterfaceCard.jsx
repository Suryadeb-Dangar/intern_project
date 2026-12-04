import styles from "./InterfaceCard.module.css";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

const InterfaceCard = ({
  data,
  variant = "broker",
}) => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={styles.card}>
      <h2>{data.title}</h2>

      {/* Display */}
      <div className={styles.section}>
        <h4>{data.display.title}</h4>

        <div className={styles.row}>
          <span>{data.display.label}</span>

          <div className={styles.themeButtons}>
            <button
              className={!darkMode ? styles.activeTheme : ""}
              onClick={() => darkMode && toggleTheme()}>
              Light
            </button>

            <button
              className={darkMode ? styles.activeTheme : ""}
              onClick={() => !darkMode && toggleTheme()}>
              Dark
            </button>
          </div>
        </div>
      </div>

      {/* Language */}
      <div className={styles.section}>
        <h4>{data.language.title}</h4>

        <select
          className={styles.select}
          defaultValue={data.language.default}
        >
          {data.language.options.map((language, index) => (
            <option key={index}>
              {language}
            </option>
          ))}
        </select>
      </div>

      {/* Currency */}
      <div className={styles.section}>
        <h4>{data.currency.title}</h4>

        <select
          className={styles.select}
          defaultValue={data.currency.default} >
          {data.currency.options.map((currency, index) => (
            <option key={index}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default InterfaceCard;
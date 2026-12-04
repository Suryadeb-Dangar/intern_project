import styles from "./Settings.module.css";
import SecurityCard from "./SecurityCard";
import AlertCard from "./AlertCard";
import InterfaceCard from "./InterfaceCard";
import SupportCard from "./SupportCard";

const Settings = ({
    variant = "broker",
    data,
}) => {
    return (
        <div className={styles.settings}>
            <div className={styles.header}>
                <h1>{data.header.title}</h1>

                <p>{data.header.subtitle}</p>
            </div>

            <div className={styles.topSection}>
                <SecurityCard
                    data={data.security}
                    variant={variant}
                />

                <AlertCard
                    data={data.alerts}
                    variant={variant}
                />
            </div>

            <div className={styles.bottomSection}>
                <InterfaceCard
                    data={data.interfaceData}
                    variant={variant}
                />

                <SupportCard
                    data={data.support}
                    variant={variant}
                />
            </div>

            <div className={styles.saveSection}>
                <div className={styles.saveText}>
                    <h3>{data.saveSection.title}</h3>
                    <p>{data.saveSection.subtitle}</p>
                </div>

                <button className={styles.saveButton}>
                    {data.saveSection.button}
                </button>
            </div>
        </div>
    );
};
export default Settings;
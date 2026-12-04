import styles from "./SecurityCard.module.css";

const SecurityCard = ({
    data,
    variant = "broker",
}) => {
    return (
        <div className={styles.card}>

            {/* Header */}

            <div className={styles.header}>
                <h2>{data.title}</h2>

                <span className={styles.badge}>
                    {data.badge}
                </span>
            </div>
            
                {/* Top Options */}

                <div className={styles.topOptions}>

                    {data.options.map((option, index) => (
                        <div
                            className={styles.optionCard}
                            key={index}
                        >
                            <div>
                                <h4>{option.title}</h4>
                                <p>{option.subtitle}</p>
                            </div>

                            <input
                                type="checkbox"
                                defaultChecked={option.enabled}
                            />
                        </div>
                    ))}

                </div>

                {/* Password */}

                <div className={styles.passwordSection}>
                    <div>
                        <h4>{data.password.title}</h4>
                        <p>{data.password.subtitle}</p>
                    </div>

                    <button className={styles.passwordButton}>
                        {data.password.button}
                    </button>
                </div>

                {/* Sessions */}

                <div className={styles.sessions}>
                    <div>
                        <h4>{data.sessions.title}</h4>
                        <p>{data.sessions.subtitle}</p>
                    </div>

                    <span className={styles.sessionsLink}>
                        {data.sessions.link}
                    </span>
                </div>

            </div>
            );
};

            export default SecurityCard;
import styles from "./Navbar.module.css";
import { Bell, Search } from "lucide-react";
import { useState } from "react";
import userImage from "../../../assets/imgs/img1.png";

const Navbar = ({
  userName = "A. Crimson",
  userRole = "Verified",
  userImg = userImage,
  variant = "broker",

}) => {
  const [search, setSearch] = useState("");

  return (
    <div
      className={`${styles.navbar} ${variant === "sales" ? styles.sales : styles.broker
        }`}
    >
      <div className={styles.searchBox}>
        <Search />
        <input
          type="text"
          placeholder="Search assets, transactions, markets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className={styles.navRight}>
        <Bell
          size={22}
          className={styles.bell}
          onClick={() => alert("No new notifications")}
        />

        <div className={styles.userInfo}>
          <div>
            <h4>{userName}</h4>
            <p>{userRole}</p>
          </div>

          <img src={userImage} alt="user" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;

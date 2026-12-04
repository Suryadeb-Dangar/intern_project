import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import styles from "./Sidebar.module.css";

import { SidebarData } from "../../../data/SidebarData";
import { LogOut, X } from "lucide-react";
import { UserData } from "../../../data/UserData";

const Sidebar = ({
  onClose,
  menuData = SidebarData,
  basePath = "/dashboard",
}) => {
  const navigate = useNavigate();

  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  return (
    <div className={styles.Sidebar}>
      <button
        className={styles.closeBtn}
        onClick={handleLinkClick}
        aria-label="Close menu"
      >
        <X size={22} />
      </button>

      <div className={styles.profile}>
        <img src={UserData.image} alt="Profile" />

        <div className={styles.profileInfo}>
          <h4>{UserData.name}</h4>
          <span>
            {localStorage.getItem("userRole")
              ? localStorage.getItem("userRole").charAt(0).toUpperCase() +
              localStorage.getItem("userRole").slice(1)
              : UserData.role}
          </span>
        </div>
      </div>

      <div className={styles.menu}>
        {menuData.map((item, index) => {
          return (
            <NavLink
              to={
                item.path === "/"
                  ? basePath
                  : `${basePath}${item.path}`
              }
              key={index}
              end
              className={({ isActive }) =>
                isActive
                  ? `${styles.menuItem} ${styles.active}`
                  : styles.menuItem
              }
              onClick={handleLinkClick}
            >
              {item.icon}
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </div>
      <div
        className={styles.logout}
        onClick={() => {
          if (window.confirm("Sign out?")) {
            handleLinkClick();
            navigate("/login");
          }
        }}
      >
        <LogOut />
        <span>Sign Out</span>
      </div>
    </div>
  );
};

export default Sidebar;

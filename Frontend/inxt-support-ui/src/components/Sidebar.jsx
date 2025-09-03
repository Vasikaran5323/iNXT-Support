import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users } from "lucide-react";
import styles from "../styles/Sidebar.module.css";

const links = [
  { to: "/admin-dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { to: "/user-management", label: "User Management", icon: <Users size={18} /> },
];

const Sidebar = ({ isOpen, onClose }) => (
  <aside
    className={`${styles.sidebar} ${isOpen ? styles.open : styles.closed}`}
  >
    <div className={styles.sidebarDivider}>
      {/* Header */}
      <div className={styles.header}>
        <span className={styles.logo}>iNXT <span style={{color:'#0ea5e9'}}>Support</span></span>
        <button
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close sidebar"
        >
          &times;
        </button>
      </div>

      {/* Links */}
      <nav className={styles.nav}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
          >
            <span>{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  </aside>
);

export default Sidebar;

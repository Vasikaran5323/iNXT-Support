import React, { useState, useRef, useEffect } from 'react';
import { UserCircle, LogOut, Menu } from 'lucide-react';
import styles from '../styles/Navbar.module.css';
import { toast } from 'react-toastify';

const Navbar = ({ onHamburgerClick }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.clear();
    toast.success("Logged out successfully!");
    setTimeout(() => {
      window.location.href = "/";
    }, 800);
  };

  return (
    <div className={styles.navbar}>
      {/* Hamburger */}
      <button
        className={styles.hamburger}
        onClick={onHamburgerClick}
        aria-label="Toggle sidebar"
      >
        <Menu size={22} />
      </button>

      

      {/* Profile */}
      <div className={styles.profileWrapper} ref={dropdownRef}>
        <button
          className={styles.profileButton}
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <UserCircle size={24} className={styles.profileIcon} />
          <span className={styles.employeeText}>{user?.employeeName }</span>
        </button>

        {dropdownOpen && (
          <div className={`${styles.dropdown} animate-fade-in`}>
            <button
              className={styles.logoutBtn}
              onClick={handleLogout}
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;

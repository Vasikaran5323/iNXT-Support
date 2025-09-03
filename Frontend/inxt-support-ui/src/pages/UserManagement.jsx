import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import UserTable from '../components/UserTable';
import { getAllUsers, deleteUser } from '../api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/UserManagement.module.css';

const UserManagement = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    setLoading(true);
    const data = await getAllUsers();
    setUsers(data);
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('No authentication token found. Please log in again.');
        return;
      }
      try {
        const res = await deleteUser(id, token);
        console.log('Delete user response:', res);
        if (res.status === "SUCCESS") {
          toast.success("User deleted successfully");
          fetchUsers();
        } else {
          toast.error(res.message || "Failed to delete");
        }
      } catch (error) {
        toast.error(error.message || 'An error occurred');
        console.error('Delete user error:', error);
      }
    }
  };

  const handleEdit = (user) => navigate("/update-user", { state: { user } });

  return (
    <div className={styles.wrapper}>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className={`${styles.content} ${sidebarOpen ? styles.contentShift : ''}`}>
        <Navbar onHamburgerClick={() => setSidebarOpen((open) => !open)} />
        <div className={styles.innerContainer}>
          <div className={styles.header}>
            <h2 className={styles.title}>User List ({users.length})</h2>
            <button
              className={styles.createButton}
              onClick={() => navigate("/create-user")}
            >
              + Create User
            </button>
          </div>
          <UserTable users={users} onEdit={handleEdit} onDelete={handleDelete} loading={loading} />
        </div>
      </div>
    </div>
  );
};

export default UserManagement;

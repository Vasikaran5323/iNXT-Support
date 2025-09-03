import React from 'react';
import { Pencil, Trash2 } from "lucide-react";
import styles from '../styles/userTable.module.css'; 

const ROLE_MAP = {
  1: 'Admin',
  2: 'Manager',
  3: 'Developer',
};

const UserTable = ({ users, onDelete, onEdit, loading }) => (
  <div className={styles.userTableWrapper}>
    {loading ? (
      <div className="text-center py-4 text-gray-500 text-sm">Loading users...</div>
    ) : (
      <table className={styles.userTable}>
        <thead>
          <tr>
            <th>Employee Code</th>
            <th>Name</th> {/* ✅ Added Name column */}
            <th>Email</th>
            <th>Role</th>
            <th>Mobile</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.umCode}</td>
              <td>{user.um_name}</td> {/* ✅ Show Name from user.um_name */}
              <td>{user.email}</td>
              <td>
                <span className={styles.roleBadge}>
                  {user.roleName || ROLE_MAP[user.roleId] || "Unknown"}
                </span>
              </td>
              <td>{user.mobileNo}</td>
              <td>
                <span
                  className={`${styles.statusBadge} ${user.frozenFlag === "N" ? styles.statusActive : styles.statusFrozen}`}
                >
                  {user.frozenFlag === "N" ? "Active" : "Frozen"}
                </span>
              </td>
              <td className="flex gap-2">
                <button
                  onClick={() => onEdit(user)}
                  className={`${styles.actionButton} ${styles.editButton}`}
                  title="Edit"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => onDelete(user.id)}
                  className={`${styles.actionButton} ${styles.deleteButton}`}
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
);

export default UserTable;

import React, { useState, useEffect } from 'react';
import { createUser, updateUser } from '../api';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import styles from '../styles/CreateOrUpdateUser.module.css';

const ROLES = [
    { value: 1, label: 'Admin' },
    { value: 3, label: 'Developer' },
    { value: 2, label: 'User' },
];

const CreateOrUpdateUser = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const [form, setForm] = useState({
        umCode: '',
        um_name: '',
        email: '',
        roleId: '',
        mobileNo: '',
    });

    useEffect(() => {
        if (location.state?.user) {
            const user = location.state.user;
            setForm({
                umCode: user.umCode || '',
                um_name: user.um_name || '',
                email: user.email || '',
                roleId: user.roleId || '',
                mobileNo: user.mobileNo || '',
            });
        }
    }, [location]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        const adminCode = localStorage.getItem("employeeCode");

        if (!form.umCode || !form.um_name || !form.email || !form.roleId || !form.mobileNo) {
            toast.error("All fields are required", { autoClose: 2000, hideProgressBar: true, theme: "colored" });
            return;
        }

        try {
            if (location.state?.user) {
                const res = await updateUser(location.state.user.id, form, token);
                if (res.status === "SUCCESS") {
                    toast.success("User updated successfully!", { autoClose: 2000, hideProgressBar: true, theme: "colored" });
                    navigate("/user-management");
                } else {
                    toast.error(res.message || "Failed to update", { autoClose: 2000, hideProgressBar: true, theme: "colored" });
                }
            } else {
                const res = await createUser(form, token, adminCode);
                if (res.status === "SUCCESS") {
                    toast.success(`User created successfully. Password: ${res.password}`, { autoClose: 2500, hideProgressBar: false, theme: "colored" });
                    navigate("/user-management");
                } else {
                    toast.error(res.message || "Failed to create", { autoClose: 2000, hideProgressBar: true, theme: "colored" });
                    console.log('Create user response:', res);
                }
            }
        } catch (error) {
            toast.error(error.message || 'An error occurred', { autoClose: 2000, hideProgressBar: true, theme: "colored" });
            console.error('Error:', error);
        }
    };

    return (
        <div className={styles.wrapper}>
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <div className={`${styles.content} ${sidebarOpen ? styles.contentShift : ''}`}>
                <Navbar onHamburgerClick={() => setSidebarOpen((open) => !open)} />
                <div className={styles.formContainer}>
                    <div className={styles.formBox}>
                        <h2 className={styles.title}>{location.state?.user ? "Update User" : "Create User"}</h2>
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.field}>
                                <label className={styles.label}>Employee Code</label>
                                <input
                                    type="text"
                                    name="umCode"
                                    placeholder="Employee Code"
                                    value={form.umCode}
                                    onChange={handleChange}
                                    className={styles.input}
                                />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Name</label>
                                <input
                                    type="text"
                                    name="um_name"
                                    placeholder="Employee Name"
                                    value={form.um_name}
                                    onChange={handleChange}
                                    className={styles.input}
                                />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className={styles.input}
                                />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Role</label>
                                <select
                                    name="roleId"
                                    value={form.roleId}
                                    onChange={handleChange}
                                    className={styles.select}
                                >
                                    <option value="">Select Role</option>
                                    {ROLES.map(role => (
                                        <option key={role.value} value={role.value}>{role.label}</option>
                                    ))}
                                </select>
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Mobile No</label>
                                <input
                                    type="text"
                                    name="mobileNo"
                                    placeholder="Mobile No"
                                    value={form.mobileNo}
                                    onChange={handleChange}
                                    className={styles.input}
                                />
                            </div>
                            <div className={styles.buttonRow}>
                                <button type="submit" className={styles.button}>
                                    {location.state?.user ? "save" : "save"}
                                </button>
                                <button
                                    type="button"
                                    className={styles.cancelButton}
                                    onClick={() => navigate("/user-management")}
                                >
                                    Cancel
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateOrUpdateUser;

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../styles/dashboard.css';

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        <Navbar onHamburgerClick={() => setSidebarOpen((open) => !open)} />
        <div className="max-w-5xl mx-auto mt-8">
          <h1 className="dashboard-title">Welcome to Admin Dashboard</h1>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

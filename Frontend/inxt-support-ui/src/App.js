import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/UserManagement';
import CreateOrUpdateUser from './pages/CreateOrUpdateUser';
import PrivateRoute from './components/PrivateRoute';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Admin Dashboard */}
        <Route
          path="/admin-dashboard"
          element={
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          }
        />

        {/* User Management */}
        <Route
          path="/user-management"
          element={
            <PrivateRoute>
              <UserManagement />
            </PrivateRoute>
          }
        />

        {/* Backward compatible User Management path */}
        <Route
          path="/admin-dashboard/user-management"
          element={
            <PrivateRoute>
              <UserManagement />
            </PrivateRoute>
          }
        />

        {/* Create or Update User */}
        <Route
          path="/create-user"
          element={
            <PrivateRoute>
              <CreateOrUpdateUser />
            </PrivateRoute>
          }
        />
        <Route
          path="/update-user"
          element={
            <PrivateRoute>
              <CreateOrUpdateUser />
            </PrivateRoute>
          }
        />

        {/* Catch all (404 or redirect to login) */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;

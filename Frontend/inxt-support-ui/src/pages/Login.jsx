import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { Eye, EyeOff } from 'lucide-react';
import 'react-toastify/dist/ReactToastify.css';
import './login.css';


import gif1 from '../assets/inxtgif1.gif';
import gif2 from '../assets/intgif2.gif';
import gif3 from '../assets/inxtgif3.gif';
import logo from '../assets/logo/logo.png';

const gifs = [gif1,gif2];

const Login = () => {
  const [employeeCode, setEmployeeCode] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [gifIndex, setGifIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setGifIndex((prev) => (prev + 1) % gifs.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!employeeCode.trim() || !password.trim()) {
      toast.error("All fields are required");
      return;
    }

    try {
      const response = await fetch("http://localhost:1211/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employeeCode, password }),
      });

      const data = await response.json();

      if (response.ok && data.status === "SUCCESS") {
        localStorage.setItem("employeeCode", data.employeeCode);
        localStorage.setItem("roleId", data.roleId);
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data));
        localStorage.setItem("employeeName", data.employeeName);
        toast.success("Login successful!");

        
        setTimeout(() => {
          if (data.roleId === 1) {
            navigate("/admin-dashboard");
          } else if (data.roleId === 3) {
            navigate("/developer-dashboard");
          } else {
            navigate("/default-dashboard");
          }
        }, 1000);
      } else {
        toast.error(data.message || "Invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Server error. Please try again later.");
    }
  };

  const handleReset = () => {
    setEmployeeCode('');
    setPassword('');
    setShowPassword(false);
  };

  return (
    <div className="login-wrapper">
      <img
        src={logo}
        alt="Company Logo"
        className="absolute -top-1.8 left-6 w-44 p-2"
      />
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="login-left ">
        <img src={gifs[gifIndex]} alt="Login Visual" className="login-gif" />
      </div>
      <div className="login-gap"></div>
      <div className="login-right ">
        <h2 className="login-title">Login</h2>
        <form onSubmit={handleLogin} className="login-form">
          <div>
            <label className="login-label">Employee Number</label>
            <input
              type="text"
              value={employeeCode}
              onChange={(e) => setEmployeeCode(e.target.value)}
              className="login-input"
              placeholder="Enter your Employee Number"
            />
          </div>
          <div className="login-password-wrapper">
            <label className="login-label">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-input pr-10"
              placeholder="Enter your password"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="password-icon-button"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          </div>
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center">
              <input type="checkbox" className="mr-2" id="rememberMe" />
              <label htmlFor="rememberMe" className="text-sm text-gray-600">Remember me</label>
            </div>
            <a href="#" className="forgot-link">Forgot Password?</a>
          </div>
          <div className="flex space-x-4 w-full">
            <button type="submit" className="login-button">Sign in</button>
            <button type="button" onClick={handleReset} className="login-button bg-gray-500 hover:bg-gray-600">Reset</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;

import React, { useState } from "react";
import LoginForm from "../../components/auth/LoginForm";
import ForgotPassword from "./ForgotPassword";
import SignUp from "./SignUp";
import ThemeToggle from "../../components/auth/ThemeToggle";
import RoleSelection from "../../components/auth/RoleSelection";
import authRightImg from "../../assets/auth-right.jpg";
import "../../styles/auth.css";

function Login() {
  const [currentPage, setCurrentPage] = useState("role");
  const [selectedRole, setSelectedRole] = useState(
    localStorage.getItem("userRole") || ""
  );
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleSelectRole = (role) => {
    setSelectedRole(role);
    localStorage.setItem("userRole", role);
    setCurrentPage("login");
  };

  return (
    <div className={`auth-page ${theme === "dark" ? "dark-theme" : ""}`}>
      <div className="auth-page">
        {/* Left panel – all inputs and buttons */}
        <div className="auth-left-panel">
          {currentPage === "role" && (
            <RoleSelection onSelectRole={handleSelectRole} />
          )}
          {currentPage === "login" && (
            <LoginForm 
              selectedRole={selectedRole}
              onNavigate={(page) => setCurrentPage(page)} 
            />
          )}
          {currentPage === "signup" && (
            <SignUp onNavigate={(page) => setCurrentPage(page)} />
          )}
          {currentPage === "forgot" && (
            <ForgotPassword onNavigate={(page) => setCurrentPage(page)} />
          )}
          {/* Sliding Theme Switch */}
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>

        {/* Right panel – image only */}
        <div className="auth-right-panel">
          <img src={authRightImg} alt="auth visual" className="logo-img" />
        </div>
      </div>
    </div>
  );
}

export default Login;

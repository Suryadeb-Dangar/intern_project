import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "./InputField";
import PasswordField from "./PasswordField";
import SignUpButton from "./SignUpButton";
import GoogleAuthButton from "./GoogleAuthButton";

const LoginForm = ({ onNavigate, selectedRole }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = (e) => {
  e.preventDefault();

  console.log("selectedRole =", selectedRole);

  if (selectedRole === "broker") {
    navigate("/dashboard");
  } else if (selectedRole === "salesperson") {
    navigate("/sales-dashboard");
  } else {
    alert("Please select a role.");
  }
};

  const displayRole = selectedRole
    ? selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)
    : "";

  return (
    <div className="login-form-container">
      {onNavigate && (
        <button
          type="button"
          className="link-btn-forgot"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            marginBottom: "12px",
            fontWeight: "600",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
          onClick={() => onNavigate("role")}
        >
          ← Change Role
        </button>
      )}
      <h2 className="welcome-heading">Welcome Back</h2>
      {displayRole && (
        <p className="login-role-tag">
          Signing in as <strong>{displayRole}</strong>
        </p>
      )}

      <form onSubmit={handleSubmit} className="login-form">
        <InputField
          label="Email Address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />

        <PasswordField value={formData.password} onChange={handleChange} />

        <button type="submit" className="btn-primary btn-signin">
          Sign In
        </button>
      </form>

      {/* Button Stack below Sign In */}
      <div className="auth-buttons-stack">
        <SignUpButton onClick={() => onNavigate && onNavigate("signup")} />
        <GoogleAuthButton onClick={() => console.log("Google click")} />

        {/* Single Forgot Password link at bottom */}
        <button
          type="button"
          className="link-btn-forgot"
          onClick={() => onNavigate && onNavigate("forgot")}
        >
          Forgot your password?
        </button>
      </div>
    </div>
  );
};

export default LoginForm;

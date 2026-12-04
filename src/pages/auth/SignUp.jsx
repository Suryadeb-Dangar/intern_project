import React, { useState } from "react";

const SignUp = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert("Sign Up Data Submitted");
    console.log("Sign Up Data:", formData);
  };

  const compactGroupStyle = { marginBottom: "8px" };
  const compactLabelStyle = { marginBottom: "2px", fontSize: "12px" };
  const compactInputStyle = { height: "36px", padding: "0 12px", fontSize: "13px" };
  const compactButtonStyle = { height: "42px", marginTop: "4px" };

  return (
    <div className="login-form-container">
      <h2 className="welcome-heading">Create Account</h2>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="input-group" style={compactGroupStyle}>
          <label htmlFor="fullName" style={compactLabelStyle}>Full Name</label>
          <input
            type="text" id="fullName" name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName} onChange={handleChange}
            style={compactInputStyle} required
          />
        </div>

        <div className="input-group" style={compactGroupStyle}>
          <label htmlFor="email" style={compactLabelStyle}>Email Address</label>
          <input
            type="email" id="email" name="email"
            placeholder="Enter your email"
            value={formData.email} onChange={handleChange}
            style={compactInputStyle} required
          />
        </div>

        <div className="input-group" style={compactGroupStyle}>
          <label htmlFor="password" style={compactLabelStyle}>Password</label>
          <input
            type="password" id="password" name="password"
            placeholder="Create a password"
            value={formData.password} onChange={handleChange}
            style={compactInputStyle} required
          />
        </div>

        <div className="input-group" style={compactGroupStyle}>
          <label htmlFor="confirmPassword" style={compactLabelStyle}>Confirm Password</label>
          <input
            type="password" id="confirmPassword" name="confirmPassword"
            placeholder="Confirm your password"
            value={formData.confirmPassword} onChange={handleChange}
            style={compactInputStyle} required
          />
        </div>

        <div className="auth-buttons-stack">
          <button type="submit" className="btn-primary btn-signup" style={compactButtonStyle}>
            Sign Up
          </button>
        </div>
      </form>

      <button type="button" className="link-btn" onClick={() => onNavigate("login")}>
        Already have an account? Sign In
      </button>
    </div>
  );
};

export default SignUp;

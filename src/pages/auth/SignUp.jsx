import React, { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../../../firebase";

const getAuthErrorMessage = (code) => {
  switch (code) {
    case "auth/email-already-in-use":
      return "An account with this email already exists.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    default:
      return "Sign up failed. Please try again.";
  }
};

const SignUp = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email.trim(),
        formData.password
      );

      await updateProfile(userCredential.user, {
        displayName: formData.fullName.trim(),
      });

      alert("Account created successfully! Please sign in.");
      onNavigate("login");
    } catch (err) {
      setError(getAuthErrorMessage(err.code));
    } finally {
      setLoading(false);
    }
  };

  const compactGroupStyle = { marginBottom: "8px" };
  const compactLabelStyle = { marginBottom: "2px", fontSize: "12px" };
  const compactInputStyle = { height: "36px", padding: "0 12px", fontSize: "13px" };
  const compactButtonStyle = { height: "42px", marginTop: "4px" };

  return (
    <div className="login-form-container">
      <h2 className="welcome-heading">Create Account</h2>

      {error && (
        <p style={{ color: "#e53e3e", fontSize: "13px", marginBottom: "10px" }}>
          {error}
        </p>
      )}

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="input-group" style={compactGroupStyle}>
          <label htmlFor="fullName" style={compactLabelStyle}>Full Name</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
            style={compactInputStyle}
            required
          />
        </div>

        <div className="input-group" style={compactGroupStyle}>
          <label htmlFor="email" style={compactLabelStyle}>Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            style={compactInputStyle}
            required
          />
        </div>

        <div className="input-group" style={compactGroupStyle}>
          <label htmlFor="password" style={compactLabelStyle}>Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Create a password (min. 6 characters)"
            value={formData.password}
            onChange={handleChange}
            style={compactInputStyle}
            required
          />
        </div>

        <div className="input-group" style={compactGroupStyle}>
          <label htmlFor="confirmPassword" style={compactLabelStyle}>Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            style={compactInputStyle}
            required
          />
        </div>

        <div className="auth-buttons-stack">
          <button
            type="submit"
            className="btn-primary btn-signup"
            style={compactButtonStyle}
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Sign Up"}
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
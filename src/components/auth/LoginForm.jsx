import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../firebase";
import InputField from "./InputField";
import PasswordField from "./PasswordField";
import SignUpButton from "./SignUpButton";
import GoogleAuthButton from "./GoogleAuthButton";

const getLoginErrorMessage = (code) => {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Invalid email or password.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/too-many-requests":
      return "Too many failed attempts. Please try again later.";
    default:
      return "Sign in failed. Please try again.";
  }
};

const LoginForm = ({ onNavigate, selectedRole }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!selectedRole) {
      setError("Please select a role first.");
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(
        auth,
        formData.email.trim(),
        formData.password
      );

      if (selectedRole === "broker") {
        navigate("/dashboard");
      } else if (selectedRole === "salesperson") {
        navigate("/sales-dashboard");
      } else {
        setError(`Dashboard for "${selectedRole}" is not configured yet.`);
      }
    } catch (err) {
      setError(getLoginErrorMessage(err.code));
    } finally {
      setLoading(false);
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

      {error && (
        <p style={{ color: "#e53e3e", fontSize: "13px", marginBottom: "10px" }}>
          {error}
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

        <button
          type="submit"
          className="btn-primary btn-signin"
          disabled={loading}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <div className="auth-buttons-stack">
        <SignUpButton onClick={() => onNavigate && onNavigate("signup")} />
        <GoogleAuthButton onClick={() => console.log("Google click")} />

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
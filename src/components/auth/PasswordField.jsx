import React from "react";
import InputField from "./InputField";

// Separated so a Show/Hide password toggle can be added later
const PasswordField = ({ value, onChange }) => {
  return (
    <InputField
      label="Password"
      type="password"
      name="password"
      value={value}
      onChange={onChange}
      placeholder="Enter your password"
    />
  );
};

export default PasswordField;

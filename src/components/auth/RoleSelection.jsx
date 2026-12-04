import React from "react";
import { HandCoins, Building2, ShieldCheck, Users } from "lucide-react";

const RoleSelection = ({ onSelectRole }) => {
  const roles = [
    {
      id: "broker",
      title: "Broker",
      description: "Manage properties, deals, and commission pipelines.",
      icon: <HandCoins size={28} />,
      color: "#e53e3e",
      bgLight: "rgba(229, 62, 62, 0.1)",
    },
    {
      id: "builder",
      title: "Builder",
      description: "Overview project layouts, site plans, and constructions.",
      icon: <Building2 size={28} />,
      color: "#3182ce",
      bgLight: "rgba(49, 130, 206, 0.1)",
    },
    {
      id: "owner",
      title: "Owner",
      description: "Track overall business performance, billing, and system metrics.",
      icon: <ShieldCheck size={28} />,
      color: "#319795",
      bgLight: "rgba(49, 151, 149, 0.1)",
    },
    {
      id: "salesperson",
      title: "Salesperson",
      description: "Follow up with client leads, log calls, and close bookings.",
      icon: <Users size={28} />,
      color: "#d69e2e",
      bgLight: "rgba(214, 158, 46, 0.1)",
    },
  ];

  return (
    <div className="role-selection-container">
      <h2 className="welcome-heading">Choose Your Role</h2>
      <p className="role-selection-subtitle">
        Select a persona to access your customized CRM workspace.
      </p>

      <div className="role-grid">
        {roles.map((role) => (
          <div
            key={role.id}
            className="role-card"
            onClick={() => onSelectRole(role.id)}
            style={{
              "--role-color": role.color,
              "--role-bg": role.bgLight,
            }}
          >
            <div className="role-icon-wrapper">{role.icon}</div>
            <div className="role-text">
              <h3>{role.title}</h3>
              <p>{role.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoleSelection;

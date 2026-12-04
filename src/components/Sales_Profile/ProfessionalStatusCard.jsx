import React from 'react';
import InfoField from './InfoField';

const ProfessionalStatusCard = ({ professionalStatus }) => {
  const { brokerStatus, employeeId, assignedBroker, license } =
    professionalStatus;

  return (
    <div className="profile-card professional-status-card">
      <div className="profile-card-header">
        <div className="profile-card-title">
          <svg className="card-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" />
          </svg>
          <h2>PROFESSIONAL STATUS</h2>
        </div>
        <span className="status-pill-gray">{brokerStatus}</span>
      </div>

      <div className="profile-card-body">
        <div className="info-grid-2col">
          <InfoField label="Employee ID" value={employeeId} />
          <InfoField label="Assigned Broker" value={assignedBroker} />
        </div>

        <div className="license-status-box">
          <svg className="license-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
          </svg>
          <div className="license-info">
            <span className="license-title">
              {license.isValid ? 'State License Valid' : 'State License Invalid'}
            </span>
            <span className="license-expiry">{license.expiryText}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalStatusCard;
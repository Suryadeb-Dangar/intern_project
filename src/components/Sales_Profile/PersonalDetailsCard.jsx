import React from 'react';
import InfoField from './InfoField';

const PersonalDetailsCard = ({ personalInfo }) => {
  const { legalName, age, location, joinedDate } = personalInfo;

  return (
    <div className="profile-card personal-details-card">
      <div className="profile-card-header">
        <div className="profile-card-title">
          <svg className="card-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" />
          </svg>
          <h2>PERSONAL DETAILS</h2>
        </div>
      </div>

      <div className="profile-card-body info-grid-2x2">
        <InfoField label="Legal Name" value={legalName} />
        <InfoField label="Age" value={age} />
        <InfoField label="Location" value={location} />
        <InfoField label="Joined" value={joinedDate} />
      </div>
    </div>
  );
};

export default PersonalDetailsCard;
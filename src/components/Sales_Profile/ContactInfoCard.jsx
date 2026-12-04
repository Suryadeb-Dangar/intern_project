import React from 'react';
import InfoField from './InfoField';

const ContactInfoCard = ({ contactInfo, onUpdateContact }) => {
  const { email, phoneNumber } = contactInfo;

  return (
    <div className="profile-card contact-info-card">
      <div className="profile-card-header">
        <div className="profile-card-title">
          <svg className="card-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
          </svg>
          <h2>CONTACT INFO</h2>
        </div>
      </div>

      <div className="profile-card-body info-stack">
        <InfoField label="Email Address" value={email} />
        <InfoField label="Phone Number" value={phoneNumber} />

        <button
          type="button"
          className="btn-action-link"
          onClick={onUpdateContact}
        >
          <svg className="link-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
          </svg>
          UPDATE CONTACT
        </button>
      </div>
    </div>
  );
};

export default ContactInfoCard;
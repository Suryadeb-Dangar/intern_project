import React from 'react';

const AccountSecurityCard = ({
  security,
  onChangePassword,
  onLogoutDevice,
}) => {
  const { lastPasswordChange } = security;

  return (
    <div className="profile-card account-security-card">
      <div className="security-card-content">
        <div className="security-info-group">
          <div className="security-icon-wrapper">
            <svg
              className="security-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
            </svg>
          </div>

          <div className="security-text-details">
            <h2>Account Security</h2>
            <p className="security-subtitle">
              Last password change: {lastPasswordChange}
            </p>
          </div>
        </div>

        <div className="security-actions-group">
          <button
            type="button"
            className="btn-outline-secondary"
            onClick={onChangePassword}
          >
            CHANGE PASSWORD
          </button>
          <button
            type="button"
            className="btn-outline-danger"
            onClick={onLogoutDevice}
          >
            LOGOUT DEVICE
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountSecurityCard;
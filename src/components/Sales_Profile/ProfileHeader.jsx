import React from 'react';
import {Share2,SquarePen} from 'lucide-react';

const ProfileHeader = ({ personalInfo, onShare, onEdit }) => {
  const { avatarInitials, legalName, roleTag, statusText } = personalInfo;

  return (
    <header className="profile-header">
      <div className="profile-header-left">
        <div className="profile-avatar-badge">{avatarInitials}</div>
        <div className="profile-header-meta">
          <h1 className="profile-user-name">{legalName}</h1>
          <div className="profile-status-row">
            <span className="profile-role-tag">{roleTag}</span>
          </div>
        </div>
      </div>

      <div className="profile-header-actions">
        <button
          type="button"
          className="btn-outline-secondary"
          onClick={onShare}
        >
          <Share2 />
          SHARE PROFILE
        </button>
        <button type="button" className="btn-filled-primary" onClick={onEdit}>
          <SquarePen />
          EDIT DETAILS
        </button>
      </div>
    </header>
  );
};

export default ProfileHeader;
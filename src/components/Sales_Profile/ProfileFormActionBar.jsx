import React from 'react';

const ProfileFormActionBar = ({ isDirty, onDiscard, onSave }) => {
  return (
    <div className="profile-action-bar">
      <div className="action-bar-buttons">
        <button
          type="button"
          className="btn-outline-secondary"
          onClick={onDiscard}
        >
          DISCARD CHANGES
        </button>
        <button
          type="button"
          className="btn-filled-primary"
          onClick={onSave}
        >
          SAVE CONFIGURATION
        </button>
      </div>
    </div>
  );
};

export default ProfileFormActionBar;
import React from 'react';

const InfoField = ({ label, value }) => {
  return (
    <div className="info-field">
      <span className="info-field-label">{label}</span>
      <span className="info-field-value">{value}</span>
    </div>
  );
};

export default InfoField;
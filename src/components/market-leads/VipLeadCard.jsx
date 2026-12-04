import React, { useState } from 'react';

export default function VipLeadCard({
  imageSrc,
  name,
  badgeText,
  inquiryTopic,
  sourceContext,
  score
}) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="ml-vip-card">
      <div className="ml-vip-left">
        <div className="ml-vip-user">
          <img src={imageSrc} alt={name} className="ml-vip-avatar" />
          <div>
            <h4 className="ml-vip-name">{name}</h4>
            <span className="ml-vip-badge">{badgeText}</span>
          </div>
        </div>

        {showMore && (
          <div className="ml-vip-details-grid">
            <div>
              <p className="ml-vip-field-label">INQUIRY TOPIC</p>
              <p className="ml-vip-field-val">{inquiryTopic}</p>
            </div>
            <div>
              <p className="ml-vip-field-label">SOURCE CONTEXT</p>
              <p className="ml-vip-field-val">{sourceContext}</p>
            </div>
          </div>
        )}

        <button 
          className="ml-more-info-btn"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Show Less" : "More Info"}
        </button>
      </div>

      <div className="ml-score-box">
        <p className="ml-score-title">ENGAGEMENT SCORE</p>
        <div>
          <div className="ml-score-number">{score}</div>
          <div className="ml-score-bar-bg">
            <div className="ml-score-bar-fill" style={{ width: `${score}%` }}></div>
          </div>
        </div>
        <button className="ml-btn-connect">DIRECT CONNECT</button>
      </div>
    </div>
  );
}
import React, { useState } from 'react';

export default function GeographicDistribution() {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="ml-geo-card">
      <div className="ml-geo-header">
        <div>
          <h3 className="ml-geo-title">Geographic Distribution</h3>
          
          {showMore && (
            <>
              <p className="ml-geo-subtitle">Tracking lead density across active development zones</p>
              
              <div className="ml-geo-legend">
                <div className="ml-legend-item">
                  <span className="ml-dot-red"></span>
                  <span>High Lead Density</span>
                </div>
                <div className="ml-legend-item">
                  <span className="ml-dot-pink"></span>
                  <span>Emerging Markets</span>
                </div>
              </div>
            </>
          )}

          <button 
            className="ml-more-info-btn"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? "Show Less" : "More Info"}
          </button>
        </div>
      </div>
    </div>
  );
}
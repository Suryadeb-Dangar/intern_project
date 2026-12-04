import React from 'react';
import { Filter } from 'lucide-react';

export default function FilterTabs() {
  return (
    <div className="ml-filter-section">
      <div className="ml-tabs-row">
        <button className="ml-tab-btn ml-tab-btn-active">
          <Filter size={14} />
          <span>ALL LEADS</span>
        </button>
        <button className="ml-tab-btn">FACEBOOK ADS</button>
        <button className="ml-tab-btn">REAL ESTATE PORTALS</button>
        <button className="ml-tab-btn">LAND-TO-LAND REFERRALS</button>
      </div>
      <p className="ml-[#a31224]-count-text">Showing 12 of 1,284 Leads</p>
    </div>
  );
}
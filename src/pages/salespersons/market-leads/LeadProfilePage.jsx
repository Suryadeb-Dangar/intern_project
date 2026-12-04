import React from "react";
import "../../../styles/LeadProfile.css";

import ProfileHeader from "../../../components/market-leads-seller/ProfileHeader";
import ProfileBanner from "../../../components/market-leads-seller/ProfileBanner";
import ContactDetails from "../../../components/market-leads-seller/ContactDetails";
import InterestProfile from "../../../components/market-leads-seller/InterestProfile";
import InteractionHistory from "../../../components/market-leads-seller/InteractionHistory";
import PipelineStatus from "../../../components/market-leads-seller/PipelineStatus";
import DocumentsCard from "../../../components/market-leads-seller/DocumentsCard";

const LeadProfilePage = () => {
  return (
    <div className="layout-container">
      {/* Main Content */}
      <main className="main-content">
        {/* Top Header Component */}
        <ProfileHeader />

        <div className="content-scroll">
          {/* Main Profile Card Component */}
          <ProfileBanner />

          {/* Grid Layout for Details */}
          <div className="details-grid">
            {/* Left Column Area */}
            <div className="left-column">
              <div className="top-cards-row">
                <ContactDetails />
                <InterestProfile />
              </div>

              <InteractionHistory />
            </div>

            {/* Right Column (Pipeline) */}
            <div className="right-column">
              <PipelineStatus />
              <DocumentsCard />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LeadProfilePage;

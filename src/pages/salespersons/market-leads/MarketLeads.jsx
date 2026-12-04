import React from "react";
import { Globe, Handshake, Building, MapPin, Share2, Mail } from "lucide-react";

import "tailwindcss";
import "../../../styles/market-leads.css";

import Header from "../../../components/market-leads/Header";
import StatsRow from "../../../components/market-leads/StatsRow";
import FilterTabs from "../../../components/market-leads/FilterTabs";
import LeadCard from "../../../components/market-leads/LeadCard";
import VipLeadCard from "../../../components/market-leads/VipLeadCard";
import GeographicDistribution from "../../../components/market-leads/GeographicDistribution";
import { leadsData } from "../../../data/MarketLeads";

export default function MarketLeads() {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "100%",
        minWidth: "100%",
        overflowX: "hidden",
      }}
    >
      <div className="market-leads-container">
        <Header />
        <StatsRow />
        <FilterTabs />

        <div className="ml-leads-grid">
          {leadsData.map((lead) => {
            // Render VipLeadCard if the type is 'vip'
            if (lead.type === "vip") {
              return (
                <VipLeadCard
                  key={lead.id}
                  imageSrc={lead.imageSrc}
                  name={lead.name}
                  badgeText={lead.badgeText}
                  inquiryTopic={lead.inquiryTopic}
                  sourceContext={lead.sourceContext}
                  score={lead.score}
                />
              );
            }

            // Otherwise, render the standard LeadCard
            return (
              <LeadCard
                key={lead.id}
                icon={lead.icon}
                name={lead.name}
                email={lead.email}
                badgeText={lead.badgeText}
                badgeType={lead.badgeType}
                interestText={lead.interestText}
                interestIcon={lead.interestIcon}
                sourceText={lead.sourceText}
                sourceIcon={lead.sourceIcon}
                timeText={lead.timeText}
              />
            );
          })}
          <GeographicDistribution />
        </div>
      </div>
    </div>
  );
}

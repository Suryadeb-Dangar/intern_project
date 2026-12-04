import React from "react";
import { Globe, Handshake, Building, MapPin, Share2, Mail } from "lucide-react";

import "../../styles/market-leads.css"; // Importing external stylesheet

import Header from "../../components/market-leads/Header";
import StatsRow from "../../components/market-leads/StatsRow";
import FilterTabs from "../../components/market-leads/FilterTabs";
import LeadCard from "../../components/market-leads/LeadCard";
import VipLeadCard from "../../components/market-leads/VipLeadCard";
import GeographicDistribution from "../../components/market-leads/GeographicDistribution";

export default function MarketLeads() {
  return (
    <div style={{ width: "100%", maxWidth: "100%", minWidth: "100%", overflowX: "hidden" }}>
      <div className="market-leads-container">
        <Header />
        <StatsRow />
        <FilterTabs />

        <div className="ml-leads-grid">
          <LeadCard
            icon={Globe}
            name="Julianne Sterling"
            email="sterling.j@lux.io"
            badgeText={
              <>
                NEW
                <br />
                LEAD
              </>
            }
            interestText="Interested in Vineyard Estate"
            interestIcon={MapPin}
            sourceText="FACEBOOK ADS"
            sourceIcon={Share2}
            timeText="CAPTURED 2H AGO"
          />

          <LeadCard
            icon={Handshake}
            name="Robert Chen"
            email="r.chen@capital.net"
            badgeText="NEGOTIATING"
            interestText="Interested in Plot #402"
            interestIcon={Building}
            sourceText="LAND-TO-LAND REFERRALS"
            sourceIcon={Share2}
            timeText="UPDATED 5M AGO"
          />

          <LeadCard
            icon={Building}
            name="Elena Rodriguez"
            email="elena.rod@zillow.com"
            badgeText="CONTACTED"
            badgeType="gray"
            interestText="Interested in Aspen Heights Luxury"
            interestIcon={Building}
            sourceText="REAL ESTATE PORTALS"
            sourceIcon={Building}
            timeText="CAPTURED YESTERDAY"
          />
          <LeadCard
            icon={Mail}
            name="Sarah Jenkins"
            email="jenkins.s@property.net"
            badgeText={
              <>
                NEW
                <br />
                LEAD
              </>
            }
            interestText="Interested in Riverside Condos"
            interestIcon={Building}
            sourceText="FACEBOOK ADS"
            sourceIcon={Share2}
            timeText="CAPTURED 6H AGO"
          />

          <VipLeadCard
            imageSrc="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
            name="Maximilian Thorne"
            badgeText="VIP PRIORITY"
            inquiryTopic="Industrial Zone X Development"
            sourceContext="LinkedIn Strategic Inbound"
            score={94}
          />

        </div>

        <GeographicDistribution />
      </div>
    </div>
  );
}

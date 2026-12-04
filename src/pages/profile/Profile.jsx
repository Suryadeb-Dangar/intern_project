import React from "react";
import {
  Bell,
  CircleHelp,
  BadgeCheck,
  Gem,
  ShieldCheck,
  CreditCard,
  Lock,
} from "lucide-react";
import "./Profile.css";

function Profile() {
  return (
    <div className="profilePage">

      {/* ================= TOP BAR ================= */}
      <div className="topBar">
      <div className="top-bar-right"></div>


        <div className="topIcons">
          <Bell size={21} />
          <CircleHelp size={21} />

          <span className="iconDivider"></span>

          <span className="topText">Support</span>
          <span className="topText">Account Settings</span>
        </div>

      </div>


      {/* ================= PROFILE HEADER ================= */}
      <div className="profileHeader">

        <div className="profileInfo">

          <div className="profileImage placeholder">
            AM
          </div>

          <div>
            <h1>Alex Mercer</h1>

            <div className="profileMeta">
              <span className="premiumBadge">
                PREMIUM TIER
              </span>

              <span>Active since Oct 2023</span>
            </div>
          </div>

        </div>


        <div className="profileActions">
          <button>Share Profile</button>
          <button>Edit Details</button>
        </div>

      </div>


      {/* ================= PROFILE CONTENT ================= */}
      <div className="profileContent">

        <div className="profileMain">


          {/* ================= IDENTITY ================= */}
          <div className="profileCard identityCard">

            <h3>
              <BadgeCheck size={18} />
              IDENTITY DETAILS
            </h3>

            <div className="identityDetails">

              <div>
                <p>Legal Name</p>
                <strong>Alex Mercer</strong>
              </div>

              <div>
                <p>Age</p>
                <strong>34</strong>
              </div>

              <div>
                <p>Location</p>
                <strong>NYC, USA</strong>
              </div>

              <div>
                <p>Joined</p>
                <strong>October 12, 2023</strong>
              </div>

            </div>

          </div>


          {/* ================= SUBSCRIPTION ================= */}
          <div className="profileCard subscriptionCard">

            <h3>
              <Gem size={18} />
              SUBSCRIPTION
            </h3>

            <div className="subscriptionTop">

              <div>
                <p>Current Plan</p>
                <strong>Elite Monthly</strong>
              </div>

              <div>
                <p>Billing</p>
                <strong>
                  ₹3500.00 <small>/mo</small>
                </strong>
              </div>

            </div>


            <div className="paymentMethod">

              <div>
                <strong className="paymentTitle">
                  <CreditCard size={17} />
                  Payment Method
                </strong>

                <p>VISA •••• 9921</p>
              </div>

              <span>Next: Nov 12, 2026</span>

            </div>


            <div className="manageBilling">
              <span>Manage Billing</span>
              <span>↻</span>
            </div>

          </div>


          {/* ================= SECURITY ================= */}
          <div className="profileCard securityCard">

            <div className="cardTitleRow">

              <h3>
                <ShieldCheck size={18} />
                SECURITY
              </h3>

              <span className="securityBadge">
                ELITE PROTECT
              </span>

            </div>


            <div className="securityStatus">

              <div className="securityIcon">
                <Lock size={20} />
              </div>

              <div>
                <strong>Status: Locked</strong>
                <p>Last verified: 2h ago</p>
              </div>

            </div>

          </div>


          {/* ================= STATISTICS ================= */}
          <div className="statsGrid">

            <div className="statCard">
              <p>Total Activity</p>
              <h2>1,248</h2>
              <span>↗ +12% this month</span>
            </div>

            <div className="statCard">
              <p>Login Freq</p>
              <h2>Daily</h2>
              <span>Avg 4.2 sessions/day</span>
            </div>

          </div>

        </div>


        {/* ================= UPGRADE CARD ================= */}
        <div className="upgradeCard">

          <span className="upgradeBadge">
            ⚡ UPGRADE AVAILABLE
          </span>

          <h2>
            Elevate to
            <br />
            Institutional
          </h2>

          <p>
            Unlock cross-region liquidity and priority OTC execution.
          </p>


          <div className="plansCard">

  <div className="plansGrid">

    {/* FREE */}

    <div className="planCard">

      <h3>Free</h3>

      <div className="planPrice">₹0 <small>/month</small></div>
    </div>

    {/* PRO */}

    <div className="planCard featuredPlan">

      <h3>Pro</h3>

      <div className="planPrice">₹299 <small>/month</small></div>
      
    </div>

    {/* PREMIUM */}

    <div className="planCard">

      <h3>Premium</h3>

      <div className="planPrice">₹599 <small>/month</small></div>
    </div>

  </div>

</div>

          <button className="upgradeBtn">
            UPGRADE NOW
          </button>

          <button className="compareBtn">
            Compare Plans
          </button>

        </div>

      </div>


      {/* ================= FOOTER ================= */}
      <div className="profileFooter">

        <button className="discardBtn">
          Discard Changes
        </button>

        <button className="saveBtn">
          SAVE CONFIGURATION
        </button>

      </div>

    </div>
  );
}

export default Profile;
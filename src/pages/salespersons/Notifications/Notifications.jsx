import React from "react";
import {
  UserPlus,
  CalendarClock,
  WalletCards,
  MessageSquare,
  Bell,
  Filter,
  Check,
  Trash2,
  Clock,
  Settings
} from "lucide-react";

import "./Notifications.css";
function Notifications() {
  return (
    <div className="notificationsPage">

      {/* ================= HEADER ================= */}

      <div className="notificationsHeader">

        <div>
          <h1>Notifications</h1>
          <p>
            Stay updated with all important activities and reminders.
          </p>
        </div>

        <div className="notificationActions">

          <button className="markReadBtn">
            <Check size={15} />
            Mark All as Read
          </button>

          <button className="filterBtn">
            <Filter size={15} />
            Filter: All
            <span>⌄</span>
          </button>

        </div>

      </div>


      {/* ================= MAIN CONTENT ================= */}

      <div className="notificationsLayout">


        {/* ================= LEFT SIDE ================= */}

        <div className="notificationList">


          {/* TODAY */}

          <div className="notificationSection">

            <h3>TODAY</h3>

            {/* New Lead */}

            <div className="notificationCard new">

              <div className="notificationIcon blue">
                <UserPlus size={21} />
              </div>

              <div className="notificationContent">

                <div className="notificationTop">
                  <h4>New Lead Assigned</h4>
                  <span>5 min ago</span>
                </div>

                <span className="notificationBadge newBadge">
                  NEW
                </span>

                <p>
                  A high-intent buyer for "The Oakwood Residence"
                  has been assigned to your pipeline.
                </p>

                <strong className="unreadText">
                  • Unread
                </strong>

              </div>

            </div>


            {/* Follow-up */}

            <div className="notificationCard reminder">

              <div className="notificationIcon orange">
                <CalendarClock size={21} />
              </div>

              <div className="notificationContent">

                <div className="notificationTop">
                  <h4>Follow-up Reminder</h4>
                  <span>2 hrs ago</span>
                </div>

                <span className="notificationBadge reminderBadge">
                  REMINDER
                </span>

                <p>
                  Scheduled call with Sarah Jenkins regarding the
                  pending lease agreement for Property #442.
                </p>

              </div>

            </div>

          </div>


          {/* ================= YESTERDAY ================= */}

          <div className="notificationSection">

            <h3>YESTERDAY</h3>

            <div className="notificationCard important">

              <div className="notificationIcon red">
                <WalletCards size={21} />
              </div>

              <div className="notificationContent">

                <div className="notificationTop">
                  <h4>Booking Updates</h4>
                  <span>Yesterday</span>
                </div>

                <span className="notificationBadge importantBadge">
                  IMPORTANT
                </span>

                <p>
                  Transaction #9822 for 'Emerald Tower' has been
                  successfully processed and verified.
                </p>

                <strong className="actionText">
                  • Action Required
                </strong>

              </div>

            </div>

          </div>


          {/* ================= EARLIER ================= */}

          <div className="notificationSection">

            <h3>EARLIER THIS WEEK</h3>

            <div className="notificationCard message">

              <div className="notificationIcon purple">
                <MessageSquare size={21} />
              </div>

              <div className="notificationContent">

                <div className="notificationTop">
                  <h4>Broker Messages</h4>
                  <span>Jan 24</span>
                </div>

                <p>
                  New internal message from Marcus Miller:
                  "Check the commission split updates for Q1."
                </p>

              </div>

            </div>

          </div>

        </div>


        {/* ================= RIGHT SIDE ================= */}

        <div className="notificationSidebar">


          {/* Insights */}

          <div className="insightsCard">

            <h2>Insights</h2>

            <div className="insightStats">

              <div>
                <span>TOTAL</span>
                <strong>124</strong>
              </div>

              <div>
                <span>UNREAD</span>
                <strong>12</strong>
              </div>

              <div>
                <span>TODAY</span>
                <strong>8</strong>
              </div>

              <div>
                <span>IMPORTANT</span>
                <strong className="importantNumber">
                  3
                </strong>
              </div>

            </div>


            {/* Recent Activity */}

            <div className="recentNotification">

              <h3>RECENT ACTIVITY</h3>

              <div className="timelineItem">
                <span className="timelineDot"></span>

                <div>
                  <strong>Marked 15 as Read</strong>
                  <small>10:45 AM</small>
                </div>
              </div>

              <div className="timelineItem">
                <span className="timelineDot light"></span>

                <div>
                  <strong>Applied "Important" filter</strong>
                  <small>9:12 AM</small>
                </div>
              </div>

            </div>


            <button className="managePreferences">
              <Settings size={15} />
              Manage Preferences
            </button>

          </div>


          {/* Clear All */}

          <button className="clearNotifications">
            <Trash2 size={15} />
            Clear All Notifications
          </button>

          <p className="archiveText">
            Archived for 30 days.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Notifications;
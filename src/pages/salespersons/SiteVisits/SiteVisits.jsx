import { useContext, useState } from "react";
// import { SalesSidebarData } from "../../../data/SalesSidebarData";
// import Sidebar from "../../../components/dashboard/sidebar/Sidebar";
import { ThemeContext } from "../../../context/ThemeContext"
import {
  Search,
  Map,
  Bell,
  Home,
  Play,
  Image,
  UserPlus,
  FileText,
  Star,
  CheckCircle,
  Plus,
  Clock,
  MapPin,
  Check,
  // Menu,
  // X,
} from "lucide-react";
import "./SiteVisits.css";

export default function SiteVisits() {
  const [activeTab, setActiveTab] = useState("today");
  const [rating, setRating] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const {darkmode} = useContext(ThemeContext);

  return (
    <div style={{ width: '100%', maxWidth: '100%', overflowX: 'hidden' }}>
      <div
        className={`dashboard-layout ${isSidebarOpen ? "sidebar-open" : ""}`}
        style={{ display: "flex", minHeight: "100vh" }}
      >
        {/* Mobile Drawer Overlay Backdrop */}
        <div 
          className={`sv-mobile-overlay ${isSidebarOpen ? "show" : ""}`}
          onClick={() => setIsSidebarOpen(false)}
        />
        {/* 1. Sidebar on the left */}
        {/* <div className={`sv-sidebar-wrapper ${isSidebarOpen ? "open" : ""}`}>
          <Sidebar 
            menuData={SalesSidebarData} 
            basePath="/sales-dashboard" 
            onClose={() => setIsSidebarOpen(false)}
          />
        </div> */}

        {/* 2. Main content area on the right */}
        <div 
          className="site-visits-container" 
          dark-theme={darkmode ? "dark" : "light"}
          style={{ flex: 1, minWidth: 0, maxWidth: "100%", boxSizing: "border-box" }}
        >
          {/* Mobile Hamburger Header (3 Bars) */}
          <div className="sv-mobile-header">
              <div className="sv-mobile-header-left">
                  {/* <button 
                  className="sv-hamburger-btn" 
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  aria-label="Toggle navigation menu"
                  >
                      {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                  </button> */}
                  <span className="sv-mobile-brand">Site Visits</span>
                  <div className="sv-action-icons-row">
                      <button className="sv-icon-btn">
                          <Map size={20} />
                      </button>
                      <button className="sv-icon-btn sv-bell-btn">
                          <Bell size={20} />
                          <span className="sv-badge-dot"></span>
                      </button>
                  </div>
              </div>
          </div>
          {/* Header Bar */}
          <div className="sv-header">
            <div className="sv-header-left">
              <h1 className="sv-title">
                {activeTab === "today" && "Visit Management"}
                {activeTab === "upcoming" && "Upcoming Visits"}
                {activeTab === "completed" && "Completed Visits"}
              </h1>
              <p className="sv-subtitle">
                {activeTab === "today" &&
                  "Track and manage your property visits."}
                {activeTab === "upcoming" &&
                  "View and manage your property visits."}
              </p>
            </div>

            <div className={`sv-header-actions ${activeTab === "today" ? "sv-today-actions" :activeTab === "upcoming" ? "sv-upcoming-actions" : activeTab === "completed" ? "sv-completed-actions" : ""}`}>
              <div className="sv-search-box">
                <Search size={18} className="sv-search-icon" />
                <input
                  type="text"
                  placeholder={
                    activeTab === "today"
                      ? "Search properties, agents.. "
                      : "Search visits..."
                  }
                  className="sv-search-input sv-search-icon"
                />
              </div>
              {activeTab === "upcoming" ? (
                <div className="sv-btn-index">
                  <button className="sv-btn-primary">
                    <Plus size={18} />
                    <span>New Visit</span>
                  </button>
                </div>
              ) : (
                <>
                  <button className="sv-icon-btn">
                    <Map size={20} />
                  </button>
                  <button className="sv-icon-btn sv-bell-btn">
                    <Bell size={20} />
                    <span className="sv-badge-dot"></span>
                  </button>
                </>
              )}
            </div>
          </div>
          {/* Tabs Navigation */}
          <div className="sv-tabs-nav">
            <button
              className={`sv-tab-btn ${activeTab === "today" ? "active" : ""}`}
              onClick={() => setActiveTab("today")}
            >
              Today
            </button>
            <button
              className={`sv-tab-btn ${activeTab === "upcoming" ? "active" : ""}`}
              onClick={() => setActiveTab("upcoming")}
            >
              Upcoming
            </button>
            <button
              className={`sv-tab-btn ${activeTab === "completed" ? "active" : ""}`}
              onClick={() => setActiveTab("completed")}
            >
              Completed
            </button>
          </div>
          

          {/* TAB 1: TODAY VIEW */}

          
          {activeTab === "today" && (
            <div className="sv-tab-content">
              <div className="sv-today-grid">
                {/* Active Visit Card */}
                <div className="sv-card sv-active-visit-card">
                  <div className="sv-active-header">
                    <div>
                      <span className="sv-badge-active">
                        <MapPin size={14} /> Active Visit
                      </span>
                      <h2 className="sv-property-title">1245 Maple Drive</h2>
                      <p className="sv-time-text">
                        Scheduled: 10:00 AM - 11:30 AM
                      </p>
                    </div>
                    <div className="sv-home-icon-wrapper">
                      <Home size={28} className="sv-home-icon" />
                    </div>
                  </div>

                  <div className="sv-divider"></div>

                  <div className="sv-active-footer">
                    <div className="sv-gps-status">
                      <span className="sv-gps-label">GPS Status</span>
                      <span className="sv-gps-verified">
                        Location Verified<span className="sv-green-dot"></span>
                      </span>
                    </div>
                    <button className="sv-btn-checkin">
                      <Play size={16} fill="white" />
                      <span>Check In (GPS)</span>
                    </button>
                  </div>
                </div>
                {/* Capture Options Card */}
                <div className="sv-card sv-capture-card">
                  <h3 className="sv-card-heading">
                    <span className="sv-icon-camera">📷</span> Capture
                  </h3>
                  <div className="sv-capture-boxes">
                    <div className="sv-dashed-box">
                      <Image size={28} />
                      <span>Property</span>
                    </div>
                    <div className="sv-dashed-box">
                      <UserPlus size={28} />
                      <span>Customer</span>
                    </div>
                  </div>
                </div>
                {/* Visit Notes Card */}
                <div className="sv-card sv-notes-card">
                  <h3 className="sv-card-heading">
                    <FileText size={18} className="sv-notes-icon" /> Visit Notes
                  </h3>
                  <textarea
                    className="sv-notes-input"
                    placeholder="Record Observation, client requests, or follow-up actions..."
                  ></textarea>
                </div>
                {/* Client Interest Rating Card */}
                <div className="sv-card sv-rating-card">
                  <h3 className="sv-card-heading center">
                    Client Interest Rating
                  </h3>
                  <p className="sv-rating-subtitle">
                    How likely is the client to proceed ?
                  </p>
                  <div className="sv-star-rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={32}
                        className={`sv-star ${star <= rating ? "filled" : ""}`}
                        onClick={() => setRating(star)}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="sv-complete-action-wrapper">
                <button className="sv-btn-complete">
                  <span>Complete Visit</span>
                  <CheckCircle size={20} />
                </button>
              </div>
            </div>
          )}


          {/* TAB 2: UPCOMING VIEW */}


          {activeTab === "upcoming" && (
            <div className="sv-tab-content">
              <div className="sv-upcoming-list">
                {/* Item 1 */}
                <div className="sv-card sv-upcoming-card">
                  <div className="sv-upcoming-main">
                    <div className="sv-date-badge">
                      <span className="sv-month">OCT</span>
                      <span className="sv-day">24</span>
                    </div>
                    <div className="sv-upcoming-info">
                      <h3 className="sv-upcoming-title">
                        1428 Elm Street Viewing
                      </h3>
                      <div className="sv-upcoming-meta">
                        <span>
                          <Clock size={14} /> 10:00 AM - 11:30 AM
                        </span>
                        <span>
                          <MapPin size={14} /> 1428 Elm St
                        </span>
                      </div>
                    </div>
                    <div className="sv-upcoming-status">
                      <span className="sv-status-tag confirmed">Confirmed</span>
                      <span className="sv-avatar-initials">JD</span>
                    </div>
                  </div>
                  <div className="sv-divider"></div>
                  <div className="sv-upcoming-actions">
                    <button className="sv-btn-secondary">Reschedule</button>
                    <button className="sv-btn-primary-sm">Start Visit</button>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="sv-card sv-upcoming-card">
                  <div className="sv-upcoming-main">
                    <div className="sv-date-badge">
                      <span className="sv-month">OCT</span>
                      <span className="sv-day">25</span>
                    </div>
                    <div className="sv-upcoming-info">
                      <h3 className="sv-upcoming-title">Luxury Penthouse Tour</h3>
                      <div className="sv-upcoming-meta">
                        <span>
                          <Clock size={14} /> 2:00 PM - 3:00 PM
                        </span>
                        <span>
                          <MapPin size={14} /> 500 High St, Unit 42A, Metro City
                        </span>
                      </div>
                    </div>
                    <div className="sv-upcoming-status">
                      <span className="sv-status-tag pending">Pending</span>
                      <div className="sv-avatar-group">
                        <span className="sv-avatar-initials">AS</span>
                        <span className="sv-avatar-initials">MK</span>
                      </div>
                    </div>
                  </div>
                  <div className="sv-divider"></div>
                  <div className="sv-upcoming-actions">
                    <button className="sv-btn-secondary">Reschedule</button>
                    <button className="sv-btn-primary-sm">Start Visit</button>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="sv-card sv-upcoming-card">
                  <div className="sv-upcoming-main">
                    <div className="sv-date-badge">
                      <span className="sv-month">OCT</span>
                      <span className="sv-day">27</span>
                    </div>
                    <div className="sv-upcoming-info">
                      <h3 className="sv-upcoming-title">
                        123 Maple Avenue Appraisal
                      </h3>
                      <div className="sv-upcoming-meta">
                        <span>
                          <Clock size={14} /> 9:00 AM - 10:00 AM
                        </span>
                        <span>
                          <MapPin size={14} /> 123 Maple Ave, Oak Creek
                        </span>
                      </div>
                    </div>
                    <div className="sv-upcoming-status">
                      <span className="sv-status-tag confirmed">Confirmed</span>
                      <span className="sv-avatar-initials">RB</span>
                    </div>
                  </div>
                  <div className="sv-divider"></div>
                  <div className="sv-upcoming-actions">
                    <button className="sv-btn-secondary">Reschedule</button>
                    <button className="sv-btn-primary-sm">Start Visit</button>
                  </div>
                </div>

                {/* Item 4 */}
                <div className="sv-card sv-upcoming-card">
                  <div className="sv-upcoming-main">
                    <div className="sv-date-badge">
                      <span className="sv-month">OCT</span>
                      <span className="sv-day">28</span>
                    </div>
                    <div className="sv-upcoming-info">
                      <h3 className="sv-upcoming-title">
                        789 Pine Street Open House
                      </h3>
                      <div className="sv-upcoming-meta">
                        <span>
                          <Clock size={14} /> 1:00 PM - 4:00 PM
                        </span>
                        <span>
                          <MapPin size={14} /> 789 Pine St, Seattle, WA
                        </span>
                      </div>
                    </div>
                    <div className="sv-upcoming-status">
                      <span className="sv-status-tag pending">Pending</span>
                      <div className="sv-avatar-group">
                        <span className="sv-avatar-initials">LC</span>
                        <span className="sv-avatar-initials">TH</span>
                      </div>
                    </div>
                  </div>
                  <div className="sv-divider"></div>
                  <div className="sv-upcoming-actions">
                    <button className="sv-btn-secondary">Reschedule</button>
                    <button className="sv-btn-primary-sm">Start Visit</button>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* TAB 3: COMPLETED VIEW */}


          
          {activeTab === "completed" && (
            <div className="sv-tab-content">
              <div className="sv-completed-grid">
                {/* Card 1 */}
                <div className="sv-card sv-completed-card">
                  <div className="sv-completed-header">
                    <h3 className="sv-completed-title">210 Cedar Avenue</h3>
                    <span className="sv-completed-tag">
                      <Check size={12} /> Completed
                    </span>
                  </div>
                  <p className="sv-completed-date">📅 Oct 12, 2023 • 10:30 AM</p>
                  <div className="sv-rating-stars-static">⭐⭐⭐⭐</div>
                  <p className="sv-completed-desc">
                    Client showed strong interest in the master suite layout.
                    Noted the backyard needs landscaping work. Requested follow-up
                    on property tax history.
                  </p>
                  <div className="sv-completed-btn-row">
                    <button className="sv-btn-primary-full">View Report</button>
                    <button className="sv-btn-secondary-sm">Revisit</button>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="sv-card sv-completed-card">
                  <div className="sv-completed-header">
                    <h3 className="sv-completed-title">77 Willow Road</h3>
                    <span className="sv-completed-tag">
                      <Check size={12} /> Completed
                    </span>
                  </div>
                  <p className="sv-completed-date">📅 Oct 10, 2023 • 2:15 PM</p>
                  <div className="sv-rating-stars-static">⭐⭐</div>
                  <p className="sv-completed-desc">
                    Property condition was worse than anticipated. Water damage
                    visible in the basement. Client is hesitant to proceed without
                    a deep discount.
                  </p>
                  <div className="sv-completed-btn-row">
                    <button className="sv-btn-primary-full">View Report</button>
                    <button className="sv-btn-secondary-sm">Revisit</button>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="sv-card sv-completed-card">
                  <div className="sv-completed-header">
                    <h3 className="sv-completed-title">144 Maple St</h3>
                    <span className="sv-completed-tag">
                      <Check size={12} /> Completed
                    </span>
                  </div>
                  <p className="sv-completed-date">📅 Oct 08, 2023 • 9:00 AM</p>
                  <div className="sv-rating-stars-static">⭐⭐⭐⭐⭐</div>
                  <p className="sv-completed-desc">
                    Perfect match for the buyer profile. Ready to make an offer.
                    Need to expedite the comparables analysis by tomorrow morning.
                  </p>
                  <div className="sv-completed-btn-row">
                    <button className="sv-btn-primary-full">View Report</button>
                    <button className="sv-btn-secondary-sm">Revisit</button>
                  </div>
                </div>

                {/* Card 4 */}
                <div className="sv-card sv-completed-card">
                  <div className="sv-completed-header">
                    <h3 className="sv-completed-title">45 Oak Lane</h3>
                    <span className="sv-completed-tag">
                      <Check size={12} /> Completed
                    </span>
                  </div>
                  <p className="sv-completed-date">📅 Oct 05, 2023 • 11:00 AM</p>
                  <div className="sv-rating-stars-static">⭐⭐⭐</div>
                  <p className="sv-completed-desc">
                    Quick walkthrough. Client loved the kitchen renovation but
                    expressed concerns about the roof age. Requested a contractor
                    estimate.
                  </p>
                  <div className="sv-completed-btn-row">
                    <button className="sv-btn-primary-full">View Report</button>
                    <button className="sv-btn-secondary-sm">Revisit</button>
                  </div>
                </div>

                {/* Card 5 */}
                <div className="sv-card sv-completed-card">
                  <div className="sv-completed-header">
                    <h3 className="sv-completed-title">12 Pine Court</h3>
                    <span className="sv-completed-tag">
                      <Check size={12} /> Completed
                    </span>
                  </div>
                  <p className="sv-completed-date">📅 Oct 03, 2023 • 4:30 PM</p>
                  <div className="sv-rating-stars-static">⭐⭐⭐</div>
                  <p className="sv-completed-desc">
                    Initial viewing. The neighborhood was a bit noisier than
                    expected. Client wants to see more properties in the suburbs.
                  </p>
                  <div className="sv-completed-btn-row">
                    <button className="sv-btn-primary-full">View Report</button>
                    <button className="sv-btn-secondary-sm">Revisit</button>
                  </div>
                </div>

                {/* Card 6 */}
                <div className="sv-card sv-completed-card">
                  <div className="sv-completed-header">
                    <h3 className="sv-completed-title">89 Birch Blvd</h3>
                    <span className="sv-completed-tag">
                      <Check size={12} /> Completed
                    </span>
                  </div>
                  <p className="sv-completed-date">📅 Sep 30, 2023 • 1:00 PM</p>
                  <div className="sv-rating-stars-static">⭐⭐⭐⭐⭐</div>
                  <p className="sv-completed-desc">
                    Excellent property. High-end finishes throughout. Client is
                    very motivated and will likely submit an offer by end of week.
                  </p>
                  <div className="sv-completed-btn-row">
                    <button className="sv-btn-primary-full">View Report</button>
                    <button className="sv-btn-secondary-sm">Revisit</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
  </div>
  );
}

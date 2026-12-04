import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Auth Pages
import Login from "./pages/auth/Login";

// Main Dashboard Components & Pages
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import Profile from "./pages/profile/Profile";
import Transactions from "./pages/properties/Transactions";
import MarketLeads from "./pages/leads/MarketLeads";
import PerformanceReport from "./pages/reports/PerformanceReport";
import SettingsPage from "./pages/settings/SettingsPage";
import Deals from "./pages/bookings/Deals";
import SiteVisits from "./pages/site-visits/SiteVisits";

// Sales Dashboard Components & Pages
import SalesDashboardLayout from "./layouts/SalesDashboardLayout";
import SalesDashboard from "./pages/salespersons/Dashboard/dashboard";
import MarketLeadsSales from "./pages/salespersons/market-leads/MarketLeads";
import SalesSettingsPage from "./pages/salespersons/setting/SalesSettingsPage";
import SalesSiteVisits from "./pages/salespersons/SiteVisits/SiteVisits";
import SalespersonProfilePage from "./pages/salespersons/Profile/Salesprofile";
import Customer from "./pages/salespersons/Customer/Customer";
import CallHistory from "./pages/salespersons/CallHistory/CallHistory";
import Performance from "./pages/salespersons/Performance/Performance";
import Notifications from "./pages/salespersons/Notifications/Notifications";
import ProfilePage from "./pages/salespersons/market-leads/LeadProfilePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default / Login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        {/* Main Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="lead-profile" element={<ProfilePage />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="market-leads" element={<MarketLeads />} />
          <Route path="performance-report" element={<PerformanceReport />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="deals" element={<Deals />} />
          <Route path="site-visits" element={<SiteVisits />} />
        </Route>

        {/* Sales Dashboard Routes */}
        <Route path="/sales-dashboard" element={<SalesDashboardLayout />}>
          <Route index element={<SalesDashboard />} />
          <Route path="calendar" element={<SalesDashboard />} />
          <Route path="clients" element={<MarketLeadsSales />} />
          <Route path="clients/:id" element={<ProfilePage />} />
          <Route path="lead-profile" element={<ProfilePage />} />
          <Route path="profile" element={<SalespersonProfilePage />} />
          <Route path="customers" element={<Customer />} />
          <Route path="call-history" element={<CallHistory />} />
          <Route path="site-visits" element={<SalesSiteVisits />} />
          <Route path="performance" element={<Performance />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<SalesSettingsPage />} />
        </Route>

        {/* 404 Catch-all */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
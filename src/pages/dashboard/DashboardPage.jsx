import React from "react";
import Sidebar from "../../components/dashboard/Sidebar";
import Cards from "../../components/dashboard/Cards";
import QuickActions from "../../components/dashboard/QuickActions";
import Performance from "../../components/dashboard/Performance";
import "../../styles/dashboard.css";

const DashboardPage = () => {
  return (
    <div className="App">
      <Sidebar />
      <main className="MainDash">
        <div className="overview">
          <h1>Portfolio Overview</h1>
          <p>
            Welcome back, your assets are performing{" "}
            <span>+12.4%</span> today.
          </p>
        </div>
        <Cards
          data={CardsData}
          variant="broker"
        />
        <QuickActions />
        <div className="bottomSection">
          <Performance />
        </div>
      </main>
    </div>
  );
};
export default DashboardPage;
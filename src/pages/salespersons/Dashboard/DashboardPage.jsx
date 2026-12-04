import Cards from "../../../components/dashboard/Cards/Cards";
import Performance from "../../../components/dashboard/Performance/Performance";
import RecentActivity from "../../../components/dashboard/RecentActivity/RecentActivity";
import QuickActions from "../../../components/dashboard/QuickActions/QuickActions";

import { SalesCardsData } from "../../../data/SalesCardsData";
import { SalesPerformanceData } from "../../../data/SalesPerformanceData";
import { SalesRecentActivityData } from "../../../data/SalesRecentActivityData";
import { SalesQuickActionsData } from "../../../data/SalesQuickActionsData";

function DashboardPage() {
  return (
    <>
      <h1>Portfolio Overview</h1>

      <p>
        Welcome back, your assets are performing <span>+12.4%</span> today.
      </p>

      <Cards
        data={SalesCardsData}
        variant="sales"
      />

      <Performance data={SalesPerformanceData} />

      <RecentActivity data={SalesRecentActivityData} />

      <QuickActions data={SalesQuickActionsData} />
    </>
  );
}

export default DashboardPage;
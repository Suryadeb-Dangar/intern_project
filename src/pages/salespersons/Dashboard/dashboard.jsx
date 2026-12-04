import Cards from "../../../components/dashboard/Cards/Cards";
import Performance from "../../../components/dashboard/Performance/Performance";
import RecentActivity from "../../../components/dashboard/RecentActivity/RecentActivity";
import QuickActions from "../../../components/dashboard/QuickActions/QuickActions";
import { SalesCardsData } from "../../../data/SalesCardsData";
import { SalesPerformanceData } from "../../../data/SalesPerformanceData";
import { SalesRecentActivityData } from "../../../data/SalesRecentActivityData";
import { SalesQuickActionsData } from "../../../data/SalesQuickActionsData";

function SalesDashboard() {
    return (
        <div className="salesDashboardContent">

            <div className="overview">
                <h1>Portfolio Overview</h1>

                <p>
                    Welcome back, your assets are performing{" "}
                    <span>+12.4%</span> today.
                </p>
            </div>

        <Cards data={SalesCardsData} variant="sales" />

            <div className="dashboardBottomSection">
                <Performance
                    data={SalesPerformanceData}
                />

                <RecentActivity
                    data={SalesRecentActivityData}
                />
            </div>

            <QuickActions
                data={SalesQuickActionsData}
            />

        </div>
    );
}

export default SalesDashboard;

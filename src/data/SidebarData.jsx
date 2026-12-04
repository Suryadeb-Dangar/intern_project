import {
    LayoutDashboard,
    UserCircle,
    Building2,
    Users,
    CalendarCheck,
    HandCoins,
    FileBarChart,
    Settings,
} from "lucide-react";

export const SidebarData = [
    {
        icon: <LayoutDashboard />,
        title: "Dashboard",
        path: "/",
    },
    {
        icon: <UserCircle />,
        title: "Profile",
        path: "/profile",
    },
    {
        icon: <Building2 />,
        title: "Properties & Listings",
        path: "/transactions",
    },
    {
        icon: <Users />,
        title: "Client Leads & Inquiries",
        path: "/market-leads",
    },
    {
        icon: <CalendarCheck />,
        title: "Site Visits & Showings",
        path: "/site-visits",
    },
    {
        icon: <HandCoins />,
        title: "Deals & Commission",
        path: "/deals",
    },
    {
        icon: <FileBarChart />,
        title: "Performance Report",
        path: "/performance-report",
    },
   
    {
        icon: <Settings />,
        title: "Settings",
        path: "/settings",
    },
];
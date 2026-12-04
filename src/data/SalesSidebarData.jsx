import {
  LayoutDashboard,
  Calendar,
  Users,
  BarChart3,
  Settings,
  PersonStanding,
  PhoneCall,
  Bell,
} from "lucide-react";

export const SalesSidebarData = [
  {
    icon: <LayoutDashboard />,
    title: "Overview",
    path: "/",
  },
  {
    icon: <Calendar />,
    title: "Calendar",
    path: "/calendar",
  },

  {
    icon: <Users />,
    title: "Clients",
    path: "/clients",
  },
  {
    icon: <Users />,
    title: "Customers",
    path: "/customers",
  },
  {
    icon: <PhoneCall />,
    title: "Call History",
    path: "/call-history",
  },
  {
    icon: <PersonStanding />,
    title: "Site Visits",
    path: "/site-visits",
  },
  {
    icon: <BarChart3 />,
    title: "Performance",
    path: "/performance",
  },
  {
    icon: <Bell />,
    title: "Notifications",
    path: "/notifications",
  },
  {
    icon: <Users />,
    title: "Profile",
    path: "/profile",
  },
  {
    icon: <Settings />,
    title: "Settings",
    path: "/settings",
  },
];

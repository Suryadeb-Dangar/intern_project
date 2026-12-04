import {
  UserPlus,
  Clock3,
  MapPinned,
  PhoneCall,
} from "lucide-react";

export const SalesCardsData = [
  {
    title: "Today's Leads",
    value: "12",
    change: "+4.2%",
    subtitle: "vs Yesterday",
    badge: "Leads",
    icon: UserPlus,
    color: {
      background: "#FFF3F2",
      border: "#F3C9C5",
      iconBg: "#FFE5E2",
      iconColor: "#D32F2F",
    },
  },
  {
    title: "Follow-ups",
    value: "08",
    change: "",
    subtitle: "Due today",
    badge: "Tasks",
    icon: Clock3,
    color: {
      background: "#FFF3F2",
      border: "#F3C9C5",
      iconBg: "#FFE5E2",
      iconColor: "#D32F2F",
    },
  },
  {
    title: "Site Visits",
    value: "03",
    change: "",
    subtitle: "Priority Status",
    badge: "Visits",
    icon: MapPinned,
    color: {
      background: "#FFF3F2",
      border: "#F3C9C5",
      iconBg: "#FFE5E2",
      iconColor: "#D32F2F",
    },
  },
  {
    title: "Scheduled Calls",
    value: "15",
    change: "",
    subtitle: "4 Morning / 11 Evening",
    badge: "Calls",
    icon: PhoneCall,
    color: {
      background: "#FFF3F2",
      border: "#F3C9C5",
      iconBg: "#FFE5E2",
      iconColor: "#D32F2F",
    },
  },
];
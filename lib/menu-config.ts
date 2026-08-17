import {
  AlertTriangle,
  BarChart3,
  CalendarDays,
  LayoutDashboard,
  Settings,
  Stethoscope,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export type MenuConfigItem = {
  titleKey: string;
  title: string;
  url: string;
  icon: LucideIcon;
};

export function getAdminMenuConfig(): MenuConfigItem[] {
  return [
    {
      titleKey: "menu.dashboard",
      title: "Dashboard",
      url: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      titleKey: "menu.crisisAlerts",
      title: "Crisis Alerts",
      url: "/admin/crisis-alerts",
      icon: AlertTriangle,
    },
    {
      titleKey: "menu.appointments",
      title: "Appointments",
      url: "/admin/appointments",
      icon: CalendarDays,
    },
    {
      titleKey: "menu.patients",
      title: "Patients",
      url: "/admin/patients",
      icon: UsersRound,
    },
    {
      titleKey: "menu.doctors",
      title: "Doctors",
      url: "/admin/doctors",
      icon: Stethoscope,
    },
    {
      titleKey: "menu.reports",
      title: "Reports",
      url: "/admin/reports",
      icon: BarChart3,
    },
    {
      titleKey: "menu.settings",
      title: "Settings",
      url: "/admin/settings",
      icon: Settings,
    },
  ];
}

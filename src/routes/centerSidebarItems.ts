import CenterDashboard from "@/pages/Center/CenterDashborad";
import type { ISidebarItems } from "../types";
import { VaccineStockManagement } from "@/pages/Center/VaccineStockManagement";
import { VaccinationRecordEntry } from "@/pages/Center/VaccinationRecordEntry";
import DemandAnalysis from "@/pages/Center/DemanAnalysis";
import AdminNotifications from "@/pages/Center/Notification";
import { StaffManagement } from "@/pages/Center/StaffManagement";
import { VaccineRequestForm } from "@/pages/Center/VaccineRequestForm";
import { VaccinationLotReceiver } from "@/pages/Center/VaccinationLotReceiver";

export const centerSidebarItems: ISidebarItems[] = [
  {
    title: "Dashboard",
    items: [
      {
        title: "Analytics",
        url: "center-dashboard",
        Component: CenterDashboard,
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        title: "Vaccine Stock",
        url: "vaccine-stock-management",
        Component: VaccineStockManagement,
      },
      {
        title: "Vaccination Records",
        url: "vaccination-record-entry",
        Component: VaccinationRecordEntry,
      },
      {
        title: "Vaccination Lot Receiver",
        url: "vaccination-lot-receiver",
        Component: VaccinationLotReceiver,
      },
      {
        title: "Demand Analysis",
        url: "demand-analysis",
        Component: DemandAnalysis,
      },
      {
        title: "Notifications",
        url: "notifications",
        Component: AdminNotifications,
      },
      {
        title: "Staff Management",
        url: "staff-management",
        Component: StaffManagement,
      },
      {
        title: "Request For Vaccines",
        url: "vaccine-request-form",
        Component: VaccineRequestForm,
      },
    ],
  },
];

import AdminDashboard from "@/pages/Admin/adminDashboard";
import AnomalyDetection from "@/pages/Admin/AnomalyDetection";
import CenterMovementML from "@/pages/Admin/CenterMovementML";
import DemandMapVisualization from "@/pages/Admin/DemandMapVisualization";
import DemographicsVisualization from "@/pages/Admin/DemographicsVisualization";
import VaccineLotManagement from "@/pages/Admin/VaccineLotManagement";
import type { ISidebarItems } from "@/types";

export const adminSidebarItems: ISidebarItems[] = [
  {
    title: "Dashboard",
    items: [
      {
        title: "Dashboard",
        url: "dashboard",
        Component: AdminDashboard,
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        title: "Demographics",
        url: "demographics",
        Component: DemographicsVisualization,
      },
      {
        title: "Vaccine(Lot) Management",
        url: "vaccine-lot-management",
        Component: VaccineLotManagement,
      },
      {
        title: "Center Movement ML",
        url: "center-movement-ml",
        Component: CenterMovementML,
      },
      {
        title: "Anomaly Detection",
        url: "anomaly-detection",
        Component: AnomalyDetection,
      },
      {
        title: "Demand Map Visualization",
        url: "demand-map-visualization",
        Component: DemandMapVisualization,
      },
    ],
  },
];

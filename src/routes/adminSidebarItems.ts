import Analytics from "@/pages/Admin/Analytics";
import Stock from "@/pages/Center/Stock";
import type { ISidebarItems } from "@/types";

export const adminSidebarItems: ISidebarItems[] = [
  {
    title: "Dashboard",
    items: [
      {
        title: "Analytics",
        url: "analytics",
        Component: Analytics,
      },
    ],
  },
  {
    title: "Vaccine Management",
    items: [
      {
        title: "AAAAAAAAAAAA",
        url: "stock",
        Component: Stock,
      },
    ],
  },
];

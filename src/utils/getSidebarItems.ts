import { role } from "@/constants/role";
import { adminSidebarItems } from "@/routes/adminSidebarItems";
import { centerSidebarItems } from "@/routes/centerSidebarItems";
import type { TRole } from "@/types";

export const getSidebarItems = (userRole: TRole) => {
  switch (userRole) {
    case role.admin:
      return [...adminSidebarItems];
    case role.centerAdmin:
      return [...centerSidebarItems];
    default:
      return [];
  }
};

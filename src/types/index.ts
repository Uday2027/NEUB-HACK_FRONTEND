export interface ISidebarItems {
  title: string;
  items: { title: string; url: string; Component: React.ComponentType }[];
}

export type TRole = "ADMIN" | "CENTER_ADMIN" | "USER" | "SUPER_ADMIN";

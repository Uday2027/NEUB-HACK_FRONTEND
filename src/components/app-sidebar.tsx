import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { getSidebarItems } from "@/utils/getSidebarItems";
import {
  Activity,
  Package,
  Users,
  TrendingUp,
  Bell,
  AlertTriangle,
  Plus,
  Database,
  Truck,
  LogOut,
  Settings,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router";

interface NavItem {
  title: string;
  url: string;
  icon?: React.ReactNode;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const role =
  localStorage.getItem("isAdminLoggedIn") === "true" ? "ADMIN" : "ADMIN";

const data = {
  navMain: getSidebarItems(role),
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const [activeItem, setActiveItem] = React.useState<string>("");

  const getIconForItem = (title: string): React.ReactNode => {
    const iconMap: { [key: string]: React.ReactNode } = {
      "Stock Management": <Package className="h-4 w-4" />,
      "Vaccination Records": <Database className="h-4 w-4" />,
      "Demand Analysis": <TrendingUp className="h-4 w-4" />,
      Notifications: <Bell className="h-4 w-4" />,
      "Report Issues": <AlertTriangle className="h-4 w-4" />,
      "Request Vaccines": <Truck className="h-4 w-4" />,
      "Staff Management": <Users className="h-4 w-4" />,
      Overview: <Activity className="h-4 w-4" />,
      Dashboard: <Activity className="h-4 w-4" />,
      Settings: <Settings className="h-4 w-4" />,
    };
    return iconMap[title] || <Activity className="h-4 w-4" />;
  };

  return (
    <Sidebar
      {...props}
      className="bg-card border-primary/10"
      collapsible="icon"
    >
      {/* Logo Header */}
      <SidebarHeader className="border-b border-primary/10 bg-gradient-to-r from-primary/10 to-transparent">
        <Link to="/" className="flex items-center gap-3 px-2 py-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/70 shadow-lg">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-base bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              VaxGuard
            </span>
            <span className="text-xs text-muted-foreground">Center Admin</span>
          </div>
        </Link>
      </SidebarHeader>

      {/* Main Navigation Content */}
      <SidebarContent className="px-0">
        {data.navMain.map((group: NavGroup) => (
          <SidebarGroup
            key={group.title}
            className="border-b border-primary/5 py-4"
          >
            <SidebarGroupLabel className="text-xs font-semibold uppercase tracking-widest text-muted-foreground px-4 mb-3">
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1 px-2">
                {group.items.map((item: NavItem) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={activeItem === item.url}
                      className="relative group px-3 py-2 rounded-lg transition-all duration-200"
                      onClick={() => setActiveItem(item.url)}
                    >
                      <Link
                        to={item.url}
                        className="flex items-center gap-3 text-sm font-medium"
                      >
                        {/* Icon with hover effect */}
                        <div className="relative flex items-center justify-center w-5 h-5 rounded-md transition-all group-hover:bg-primary/20">
                          <div className="text-primary/70 group-hover:text-primary transition-colors">
                            {getIconForItem(item.title)}
                          </div>
                        </div>

                        {/* Label */}
                        <span className="flex-1 text-foreground group-hover:text-primary transition-colors truncate">
                          {item.title}
                        </span>

                        {/* Active Indicator */}
                        <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-data-[active=true]:opacity-100 transition-opacity" />
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {/* Footer with User Profile */}
      <SidebarFooter className="border-t border-primary/10 bg-gradient-to-t from-primary/5 to-transparent p-3 space-y-3">
        {/* Quick Action */}

        {/* User Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-primary/10 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-semibold text-sm">
                SA
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold text-foreground">
                  Sarah Ahmed
                </p>
                <p className="text-xs text-muted-foreground">Admin</p>
              </div>
              <ChevronDown className="h-4 w-4 text-muted-foreground group-data-[state=open]:rotate-180 transition-transform" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-56 bg-card border-primary/20 text-foreground"
          >
            <DropdownMenuItem className="focus:bg-primary/10 cursor-pointer">
              <Settings className="h-4 w-4 mr-2 text-primary" />
              <span>Profile Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="focus:bg-primary/10 cursor-pointer">
              <Bell className="h-4 w-4 mr-2 text-primary" />
              <span>Preferences</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="focus:bg-destructive/10 text-destructive hover:text-destructive cursor-pointer">
              <LogOut className="h-4 w-4 mr-2" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>

      {/* Sidebar Rail */}
      <SidebarRail className="border-primary/10" />
    </Sidebar>
  );
}

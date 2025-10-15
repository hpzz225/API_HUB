"use client";

import {

  BarChartIcon as ChartNoAxesColumn,
  Dock,

  Scaling,
  Ticket,
  UserRoundCog,
  Users,
  Wrench,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

import { toast } from "@/hooks/use-toast";
import { handleErrorApi } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { NotificationButton } from "@/components/notification/notification-button";
import { useNotifications } from "@/hooks/use-notifications";

// Menu items
const items = [
  { title: "Dashboard", url: "/dashboard", icon: Dock },
  { title: "Accounts", url: "/accounts", icon: Users },
  {
    title: "Api Services",
    url: "/admin-api-manager",
    icon: ChartNoAxesColumn,
  },
  { title: "Support Ticket", url: "/admin-support-ticket", icon: Ticket },
  { title: "Node Tier Config", url: "/node-tier-config", icon: Scaling },
  { title: "System Config", url: "/system-config", icon: Wrench },
  { title: "Profile", url: "/admin-profile", icon: UserRoundCog },
];

export function AppSidebarAdmin() {
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );
  const user = useSelector((state: RootState) => state.auth.user);
  const { actions } = useAuth();
  const { logout } = actions;
  const navigate = useNavigate();

  const {
    notifications,
    isLoading,
    error,
    fetchNotifications,
    handleMarkAsRead,
    handleMarkAllAsRead,
  } = useNotifications(isAuthenticated);

  const handleLogout = async () => {
    try {
      const response = await logout.async();
      toast({
        title: "Successfully",
        description: response.message || "Logout Successfully",
      });
      navigate("/");
    } catch (error) {
      handleErrorApi(error);
    }
  };

  if (!isAuthenticated) return null;

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <div className="flex items-center justify-between px-2">
            <SidebarGroupLabel>
              APIHub Admin {user ? user.username : "Guest"}
            </SidebarGroupLabel>
            <NotificationButton
              notifications={notifications}
              onMarkAsRead={handleMarkAsRead}
              onMarkAllAsRead={handleMarkAllAsRead}
              isLoading={isLoading}
              error={error}
              onRefresh={fetchNotifications}
            />
          </div>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
            <button
              onClick={handleLogout}
              disabled={logout.isLoading}
              className="mt-4 block w-full px-4 py-2.5 text-left text-sm text-red-500 transition-colors duration-200 hover:bg-red-50 hover:text-red-600"
            >
              {logout.isLoading ? "Logging out..." : "Logout"}
            </button>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

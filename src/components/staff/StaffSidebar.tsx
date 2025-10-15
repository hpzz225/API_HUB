"use client";

import {
  GanttChartIcon as ChartNoAxesGantt,
  Dock,
  Newspaper,
  Ticket,
  UserRoundCog,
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
  { title: "Dashboard", url: "/staff-dashboard", icon: Dock },
  { title: "Apis", url: "/staff-services", icon: ChartNoAxesGantt },
  { title: "News ", url: "/staff-news", icon: Newspaper },
  { title: "Support Ticket", url: "/staff-support-ticket", icon: Ticket },
  { title: "Profile", url: "/staff-profile", icon: UserRoundCog },
];

export function AppSidebarStaff() {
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
              APIHub Staff {user ? user.username : "Guest"}{" "}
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
              className="block w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors duration-200 mt-4"
            >
              {logout.isLoading ? "Logging out..." : "Logout"}
            </button>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

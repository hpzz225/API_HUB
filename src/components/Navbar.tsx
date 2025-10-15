"use client";

import { useEffect } from "react";
import { useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ROUTE_PATHS, ROUTE_PATHS_PROVIDER } from "@/router";
import { toast } from "@/hooks/use-toast";
import { cn, handleErrorApi } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "./ui/dropdown-menu";
import { useNotifications } from "@/hooks/use-notifications";
import { NotificationButton } from "./notification/notification-button";

interface NavbarProps {
  navbarType: "default" | "full";
}

const Navbar = ({ navbarType }: NavbarProps) => {
  const navigate = useNavigate();
  const navbarRef = useRef<HTMLDivElement>(null);

  const { actions, state } = useAuth();
  const { logout } = actions;
  const { user, isAuthenticated } = state;

  const {
    notifications,
    isLoading,
    error,
    fetchNotifications,
    handleMarkAsRead,
    handleMarkAllAsRead,
  } = useNotifications(isAuthenticated);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const navbar = navbarRef.current;

      if (!navbar) return;

      if (navbarType === "default") {
        if (scrollY > lastScrollY && scrollY > 30) {
          navbar.classList.add("navbar-hidden");
        } else {
          navbar.classList.remove("navbar-hidden");
        }
      }

      lastScrollY = scrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [navbarType]);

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

  const navLinks = [
    { to: ROUTE_PATHS.MARKETPLACE, label: "APIs" },
    { to: ROUTE_PATHS.NODE_TIERS, label: "Node Tiers" },
    { to: "/news", label: "News" },
    { to: ROUTE_PATHS.FAQ, label: "FAQ & Terms" },
  ];

  const userLinks = [
    { to: ROUTE_PATHS.PROFILE, label: "Profile" },
    {
      to: ROUTE_PATHS_PROVIDER.PROVIDER_API_OVERVIEW,
      label: "My Provided APIs",
    },
    { to: "/my-node", label: "APIs on My Nodes" },
    { to: "/transaction", label: "Transaction" },
  ];

  const supportTicketLinks = [
    { to: "/client-support-ticket", label: "My Tickets" },
    { to: "/provider/support-ticket", label: "Escalated Tickets" },
  ];

  return (
    <nav
      ref={navbarRef}
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-transform duration-300 ",
        navbarType === "full" ? "bg-white" : ""
      )}
    >
      <div
        className={cn(
          "container mx-auto h-[65px] flex justify-between items-center p-4",
          navbarType === "full"
            ? "max-w-full px-6"
            : "bg-white max-w-screen-lg !mx-auto m-6 rounded-xl "
        )}
      >
        <NavLink
          to="/"
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <img
            src="/assets/img/API.gif"
            alt="logo"
            className="w-10 h-10 rounded-md"
          />
          <span className="text-xl font-extrabold tracking-tight">API HUB</span>
        </NavLink>

        <ul className="flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "text-sm font-medium transition-colors duration-200",
                    isActive
                      ? 'text-primary relative after:content-[""] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:bg-primary'
                      : "text-muted-foreground hover:text-primary"
                  )
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}

          {isAuthenticated && (
            <li>
              <NotificationButton
                notifications={notifications}
                onMarkAsRead={handleMarkAsRead}
                onMarkAllAsRead={handleMarkAllAsRead}
                isLoading={isLoading}
                error={error}
                onRefresh={fetchNotifications}
              />
            </li>
          )}

          {!isAuthenticated ? (
            <li>
              <div className="flex gap-3">
                <Button
                  asChild
                  variant="outline"
                  className="rounded-md px-4 py-2 text-sm font-medium"
                >
                  <NavLink to="/signup">Sign Up</NavLink>
                </Button>
                <Button
                  asChild
                  variant="default"
                  className="rounded-md px-4 py-2 text-sm font-medium"
                >
                  <NavLink to="/signin">Start Building</NavLink>
                </Button>
              </div>
            </li>
          ) : (
            <li>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="h-10 w-10 rounded-full border-2 border-gray-200 shadow-sm hover:border-gray-300 transition-all cursor-pointer">
                    <AvatarImage
                      src={
                        user?.profilePictureUrl ||
                        "/assets/img/default-avatar.png"
                      }
                      alt={user?.username || "User avatar"}
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-gradient-to-br from-blue-100 to-purple-100 text-primary font-medium">
                      {user?.username?.substring(0, 2).toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align={navbarType === "full" ? "end" : "start"}
                  className="w-56 rounded-lg shadow-xl border border-gray-100"
                >
                  <DropdownMenuLabel className="px-4 py-2">
                    <p className="text-sm font-semibold text-gray-900">
                      {user?.username}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {user?.email}
                    </p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {userLinks.map((link) => (
                    <DropdownMenuItem
                      key={link.to}
                      asChild
                      className="px-4 py-2.5 text-sm text-muted-foreground hover:bg-gray-50 hover:text-primary transition-colors cursor-pointer"
                    >
                      <NavLink to={link.to}>{link.label}</NavLink>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger className="px-4 py-2.5 text-sm text-muted-foreground hover:bg-gray-50 hover:text-primary transition-colors cursor-pointer">
                      Support Tickets
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-56 rounded-lg shadow-xl border border-gray-100">
                      {supportTicketLinks.map((link) => (
                        <DropdownMenuItem
                          key={link.to}
                          asChild
                          className="px-4 py-2.5 text-sm text-muted-foreground hover:bg-gray-50 hover:text-primary transition-colors cursor-pointer"
                        >
                          <NavLink to={link.to}>{link.label}</NavLink>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                  >
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

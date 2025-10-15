"use client";

import type React from "react";
import { Bell, Check, CheckCheck, RefreshCw, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

// Define notification type
export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type?: "info" | "warning" | "success" | "error";
}

interface NotificationButtonProps {
  notifications?: Notification[];
  onMarkAsRead?: (id: string) => void;
  onMarkAllAsRead?: () => void;
  className?: string;
  isLoading?: boolean;
  error?: string | null;
  onRefresh?: () => void;
}

export function NotificationButton({
  notifications = [],
  onMarkAsRead,
  onMarkAllAsRead,
  className,
  isLoading = false,
  error = null,
  onRefresh,
}: NotificationButtonProps) {
  const [open, setOpen] = useState(false);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const handleMarkAsRead = (
    id: string,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();
    onMarkAsRead?.(id);
  };

  const handleMarkAllAsRead = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    onMarkAllAsRead?.();
  };

  const handleRefresh = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    onRefresh?.();
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "relative h-9 w-9 rounded-full",
            "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
            className
          )}
          aria-label={`Notifications ${
            unreadCount > 0 ? `(${unreadCount} unread)` : ""
          }`}
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium"
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[350px] p-0">
        <div className="flex items-center justify-between border-b p-4">
          <h3 className="text-base font-semibold">Notifications</h3>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-xs font-medium"
              onClick={handleMarkAllAsRead}
            >
              Mark all as read
            </Button>
          )}
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-foreground"></div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Loading notifications...
            </p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <X className="h-6 w-6" />
            </div>
            <p className="mt-4 text-center text-sm font-medium text-foreground">
              {error}
            </p>
            {onRefresh && (
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={handleRefresh}
              >
                Try Again
              </Button>
            )}
          </div>
        ) : notifications.length > 0 ? (
          <>
            <ScrollArea className="max-h-[400px] overflow-y-auto">
              <div className="divide-y">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={cn(
                      "flex gap-3 p-4 transition-colors",
                      !notification.read && "bg-muted/50"
                    )}
                  >
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border">
                      <Bell className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-medium leading-none">
                          {notification.title}
                        </h4>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 shrink-0 rounded-full"
                          onClick={(e) => handleMarkAsRead(notification.id, e)}
                          disabled={notification.read}
                        >
                          {notification.read ? (
                            <CheckCheck className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <Check className="h-4 w-4" />
                          )}
                          <span className="sr-only">Mark as read</span>
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {notification.message}
                      </p>
                      <p className="text-xs text-muted-foreground/70">
                        {notification.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            {onRefresh && (
              <div className="border-t p-2">
                <Button
                  variant="outline"
                  className="w-full justify-center"
                  size="sm"
                  onClick={handleRefresh}
                >
                  <RefreshCw className="mr-2 h-3.5 w-3.5" />
                  <span>Refresh</span>
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <Bell className="h-8 w-8 text-muted-foreground/50" />
            </div>
            <h4 className="mt-4 text-base font-medium">No notifications</h4>
            <p className="mt-1 text-center text-sm text-muted-foreground">
              You're all caught up! We'll notify you when something new arrives.
            </p>
            {onRefresh && (
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={handleRefresh}
              >
                <RefreshCw className="mr-2 h-3.5 w-3.5" />
                <span>Refresh</span>
              </Button>
            )}
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

'use client';

import { useState } from 'react';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Skeleton } from '@/components/ui/skeleton';

import { Badge } from '@/components/ui/badge';
import { Notification, useNotifications } from '@/hooks/use-noti';

export function NotificationDropdown() {
    const {
        notifications,
        isLoading,
        error,
        unreadCount,
        formatRelativeTime,
        refetch,
    } = useNotifications();
    const [isOpen, setIsOpen] = useState(false);

    // Get notification icon based on type
    const getNotificationIcon = (type: string) => {
        switch (type.toLowerCase()) {
            case 'billing':
                return '💰';
            case 'system':
                return '🔔';
            case 'api':
                return '🔌';
            case 'node':
                return '🖥️';
            default:
                return '📩';
        }
    };

    // Handle notification click
    const handleNotificationClick = (notification: Notification) => {
        // If there's a redirect URL, navigate to it
        if (notification.redirectUrl) {
            window.location.href = notification.redirectUrl;
        }

        // You could also implement marking as read here
    };

    return (
        <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="relative text-muted-foreground hover:text-primary"
                    onClick={() => {
                        // Refetch notifications when opening the dropdown
                        if (!isOpen) refetch();
                    }}
                >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                        <Badge
                            variant="destructive"
                            className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]"
                        >
                            {unreadCount > 9 ? '9+' : unreadCount}
                        </Badge>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                className="w-96 max-h-[70vh] overflow-y-auto rounded-lg shadow-xl border border-gray-100"
            >
                <DropdownMenuLabel className="flex items-center justify-between px-4 py-2">
                    <span>Notifications</span>
                    {unreadCount > 0 && (
                        <Badge variant="outline" className="text-xs">
                            {unreadCount} new
                        </Badge>
                    )}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />

                {isLoading ? (
                    // Loading state
                    Array(3)
                        .fill(0)
                        .map((_, i) => (
                            <div key={i} className="px-4 py-3 flex gap-3">
                                <Skeleton className="h-10 w-10 rounded-full" />
                                <div className="space-y-2 flex-1">
                                    <Skeleton className="h-4 w-3/4" />
                                    <Skeleton className="h-3 w-1/2" />
                                </div>
                            </div>
                        ))
                ) : error ? (
                    // Error state
                    <DropdownMenuItem className="px-4 py-3 text-sm text-destructive">
                        Failed to load notifications. Please try again.
                    </DropdownMenuItem>
                ) : notifications && notifications.length > 0 ? (
                    // Notifications list
                    notifications.map((notification) => (
                        <DropdownMenuItem
                            key={notification.id}
                            className="px-4 py-3 text-sm hover:bg-gray-50 transition-colors cursor-pointer flex gap-3 items-start"
                            onClick={() =>
                                handleNotificationClick(notification)
                            }
                        >
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-lg">
                                {getNotificationIcon(notification.type)}
                            </div>
                            <div className="flex-1">
                                <p className="font-medium">
                                    {notification.header}
                                </p>
                                <p className="text-muted-foreground line-clamp-2">
                                    {notification.message}
                                </p>
                                <p className="text-xs text-gray-400 mt-1">
                                    {formatRelativeTime(notification.createdAt)}
                                </p>
                            </div>
                        </DropdownMenuItem>
                    ))
                ) : (
                    // Empty state
                    <div className="px-4 py-6 text-center">
                        <p className="text-sm text-muted-foreground">
                            No notifications
                        </p>
                    </div>
                )}

                <DropdownMenuSeparator />
                <DropdownMenuItem className="px-4 py-2 text-sm text-primary hover:bg-primary/5 text-center justify-center">
                    View all notifications
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

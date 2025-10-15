'use client';

import type React from 'react';

import { useState, useCallback, useEffect, useRef } from 'react';
import {
    Bell,
    CreditCard,
    Newspaper,
    Settings,
    ExternalLink,
} from 'lucide-react';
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
import { cn, handleErrorApi } from '@/lib/utils';
import { store } from '@/store/store';
import { NavLink } from 'react-router-dom';

// Notification interface
export interface Notification {
    id: string;
    userId: string | null;
    group: string | null;
    type: string;
    isGlobal: boolean;
    header: string;
    redirectUrl: string | null;
    message: string;
    sender: string;
    updatedAt: string;
    isDeleted: boolean;
    createdAt: string;
    isRead?: boolean;
}

// Icon mapping with Lucide icons
const notificationIcons: Record<
    string,
    { icon: React.ComponentType<{ className?: string }>; color: string }
> = {
    Billing: { icon: CreditCard, color: 'text-green-600' },
    News: { icon: Newspaper, color: 'text-blue-600' },
    System: { icon: Settings, color: 'text-amber-600' },
    default: { icon: Bell, color: 'text-gray-600' },
};

export function Notifications() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [readNotifications, setReadNotifications] = useState<string[]>(() =>
        JSON.parse(localStorage.getItem('readNotifications') || '[]')
    );

    // Use a ref to store the interval ID for cleanup
    const intervalRef = useRef<number | null>(null);

    // Calculate unread count
    const unreadCount = notifications.filter((n) => !n.isRead).length;

    // Format relative time
    const formatRelativeTime = useCallback((dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInMs = now.getTime() - date.getTime();
        const diffInSecs = Math.floor(diffInMs / 1000);
        const diffInMins = Math.floor(diffInSecs / 60);
        const diffInHours = Math.floor(diffInMins / 60);
        const diffInDays = Math.floor(diffInHours / 24);

        if (diffInSecs < 60)
            return `${diffInSecs} sec${diffInSecs !== 1 ? 's' : ''} ago`;
        if (diffInMins < 60)
            return `${diffInMins} min${diffInMins !== 1 ? 's' : ''} ago`;
        if (diffInHours < 24)
            return `${diffInHours} hour${diffInHours !== 1 ? 's' : ''} ago`;
        if (diffInDays < 30)
            return `${diffInDays} day${diffInDays !== 1 ? 's' : ''} ago`;

        return date.toLocaleDateString();
    }, []);

    // Fetch notifications
    const fetchNotifications = useCallback(async () => {
        if (!store.getState().auth.token) return;

        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch(
                'https://apihub-official.duckdns.org/api/v1/odata/notifications',
                {
                    headers: {
                        Authorization: `Bearer ${store.getState().auth.token}`,
                    },
                    method: 'GET',
                }
            );

            if (!response.ok) throw new Error('Failed to fetch notifications');

            const data = await response.json();

            // Apply read status to notifications
            setNotifications(
                (data.value || []).map((n: Notification) => ({
                    ...n,
                    isRead: readNotifications.includes(n.id),
                }))
            );
        } catch (error) {
            console.error('Error fetching notifications:', error);
            setError('Failed to load notifications');
            handleErrorApi(error);
        } finally {
            setIsLoading(false);
        }
    }, [readNotifications]);

    // Mark notifications as read
    const markAsRead = useCallback(
        (ids: string[]) => {
            // Only process if there are IDs to mark
            if (ids.length === 0) return;

            // Create a new array with unique IDs, limited to last 100
            const newReadNotifications = [
                ...new Set([...readNotifications, ...ids]),
            ].slice(-100);

            // Update state and localStorage
            setReadNotifications(newReadNotifications);
            localStorage.setItem(
                'readNotifications',
                JSON.stringify(newReadNotifications)
            );

            // Update the read status in the notifications array
            setNotifications((prev) =>
                prev.map((n) =>
                    ids.includes(n.id) ? { ...n, isRead: true } : n
                )
            );
        },
        [readNotifications]
    );

    // Handle notification click
    const handleNotificationClick = useCallback(
        (notification: Notification) => {
            // Mark as read
            markAsRead([notification.id]);

            // Navigate if there's a redirect URL
            if (notification.redirectUrl) {
                window.location.href = notification.redirectUrl;
            }
        },
        [markAsRead]
    );

    // Mark all as read
    const markAllAsRead = useCallback(() => {
        const unreadIds = notifications
            .filter((n) => !n.isRead)
            .map((n) => n.id);
        markAsRead(unreadIds);
    }, [notifications, markAsRead]);

    // Fetch on mount and when dropdown opens
    useEffect(() => {
        fetchNotifications();

        // Set up polling interval when dropdown is open
        if (isOpen) {
            // Clear any existing interval
            if (intervalRef.current) {
                window.clearInterval(intervalRef.current);
            }

            // Create new interval - poll every 30 seconds when open
            intervalRef.current = window.setInterval(fetchNotifications, 30000);
        } else if (intervalRef.current) {
            // Clear interval when dropdown closes
            window.clearInterval(intervalRef.current);
            intervalRef.current = null;
        }

        // Cleanup on unmount
        return () => {
            if (intervalRef.current) {
                window.clearInterval(intervalRef.current);
            }
        };
    }, [isOpen, fetchNotifications]);

    return (
        <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="relative text-muted-foreground hover:text-primary"
                    onClick={() => {
                        // Refetch notifications when opening the dropdown
                        if (!isOpen) fetchNotifications();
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
                className="w-80 max-h-[70vh] overflow-hidden rounded-lg shadow-xl border border-gray-100"
            >
                <div className="flex items-center justify-between px-4 py-2">
                    <DropdownMenuLabel className="p-0 text-sm font-semibold">
                        Notifications
                    </DropdownMenuLabel>
                    {unreadCount > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 px-2 text-xs hover:bg-gray-100"
                            onClick={markAllAsRead}
                        >
                            Mark all read
                        </Button>
                    )}
                </div>
                <DropdownMenuSeparator />

                <div className="max-h-[350px] overflow-y-auto">
                    {isLoading && notifications.length === 0 ? (
                        // Loading state - only show if we don't have cached notifications
                        Array(3)
                            .fill(0)
                            .map((_, i) => (
                                <div key={i} className="px-4 py-3 flex gap-3">
                                    <Skeleton className="h-8 w-8 rounded-full" />
                                    <div className="space-y-2 flex-1">
                                        <Skeleton className="h-4 w-3/4" />
                                        <Skeleton className="h-3 w-1/2" />
                                    </div>
                                </div>
                            ))
                    ) : error ? (
                        // Error state
                        <DropdownMenuItem className="px-4 py-3 text-sm text-destructive">
                            {error}.{' '}
                            <Button
                                variant="link"
                                className="h-auto p-0"
                                onClick={fetchNotifications}
                            >
                                Try again
                            </Button>
                        </DropdownMenuItem>
                    ) : notifications.length > 0 ? (
                        // Notifications list
                        notifications.map((notification) => {
                            const { icon: Icon, color } =
                                notificationIcons[notification.type] ||
                                notificationIcons.default;

                            return (
                                <DropdownMenuItem
                                    key={notification.id}
                                    className={cn(
                                        'px-4 py-3 text-sm hover:bg-gray-50 transition-colors cursor-pointer flex gap-3 items-start',
                                        notification.isRead
                                            ? 'opacity-80'
                                            : 'font-medium'
                                    )}
                                    onClick={() =>
                                        handleNotificationClick(notification)
                                    }
                                >
                                    <div
                                        className={cn(
                                            'h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center',
                                            notification.isRead
                                                ? 'opacity-70'
                                                : ''
                                        )}
                                    >
                                        <Icon
                                            className={cn('h-4 w-4', color)}
                                        />
                                    </div>
                                    <div className="flex-1 relative">
                                        {!notification.isRead && (
                                            <div className="absolute -left-5 top-1.5 h-1.5 w-1.5 bg-blue-500 rounded-full" />
                                        )}
                                        <p className="font-medium line-clamp-1">
                                            {notification.header}
                                        </p>
                                        <p className="text-muted-foreground text-xs line-clamp-2">
                                            {notification.message}
                                        </p>
                                        <div className="flex items-center justify-between mt-1">
                                            <p className="text-xs text-gray-400">
                                                {formatRelativeTime(
                                                    notification.createdAt
                                                )}
                                            </p>
                                            {notification.redirectUrl && (
                                                <ExternalLink className="h-3 w-3 text-gray-400" />
                                            )}
                                        </div>
                                    </div>
                                </DropdownMenuItem>
                            );
                        })
                    ) : (
                        // Empty state
                        <div className="px-4 py-6 text-center">
                            <p className="text-sm text-muted-foreground">
                                No notifications
                            </p>
                        </div>
                    )}
                </div>

                <DropdownMenuSeparator />
                <DropdownMenuItem
                    asChild
                    className="px-4 py-2 text-sm text-primary hover:bg-primary/5 text-center justify-center"
                >
                    <NavLink to="/notifications">
                        View all notifications
                    </NavLink>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

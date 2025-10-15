'use client';

import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';
import { store } from '@/store/store';
import type { Notification } from '@/components/notification/notification-button';

// Define the API notification interface based on the actual response
interface ApiNotification {
    userId: string;
    group: string | null;
    type: string;
    isGlobal: boolean;
    header: string;
    redirectUrl: string | null;
    message: string;
    sender: string;
    id: string;
    updatedAt: string;
    isDeleted: boolean;
    createdAt: string;
    isRead?: boolean;
}

export function useNotifications(isAuthenticated: boolean) {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    // Track which notifications have been marked as read locally
    const [locallyReadIds, setLocallyReadIds] = useState<Set<string>>(
        new Set()
    );

    const getAuthToken = useCallback(() => {
        const token = store.getState().auth.token;
        if (!token) {
            throw new Error(
                'Authentication token not found. Please log in again.'
            );
        }
        return token;
    }, []);

    // Function to fetch notifications (used for retrying after errors)
    const fetchNotifications = useCallback(async () => {
        if (!isAuthenticated) return;

        setIsLoading(true);
        setError(null);

        try {
            const token = getAuthToken();

            const response = await fetch(
                'https://apihub-official.duckdns.org/api/v1/odata/notifications',
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                }
            );

            if (response.status === 401) {
                throw new Error('Unauthorized: Please log in again');
            }

            if (!response.ok) {
                throw new Error(
                    `Failed to fetch notifications: ${response.status}`
                );
            }

            const data = await response.json();

            // Transform API data to match our Notification interface based on the actual response format
            const formattedNotifications: Notification[] = data.value.map(
                (item: ApiNotification) => {
                    // Check if this notification has been marked as read locally
                    const isReadLocally = locallyReadIds.has(item.id);

                    return {
                        id: item.id,
                        title: item.header || 'Notification',
                        message: item.message || '',
                        time: formatTimeAgo(new Date(item.createdAt)),
                        // Use isRead from API if available, otherwise use our local tracking
                        read:
                            item.isRead !== undefined
                                ? item.isRead
                                : isReadLocally,
                        type: mapNotificationType(item.type || 'System'),
                    };
                }
            );

            setNotifications(formattedNotifications);
        } catch (err) {
            console.error('Error fetching notifications:', err);
            setError(
                err instanceof Error
                    ? err.message
                    : 'Failed to load notifications'
            );

            // If unauthorized, redirect to login
            //   if (err instanceof Error && err.message.includes("Unauthorized")) {
            //     toast({
            //       title: "Session Expired",
            //       description: "Your session has expired. Please log in again.",
            //       variant: "destructive",
            //     })
            //     navigate("/")
            //   }
        } finally {
            setIsLoading(false);
        }
    }, [getAuthToken, navigate, locallyReadIds, isAuthenticated]);

    // Fetch notifications from API
    useEffect(() => {
        if (!isAuthenticated) return;

        fetchNotifications();

        // Set up polling every 30 seconds
        const intervalId = setInterval(fetchNotifications, 30000);

        return () => clearInterval(intervalId);
    }, [isAuthenticated, fetchNotifications]);

    const handleMarkAsRead = async (id: string) => {
        try {
            // Update UI optimistically
            setNotifications((prev) =>
                prev.map((notification) =>
                    notification.id === id
                        ? { ...notification, read: true }
                        : notification
                )
            );

            // Add to locally read IDs
            setLocallyReadIds((prev) => new Set(prev).add(id));

            const token = getAuthToken();

            // Call API to mark notification as read with the correct endpoint and body format
            const response = await fetch(
                'https://apihub-official.duckdns.org/api/notification/mark-as-read',
                {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify([id]), // Send as array of strings
                }
            );

            if (response.status === 401) {
                throw new Error('Unauthorized: Please log in again');
            }

            if (!response.ok) {
                throw new Error('Failed to mark notification as read');
            }

            toast({
                title: 'Notification marked as read',
                description: 'The notification has been marked as read',
            });
        } catch (err) {
            console.error('Error marking notification as read:', err);

            // If unauthorized, redirect to login
            //   if (err instanceof Error && err.message.includes("Unauthorized")) {
            //     toast({
            //       title: "Session Expired",
            //       description: "Your session has expired. Please log in again.",
            //       variant: "destructive",
            //     })
            //     navigate("/")
            //     return
            //   }

            toast({
                title: 'Error',
                description: 'Failed to mark notification as read',
                variant: 'destructive',
            });

            // Revert the optimistic update
            setNotifications((prev) =>
                prev.map((notification) =>
                    notification.id === id
                        ? { ...notification, read: false }
                        : notification
                )
            );

            // Remove from locally read IDs
            setLocallyReadIds((prev) => {
                const newSet = new Set(prev);
                newSet.delete(id);
                return newSet;
            });
        }
    };

    const handleMarkAllAsRead = async () => {
        try {
            // Get all unread notification IDs
            const unreadIds = notifications
                .filter((notification) => !notification.read)
                .map((notification) => notification.id);

            // If no unread notifications, do nothing
            if (unreadIds.length === 0) return;

            // Update UI optimistically
            setNotifications((prev) =>
                prev.map((notification) => ({ ...notification, read: true }))
            );

            // Add all to locally read IDs
            setLocallyReadIds((prev) => {
                const newSet = new Set(prev);
                unreadIds.forEach((id) => newSet.add(id));
                return newSet;
            });

            const token = getAuthToken();

            // Call API to mark all notifications as read using the same endpoint
            const response = await fetch(
                'https://apihub-official.duckdns.org/api/notification/mark-as-read',
                {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(unreadIds), // Send all unread IDs as array
                }
            );

            if (response.status === 401) {
                throw new Error('Unauthorized: Please log in again');
            }

            if (!response.ok) {
                throw new Error('Failed to mark all notifications as read');
            }

            toast({
                title: 'All notifications marked as read',
                description: 'All notifications have been marked as read',
            });
        } catch (err) {
            console.error('Error marking all notifications as read:', err);

            // If unauthorized, redirect to login
            //   if (err instanceof Error && err.message.includes("Unauthorized")) {
            //     toast({
            //       title: "Session Expired",
            //       description: "Your session has expired. Please log in again.",
            //       variant: "destructive",
            //     })
            //     navigate("/")
            //     return
            //   }

            toast({
                title: 'Error',
                description: 'Failed to mark all notifications as read',
                variant: 'destructive',
            });

            // Fetch notifications again to reset state
            fetchNotifications();
        }
    };

    // Helper function to format time ago
    const formatTimeAgo = (date: Date): string => {
        const now = new Date();
        const diffInSeconds = Math.floor(
            (now.getTime() - date.getTime()) / 1000
        );

        if (diffInSeconds < 60) {
            return `${diffInSeconds} seconds ago`;
        }

        const diffInMinutes = Math.floor(diffInSeconds / 60);
        if (diffInMinutes < 60) {
            return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
        }

        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) {
            return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
        }

        const diffInDays = Math.floor(diffInHours / 24);
        if (diffInDays < 30) {
            return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
        }

        const diffInMonths = Math.floor(diffInDays / 30);
        return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''} ago`;
    };

    // Helper function to map API notification type to our type
    const mapNotificationType = (
        type: string
    ): 'info' | 'warning' | 'success' | 'error' => {
        const typeMap: Record<
            string,
            'info' | 'warning' | 'success' | 'error'
        > = {
            info: 'info',
            warning: 'warning',
            success: 'success',
            error: 'error',
            alert: 'warning',
            notification: 'info',
            System: 'info',
            User: 'info',
            Admin: 'warning',
            Error: 'error',
            Success: 'success',
        };

        return typeMap[type] || 'info';
    };

    return {
        notifications,
        isLoading,
        error,
        fetchNotifications,
        handleMarkAsRead,
        handleMarkAllAsRead,
    };
}

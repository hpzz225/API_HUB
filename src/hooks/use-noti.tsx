// import { store } from '@/store/store';
// import { useState, useEffect } from 'react';

// interface Notification {
//     id: string;
//     userId: string | null;
//     type: string;
//     isGlobal: boolean;
//     header: string;
//     message: string;
//     sender: string;
//     redirectUrl: string | null;
//     createdAt: string;
//     isRead?: boolean;
// }

// export const useNotifications = () => {
//     const [notifications, setNotifications] = useState<Notification[]>([]);
//     const [isLoading, setIsLoading] = useState(true);

//     const fetchNotifications = async () => {
//         try {
//             setIsLoading(true);
//             const response = await fetch(
//                 'https://apihub-official.duckdns.org/api/v1/odata/notifications',
//                 {
//                     method: 'GET',
//                     headers: {
//                         'Content-Type': 'application/json',
//                         Authorization: `Bearer ${store.getState().auth.token}`,
//                     },
//                 }
//             );

//             if (!response.ok) {
//                 throw new Error('Failed to fetch notifications');
//             }

//             const data = await response.json();
//             const readNotificationIds = JSON.parse(
//                 localStorage.getItem('readNotifications') || '[]'
//             );

//             const notificationsWithReadStatus = data.value.map(
//                 (notification: Notification) => ({
//                     ...notification,
//                     isRead: readNotificationIds.includes(notification.id),
//                 })
//             );

//             setNotifications(notificationsWithReadStatus);
//         } catch (error) {
//             console.error('Error fetching notifications:', error);
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     const markAsRead = (notificationId: string) => {
//         setNotifications(
//             notifications.map((notification) =>
//                 notification.id === notificationId
//                     ? { ...notification, isRead: true }
//                     : notification
//             )
//         );

//         const readNotificationIds = JSON.parse(
//             localStorage.getItem('readNotifications') || '[]'
//         );
//         if (!readNotificationIds.includes(notificationId)) {
//             localStorage.setItem(
//                 'readNotifications',
//                 JSON.stringify([...readNotificationIds, notificationId])
//             );
//         }
//     };

//     const markAllAsRead = () => {
//         setNotifications(
//             notifications.map((notification) => ({
//                 ...notification,
//                 isRead: true,
//             }))
//         );
//         const notificationIds = notifications.map(
//             (notification) => notification.id
//         );
//         localStorage.setItem(
//             'readNotifications',
//             JSON.stringify(notificationIds)
//         );
//     };

//     useEffect(() => {
//         fetchNotifications();
//         const intervalId = setInterval(fetchNotifications, 5 * 60 * 1000);
//         return () => clearInterval(intervalId);
//     }, []);

//     const unreadCount = notifications.filter(
//         (notification) => !notification.isRead
//     ).length;

//     return {
//         notifications,
//         isLoading,
//         unreadCount,
//         markAsRead,
//         markAllAsRead,
//     };
// };
'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

import { handleErrorApi } from '@/lib/utils';
import { store } from '@/store/store';

export interface Notification {
    id: string;
    userId: string;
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
}

export function useNotifications() {
    const [unreadCount, setUnreadCount] = useState(0);

    const {
        data: notifications,
        isLoading,
        error,
        refetch,
    } = useQuery({
        queryKey: ['notifications'],
        queryFn: async () => {
            try {
                const response = await fetch(
                    'https://apihub-official.duckdns.org/api/v1/odata/notifications',
                    {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${
                                store.getState().auth.token
                            }`,
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch notifications');
                }
                const data = await response.json();
                return data.value as Notification[];
            } catch (error) {
                handleErrorApi(error);
                throw error;
            }
        },
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    // Calculate unread notifications (you'll need to implement this based on your read status tracking)
    useEffect(() => {
        if (notifications) {
            // This is a placeholder - you'll need to implement your own logic
            // for determining which notifications are unread
            const unread = notifications.filter((notification) => {
                // Example: notifications created in the last 24 hours are considered unread
                const notificationDate = new Date(notification.createdAt);
                const oneDayAgo = new Date();
                oneDayAgo.setDate(oneDayAgo.getDate() - 1);
                return notificationDate > oneDayAgo && !notification.isDeleted;
            });

            setUnreadCount(unread.length);
        }
    }, [notifications]);

    // Format notification time to relative time (e.g., "5 mins ago")
    const formatRelativeTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInSeconds = Math.floor(
            (now.getTime() - date.getTime()) / 1000
        );

        if (diffInSeconds < 60) {
            return `${diffInSeconds} seconds ago`;
        } else if (diffInSeconds < 3600) {
            return `${Math.floor(diffInSeconds / 60)} mins ago`;
        } else if (diffInSeconds < 86400) {
            return `${Math.floor(diffInSeconds / 3600)} hours ago`;
        } else {
            return `${Math.floor(diffInSeconds / 86400)} days ago`;
        }
    };

    return {
        notifications,
        isLoading,
        error,
        unreadCount,
        formatRelativeTime,
        refetch,
    };
}

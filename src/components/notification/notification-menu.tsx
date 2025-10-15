import { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { store } from '@/store/store';

interface Notification {
    id: string;
    userId: string | null;
    type: string;
    isGlobal: boolean;
    header: string;
    message: string;
    sender: string;
    redirectUrl: string | null;
    createdAt: string;
    isRead?: boolean; // Added for read status tracking
}

export default function NotificationMenu() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Use localStorage to track read notifications
    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                setIsLoading(true);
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

                // Get read notification IDs from localStorage
                const readNotificationIds = JSON.parse(
                    localStorage.getItem('readNotifications') || '[]'
                );

                // Mark notifications as read if their ID is in localStorage
                const notificationsWithReadStatus = data.value.map(
                    (notification: Notification) => ({
                        ...notification,
                        isRead: readNotificationIds.includes(notification.id),
                    })
                );

                setNotifications(notificationsWithReadStatus);
            } catch (error) {
                console.error('Error fetching notifications:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchNotifications();

        // Refresh notifications every 5 minutes
        const intervalId = setInterval(fetchNotifications, 5 * 60 * 1000);

        return () => clearInterval(intervalId);
    }, []);

    // Count unread notifications
    const unreadCount = notifications.filter(
        (notification) => !notification.isRead
    ).length;

    // Mark a single notification as read
    const markAsRead = (notificationId: string) => {
        // Update local state
        setNotifications(
            notifications.map((notification) =>
                notification.id === notificationId
                    ? { ...notification, isRead: true }
                    : notification
            )
        );

        // Update localStorage
        const readNotificationIds = JSON.parse(
            localStorage.getItem('readNotifications') || '[]'
        );
        if (!readNotificationIds.includes(notificationId)) {
            localStorage.setItem(
                'readNotifications',
                JSON.stringify([...readNotificationIds, notificationId])
            );
        }
    };

    // Mark all notifications as read
    const markAllAsRead = () => {
        // Update local state
        setNotifications(
            notifications.map((notification) => ({
                ...notification,
                isRead: true,
            }))
        );

        // Update localStorage
        const notificationIds = notifications.map(
            (notification) => notification.id
        );
        localStorage.setItem(
            'readNotifications',
            JSON.stringify(notificationIds)
        );
    };

    const getNotificationTypeColor = (type: string) => {
        switch (type) {
            case 'Billing':
                return 'text-green-600';
            case 'News':
                return 'text-blue-600';
            default:
                return 'text-gray-600';
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInMs = now.getTime() - date.getTime();
        const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
        const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
        const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

        if (diffInMinutes < 60) {
            return `${diffInMinutes} min${diffInMinutes !== 1 ? 's' : ''} ago`;
        } else if (diffInHours < 24) {
            return `${diffInHours} hour${diffInHours !== 1 ? 's' : ''} ago`;
        } else {
            return `${diffInDays} day${diffInDays !== 1 ? 's' : ''} ago`;
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="relative text-muted-foreground hover:text-primary"
                >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                        <span className="absolute top-0 right-0 flex h-2 w-2 bg-red-500 rounded-full">
                            {unreadCount > 9 && (
                                <span className="absolute -top-2 -right-2 flex items-center justify-center h-4 w-4 text-[10px] bg-red-500 text-white rounded-full">
                                    {unreadCount > 99 ? '99+' : unreadCount}
                                </span>
                            )}
                        </span>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                className="w-64 rounded-lg shadow-xl border border-gray-100"
            >
                <div className="flex items-center justify-between px-4 py-2">
                    <DropdownMenuLabel className="p-0">
                        Notifications
                    </DropdownMenuLabel>
                    {unreadCount > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-xs h-7 px-2"
                            onClick={markAllAsRead}
                        >
                            Mark all as read
                        </Button>
                    )}
                </div>
                <DropdownMenuSeparator />
                <div className="max-h-[400px] overflow-y-auto">
                    {isLoading ? (
                        <div className="px-4 py-2 text-sm text-center text-muted-foreground">
                            Loading notifications...
                        </div>
                    ) : notifications.length === 0 ? (
                        <div className="px-4 py-2 text-sm text-center text-muted-foreground">
                            No notifications
                        </div>
                    ) : (
                        notifications.map((notification) => (
                            <DropdownMenuItem
                                key={notification.id}
                                className={`px-4 py-2 text-sm hover:bg-gray-50 transition-colors cursor-pointer ${
                                    notification.isRead
                                        ? 'text-muted-foreground'
                                        : 'font-medium'
                                }`}
                                onClick={() => {
                                    markAsRead(notification.id);
                                    if (notification.redirectUrl) {
                                        window.location.href =
                                            notification.redirectUrl;
                                    }
                                }}
                            >
                                <div className="w-full">
                                    <div className="flex justify-between items-center mb-1">
                                        <span
                                            className={`text-xs ${getNotificationTypeColor(
                                                notification.type
                                            )}`}
                                        >
                                            {notification.type}
                                        </span>
                                        <span className="text-xs text-gray-400">
                                            {formatDate(notification.createdAt)}
                                        </span>
                                    </div>
                                    <p className="mb-1">
                                        {notification.header}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {notification.message}
                                    </p>
                                    {!notification.isRead && (
                                        <div className="h-1.5 w-1.5 bg-blue-500 rounded-full absolute top-1/2 -left-1 transform -translate-y-1/2" />
                                    )}
                                </div>
                            </DropdownMenuItem>
                        ))
                    )}
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="px-4 py-2 text-sm text-center text-primary hover:bg-gray-50 cursor-pointer">
                    View all notifications
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

// import { Bell } from 'lucide-react';
// import {
//     DropdownMenu,
//     DropdownMenuContent,
//     DropdownMenuItem,
//     DropdownMenuLabel,
//     DropdownMenuSeparator,
//     DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';
// import { Button } from '@/components/ui/button';
// import { useNotifications } from '@/hooks/use-noti';

// const getNotificationTypeColor = (type: string) => {
//     switch (type) {
//         case 'Billing':
//             return 'text-green-600';
//         case 'News':
//             return 'text-blue-600';
//         default:
//             return 'text-gray-600';
//     }
// };

// const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     const now = new Date();
//     const diffInMs = now.getTime() - date.getTime();
//     const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
//     const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
//     const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

//     if (diffInMinutes < 60) {
//         return `${diffInMinutes} min${diffInMinutes !== 1 ? 's' : ''} ago`;
//     } else if (diffInHours < 24) {
//         return `${diffInHours} hour${diffInHours !== 1 ? 's' : ''} ago`;
//     } else {
//         return `${diffInDays} day${diffInDays !== 1 ? 's' : ''} ago`;
//     }
// };

// export const NotificationMenu = () => {
//     const { notifications, isLoading, unreadCount, markAsRead, markAllAsRead } =
//         useNotifications();

//     return (
//         <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//                 <Button
//                     variant="ghost"
//                     size="icon"
//                     className="relative text-muted-foreground hover:text-primary"
//                 >
//                     <Bell className="w-5 h-5" />
//                     {unreadCount > 0 && (
//                         <span className="absolute top-0 right-0 flex h-2 w-2 bg-red-500 rounded-full">
//                             {unreadCount > 9 && (
//                                 <span className="absolute -top-2 -right-2 flex items-center justify-center h-4 w-4 text-[10px] bg-red-500 text-white rounded-full">
//                                     {unreadCount > 99 ? '99+' : unreadCount}
//                                 </span>
//                             )}
//                         </span>
//                     )}
//                 </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent
//                 align="end"
//                 className="w-64 rounded-lg shadow-xl border border-gray-100"
//             >
//                 <div className="flex items-center justify-between px-4 py-2">
//                     <DropdownMenuLabel className="p-0">
//                         Notifications
//                     </DropdownMenuLabel>
//                     {unreadCount > 0 && (
//                         <Button
//                             variant="ghost"
//                             size="sm"
//                             className="text-xs h-7 px-2"
//                             onClick={markAllAsRead}
//                         >
//                             Mark all as read
//                         </Button>
//                     )}
//                 </div>
//                 <DropdownMenuSeparator />
//                 <div className="max-h-[400px] overflow-y-auto">
//                     {isLoading ? (
//                         <div className="px-4 py-2 text-sm text-center text-muted-foreground">
//                             Loading notifications...
//                         </div>
//                     ) : notifications.length === 0 ? (
//                         <div className="px-4 py-2 text-sm text-center text-muted-foreground">
//                             No notifications
//                         </div>
//                     ) : (
//                         notifications.map((notification) => (
//                             <DropdownMenuItem
//                                 key={notification.id}
//                                 className={`px-4 py-2 text-sm hover:bg-gray-50 transition-colors cursor-pointer ${
//                                     notification.isRead
//                                         ? 'text-muted-foreground'
//                                         : 'font-medium'
//                                 }`}
//                                 onClick={() => {
//                                     markAsRead(notification.id);
//                                     if (notification.redirectUrl) {
//                                         window.location.href =
//                                             notification.redirectUrl;
//                                     }
//                                 }}
//                             >
//                                 <div className="w-full">
//                                     <div className="flex justify-between items-center mb-1">
//                                         <span
//                                             className={`text-xs ${getNotificationTypeColor(
//                                                 notification.type
//                                             )}`}
//                                         >
//                                             {notification.type}
//                                         </span>
//                                         <span className="text-xs text-gray-400">
//                                             {formatDate(notification.createdAt)}
//                                         </span>
//                                     </div>
//                                     <p className="mb-1">
//                                         {notification.header}
//                                     </p>
//                                     <p className="text-xs text-gray-500">
//                                         {notification.message}
//                                     </p>
//                                     {!notification.isRead && (
//                                         <div className="h-1.5 w-1.5 bg-blue-500 rounded-full absolute top-1/2 -left-1 transform -translate-y-1/2" />
//                                     )}
//                                 </div>
//                             </DropdownMenuItem>
//                         ))
//                     )}
//                 </div>
//                 <DropdownMenuSeparator />
//                 <DropdownMenuItem className="px-4 py-2 text-sm text-center text-primary hover:bg-gray-50 cursor-pointer">
//                     View all notifications
//                 </DropdownMenuItem>
//             </DropdownMenuContent>
//         </DropdownMenu>
//     );
// };

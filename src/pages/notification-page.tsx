// 'use client';

// import { useState } from 'react';
// import { useNotifications, type Notification } from '@/hooks/use-notifications';
// import { Button } from '@/components/ui/button';
// import {
//     Card,
//     CardContent,
//     CardDescription,
//     CardHeader,
//     CardTitle,
// } from '@/components/ui/card';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Skeleton } from '@/components/ui/skeleton';
// import { RefreshCw, Bell, AlertCircle } from 'lucide-react';

// export default function NotificationsPage() {
//     const { notifications, isLoading, error, formatRelativeTime, refetch } =
//         useNotifications();
//     const [activeTab, setActiveTab] = useState('all');

//     // Filter notifications based on active tab
//     const filteredNotifications = notifications?.filter((notification) => {
//         if (activeTab === 'all') return true;
//         return notification.type.toLowerCase() === activeTab.toLowerCase();
//     });

//     // Group notifications by date
//     const groupedNotifications =
//         filteredNotifications?.reduce((groups, notification) => {
//             const date = new Date(notification.createdAt).toLocaleDateString();
//             if (!groups[date]) {
//                 groups[date] = [];
//             }
//             groups[date].push(notification);
//             return groups;
//         }, {} as Record<string, Notification[]>) || {};

//     // Get unique notification types for tabs
//     const notificationTypes = [
//         ...new Set(notifications?.map((n) => n.type.toLowerCase()) || []),
//     ];

//     return (
//         <div className="container mx-auto py-10 px-4">
//             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
//                 <div>
//                     <h1 className="text-3xl font-bold">Notifications</h1>
//                     <p className="text-muted-foreground">
//                         Stay updated with your account activity
//                     </p>
//                 </div>
//                 <Button
//                     variant="outline"
//                     onClick={() => refetch()}
//                     disabled={isLoading}
//                 >
//                     <RefreshCw
//                         className={`mr-2 h-4 w-4 ${
//                             isLoading ? 'animate-spin' : ''
//                         }`}
//                     />
//                     Refresh
//                 </Button>
//             </div>

//             <Tabs
//                 defaultValue="all"
//                 value={activeTab}
//                 onValueChange={setActiveTab}
//                 className="space-y-4"
//             >
//                 <TabsList>
//                     <TabsTrigger value="all">All</TabsTrigger>
//                     {notificationTypes.map((type) => (
//                         <TabsTrigger
//                             key={type}
//                             value={type}
//                             className="capitalize"
//                         >
//                             {type}
//                         </TabsTrigger>
//                     ))}
//                 </TabsList>

//                 <TabsContent value={activeTab}>
//                     <Card>
//                         <CardHeader>
//                             <CardTitle>
//                                 {activeTab === 'all'
//                                     ? 'All Notifications'
//                                     : `${
//                                           activeTab.charAt(0).toUpperCase() +
//                                           activeTab.slice(1)
//                                       } Notifications`}
//                             </CardTitle>
//                             <CardDescription>
//                                 {activeTab === 'all'
//                                     ? 'View all your notifications'
//                                     : `Notifications related to ${activeTab.toLowerCase()}`}
//                             </CardDescription>
//                         </CardHeader>
//                         <CardContent>
//                             {isLoading ? (
//                                 // Loading state
//                                 Array(5)
//                                     .fill(0)
//                                     .map((_, i) => (
//                                         <div key={i} className="mb-6">
//                                             <Skeleton className="h-5 w-32 mb-4" />
//                                             <div className="space-y-4">
//                                                 {Array(3)
//                                                     .fill(0)
//                                                     .map((_, j) => (
//                                                         <div
//                                                             key={j}
//                                                             className="flex gap-4"
//                                                         >
//                                                             <Skeleton className="h-12 w-12 rounded-full" />
//                                                             <div className="space-y-2 flex-1">
//                                                                 <Skeleton className="h-4 w-3/4" />
//                                                                 <Skeleton className="h-3 w-full" />
//                                                             </div>
//                                                         </div>
//                                                     ))}
//                                             </div>
//                                         </div>
//                                     ))
//                             ) : error ? (
//                                 // Error state
//                                 <div className="flex flex-col items-center justify-center py-12 text-center">
//                                     <AlertCircle className="h-12 w-12 text-destructive mb-4" />
//                                     <h3 className="text-lg font-medium mb-2">
//                                         Failed to load notifications
//                                     </h3>
//                                     <p className="text-muted-foreground mb-4">
//                                         There was an error loading your
//                                         notifications. Please try again.
//                                     </p>
//                                     <Button onClick={() => refetch()}>
//                                         Try Again
//                                     </Button>
//                                 </div>
//                             ) : filteredNotifications?.length === 0 ? (
//                                 // Empty state
//                                 <div className="flex flex-col items-center justify-center py-12 text-center">
//                                     <Bell className="h-12 w-12 text-muted-foreground mb-4" />
//                                     <h3 className="text-lg font-medium mb-2">
//                                         No notifications
//                                     </h3>
//                                     <p className="text-muted-foreground">
//                                         {activeTab === 'all'
//                                             ? "You don't have any notifications yet."
//                                             : `You don't have any ${activeTab.toLowerCase()} notifications.`}
//                                     </p>
//                                 </div>
//                             ) : (
//                                 // Notifications list grouped by date
//                                 Object.entries(groupedNotifications).map(
//                                     ([date, dateNotifications]) => (
//                                         <div key={date} className="mb-6">
//                                             <h3 className="text-sm font-medium text-muted-foreground mb-4">
//                                                 {date}
//                                             </h3>
//                                             <div className="space-y-4">
//                                                 {dateNotifications.map(
//                                                     (notification) => (
//                                                         <div
//                                                             key={
//                                                                 notification.id
//                                                             }
//                                                             className="flex gap-4 p-4 rounded-lg border hover:bg-gray-50 transition-colors cursor-pointer"
//                                                             onClick={() =>
//                                                                 notification.redirectUrl &&
//                                                                 window.location.assign(
//                                                                     notification.redirectUrl
//                                                                 )
//                                                             }
//                                                         >
//                                                             <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-xl">
//                                                                 {notification.type.toLowerCase() ===
//                                                                 'billing'
//                                                                     ? '💰'
//                                                                     : notification.type.toLowerCase() ===
//                                                                       'system'
//                                                                     ? '🔔'
//                                                                     : notification.type.toLowerCase() ===
//                                                                       'api'
//                                                                     ? '🔌'
//                                                                     : '📩'}
//                                                             </div>
//                                                             <div className="flex-1">
//                                                                 <div className="flex justify-between items-start">
//                                                                     <h4 className="font-medium">
//                                                                         {
//                                                                             notification.header
//                                                                         }
//                                                                     </h4>
//                                                                     <span className="text-xs text-muted-foreground">
//                                                                         {formatRelativeTime(
//                                                                             notification.createdAt
//                                                                         )}
//                                                                     </span>
//                                                                 </div>
//                                                                 <p className="text-muted-foreground mt-1">
//                                                                     {
//                                                                         notification.message
//                                                                     }
//                                                                 </p>
//                                                                 <p className="text-xs text-gray-400 mt-2">
//                                                                     From:{' '}
//                                                                     {
//                                                                         notification.sender
//                                                                     }
//                                                                 </p>
//                                                             </div>
//                                                         </div>
//                                                     )
//                                                 )}
//                                             </div>
//                                         </div>
//                                     )
//                                 )
//                             )}
//                         </CardContent>
//                     </Card>
//                 </TabsContent>
//             </Tabs>
//         </div>
//     );
// }

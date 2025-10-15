// import type React from 'react';

// import { useEffect, useState } from 'react';
// import {
//     Card,
//     CardContent,
//     CardDescription,
//     CardHeader,
//     CardTitle,
// } from '@/components/ui/card';
// import {
//     BarChart,
//     Bar,
//     XAxis,
//     YAxis,
//     CartesianGrid,
//     Tooltip,
//     ResponsiveContainer,
// } from 'recharts';
// import { ArrowUpRight, Users, Code, Server, DollarSign } from 'lucide-react';
// import { LoadingSpinner } from '@/components/customs/loading-spinner';

// interface ApiStats {
//     totalApis: number;
//     activeUsers: number;
//     totalRequests: number;
//     monthlyRevenue: number;
//     requestsData: {
//         name: string;
//         requests: number;
//     }[];
// }

// export default function ApiOverview() {
//     const [loading, setLoading] = useState(true);
//     const [stats, setStats] = useState<ApiStats | null>(null);
//     const [error, setError] = useState<string | null>(null);

//     useEffect(() => {
//         const fetchStats = async () => {
//             try {
//                 // In a real app, replace with actual API call
//                 // const response = await fetch('https://apihub-official.duckdns.org/api/apiservice/stats');
//                 // const data = await response.json();

//                 // Simulating API response
//                 setTimeout(() => {
//                     const mockData: ApiStats = {
//                         totalApis: 12,
//                         activeUsers: 1458,
//                         totalRequests: 28945,
//                         monthlyRevenue: 3254.78,
//                         requestsData: [
//                             { name: 'Jan', requests: 4000 },
//                             { name: 'Feb', requests: 3000 },
//                             { name: 'Mar', requests: 5000 },
//                             { name: 'Apr', requests: 2780 },
//                             { name: 'May', requests: 1890 },
//                             { name: 'Jun', requests: 2390 },
//                             { name: 'Jul', requests: 3490 },
//                             { name: 'Aug', requests: 4200 },
//                             { name: 'Sep', requests: 5100 },
//                             { name: 'Oct', requests: 4300 },
//                             { name: 'Nov', requests: 6500 },
//                             { name: 'Dec', requests: 7400 },
//                         ],
//                     };
//                     setStats(mockData);
//                     setLoading(false);
//                 }, 1000);
//             } catch (err) {
//                 console.log(err);

//                 setError('Failed to load API statistics');
//                 setLoading(false);
//             }
//         };

//         fetchStats();
//     }, []);

//     if (loading) {
//         return (
//             <div className="flex justify-center items-center h-64">
//                 <LoadingSpinner />
//             </div>
//         );
//     }

//     if (error) {
//         return (
//             <div className="flex justify-center items-center h-64">
//                 <p className="text-red-500">{error}</p>
//             </div>
//         );
//     }

//     return (
//         <div className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//                 <StatCard
//                     title="Total APIs"
//                     value={stats?.totalApis.toString() || '0'}
//                     description="Published APIs"
//                     icon={<Code className="h-5 w-5" />}
//                     trend="+2 this month"
//                 />
//                 <StatCard
//                     title="Active Users"
//                     value={stats?.activeUsers.toString() || '0'}
//                     description="Using your APIs"
//                     icon={<Users className="h-5 w-5" />}
//                     trend="+12% from last month"
//                 />
//                 <StatCard
//                     title="Total Requests"
//                     value={stats?.totalRequests.toLocaleString() || '0'}
//                     description="API calls this month"
//                     icon={<Server className="h-5 w-5" />}
//                     trend="+24% from last month"
//                 />
//                 <StatCard
//                     title="Monthly Revenue"
//                     value={`$${stats?.monthlyRevenue.toFixed(2) || '0'}`}
//                     description="Current month"
//                     icon={<DollarSign className="h-5 w-5" />}
//                     trend="+8% from last month"
//                 />
//             </div>

//             <Card>
//                 <CardHeader>
//                     <CardTitle>API Requests</CardTitle>
//                     <CardDescription>
//                         Total API requests over the last 12 months
//                     </CardDescription>
//                 </CardHeader>
//                 <CardContent>
//                     <div className="h-80">
//                         <ResponsiveContainer width="100%" height="100%">
//                             <BarChart
//                                 data={stats?.requestsData}
//                                 margin={{
//                                     top: 20,
//                                     right: 30,
//                                     left: 20,
//                                     bottom: 5,
//                                 }}
//                             >
//                                 <CartesianGrid strokeDasharray="3 3" />
//                                 <XAxis dataKey="name" />
//                                 <YAxis />
//                                 <Tooltip />
//                                 <Bar
//                                     dataKey="requests"
//                                     fill="#3b82f6"
//                                     radius={[4, 4, 0, 0]}
//                                 />
//                             </BarChart>
//                         </ResponsiveContainer>
//                     </div>
//                 </CardContent>
//             </Card>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <Card>
//                     <CardHeader>
//                         <CardTitle>Top Performing APIs</CardTitle>
//                         <CardDescription>
//                             Based on usage and revenue
//                         </CardDescription>
//                     </CardHeader>
//                     <CardContent>
//                         <div className="space-y-4">
//                             <div className="flex justify-between items-center">
//                                 <div>
//                                     <p className="font-medium">
//                                         Payment Gateway API
//                                     </p>
//                                     <p className="text-sm text-muted-foreground">
//                                         12,345 requests
//                                     </p>
//                                 </div>
//                                 <p className="text-green-500 font-medium">
//                                     $1,234.56
//                                 </p>
//                             </div>
//                             <div className="flex justify-between items-center">
//                                 <div>
//                                     <p className="font-medium">
//                                         Authentication API
//                                     </p>
//                                     <p className="text-sm text-muted-foreground">
//                                         8,765 requests
//                                     </p>
//                                 </div>
//                                 <p className="text-green-500 font-medium">
//                                     $876.50
//                                 </p>
//                             </div>
//                             <div className="flex justify-between items-center">
//                                 <div>
//                                     <p className="font-medium">
//                                         Data Analytics API
//                                     </p>
//                                     <p className="text-sm text-muted-foreground">
//                                         6,543 requests
//                                     </p>
//                                 </div>
//                                 <p className="text-green-500 font-medium">
//                                     $654.30
//                                 </p>
//                             </div>
//                         </div>
//                     </CardContent>
//                 </Card>

//                 <Card>
//                     <CardHeader>
//                         <CardTitle>Recent Activities</CardTitle>
//                         <CardDescription>
//                             Latest actions on your APIs
//                         </CardDescription>
//                     </CardHeader>
//                     <CardContent>
//                         <div className="space-y-4">
//                             <div className="border-l-4 border-blue-500 pl-4 py-1">
//                                 <p className="font-medium">
//                                     Payment Gateway API updated
//                                 </p>
//                                 <p className="text-sm text-muted-foreground">
//                                     2 hours ago
//                                 </p>
//                             </div>
//                             <div className="border-l-4 border-green-500 pl-4 py-1">
//                                 <p className="font-medium">
//                                     New user subscribed to Authentication API
//                                 </p>
//                                 <p className="text-sm text-muted-foreground">
//                                     5 hours ago
//                                 </p>
//                             </div>
//                             <div className="border-l-4 border-yellow-500 pl-4 py-1">
//                                 <p className="font-medium">
//                                     Data Analytics API reached 5,000 requests
//                                 </p>
//                                 <p className="text-sm text-muted-foreground">
//                                     Yesterday
//                                 </p>
//                             </div>
//                             <div className="border-l-4 border-purple-500 pl-4 py-1">
//                                 <p className="font-medium">
//                                     New API documentation published
//                                 </p>
//                                 <p className="text-sm text-muted-foreground">
//                                     2 days ago
//                                 </p>
//                             </div>
//                         </div>
//                     </CardContent>
//                 </Card>
//             </div>
//         </div>
//     );
// }

// interface StatCardProps {
//     title: string;
//     value: string;
//     description: string;
//     icon: React.ReactNode;
//     trend: string;
// }

// function StatCard({ title, value, description, icon, trend }: StatCardProps) {
//     return (
//         <Card>
//             <CardContent className="p-6">
//                 <div className="flex justify-between items-start">
//                     <div>
//                         <p className="text-sm font-medium text-muted-foreground">
//                             {title}
//                         </p>
//                         <p className="text-2xl font-bold mt-1">{value}</p>
//                         <p className="text-xs text-muted-foreground mt-1">
//                             {description}
//                         </p>
//                     </div>
//                     <div className="bg-primary/10 p-2 rounded-full text-primary">
//                         {icon}
//                     </div>
//                 </div>
//                 <div className="flex items-center mt-4 text-xs text-green-500 font-medium">
//                     <ArrowUpRight className="h-3 w-3 mr-1" />
//                     {trend}
//                 </div>
//             </CardContent>
//         </Card>
//     );
// }
import type React from 'react';
import { useQuery } from '@tanstack/react-query';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { ArrowUpRight, Users, Code, Server, DollarSign } from 'lucide-react';
import { LoadingSpinner } from '@/components/customs/loading-spinner';

import { useToast } from '@/hooks/use-toast';
import { useMyApi } from '@/hooks/use-provider-apis';

interface ApiStats {
    totalApis: number;
    activeUsers: number;
    totalRequests: number;
    monthlyRevenue: number;
    requestsData: {
        name: string;
        requests: number;
    }[];
}

// Mock dữ liệu cho các phần chưa có API
const fetchMockStats = async (): Promise<Omit<ApiStats, 'totalApis'>> => {
    return {
        activeUsers: 1458,
        totalRequests: 28945,
        monthlyRevenue: 3254.78,
        requestsData: [
            { name: 'Jan', requests: 4000 },
            { name: 'Feb', requests: 3000 },
            { name: 'Mar', requests: 5000 },
            { name: 'Apr', requests: 2780 },
            { name: 'May', requests: 1890 },
            { name: 'Jun', requests: 2390 },
            { name: 'Jul', requests: 3490 },
            { name: 'Aug', requests: 4200 },
            { name: 'Sep', requests: 5100 },
            { name: 'Oct', requests: 4300 },
            { name: 'Nov', requests: 6500 },
            { name: 'Dec', requests: 7400 },
        ],
    };
};

export default function ApiOverview() {
    const { toast } = useToast();

    // Sử dụng useMyApi để lấy danh sách API
    const { data: apis, isLoading: apisLoading, error: apisError } = useMyApi();

    // Lấy dữ liệu mock cho các phần còn lại
    const {
        data: mockStats,
        isLoading: mockStatsLoading,
        error: mockStatsError,
    } = useQuery({
        queryKey: ['mockStats'],
        queryFn: fetchMockStats,
    });

    const isLoading = apisLoading || mockStatsLoading;

    // Xử lý lỗi với useToast
    if (apisError) {
        toast({
            variant: 'destructive',
            title: 'Lỗi',
            description: 'Không thể tải danh sách API',
        });
    }
    if (mockStatsError) {
        toast({
            variant: 'destructive',
            title: 'Lỗi',
            description: 'Không thể tải thống kê',
        });
    }

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <LoadingSpinner />
            </div>
        );
    }

    // Lọc chỉ các API có state là "Published"
    const totalApis =
        apis?.filter((api) => api.state === 'Published').length || 0;

    // Kết hợp totalApis với mockStats
    const stats: ApiStats = {
        totalApis,
        activeUsers: mockStats?.activeUsers || 0,
        totalRequests: mockStats?.totalRequests || 0,
        monthlyRevenue: mockStats?.monthlyRevenue || 0,
        requestsData: mockStats?.requestsData || [],
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    title="Total APIs"
                    value={stats.totalApis.toString()}
                    description="Published APIs"
                    icon={<Code className="h-5 w-5" />}
                    trend="+2 this month"
                />
                <StatCard
                    title="Active Users"
                    value={stats.activeUsers.toString()}
                    description="Using your APIs"
                    icon={<Users className="h-5 w-5" />}
                    trend="+12% from last month"
                />
                <StatCard
                    title="Total Requests"
                    value={stats.totalRequests.toLocaleString()}
                    description="API calls this month"
                    icon={<Server className="h-5 w-5" />}
                    trend="+24% from last month"
                />
                <StatCard
                    title="Monthly Revenue"
                    value={`$${stats.monthlyRevenue.toFixed(2)}`}
                    description="Current month"
                    icon={<DollarSign className="h-5 w-5" />}
                    trend="+8% from last month"
                />
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>API Requests</CardTitle>
                    <CardDescription>
                        Total API requests over the last 12 months
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={stats.requestsData}
                                margin={{
                                    top: 20,
                                    right: 30,
                                    left: 20,
                                    bottom: 5,
                                }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar
                                    dataKey="requests"
                                    fill="#3b82f6"
                                    radius={[4, 4, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Top Performing APIs</CardTitle>
                        <CardDescription>
                            Based on usage and revenue
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-medium">
                                        Payment Gateway API
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        12,345 requests
                                    </p>
                                </div>
                                <p className="text-green-500 font-medium">
                                    $1,234.56
                                </p>
                            </div>
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-medium">
                                        Authentication API
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        8,765 requests
                                    </p>
                                </div>
                                <p className="text-green-500 font-medium">
                                    $876.50
                                </p>
                            </div>
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-medium">
                                        Data Analytics API
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        6,543 requests
                                    </p>
                                </div>
                                <p className="text-green-500 font-medium">
                                    $654.30
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Activities</CardTitle>
                        <CardDescription>
                            Latest actions on your APIs
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="border-l-4 border-blue-500 pl-4 py-1">
                                <p className="font-medium">
                                    Payment Gateway API updated
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    2 hours ago
                                </p>
                            </div>
                            <div className="border-l-4 border-green-500 pl-4 py-1">
                                <p className="font-medium">
                                    New user subscribed to Authentication API
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    5 hours ago
                                </p>
                            </div>
                            <div className="border-l-4 border-yellow-500 pl-4 py-1">
                                <p className="font-medium">
                                    Data Analytics API reached 5,000 requests
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    Yesterday
                                </p>
                            </div>
                            <div className="border-l-4 border-purple-500 pl-4 py-1">
                                <p className="font-medium">
                                    New API documentation published
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    2 days ago
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

interface StatCardProps {
    title: string;
    value: string;
    description: string;
    icon: React.ReactNode;
    trend: string;
}

function StatCard({ title, value, description, icon, trend }: StatCardProps) {
    return (
        <Card>
            <CardContent className="p-6">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">
                            {title}
                        </p>
                        <p className="text-2xl font-bold mt-1">{value}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                            {description}
                        </p>
                    </div>
                    <div className="bg-primary/10 p-2 rounded-full text-primary">
                        {icon}
                    </div>
                </div>
                <div className="flex items-center mt-4 text-xs text-green-500 font-medium">
                    <ArrowUpRight className="h-3 w-3 mr-1" />
                    {trend}
                </div>
            </CardContent>
        </Card>
    );
}

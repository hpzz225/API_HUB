"use client";
import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  DollarSign,
  TrendingUp,
  RefreshCw,
  Users,
  CheckCircle,
  AlertTriangle,
  Server,
  Cpu,
  HardDrive,
} from "lucide-react";
import { format, subDays } from "date-fns";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { store } from "@/store/store";

// Types
interface DateRange {
  from: Date;
  to: Date;
}

interface TransactionOverview {
  TotalRevenue: number;
  TotalRefund: number;
  TotalRefundCount: number;
  TotalTransactions: number;
  AverageTransaction: number;
  RefundRatePercent: number;
}

interface ApiOverview {
  TotalApis: number;
  SubmittedApis: number;
  ApprovedApis: number;
  RejectedApis: number;
  SuspendedApis: number;
  PendingApis: number;
}

interface SupportTicketOverview {
  TotalTickets: number;
  OpenTickets: number;
  InProgressTickets: number;
  EscalatedTickets: number;
  ClosedTickets: number;
  TicketsWithNoResponse: number;
}

interface ServerResourceOverview {
  TotalCpuCores: string;
  TotalMemoryGiB: string;
  TotalCpuUsageCores: string;
  TotalMemoryUsageGiB: string;
}

interface ApiResponse {
  success: boolean;
  data: {
    transactionOverview: TransactionOverview;
    transactionGrowth: any[];
    apiOverview: ApiOverview;
    approvedApisThisMonth: number;
    apiGrowth: any[];
    supportTicketOverview: SupportTicketOverview;
    supportTicketGrowth: any[];
    serverResourceOverview: ServerResourceOverview;
  };
  message: string;
  statusCode: number;
}

interface AccountStatistics {
  TotalUsers: number;
  ActiveUsers: number;
  SuspendedUsers: number;
  UnverifiedUsers: number;
  Users: number;
  Admins: number;
  Staffs: number;
}

interface AccountApiResponse {
  success: boolean;
  data: AccountStatistics;
  message: string;
  statusCode: number;
}

// Format Vietnamese Dong currency
const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const formatNumber = (value: number) => {
  return new Intl.NumberFormat("vi-VN").format(value);
};

// Helper function to get auth token from store
const getAuthToken = () => {
  const token = store.getState().auth.token;
  if (!token) {
    throw new Error("Authentication token not found. Please log in again.");
  }
  return token;
};

// Loading skeleton component
const DashboardSkeleton = () => (
  <div className="min-h-screen p-6">
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-48 mt-2" />
        </div>
        <Skeleton className="h-6 w-32" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardHeader className="space-y-0 pb-2">
              <Skeleton className="h-4 w-32" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-24" />
              <Skeleton className="h-3 w-40 mt-2" />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {Array.from({ length: 2 }).map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-64" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-[300px] w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

export default function AdminDashboard() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<DateRange>({
    from: subDays(new Date(), 30),
    to: new Date(),
  });

  const [accountData, setAccountData] = useState<AccountApiResponse | null>(
    null
  );
  const [accountLoading, setAccountLoading] = useState(true);
  const [accountError, setAccountError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Format dates for API
        const fromDate = format(dateRange.from, "yyyy-MM-dd");
        const toDate = format(dateRange.to, "yyyy-MM-dd");

        // Build the API URL with query parameters
        const apiUrl = `https://apihub-official.duckdns.org/api/statistics/overview?fromDate=${fromDate}&toDate=${toDate}&interval=monthly`;

        // Make the API request
        const response = await fetch(apiUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`API request failed with status ${response.status}`);
        }

        const result: ApiResponse = await response.json();
        setData(result);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(
          err instanceof Error ? err.message : "An unknown error occurred"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dateRange]);

  useEffect(() => {
    const fetchAccountData = async () => {
      try {
        setAccountLoading(true);
        setAccountError(null);

        const token = getAuthToken();
        const response = await fetch(
          "https://apihub-official.duckdns.org/api/accounts/statistics",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(
            `Account API request failed with status ${response.status}`
          );
        }

        const result: AccountApiResponse = await response.json();
        setAccountData(result);
      } catch (err) {
        console.error("Error fetching account data:", err);
        setAccountError(
          err instanceof Error ? err.message : "An unknown error occurred"
        );
      } finally {
        setAccountLoading(false);
      }
    };

    fetchAccountData();
  }, []);

  // Show loading skeleton
  if (loading) {
    return <DashboardSkeleton />;
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen  p-6">
        <div className="max-w-7xl mx-auto">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Error loading dashboard data: {error}
              <Button
                variant="outline"
                size="sm"
                className="ml-4"
                onClick={() => window.location.reload()}
              >
                Retry
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  // Show message if no data
  if (!data || !data.success) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-7xl mx-auto">
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              No data available for the selected date range.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  const {
    transactionOverview,
    apiOverview,
    supportTicketOverview,
    serverResourceOverview,
    approvedApisThisMonth,
  } = data.data;

  // Chart data
  const apiStatusData = [
    { name: "Approved", value: apiOverview.ApprovedApis, color: "#22c55e" },
    { name: "Rejected", value: apiOverview.RejectedApis, color: "#ef4444" },
    { name: "Pending", value: apiOverview.PendingApis, color: "#f59e0b" },
    { name: "Suspended", value: apiOverview.SuspendedApis, color: "#6b7280" },
  ];

  const ticketStatusData = [
    {
      name: "Open",
      value: supportTicketOverview.OpenTickets,
      color: "#3b82f6",
    },
    {
      name: "In Progress",
      value: supportTicketOverview.InProgressTickets,
      color: "#f59e0b",
    },
    {
      name: "Escalated",
      value: supportTicketOverview.EscalatedTickets,
      color: "#ef4444",
    },
    {
      name: "Closed",
      value: supportTicketOverview.ClosedTickets,
      color: "#22c55e",
    },
    {
      name: "No Response",
      value: supportTicketOverview.TicketsWithNoResponse,
      color: "#6b7280",
    },
  ];

  const revenueData = [
    {
      month: "Revenue",
      value: transactionOverview.TotalRevenue,
      color: "#22c55e",
    },
    {
      month: "Refunds",
      value: transactionOverview.TotalRefund,
      color: "#ef4444",
    },
  ];

  const cpuUsagePercent =
    (Number.parseFloat(serverResourceOverview.TotalCpuUsageCores) /
      Number.parseFloat(serverResourceOverview.TotalCpuCores)) *
    100;
  const memoryUsagePercent =
    (Number.parseFloat(serverResourceOverview.TotalMemoryUsageGiB) /
      Number.parseFloat(serverResourceOverview.TotalMemoryGiB)) *
    100;

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold ">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Label htmlFor="fromDate" className="text-sm font-medium">
                From:
              </Label>
              <Input
                id="fromDate"
                type="date"
                value={format(dateRange.from, "yyyy-MM-dd")}
                onChange={(e) => {
                  const newDate = new Date(e.target.value);
                  if (!isNaN(newDate.getTime())) {
                    setDateRange((prev) => ({ ...prev, from: newDate }));
                  }
                }}
                className="w-40"
              />
            </div>
            <div className="flex items-center gap-2">
              <Label htmlFor="toDate" className="text-sm font-medium">
                To:
              </Label>
              <Input
                id="toDate"
                type="date"
                value={format(dateRange.to, "yyyy-MM-dd")}
                onChange={(e) => {
                  const newDate = new Date(e.target.value);
                  if (!isNaN(newDate.getTime())) {
                    setDateRange((prev) => ({ ...prev, to: newDate }));
                  }
                }}
                className="w-40"
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const fetchData = async () => {
                  try {
                    setLoading(true);
                    setError(null);

                    const fromDate = format(dateRange.from, "yyyy-MM-dd");
                    const toDate = format(dateRange.to, "yyyy-MM-dd");
                    const apiUrl = `https://apihub-official.duckdns.org/api/statistics/overview?fromDate=${fromDate}&toDate=${toDate}&interval=monthly`;

                    const response = await fetch(apiUrl, {
                      method: "GET",
                      headers: {
                        "Content-Type": "application/json",
                      },
                    });

                    if (!response.ok) {
                      throw new Error(
                        `API request failed with status ${response.status}`
                      );
                    }

                    const result: ApiResponse = await response.json();
                    setData(result);
                  } catch (err) {
                    console.error("Error fetching data:", err);
                    setError(
                      err instanceof Error
                        ? err.message
                        : "An unknown error occurred"
                    );
                  } finally {
                    setLoading(false);
                  }
                };
                fetchData();

                // Also refresh account data
                const fetchAccountData = async () => {
                  try {
                    setAccountLoading(true);
                    setAccountError(null);

                    const token = getAuthToken();
                    const response = await fetch(
                      "https://apihub-official.duckdns.org/api/accounts/statistics",
                      {
                        method: "GET",
                        headers: {
                          Authorization: `Bearer ${token}`,
                          "Content-Type": "application/json",
                        },
                      }
                    );

                    if (!response.ok) {
                      throw new Error(
                        `Account API request failed with status ${response.status}`
                      );
                    }

                    const result: AccountApiResponse = await response.json();
                    setAccountData(result);
                  } catch (err) {
                    console.error("Error fetching account data:", err);
                    setAccountError(
                      err instanceof Error
                        ? err.message
                        : "An unknown error occurred"
                    );
                  } finally {
                    setAccountLoading(false);
                  }
                };
                fetchAccountData();
              }}
              disabled={loading}
            >
              <RefreshCw
                className={cn("h-4 w-4 mr-2", loading && "animate-spin")}
              />
              {loading ? "Refreshing..." : "Refresh"}
            </Button>
          </div>
        </div>

        {/* Transaction Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Revenue
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(transactionOverview.TotalRevenue)}
              </div>
              <p className="text-xs text-muted-foreground">
                From {formatNumber(transactionOverview.TotalTransactions)}{" "}
                transactions
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Refunds
              </CardTitle>
              <RefreshCw className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {formatCurrency(transactionOverview.TotalRefund)}
              </div>
              <p className="text-xs text-muted-foreground">
                {transactionOverview.RefundRatePercent}% refund rate
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Average Transaction
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(transactionOverview.AverageTransaction)}
              </div>
              <p className="text-xs text-muted-foreground">
                Per transaction value
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                APIs This Month
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {formatNumber(approvedApisThisMonth)}
              </div>
              <p className="text-xs text-muted-foreground">Approved APIs</p>
            </CardContent>
          </Card>
        </div>

        {/* Server Resources */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="h-5 w-5" />
              Server Resources
            </CardTitle>
            <CardDescription>
              Current server resource utilization
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* CPU Usage */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4" />
                    <span className="text-sm font-medium">CPU Usage</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {serverResourceOverview.TotalCpuUsageCores} /{" "}
                    {serverResourceOverview.TotalCpuCores} cores
                  </span>
                </div>
                <Progress value={cpuUsagePercent} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {cpuUsagePercent.toFixed(1)}% utilization
                </p>
              </div>

              {/* Memory Usage */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <HardDrive className="h-4 w-4" />
                    <span className="text-sm font-medium">Memory Usage</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {serverResourceOverview.TotalMemoryUsageGiB} /{" "}
                    {serverResourceOverview.TotalMemoryGiB} GiB
                  </span>
                </div>
                <Progress value={memoryUsagePercent} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {memoryUsagePercent.toFixed(1)}% utilization
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue vs Refunds</CardTitle>
              <CardDescription>
                Total revenue and refunds comparison
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis
                    tickFormatter={(value) =>
                      `${(value / 1000000).toFixed(1)}M`
                    }
                  />
                  <Tooltip
                    formatter={(value) => formatCurrency(Number(value))}
                  />
                  <Bar dataKey="value">
                    {revenueData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.month === "Revenue" ? "#22c55e" : "#ef4444"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* API Status Chart */}
          <Card>
            <CardHeader>
              <CardTitle>API Status Distribution</CardTitle>
              <CardDescription>
                Current status of all APIs in the system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={apiStatusData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {apiStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* User Roles Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              User Roles Distribution
            </CardTitle>
            <CardDescription>
              Breakdown of users by role and status
            </CardDescription>
          </CardHeader>
          <CardContent>
            {accountError ? (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Error loading user data: {accountError}
                </AlertDescription>
              </Alert>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-gray-700">By Role</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500" />
                        <span className="text-sm">Users</span>
                      </div>
                      <span className="text-sm font-medium">
                        {accountLoading ? (
                          <Skeleton className="h-4 w-8" />
                        ) : (
                          accountData?.data.Users || 0
                        )}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-purple-500" />
                        <span className="text-sm">Admins</span>
                      </div>
                      <span className="text-sm font-medium">
                        {accountLoading ? (
                          <Skeleton className="h-4 w-8" />
                        ) : (
                          accountData?.data.Admins || 0
                        )}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-orange-500" />
                        <span className="text-sm">Staff</span>
                      </div>
                      <span className="text-sm font-medium">
                        {accountLoading ? (
                          <Skeleton className="h-4 w-8" />
                        ) : (
                          accountData?.data.Staffs || 0
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-gray-700">
                    By Status
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <span className="text-sm">Active</span>
                      </div>
                      <span className="text-sm font-medium">
                        {accountLoading ? (
                          <Skeleton className="h-4 w-8" />
                        ) : (
                          accountData?.data.ActiveUsers || 0
                        )}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <span className="text-sm">Suspended</span>
                      </div>
                      <span className="text-sm font-medium">
                        {accountLoading ? (
                          <Skeleton className="h-4 w-8" />
                        ) : (
                          accountData?.data.SuspendedUsers || 0
                        )}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <span className="text-sm">Unverified</span>
                      </div>
                      <span className="text-sm font-medium">
                        {accountLoading ? (
                          <Skeleton className="h-4 w-8" />
                        ) : (
                          accountData?.data.UnverifiedUsers || 0
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-gray-700">
                    User Activity
                  </h4>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Active Rate</span>
                        <span className="font-medium">
                          {accountLoading ? (
                            <Skeleton className="h-4 w-12" />
                          ) : accountData?.data.TotalUsers ? (
                            `${(
                              (accountData.data.ActiveUsers /
                                accountData.data.TotalUsers) *
                              100
                            ).toFixed(1)}%`
                          ) : (
                            "0%"
                          )}
                        </span>
                      </div>
                      <Progress
                        value={
                          accountData?.data.TotalUsers
                            ? (accountData.data.ActiveUsers /
                                accountData.data.TotalUsers) *
                              100
                            : 0
                        }
                        className="h-2"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* API Overview & Support Tickets */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* API Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                API Overview
              </CardTitle>
              <CardDescription>
                Current API statistics and status breakdown
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Total APIs</span>
                <Badge variant="secondary">
                  {formatNumber(apiOverview.TotalApis)}
                </Badge>
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Approved</span>
                    <span className="text-sm font-medium text-green-600">
                      {formatNumber(apiOverview.ApprovedApis)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Rejected</span>
                    <span className="text-sm font-medium text-red-600">
                      {formatNumber(apiOverview.RejectedApis)}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Pending</span>
                    <span className="text-sm font-medium text-yellow-600">
                      {formatNumber(apiOverview.PendingApis)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Suspended</span>
                    <span className="text-sm font-medium text-gray-600">
                      {formatNumber(apiOverview.SuspendedApis)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Support Tickets */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Support Tickets
              </CardTitle>
              <CardDescription>
                Current support ticket status and metrics
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Total Tickets</span>
                <Badge variant="secondary">
                  {formatNumber(supportTicketOverview.TotalTickets)}
                </Badge>
              </div>
              <Separator />
              <div className="space-y-3">
                {ticketStatusData.map((ticket) => (
                  <div
                    key={ticket.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: ticket.color }}
                      />
                      <span className="text-sm">{ticket.name}</span>
                    </div>
                    <span className="text-sm font-medium">
                      {formatNumber(ticket.value)}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

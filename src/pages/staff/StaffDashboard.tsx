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
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import {
  RefreshCw,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";
import { format, subDays } from "date-fns";
import { cn } from "@/lib/utils";

// Types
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

interface ApiResponse {
  success: boolean;
  data: {
    apiOverview: ApiOverview;
    approvedApisThisMonth: number;
    supportTicketOverview: SupportTicketOverview;
  };
  message: string;
  statusCode: number;
}

const formatNumber = (value: number) => {
  return new Intl.NumberFormat("en-US").format(value);
};

// Loading skeleton component
const DashboardSkeleton = () => (
  <div className="min-h-screen p-6">
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-64 mt-2" />
        </div>
        <Skeleton className="h-10 w-24" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i}>
            <CardHeader className="space-y-0 pb-2">
              <Skeleton className="h-4 w-32" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-16" />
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

export default function StaffDashboard() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Set date range for last 30 days
      const fromDate = format(subDays(new Date(), 30), "yyyy-MM-dd");
      const toDate = format(new Date(), "yyyy-MM-dd");

      const apiUrl = `https://apihub-official.duckdns.org/api/statistics/overview?fromDate=${fromDate}&toDate=${toDate}&interval=monthly`;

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

  useEffect(() => {
    fetchData();
  }, []);

  // Show loading skeleton
  if (loading) {
    return <DashboardSkeleton />;
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen  p-6">
        <div className="max-w-6xl mx-auto">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Error loading dashboard data: {error}
              <Button
                variant="outline"
                size="sm"
                className="ml-4"
                onClick={fetchData}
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
      <div className="min-h-screen  p-6">
        <div className="max-w-6xl mx-auto">
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              No data available at the moment.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  const { apiOverview, supportTicketOverview, approvedApisThisMonth } =
    data.data;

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

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold ">Staff Dashboard</h1>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchData}
            disabled={loading}
          >
            <RefreshCw
              className={cn("h-4 w-4 mr-2", loading && "animate-spin")}
            />
            {loading ? "Refreshing..." : "Refresh"}
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total APIs</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {formatNumber(apiOverview.TotalApis)}
              </div>
              <p className="text-xs text-muted-foreground">
                {formatNumber(apiOverview.SubmittedApis)} submitted
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Approved This Month
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {formatNumber(approvedApisThisMonth)}
              </div>
              <p className="text-xs text-muted-foreground">New approvals</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Tickets
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {formatNumber(supportTicketOverview.TotalTickets)}
              </div>
              <p className="text-xs text-muted-foreground">
                {formatNumber(supportTicketOverview.OpenTickets)} open
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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

          {/* Support Ticket Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Support Ticket Status</CardTitle>
              <CardDescription>
                Current distribution of support tickets
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={ticketStatusData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {ticketStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* API Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                API Overview
              </CardTitle>
              <CardDescription>
                Detailed breakdown of API statistics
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
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Approved</span>
                  </div>
                  <span className="text-sm font-medium text-green-600">
                    {formatNumber(apiOverview.ApprovedApis)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <XCircle className="h-4 w-4 text-red-500" />
                    <span className="text-sm">Rejected</span>
                  </div>
                  <span className="text-sm font-medium text-red-600">
                    {formatNumber(apiOverview.RejectedApis)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm">Pending</span>
                  </div>
                  <span className="text-sm font-medium text-yellow-600">
                    {formatNumber(apiOverview.PendingApis)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">Suspended</span>
                  </div>
                  <span className="text-sm font-medium text-gray-600">
                    {formatNumber(apiOverview.SuspendedApis)}
                  </span>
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

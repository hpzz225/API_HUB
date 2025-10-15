import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  ArrowUpRight,
  DollarSign,
  TrendingUp,
  CreditCard,
  Users,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LoadingSpinner } from "@/components/customs/loading-spinner";

interface RevenueData {
  totalRevenue: number;
  monthlyGrowth: number;
  activeSubscriptions: number;
  averageRevenue: number;
  revenueByMonth: {
    name: string;
    revenue: number;
  }[];
  revenueByApi: {
    name: string;
    value: number;
  }[];
  transactions: {
    id: string;
    date: string;
    customer: string;
    amount: number;
    status: "completed" | "pending" | "failed";
    api: string;
  }[];
}

export default function Revenue() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<RevenueData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [timeframe, setTimeframe] = useState("monthly");

  useEffect(() => {
    const fetchRevenueData = async () => {
      try {
        // In a real app, replace with actual API call
        // const response = await fetch('https://apihub-official.duckdns.org/api/revenue');
        // const data = await response.json();

        // Simulating API response
        setTimeout(() => {
          const mockData: RevenueData = {
            totalRevenue: 28945.78,
            monthlyGrowth: 12.5,
            activeSubscriptions: 156,
            averageRevenue: 185.55,
            revenueByMonth: [
              { name: "Jan", revenue: 1500 },
              { name: "Feb", revenue: 1800 },
              { name: "Mar", revenue: 2200 },
              { name: "Apr", revenue: 2100 },
              { name: "May", revenue: 2400 },
              { name: "Jun", revenue: 2300 },
              { name: "Jul", revenue: 2600 },
              { name: "Aug", revenue: 2800 },
              { name: "Sep", revenue: 3100 },
              { name: "Oct", revenue: 3400 },
              { name: "Nov", revenue: 3600 },
              { name: "Dec", revenue: 3800 },
            ],
            revenueByApi: [
              { name: "Payment Gateway API", value: 12500 },
              { name: "Authentication API", value: 8500 },
              { name: "Data Analytics API", value: 5000 },
              { name: "Notification API", value: 2000 },
              { name: "Content API", value: 945 },
            ],
            transactions: [
              {
                id: "TX123456",
                date: "2023-12-15",
                customer: "Acme Corp",
                amount: 299.99,
                status: "completed",
                api: "Payment Gateway API",
              },
              {
                id: "TX123457",
                date: "2023-12-14",
                customer: "Tech Solutions Inc",
                amount: 149.99,
                status: "completed",
                api: "Authentication API",
              },
              {
                id: "TX123458",
                date: "2023-12-14",
                customer: "Data Insights LLC",
                amount: 199.99,
                status: "completed",
                api: "Data Analytics API",
              },
              {
                id: "TX123459",
                date: "2023-12-13",
                customer: "Global Services",
                amount: 99.99,
                status: "pending",
                api: "Notification API",
              },
              {
                id: "TX123460",
                date: "2023-12-12",
                customer: "Digital Media Co",
                amount: 79.99,
                status: "completed",
                api: "Content API",
              },
              {
                id: "TX123461",
                date: "2023-12-11",
                customer: "Startup Ventures",
                amount: 149.99,
                status: "failed",
                api: "Authentication API",
              },
            ],
          };
          setData(mockData);
          setLoading(false);
        }, 1000);
      } catch (err) {
        console.error(err);
        setError("Failed to load revenue data");
        setLoading(false);
      }
    };

    fetchRevenueData();
  }, []);

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600";
      case "pending":
        return "text-yellow-600";
      case "failed":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Revenue
                </p>
                <p className="text-2xl font-bold mt-1">
                  ${data?.totalRevenue.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground mt-1">All time</p>
              </div>
              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <DollarSign className="h-5 w-5" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-xs text-green-500 font-medium">
              <ArrowUpRight className="h-3 w-3 mr-1" />+{data?.monthlyGrowth}%
              from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Monthly Growth
                </p>
                <p className="text-2xl font-bold mt-1">
                  +{data?.monthlyGrowth}%
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Month over month
                </p>
              </div>
              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-xs text-green-500 font-medium">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              Consistent growth
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Active Subscriptions
                </p>
                <p className="text-2xl font-bold mt-1">
                  {data?.activeSubscriptions}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Paying customers
                </p>
              </div>
              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <Users className="h-5 w-5" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-xs text-green-500 font-medium">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              +5 new this month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Avg. Revenue Per User
                </p>
                <p className="text-2xl font-bold mt-1">
                  ${data?.averageRevenue.toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Per subscription
                </p>
              </div>
              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <CreditCard className="h-5 w-5" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-xs text-green-500 font-medium">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              +2.5% from last month
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="revenue" className="w-full">
        <TabsList>
          <TabsTrigger value="revenue">Revenue Trends</TabsTrigger>
          <TabsTrigger value="distribution">Revenue Distribution</TabsTrigger>
          <TabsTrigger value="transactions">Recent Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Revenue Over Time</CardTitle>
                  <CardDescription>Monthly revenue breakdown</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <TabsList className="h-8">
                    <TabsTrigger
                      value="monthly"
                      className="text-xs h-8 px-3"
                      onClick={() => setTimeframe("monthly")}
                      data-state={timeframe === "monthly" ? "active" : ""}
                    >
                      Monthly
                    </TabsTrigger>
                    <TabsTrigger
                      value="quarterly"
                      className="text-xs h-8 px-3"
                      onClick={() => setTimeframe("quarterly")}
                      data-state={timeframe === "quarterly" ? "active" : ""}
                    >
                      Quarterly
                    </TabsTrigger>
                    <TabsTrigger
                      value="yearly"
                      className="text-xs h-8 px-3"
                      onClick={() => setTimeframe("yearly")}
                      data-state={timeframe === "yearly" ? "active" : ""}
                    >
                      Yearly
                    </TabsTrigger>
                  </TabsList>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={data?.revenueByMonth}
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
                    <Tooltip formatter={(value) => [`$${value}`, "Revenue"]} />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Revenue"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="distribution" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Distribution by API</CardTitle>
              <CardDescription>
                Breakdown of revenue by API service
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data?.revenueByApi}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                      >
                        {data?.revenueByApi.map((_entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) => [`$${value}`, "Revenue"]}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={data?.revenueByApi}
                      layout="vertical"
                      margin={{
                        top: 20,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={150} />
                      <Tooltip
                        formatter={(value) => [`$${value}`, "Revenue"]}
                      />
                      <Bar dataKey="value" fill="#3b82f6" name="Revenue" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Latest revenue transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>API</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.transactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium">
                        {transaction.id}
                      </TableCell>
                      <TableCell>{transaction.date}</TableCell>
                      <TableCell>{transaction.customer}</TableCell>
                      <TableCell>{transaction.api}</TableCell>
                      <TableCell className="text-right">
                        ${transaction.amount.toFixed(2)}
                      </TableCell>
                      <TableCell className={getStatusColor(transaction.status)}>
                        {transaction.status.charAt(0).toUpperCase() +
                          transaction.status.slice(1)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

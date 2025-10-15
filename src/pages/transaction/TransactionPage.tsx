"use client";

import { useState, useEffect, type SetStateAction } from "react";
import {
  Download,
  Filter,
  Search,
  ArrowUpDown,
  Calendar,
  RefreshCw,
  Loader2,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TransactionDetails } from "../../components/transaction/TransactionDetailModal";
import ApiPagination from "../../components/marketplace/ApiPagination";
import {
  useDashboardApi,
  type Transaction,
  type ProviderCommissionWithNames,
} from "../../hooks/use-transaction-api";

export default function TransactionDashboard() {
  const {
    loading,
    commissionsLoading,
    fetchTransactions,
    fetchProviderCommissions,
  } = useDashboardApi();

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [providerCommission, setProviderCommission] =
    useState<ProviderCommissionWithNames | null>(null);
  const [filteredTransactions, setFilteredTransactions] = useState<
    Transaction[]
  >([]);
  const [error, setError] = useState<string | null>(null);

  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [totalPages, setTotalPages] = useState(1);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [typeFilter, setTypeFilter] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: "",
    end: "",
  });
  const [sortField, setSortField] = useState<keyof Transaction>("createdAt");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const [selectedTimeRange, setSelectedTimeRange] = useState("30d");

  function formatDate(dateString: string, includeTime = false): string {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      ...(includeTime && { hour: "2-digit", minute: "2-digit" }),
    }).format(date);
  }

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }

  const loadTransactions = async () => {
    try {
      const transactionData = await fetchTransactions();
      setTransactions(transactionData);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unknown error occurred"
      );
    }
  };

  const loadProviderCommissions = async (timeRange: string) => {
    try {
      const commissionData = await fetchProviderCommissions(timeRange);
      setProviderCommission(commissionData);
    } catch (err) {
      console.error("Error loading commissions:", err);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setError(null);
      await loadTransactions();
      await loadProviderCommissions(selectedTimeRange);
    };
    loadData();
  }, []);

  useEffect(() => {
    let result = [...transactions];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (transaction) =>
          transaction.id.toLowerCase().includes(query) ||
          transaction.description.toLowerCase().includes(query) ||
          (transaction.notes && transaction.notes.toLowerCase().includes(query))
      );
    }

    if (statusFilter.length > 0) {
      result = result.filter((transaction) =>
        statusFilter.includes(transaction.state)
      );
    }

    if (typeFilter.length > 0) {
      result = result.filter((transaction) =>
        typeFilter.includes(transaction.transactionType)
      );
    }

    if (dateRange.start && dateRange.end) {
      const startDate = new Date(dateRange.start);
      const endDate = new Date(dateRange.end);
      result = result.filter((transaction) => {
        const transactionDate = new Date(transaction.createdAt);
        return transactionDate >= startDate && transactionDate <= endDate;
      });
    }

    result.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      if (aValue === null) return sortDirection === "asc" ? -1 : 1;
      if (bValue === null) return sortDirection === "asc" ? 1 : -1;
      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
      }
      if (sortField === "createdAt" || sortField === "updatedAt") {
        const dateA = new Date(aValue as string).getTime();
        const dateB = new Date(bValue as string).getTime();
        return sortDirection === "asc" ? dateA - dateB : dateB - dateA;
      }
      return 0;
    });

    setFilteredTransactions(result);
    setTotalPages(Math.ceil(result.length / itemsPerPage));
  }, [
    transactions,
    searchQuery,
    statusFilter,
    typeFilter,
    dateRange,
    sortField,
    sortDirection,
  ]);

  const uniqueStates = [...new Set(transactions?.map((t) => t.state))];
  const uniqueTypes = [...new Set(transactions.map((t) => t.transactionType))];
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (field: keyof Transaction) => {
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handleSelectTransaction = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setShowDetails(true);
  };

  const handleTimeRangeChange = async (timeRange: string) => {
    setSelectedTimeRange(timeRange);
    await loadProviderCommissions(timeRange);
  };

  const handleExportCSV = () => {
    const headers = [
      "ID",
      "Type",
      "State",
      "Amount",
      "Created Date",
      "Notes",
      "Description",
    ];
    const csvData = filteredTransactions.map((transaction) => [
      transaction.id,
      transaction.transactionType,
      transaction.state,
      transaction.transactionAmount.toString(),
      new Date(transaction.createdAt).toLocaleDateString(),
      transaction.notes || "",
      transaction.description,
    ]);
    const csvContent = [
      headers.join(","),
      ...csvData.map((row) => row.join(",")),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `transactions_export_${new Date().toISOString().split("T")[0]}.csv`
    );
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportCommissionsCSV = () => {
    if (!providerCommission) return;

    const headers = ["API ID", "API Name", "Commission Amount"];
    const csvData = providerCommission.apiCommissions.map((commission) => [
      commission.apiId,
      commission.apiName || "Unknown",
      commission.commissionAmount.toString(),
    ]);
    const csvContent = [
      headers.join(","),
      ...csvData.map((row) => row.join(",")),
      `Total Commission,,${providerCommission.totalCommission}`,
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `commissions_export_${new Date().toISOString().split("T")[0]}.csv`
    );
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setStatusFilter([]);
    setTypeFilter([]);
    setDateRange({ start: "", end: "" });
    setSortField("createdAt");
    setSortDirection("desc");
  };

  const totalAmount = transactions.reduce(
    (sum, t) => sum + t.transactionAmount,
    0
  );
  const successfulTransactions = transactions.filter(
    (t) => t.state === "Completed"
  ).length;
  const failedTransactions = transactions.filter(
    (t) => t.state === "Failed"
  ).length;
  const pendingTransactions = transactions.filter(
    (t) => t.state === "Pending"
  ).length;

  if (loading) {
    return (
      <div className="container mx-auto px-4 my-20 flex flex-col items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 my-20">
        <Alert variant="destructive" className="mb-6">
          <AlertTitle>Error loading transactions</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
        <Button onClick={() => window.location.reload()}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 my-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Transaction Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            View your rental transactions and provider earnings
          </p>
        </div>
        <div className="flex items-center gap-2">
          {commissionsLoading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading commissions...
            </div>
          )}
        </div>
      </div>

      <Tabs defaultValue="transactions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="transactions">Rental Transactions</TabsTrigger>
          <TabsTrigger value="commissions">
            Provider Earnings{" "}
            {providerCommission &&
              `(${formatCurrency(providerCommission.totalCommission)})`}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Rentals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{transactions.length}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  API rentals made
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(totalAmount)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  On API rentals
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Successful Rentals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {successfulTransactions}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {(
                    (successfulTransactions / transactions.length) *
                    100
                  ).toFixed(1)}
                  % success rate
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Failed Rentals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{failedTransactions}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {pendingTransactions} pending
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search transactions..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center gap-1">
                    <Filter className="h-4 w-4 mr-1" />
                    Status
                    {statusFilter.length > 0 && (
                      <Badge
                        variant="secondary"
                        className="ml-1 rounded-sm px-1"
                      >
                        {statusFilter.length}
                      </Badge>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {uniqueStates.map((state) => (
                    <DropdownMenuCheckboxItem
                      key={state}
                      checked={statusFilter.includes(state)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setStatusFilter([...statusFilter, state]);
                        } else {
                          setStatusFilter(
                            statusFilter.filter((s) => s !== state)
                          );
                        }
                      }}
                    >
                      {state}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center gap-1">
                    <Filter className="h-4 w-4 mr-1" />
                    Type
                    {typeFilter.length > 0 && (
                      <Badge
                        variant="secondary"
                        className="ml-1 rounded-sm px-1"
                      >
                        {typeFilter.length}
                      </Badge>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuLabel>Filter by Type</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {uniqueTypes.map((type) => (
                    <DropdownMenuCheckboxItem
                      key={type}
                      checked={typeFilter.includes(type)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setTypeFilter([...typeFilter, type]);
                        } else {
                          setTypeFilter(typeFilter.filter((t) => t !== type));
                        }
                      }}
                    >
                      {type}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center gap-1">
                    <Calendar className="h-4 w-4 mr-1" />
                    Date
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60 p-4">
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <label
                        htmlFor="start-date"
                        className="text-sm font-medium"
                      >
                        Start Date
                      </label>
                      <Input
                        id="start-date"
                        type="date"
                        value={dateRange.start}
                        onChange={(e) =>
                          setDateRange({
                            ...dateRange,
                            start: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <label htmlFor="end-date" className="text-sm font-medium">
                        End Date
                      </label>
                      <Input
                        id="end-date"
                        type="date"
                        value={dateRange.end}
                        onChange={(e) =>
                          setDateRange({
                            ...dateRange,
                            end: e.target.value,
                          })
                        }
                      />
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => setDateRange({ start: "", end: "" })}
                      size="sm"
                    >
                      Clear Dates
                    </Button>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button variant="outline" onClick={handleExportCSV}>
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button variant="outline" onClick={resetFilters}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">
                        <Button
                          variant="ghost"
                          className="p-0 font-medium"
                          onClick={() => handleSort("id")}
                        >
                          ID
                          {sortField === "id" && (
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                          )}
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button
                          variant="ghost"
                          className="p-0 font-medium"
                          onClick={() => handleSort("transactionType")}
                        >
                          Type
                          {sortField === "transactionType" && (
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                          )}
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button
                          variant="ghost"
                          className="p-0 font-medium"
                          onClick={() => handleSort("state")}
                        >
                          Status
                          {sortField === "state" && (
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                          )}
                        </Button>
                      </TableHead>
                      <TableHead className="text-right">
                        <Button
                          variant="ghost"
                          className="p-0 font-medium"
                          onClick={() => handleSort("transactionAmount")}
                        >
                          Amount
                          {sortField === "transactionAmount" && (
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                          )}
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button
                          variant="ghost"
                          className="p-0 font-medium"
                          onClick={() => handleSort("createdAt")}
                        >
                          Date
                          {sortField === "createdAt" && (
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                          )}
                        </Button>
                      </TableHead>
                      <TableHead>Notes</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedTransactions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="h-24 text-center">
                          No transactions found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      paginatedTransactions.map((transaction) => (
                        <TableRow
                          key={transaction.id}
                          className="cursor-pointer hover:bg-muted/50"
                          onClick={() => handleSelectTransaction(transaction)}
                        >
                          <TableCell className="font-mono text-xs">
                            {transaction.id.substring(0, 8)}...
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">
                              {transaction.transactionType}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                transaction.state.toLowerCase() === "failed"
                                  ? "bg-red-100 text-red-800"
                                  : "bg-green-100 text-green-800"
                              }
                            >
                              {transaction.state}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right font-medium">
                            {formatCurrency(transaction.transactionAmount)}
                          </TableCell>
                          <TableCell>
                            {formatDate(transaction.createdAt)}
                          </TableCell>
                          <TableCell className="max-w-[200px] truncate">
                            {transaction.notes || "-"}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectTransaction(transaction);
                              }}
                            >
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between py-4">
              <ApiPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page: SetStateAction<number>) =>
                  setCurrentPage(page)
                }
              />
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="commissions" className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <h2 className="text-xl font-semibold">Provider Earnings</h2>
            <div className="flex items-center gap-2">
              <label htmlFor="timeRange" className="text-sm font-medium">
                Time Range:
              </label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="min-w-[100px]">
                    {selectedTimeRange}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Select Time Range</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {["7d", "15d", "30d", "60d", "90d"].map((range) => (
                    <DropdownMenuCheckboxItem
                      key={range}
                      checked={selectedTimeRange === range}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          handleTimeRangeChange(range);
                        }
                      }}
                    >
                      {range}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <Button
                variant="outline"
                size="sm"
                onClick={() => loadProviderCommissions(selectedTimeRange)}
                disabled={commissionsLoading}
              >
                {commissionsLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <RefreshCw className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
          {providerCommission ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                      Total Commission ({selectedTimeRange})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(providerCommission.totalCommission)}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Last {selectedTimeRange}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                      APIs Earning
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {providerCommission.apiCommissions.length}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      APIs generating revenue
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                      Average per API
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {formatCurrency(
                        providerCommission.apiCommissions.length > 0
                          ? providerCommission.totalCommission /
                              providerCommission.apiCommissions.length
                          : 0
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Commission per API
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">
                  API Commission Breakdown
                </h3>
                <Button variant="outline" onClick={handleExportCommissionsCSV}>
                  <Download className="mr-2 h-4 w-4" />
                  Export Commissions
                </Button>
              </div>

              <Card>
                <CardContent className="p-0">
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>API Name</TableHead>
                          <TableHead>API ID</TableHead>
                          <TableHead className="text-right">
                            Commission Amount
                          </TableHead>
                          <TableHead className="text-right">
                            Percentage of Total
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {providerCommission.apiCommissions.map((commission) => (
                          <TableRow key={commission.apiId}>
                            <TableCell className="font-medium">
                              {commission.apiName ||
                                `API ${commission.apiId.substring(0, 8)}...`}
                            </TableCell>
                            <TableCell className="font-mono text-sm text-muted-foreground">
                              {commission.apiId.substring(0, 8)}...
                            </TableCell>
                            <TableCell className="text-right font-medium text-green-600">
                              {formatCurrency(commission.commissionAmount)}
                            </TableCell>
                            <TableCell className="text-right">
                              {(
                                (commission.commissionAmount /
                                  providerCommission.totalCommission) *
                                100
                              ).toFixed(1)}
                              %
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <TrendingUp className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  No Provider Earnings
                </h3>
                <p className="text-muted-foreground text-center max-w-md mb-4">
                  You haven't earned any commissions in the selected time period
                  ({selectedTimeRange}).
                </p>
                <p className="text-sm text-muted-foreground text-center max-w-md">
                  Start providing APIs to earn commissions when users rent them,
                  or try selecting a different time range.
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => loadProviderCommissions(selectedTimeRange)}
                  disabled={commissionsLoading}
                >
                  {commissionsLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <RefreshCw className="h-4 w-4 mr-2" />
                  )}
                  Refresh
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {selectedTransaction && (
        <TransactionDetails
          transaction={selectedTransaction}
          open={showDetails}
          onClose={() => setShowDetails(false)}
        />
      )}
    </div>
  );
}

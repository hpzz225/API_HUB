"use client";

// Thêm import PaginationComponent
import { PaginationComponent } from "@/components/admin/AdminPagination";
import { useState, useMemo, useEffect } from "react";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Search, ArrowUpDown, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApiTable } from "@/components/staff/ApiServicesTable";
import { ApiDetailsDialog } from "@/components/staff/ApiDetailsDialog";
import { TestApiDialog } from "@/components/staff/TestApiDialog";
import { useStaffServices } from "@/hooks/use-staff-services";

// Define types to match your hook
type SortOption = "newest" | "oldest" | "a-z" | "z-a";
type TabOption = "all" | "pending" | "published" | "rejected" | "suspended";

// Thêm state cho pagination trong component StaffServices
const StaffServices = () => {
  const {
    filteredApis,
    isLoading,
    currentTab,
    setCurrentTab,
    searchQuery,
    setSearchQuery,
    setSortFilter,
    selectedApi,
    isDetailsDialogOpen,
    setIsDetailsDialogOpen,
    openDetailsDialog,
    handleApproveFromDetails,
    handleRejectFromDetails,
    refreshData,
  } = useStaffServices();

  // State for Test API dialog
  const [isTestApiDialogOpen, setIsTestApiDialogOpen] = useState(false);
  // State cho trạng thái đang refresh
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Thêm state cho pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Hàm xử lý refresh data
  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshData();
    setIsRefreshing(false);
  };

  // Tính toán APIs hiển thị trên trang hiện tại
  const paginatedApis = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredApis.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredApis, currentPage, itemsPerPage]);

  // Tính tổng số trang
  const totalPages = useMemo(() => {
    return Math.ceil(filteredApis.length / itemsPerPage);
  }, [filteredApis, itemsPerPage]);

  // Hàm xử lý thay đổi trang
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Handle tab change with proper typing
  const handleTabChange = (value: string) => {
    setCurrentTab(value as TabOption);
  };

  // Handle sort filter change
  const handleSortChange = (sortType: SortOption) => {
    setSortFilter(sortType);
  };

  // Đảm bảo reset về trang 1 khi thay đổi bộ lọc
  useEffect(() => {
    setCurrentPage(1);
  }, [currentTab, searchQuery]);

  return (
    <>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">API Management</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Search and filters */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search APIs..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="h-10"
              onClick={handleRefresh}
              disabled={isRefreshing}
            >
              <RefreshCw
                className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
              />
              {isRefreshing ? "Refreshing..." : "Refresh"}
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="h-10">
                  <ArrowUpDown className="mr-2 h-4 w-4" />
                  Sort by
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleSortChange("newest")}>
                  Newest First
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSortChange("oldest")}>
                  Oldest First
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSortChange("a-z")}>
                  Name (A-Z)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSortChange("z-a")}>
                  Name (Z-A)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Tabs and Test API button */}
        <div className="flex justify-between items-center mb-6">
          <Tabs
            defaultValue="all"
            value={currentTab}
            onValueChange={handleTabChange}
          >
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pending">UnderReviewed</TabsTrigger>
              <TabsTrigger value="published">Published</TabsTrigger>
              <TabsTrigger value="rejected">Rejected</TabsTrigger>
              <TabsTrigger value="suspended">Suspended</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button
            variant="outline"
            onClick={() => setIsTestApiDialogOpen(true)}
          >
            Test Node
          </Button>
        </div>

        {/* APIs Table - Sử dụng paginatedApis thay vì filteredApis */}
        <ApiTable
          apis={paginatedApis}
          isLoading={isLoading}
          onViewDetails={openDetailsDialog}
        />

        {/* Thêm Pagination Component */}
        {!isLoading && filteredApis.length > 0 && (
          <PaginationComponent
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </CardContent>

      {/* API Details Dialog */}
      <ApiDetailsDialog
        api={selectedApi}
        isOpen={isDetailsDialogOpen}
        onOpenChange={setIsDetailsDialogOpen}
        onApprove={handleApproveFromDetails}
        onReject={handleRejectFromDetails}
      />

      {/* Test API Dialog */}
      <TestApiDialog
        isOpen={isTestApiDialogOpen}
        onOpenChange={setIsTestApiDialogOpen}
      />
    </>
  );
};

export default StaffServices;

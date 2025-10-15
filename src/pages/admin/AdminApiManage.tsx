"use client";

import { Button } from "@/components/ui/button";
import { UserCheck, Search, X } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";

import { ApiServicesTable } from "@/components/admin/ApiServicesTable";
import { PublishedApiServicesTable } from "@/components/admin/PublishedApiServicesTable";
import { AssignStaffDialog } from "@/components/admin/AssignStaffDialog";
import { PaginationComponent } from "@/components/admin/AdminPagination";
import { TagsManager } from "@/components/admin/TagsManager";
import { CategoriesManager } from "@/components/admin/CategoriesManager";
import { useAdminApis } from "@/hooks/use-admin-apis";

export default function ApiManagerPage() {
  const {
    // Data
    apiServiceData,
    filteredSubmittedApis,
    filteredPublishedApis,
    currentSubmittedApis,
    currentPublishedApis,
    staffMembers,

    // UI state
    selectedApis,
    singleApiToAssign,
    isAssignDialogOpen,
    activeTab,

    // Loading and error states
    loading,
    publishedLoading,
    error,
    publishedError,
    isAssigning,

    // Search state
    searchQuery,
    publishedSearchQuery,

    // Pagination state
    submittedCurrentPage,
    publishedCurrentPage,
    submittedTotalPages,
    publishedTotalPages,

    // Actions
    setActiveTab,
    setIsAssignDialogOpen,
    handleSelectApi,
    handleSelectAll,
    openAssignDialog,
    handleAssignStaff,
    handleSearch,
    clearSearch,
    setSubmittedCurrentPage,
    setPublishedCurrentPage,
  } = useAdminApis();

  return (
    <div className="pb-20">
      <h1 className="text-2xl font-bold mb-4">Manage API Services</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          Error: {error}
        </div>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="flex justify-between items-center mb-2">
          <TabsList>
            <TabsTrigger value="submitted" className="px-6">
              Submitted APIs{" "}
              {filteredSubmittedApis.length > 0 &&
                `(${filteredSubmittedApis.length})`}
            </TabsTrigger>
            <TabsTrigger value="published" className="px-6">
              Published APIs{" "}
              {filteredPublishedApis.length > 0 &&
                `(${filteredPublishedApis.length})`}
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            {activeTab === "submitted" && selectedApis.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => openAssignDialog()}
                disabled={isAssigning}
              >
                {isAssigning ? (
                  <>
                    <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
                    Assigning...
                  </>
                ) : (
                  <>
                    <UserCheck className="h-4 w-4 mr-2" />
                    Assign {selectedApis.length} API
                    {selectedApis.length > 1 ? "s" : ""}
                  </>
                )}
              </Button>
            )}

            <TabsList>
              <TabsTrigger value="tags" className="px-6">
                Tags
              </TabsTrigger>
              <TabsTrigger value="categories" className="px-6">
                Categories
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        {/* Search bar below tabs - only show for APIs tabs */}
        {(activeTab === "submitted" || activeTab === "published") && (
          <div className="flex items-center mb-4 mt-2">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={`Search ${
                  activeTab === "submitted" ? "submitted" : "published"
                } APIs...`}
                value={
                  activeTab === "submitted" ? searchQuery : publishedSearchQuery
                }
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-8 h-9 text-sm"
              />
              {((activeTab === "submitted" && searchQuery) ||
                (activeTab === "published" && publishedSearchQuery)) && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-5 w-5 p-0"
                  onClick={clearSearch}
                >
                  <X className="h-3 w-3" />
                  <span className="sr-only">Clear search</span>
                </Button>
              )}
            </div>
          </div>
        )}

        <TabsContent value="submitted" className="mt-0">
          {loading ? (
            <div className="flex items-center justify-center h-40">
              <div className="flex flex-col items-center gap-2">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
                <p>Loading submitted APIs...</p>
              </div>
            </div>
          ) : (
            <>
              {filteredSubmittedApis.length === 0 && !loading ? (
                <div className="bg-white rounded-md p-8 text-center">
                  <p className="text-muted-foreground">
                    {searchQuery
                      ? "No APIs match your search criteria"
                      : "No APIs have been submitted yet"}
                  </p>
                </div>
              ) : (
                <>
                  <ApiServicesTable
                    apiServices={currentSubmittedApis}
                    selectedApis={selectedApis}
                    onSelectApi={handleSelectApi}
                    onSelectAll={handleSelectAll}
                    onAssignStaff={openAssignDialog}
                    isLoading={loading}
                  />

                  {submittedTotalPages > 1 && (
                    <div className="mt-4">
                      <PaginationComponent
                        currentPage={submittedCurrentPage}
                        totalPages={submittedTotalPages}
                        onPageChange={setSubmittedCurrentPage}
                      />
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </TabsContent>

        <TabsContent value="published" className="mt-0">
          {publishedError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              Error: {publishedError}
            </div>
          )}

          {publishedLoading ? (
            <div className="flex items-center justify-center h-40">
              <div className="flex flex-col items-center gap-2">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
                <p>Loading published APIs...</p>
              </div>
            </div>
          ) : (
            <>
              {filteredPublishedApis.length === 0 && !publishedLoading ? (
                <div className="bg-white rounded-md p-8 text-center">
                  <p className="text-muted-foreground">
                    {publishedSearchQuery
                      ? "No published APIs match your search criteria"
                      : "No published APIs available"}
                  </p>
                </div>
              ) : (
                <>
                  <PublishedApiServicesTable
                    apiServices={currentPublishedApis}
                    isLoading={publishedLoading}
                  />

                  {publishedTotalPages > 1 && (
                    <div className="mt-4">
                      <PaginationComponent
                        currentPage={publishedCurrentPage}
                        totalPages={publishedTotalPages}
                        onPageChange={setPublishedCurrentPage}
                      />
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </TabsContent>

        <TabsContent value="tags" className="mt-0">
          <TagsManager />
        </TabsContent>

        <TabsContent value="categories" className="mt-0">
          <CategoriesManager />
        </TabsContent>
      </Tabs>

      <AssignStaffDialog
        open={isAssignDialogOpen}
        onOpenChange={setIsAssignDialogOpen}
        selectedApis={selectedApis}
        singleApiToAssign={singleApiToAssign}
        apiServices={apiServiceData}
        staffMembers={staffMembers}
        onAssign={handleAssignStaff}
      />
    </div>
  );
}

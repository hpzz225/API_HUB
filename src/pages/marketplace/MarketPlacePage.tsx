import { useState, useEffect, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useApis, useCategories, useTags } from "@/hooks/use-api";
import ApiViewToggle from "@/components/marketplace/ApiViewToggle";
import ApiFilters from "@/components/marketplace/ApiFilter";
import ApiLoadingState from "@/components/marketplace/ApiLoadingState";
import ApiErrorState from "@/components/marketplace/ApiErrorState";
import ApiEmptyState from "@/components/marketplace/ApiEmptyState";
import ApiGrid from "@/components/marketplace/ApiGrid";
import ApiList from "@/components/marketplace/ApiList";
import ApiPagination from "@/components/marketplace/ApiPagination";
import { useDebounce } from "@/hooks/use-debounce";
import { MarketplaceHero } from "@/components/marketplace/MarketplaceHero";
import ApiSearchBar from "@/components/marketplace/ApiSearchbar";
import ApiSortDropdown from "@/components/marketplace/ApiSortDropdown";
import { Button } from "@/components/ui/button";
import { AlertCircle, Plus, RefreshCw } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { ROUTE_PATHS_PROVIDER } from "@/router";

const ITEMS_PER_PAGE = 6;

const ApiMarketplace = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Khởi tạo state từ searchParams
  const initialViewMode = searchParams.get("view") === "list" ? "list" : "grid";
  const initialCategory = searchParams.get("category") || null;
  const initialTags = searchParams.getAll("tags") || [];
  const initialSearchQuery = searchParams.get("q") || "";
  const initialSortOption = searchParams.get("sort") || "newest";

  const [viewMode, setViewMode] = useState<"grid" | "list">(initialViewMode);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    initialCategory
  );
  const [selectedTags, setSelectedTags] = useState<string[]>(initialTags);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery);
  const [sortOption, setSortOption] = useState<string>(initialSortOption);
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  // Sử dụng các hook
  const apiQuery = useApis();
  const {
    categories,
    getCategoryName,
    categoriesError,
    categoriesIsError,
    categoriesRefetch,
    categoriesLoading,
    categoriesFetching,
  } = useCategories();
  const {
    tags,
    getTagName,
    tagsError,
    tagsIsError,
    tagsRefetch,
    tagsLoading,
    tagsFetching,
  } = useTags();

  // Hàm refetch tất cả dữ liệu
  const refetchAll = () => {
    apiQuery.refetch();
    categoriesRefetch();
    tagsRefetch();
  };

  // Trạng thái loading tổng
  const isLoading = apiQuery.isLoading || categoriesLoading || tagsLoading;
  const isFetching = apiQuery.isFetching || categoriesFetching || tagsFetching;

  // Cập nhật URL khi state thay đổi
  useEffect(() => {
    const params = new URLSearchParams();
    if (viewMode === "list") params.set("view", "list");
    if (selectedCategory) params.set("category", selectedCategory);
    selectedTags.forEach((tag) => params.append("tags", tag));
    if (searchQuery) params.set("q", searchQuery);
    if (sortOption !== "newest") params.set("sort", sortOption);
    navigate(`?${params.toString()}`, { replace: true });
  }, [
    viewMode,
    selectedCategory,
    selectedTags,
    searchQuery,
    sortOption,
    navigate,
  ]);

  // Đồng bộ state với searchParams
  useEffect(() => {
    setViewMode(searchParams.get("view") === "list" ? "list" : "grid");
    setSelectedCategory(searchParams.get("category") || null);
    setSelectedTags(searchParams.getAll("tags") || []);
    setSearchQuery(searchParams.get("q") || "");
    setSortOption(searchParams.get("sort") || "newest");
    setCurrentPage(1); // Reset về trang 1 khi bộ lọc thay đổi
  }, [searchParams]);

  // Hàm xử lý thay đổi view mode
  const handleViewModeChange = (newViewMode: "grid" | "list") => {
    setViewMode(newViewMode);
  };

  // Hàm xử lý thay đổi trang
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Hàm xử lý thay đổi danh mục
  const handleCategoryChange = (categoryId: string | null) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  // Hàm xử lý toggle tag
  const handleTagToggle = (tagId: string) => {
    setSelectedTags((prev) =>
      prev.includes(tagId)
        ? prev.filter((id) => id !== tagId)
        : [...prev, tagId]
    );
    setCurrentPage(1);
  };

  // Hàm reset bộ lọc
  const handleResetFilters = async () => {
    setSelectedCategory(null);
    setSelectedTags([]);
    setSearchQuery("");
    setSortOption("newest");
    setCurrentPage(1);
    navigate("?", { replace: true });
    await apiQuery.refetch();
  };

  // Lọc và sắp xếp APIs
  const filteredApis = useMemo(() => {
    let filtered = apiQuery.data ? [...apiQuery.data] : [];

    if (selectedCategory) {
      filtered = filtered.filter((api) => api.category === selectedCategory);
    }

    if (selectedTags.length > 0) {
      filtered = filtered.filter((api) =>
        api.tags.some((tag) => selectedTags.includes(tag))
      );
    }

    if (debouncedSearchQuery) {
      const lowerCaseQuery = debouncedSearchQuery.toLowerCase();
      filtered = filtered.filter(
        (api) =>
          api.name.toLowerCase().includes(lowerCaseQuery) ||
          api.description.toLowerCase().includes(lowerCaseQuery)
      );
    }

    switch (sortOption) {
      case "newest":
        filtered.sort(
          (a, b) =>
            new Date(b.submittedAt).getTime() -
            new Date(a.submittedAt).getTime()
        );
        break;
      case "oldest":
        filtered.sort(
          (a, b) =>
            new Date(a.submittedAt).getTime() -
            new Date(b.submittedAt).getTime()
        );
        break;
      case "name-asc":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        break;
    }

    return filtered;
  }, [
    apiQuery.data,
    selectedCategory,
    selectedTags,
    debouncedSearchQuery,
    sortOption,
  ]);

  // Phân trang
  const paginatedApis = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredApis.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredApis, currentPage]);

  const totalPages = useMemo(() => {
    return Math.ceil(filteredApis.length / ITEMS_PER_PAGE);
  }, [filteredApis]);

  // Hàm thêm API mới
  const handleAddNewApi = () => {
    navigate(ROUTE_PATHS_PROVIDER.PROVIDER_NEW);
  };

  // Xử lý lỗi toàn bộ
  if (apiQuery.isError && categoriesIsError && tagsIsError) {
    return (
      <>
        <MarketplaceHero />
        <div className="text-center py-20">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Unable to load data</h3>
          <p className="text-gray-500 mb-6">
            We're having trouble connecting to our servers. Please try again.
          </p>
          <Button onClick={refetchAll}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry All
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <MarketplaceHero />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-64 shrink-0">
            <ApiFilters
              categories={categories || []}
              tags={tags || []}
              selectedCategory={selectedCategory}
              selectedTags={selectedTags}
              setCategoryFilter={handleCategoryChange}
              toggleTag={handleTagToggle}
              resetFilters={handleResetFilters}
              categoriesLoading={categoriesLoading}
              tagsLoading={tagsLoading}
              categoriesError={categoriesError}
              tagsError={tagsError}
              refreshCategories={categoriesRefetch}
              refreshTags={tagsRefetch}
              categoryFetching={categoriesFetching}
              tagFetching={tagsFetching}
            />
          </div>
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
              <ApiSearchBar value={searchQuery} onChange={setSearchQuery} />
              <div className="flex items-center gap-3 self-end">
                <ApiSortDropdown value={sortOption} onChange={setSortOption} />
                <ApiViewToggle
                  value={viewMode}
                  onChange={handleViewModeChange}
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
              <p className="text-sm text-gray-600">
                Showing {paginatedApis.length} of {filteredApis.length} APIs
              </p>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={refetchAll}
                  disabled={isLoading || isFetching}
                >
                  {isLoading || isFetching ? (
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <RefreshCw className="h-4 w-4 mr-2" />
                  )}
                  Refresh
                </Button>
                <Button size="sm" onClick={handleAddNewApi}>
                  <Plus className="h-4 w-4 mr-2" />
                  Provide Your API
                </Button>
              </div>
            </div>
            <Separator className="mb-6" />
            {isLoading || isFetching ? (
              <ApiLoadingState />
            ) : apiQuery.isError ? (
              <ApiErrorState
                error={apiQuery.error?.message ?? "Failed to load APIs"}
                onRetry={apiQuery.refetch}
              />
            ) : filteredApis.length === 0 ? (
              <ApiEmptyState
                searchQuery={searchQuery}
                onRetry={apiQuery.refetch}
                hasFilterErrors={categoriesIsError || tagsIsError}
                onClearFilters={handleResetFilters}
              />
            ) : (
              <>
                {(categoriesIsError || tagsIsError) && (
                  <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md text-yellow-800 text-sm">
                    {categoriesIsError && (
                      <p>
                        ⚠️ Categories could not be loaded. Some filtering
                        options may be limited.
                      </p>
                    )}
                    {tagsIsError && (
                      <p>
                        ⚠️ Tags could not be loaded. Some filtering options may
                        be limited.
                      </p>
                    )}
                  </div>
                )}
                <AnimatePresence mode="wait">
                  {viewMode === "grid" ? (
                    <ApiGrid
                      apis={paginatedApis}
                      getCategoryName={getCategoryName}
                      getTagName={getTagName}
                    />
                  ) : (
                    <ApiList
                      apis={paginatedApis}
                      getCategoryName={getCategoryName}
                      getTagName={getTagName}
                    />
                  )}
                </AnimatePresence>
                {totalPages > 1 && (
                  <div className="mt-8">
                    <ApiPagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ApiMarketplace;

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronLeft, FilterIcon, X } from "lucide-react";
import { NewsEditor } from "@/components/staff/NewsEditor";
import { NewsItem } from "@/components/staff/NewsItem";

import { useToast } from "@/hooks/use-toast";
import { useNewsApi } from "@/hooks/useNewsApi"; // Import the custom hook
import { NewsItemSchemaType } from "@/validation/newSchema";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function StaffNews() {
  // State for managing the current view
  const [activeTab, setActiveTab] = useState("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [pinnedFilter, setPinnedFilter] = useState<string>("all");
  const [timeFilter, setTimeFilter] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);
  const [currentNews, setCurrentNews] = useState<NewsItemSchemaType | null>(
    null
  );
  const [isEditing, setIsEditing] = useState(false);
  const [news, setNews] = useState<NewsItemSchemaType[]>([]);
  const { toast } = useToast();

  // Use the custom hook for API calls
  const {
    loading,
    error,

    fetchNews,
    createNews,
    updateNews,
    deleteNews,
    publishNews,
    togglePinNews,
    toggleVisibility,
    setError,
  } = useNewsApi();

  // Show success toast and reload page
  const showSuccessAndReload = (message: string) => {
    toast({
      title: "Success",
      description: message,
      duration: 1000,
    });

    // Reload page after toast displays
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  // Fetch news on component mount
  useEffect(() => {
    const getNews = async () => {
      const data = await fetchNews();
      if (data) {
        setNews(data);
      }
    };
    getNews();
  }, []);

  // Filter news items based on all filters
  const filteredNews = news.filter((item) => {
    // Text search filter
    const matchesSearch =
      item.header.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase());

    // Status filter
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "Published" && item.state === "Published") ||
      (statusFilter === "Hide" && item.state === "Hide") ||
      (statusFilter === "Scheduled" && item.state === "Scheduled");

    // Pinned filter
    const matchesPinned =
      pinnedFilter === "all" ||
      (pinnedFilter === "pinned" && item.pinned) ||
      (pinnedFilter === "unpinned" && !item.pinned);

    // Time filter
    const now = new Date();
    const itemDate = new Date(item.createdAt); // For "created" filter
    const publishDate = item.publishAt ? new Date(item.publishAt) : null; // For "published" filter

    let matchesTime = true;
    if (timeFilter !== "all") {
      const [period, type] = timeFilter.split("-");
      const dateToCheck = type === "created" ? itemDate : publishDate;

      if (!dateToCheck) {
        matchesTime = false;
      } else {
        const daysDiff = Math.floor(
          (now.getTime() - dateToCheck.getTime()) / (1000 * 60 * 60 * 24)
        );

        switch (period) {
          case "day":
            matchesTime = daysDiff < 1;
            break;
          case "week":
            matchesTime = daysDiff < 7;
            break;
          case "month":
            matchesTime = daysDiff < 30;
            break;
          case "quarter":
            matchesTime = daysDiff < 90;
            break;
          default:
            matchesTime = true;
        }
      }
    }

    return matchesSearch && matchesStatus && matchesPinned && matchesTime;
  });

  // Handle editing a news item
  const handleEditNews = (newsItem: NewsItemSchemaType) => {
    setCurrentNews(newsItem);
    setIsEditing(true);
    setActiveTab("edit");
  };

  // Handle creating a new news item
  const handleCreateNews = async (newsItem: Partial<NewsItemSchemaType>) => {
    const result = await createNews(newsItem);
    if (result.success) {
      showSuccessAndReload("News item created successfully");
    }
  };

  // Handle updating an existing news item
  const handleUpdateNews = async (updatedNews: Partial<NewsItemSchemaType>) => {
    if (!currentNews) return;

    const result = await updateNews(currentNews.id, updatedNews);
    if (result.success) {
      showSuccessAndReload("News item updated successfully");
    }
  };

  // Handle deleting a news item
  const handleDeleteNews = async (id: string) => {
    const result = await deleteNews(id);
    if (result.success) {
      showSuccessAndReload("News item deleted successfully");
    }
  };

  // Handle publishing a news item
  const handlePublishNews = async (id: string) => {
    const result = await publishNews(id);
    if (result.success) {
      showSuccessAndReload("News item published successfully");
    }
  };

  // Handle toggling pin status
  const handleTogglePin = async (id: string) => {
    const newsItem = news.find((item) => item.id === id);
    if (!newsItem) return;

    const result = await togglePinNews(id, newsItem.pinned);
    if (result.success) {
      const action = newsItem.pinned ? "unpinned" : "pinned";
      showSuccessAndReload(`News item ${action} successfully`);
    }
  };

  // Handle hiding/unhiding a news item
  const handleToggleVisibility = async (id: string) => {
    const newsItem = news.find((item) => item.id === id);
    if (!newsItem) return;

    const result = await toggleVisibility(id, newsItem.state);
    if (result.success) {
      showSuccessAndReload(`News item ${result.action} successfully`);
    }
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
    setPinnedFilter("all");
    setTimeFilter("all");
  };

  // Display error if there is one
  useEffect(() => {
    if (error) {
      toast({
        title: "Error",
        description: error,
        variant: "destructive",
        duration: 5000,
      });

      const timer = setTimeout(() => {
        setError(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, setError]);

  return (
    <div className="container mx-auto py-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">News Management</h1>
          <TabsList>
            <TabsTrigger value="list">News List</TabsTrigger>
            <TabsTrigger value="create">Create News</TabsTrigger>
            {isEditing && <TabsTrigger value="edit">Edit News</TabsTrigger>}
          </TabsList>
        </div>

        <TabsContent value="list" className="space-y-4">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Input
                  placeholder="Search news..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="max-w-sm"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setShowFilters(!showFilters)}
                  className={showFilters ? "bg-muted" : ""}
                >
                  <FilterIcon className="h-4 w-4" />
                </Button>
              </div>

              {(searchQuery ||
                statusFilter !== "all" ||
                pinnedFilter !== "all") && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetFilters}
                  className="h-8"
                >
                  <X className="h-4 w-4 mr-1" /> Clear filters
                </Button>
              )}
            </div>

            {showFilters && (
              <div className="grid gap-4 p-4 border rounded-lg bg-card sm:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Status</label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All statuses</SelectItem>
                      <SelectItem value="Published">Published</SelectItem>
                      <SelectItem value="Hide">Hidden</SelectItem>
                      <SelectItem value="Scheduled">Scheduled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Pinned</label>
                  <Select value={pinnedFilter} onValueChange={setPinnedFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All items" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All items</SelectItem>
                      <SelectItem value="pinned">Pinned only</SelectItem>
                      <SelectItem value="unpinned">Unpinned only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Time Period</label>
                  <Select value={timeFilter} onValueChange={setTimeFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All time</SelectItem>
                      <SelectItem value="day-created">
                        Created in last 24 hours
                      </SelectItem>
                      <SelectItem value="week-created">
                        Created in last week
                      </SelectItem>
                      <SelectItem value="month-created">
                        Created in last month
                      </SelectItem>
                      <SelectItem value="quarter-created">
                        Created in last 3 months
                      </SelectItem>
                      <SelectItem value="day-published">
                        Published in last 24 hours
                      </SelectItem>
                      <SelectItem value="week-published">
                        Published in last week
                      </SelectItem>
                      <SelectItem value="month-published">
                        Published in last month
                      </SelectItem>
                      <SelectItem value="quarter-published">
                        Published in last 3 months
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {(statusFilter !== "all" ||
              pinnedFilter !== "all" ||
              timeFilter !== "all") && (
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-sm text-muted-foreground">
                  Active filters:
                </span>
                {statusFilter !== "all" && (
                  <Badge variant="outline" className="flex items-center gap-1">
                    Status: {statusFilter}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => setStatusFilter("all")}
                    />
                  </Badge>
                )}
                {pinnedFilter !== "all" && (
                  <Badge variant="outline" className="flex items-center gap-1">
                    {pinnedFilter === "pinned"
                      ? "Pinned only"
                      : "Unpinned only"}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => setPinnedFilter("all")}
                    />
                  </Badge>
                )}
                {timeFilter !== "all" && (
                  <Badge variant="outline" className="flex items-center gap-1">
                    {timeFilter.includes("created") ? "Created" : "Published"}{" "}
                    in last{" "}
                    {timeFilter.startsWith("day")
                      ? "24 hours"
                      : timeFilter.startsWith("week")
                      ? "week"
                      : timeFilter.startsWith("month")
                      ? "month"
                      : "3 months"}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => setTimeFilter("all")}
                    />
                  </Badge>
                )}
              </div>
            )}
          </div>

          {loading ? (
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-muted-foreground">
                  Loading news items...
                </p>
              </CardContent>
            </Card>
          ) : filteredNews.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-muted-foreground">
                  No news items found.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredNews.map((item) => (
                <NewsItem
                  key={item.id}
                  news={item}
                  onEdit={() => handleEditNews(item)}
                  onDelete={() => handleDeleteNews(item.id)}
                  onPublish={() => handlePublishNews(item.id)}
                  onTogglePin={() => handleTogglePin(item.id)}
                  onToggleVisibility={() => handleToggleVisibility(item.id)}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="create">
          <Card>
            <CardHeader>
              <CardTitle>Create News</CardTitle>
              <CardDescription>
                Create a new news item for staff
              </CardDescription>
            </CardHeader>
            <CardContent>
              <NewsEditor
                onSubmit={handleCreateNews}
                onCancel={() => setActiveTab("list")}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="edit">
          {currentNews && (
            <Card>
              <CardHeader className="flex flex-row items-center">
                <div>
                  <CardTitle>Edit News</CardTitle>
                  <CardDescription>Update the news item</CardDescription>
                </div>
                <Button
                  variant="ghost"
                  className="ml-auto"
                  onClick={() => {
                    setActiveTab("list");
                    setIsEditing(false);
                    setCurrentNews(null);
                  }}
                >
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back to List
                </Button>
              </CardHeader>
              <CardContent>
                <NewsEditor
                  news={currentNews}
                  onSubmit={handleUpdateNews}
                  onCancel={() => {
                    setActiveTab("list");
                    setIsEditing(false);
                    setCurrentNews(null);
                  }}
                />
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

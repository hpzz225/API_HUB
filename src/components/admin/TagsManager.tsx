"use client";

import { useState, useEffect, useMemo } from "react";
import { Plus, Pencil, Trash2, Save, X, Search, TagIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { PaginationComponent } from "@/components/admin/AdminPagination";

// Tag colors for visual distinction
const TAG_COLORS = [
  "bg-blue-100 text-blue-800 hover:bg-blue-200",
  "bg-green-100 text-green-800 hover:bg-green-200",
  "bg-purple-100 text-purple-800 hover:bg-purple-200",
  "bg-yellow-100 text-yellow-800 hover:bg-yellow-200",
  "bg-pink-100 text-pink-800 hover:bg-pink-200",
  "bg-indigo-100 text-indigo-800 hover:bg-indigo-200",
  "bg-red-100 text-red-800 hover:bg-red-200",
  "bg-orange-100 text-orange-800 hover:bg-orange-200",
  "bg-teal-100 text-teal-800 hover:bg-teal-200",
  "bg-cyan-100 text-cyan-800 hover:bg-cyan-200",
];

// Update the interface to match the actual API response format
interface Tag {
  id: string;
  tagName: string;
  description: string;
  updatedAt: string;
  createdAt: string;
  isDeleted: boolean;
}

// API response interface
interface ApiResponse {
  success: boolean;
  data: Tag[];
  message: string;
  statusCode: number;
}

const ITEMS_PER_PAGE = 12;

export function TagsManager() {
  const { toast } = useToast();
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [newTag, setNewTag] = useState({ tagName: "", description: "" });
  const [editingTag, setEditingTag] = useState<Tag | null>(null);
  const [deletingTagId, setDeletingTagId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Load tags
  useEffect(() => {
    const fetchTags = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://apihub-official.duckdns.org/api/tags"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const responseData: ApiResponse = await response.json();

        // Check if the response has the expected structure
        if (responseData.success && Array.isArray(responseData.data)) {
          setTags(responseData.data);
        } else {
          console.error("Unexpected API response format:", responseData);
          setError("Unexpected API response format");
          setTags([]);
        }

        setLoading(false);
      } catch (err) {
        setError("Failed to load tags");
        console.error("Error fetching tags:", err);
        setTags([]);
        setLoading(false);
      }
    };

    fetchTags();
  }, []);

  // Filtered tags based on search with null checks
  const filteredTags = useMemo(() => {
    return Array.isArray(tags)
      ? tags.filter((tag) => {
          // Check if tag and tag.tagName exist before calling toLowerCase
          if (!tag || typeof tag.tagName !== "string") return false;
          return (
            tag.tagName
              .toLowerCase()
              .includes((searchQuery || "").toLowerCase()) ||
            (tag.description &&
              tag.description
                .toLowerCase()
                .includes((searchQuery || "").toLowerCase()))
          );
        })
      : [];
  }, [tags, searchQuery]);

  // Reset to first page when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Calculate total pages
  const totalPages = Math.ceil(filteredTags.length / ITEMS_PER_PAGE);

  // Get current page items
  const currentTags = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTags.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredTags, currentPage]);

  // Add a new tag
  const handleAddTag = async () => {
    if (!newTag.tagName.trim()) return;

    try {
      const response = await fetch(
        "https://apihub-official.duckdns.org/api/tags",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            TagName: newTag.tagName,
            Description: newTag.description,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const responseData = await response.json();

      // Check if the response has the expected structure
      if (responseData.success && responseData.data) {
        setTags([...tags, responseData.data]);
        toast({
          title: "Tag created",
          description: `Tag "${newTag.tagName}" has been created successfully.`,
        });
      } else {
        // If the API returns the new tag directly without wrapping it
        const newTagData = responseData.data || responseData;
        setTags([...tags, newTagData]);
        toast({
          title: "Tag created",
          description: `Tag "${newTag.tagName}" has been created successfully.`,
        });
      }

      setNewTag({ tagName: "", description: "" });
      setIsAddDialogOpen(false);
    } catch (err) {
      setError("Failed to add tag");
      console.error("Error adding tag:", err);
      toast({
        title: "Error",
        description: "Failed to create tag. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Update a tag
  const handleUpdateTag = async () => {
    if (!editingTag || !editingTag.tagName || !editingTag.tagName.trim())
      return;

    try {
      const response = await fetch(
        `https://apihub-official.duckdns.org/api/tags/${editingTag.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            TagName: editingTag.tagName,
            Description: editingTag.description,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setTags(tags.map((tag) => (tag.id === editingTag.id ? editingTag : tag)));
      setEditingTag(null);
      setIsEditDialogOpen(false);
      toast({
        title: "Tag updated",
        description: `Tag "${editingTag.tagName}" has been updated successfully.`,
      });
    } catch (err) {
      setError("Failed to update tag");
      console.error("Error updating tag:", err);
      toast({
        title: "Error",
        description: "Failed to update tag. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Delete a tag
  const handleDeleteTag = async () => {
    if (!deletingTagId) return;

    try {
      const tagToDelete = tags.find((tag) => tag.id === deletingTagId);
      const response = await fetch(
        `https://apihub-official.duckdns.org/api/tags/${deletingTagId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setTags(tags.filter((tag) => tag.id !== deletingTagId));
      setDeletingTagId(null);
      setIsDeleteDialogOpen(false);
      toast({
        title: "Tag deleted",
        description: tagToDelete
          ? `Tag "${tagToDelete.tagName}" has been deleted.`
          : "Tag has been deleted successfully.",
      });

      // If we delete the last item on the current page, go to the previous page
      if (currentTags.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    } catch (err) {
      setError("Failed to delete tag");
      console.error("Error deleting tag:", err);
      toast({
        title: "Error",
        description: "Failed to delete tag. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Get a consistent color for a tag based on its name
  const getTagColor = (tagName: string) => {
    const index = tagName.length % TAG_COLORS.length;
    return TAG_COLORS[index];
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          Error: {error}
        </div>
      )}

      <div className="flex items-center mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 h-9 text-sm"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1/2 transform -translate-y-1/2 h-5 w-5 p-0"
              onClick={() => setSearchQuery("")}
            >
              <X className="h-3 w-3" />
              <span className="sr-only">Clear search</span>
            </Button>
          )}
        </div>
        <Button
          onClick={() => setIsAddDialogOpen(true)}
          size="sm"
          className="ml-2"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Tag
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="flex flex-col items-center gap-2">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
            <p>Loading tags...</p>
          </div>
        </div>
      ) : filteredTags.length === 0 ? (
        <div className="bg-muted/50 rounded-md p-8 text-center">
          <p className="text-muted-foreground">
            {searchQuery
              ? "No tags match your search criteria"
              : "No tags available"}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 gap-y-6 ">
            {currentTags.map((tag) => {
              const colorClass = getTagColor(tag.tagName);
              return (
                <div
                  key={tag.id}
                  className="group relative border rounded-md p-3 hover:shadow-md transition-shadow duration-200 bg-white h-[120px] flex flex-col"
                >
                  <div className="flex items-start justify-between flex-1">
                    <div className="flex-1 overflow-hidden">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="flex items-center mb-2">
                              <TagIcon className="h-4 w-4 mr-2 text-muted-foreground flex-shrink-0" />
                              <Badge
                                className={`font-medium ${colorClass} text-xs`}
                              >
                                {tag.tagName || "Unnamed Tag"}
                              </Badge>
                            </div>
                          </TooltipTrigger>
                          {tag.description && (
                            <TooltipContent>
                              <p>{tag.description}</p>
                            </TooltipContent>
                          )}
                        </Tooltip>
                      </TooltipProvider>
                      {tag.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {tag.description}
                        </p>
                      )}
                    </div>
                    <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => {
                          setEditingTag(tag);
                          setIsEditDialogOpen(true);
                        }}
                      >
                        <Pencil className="h-4 w-4" />
                        <span className="sr-only">
                          Edit {tag.tagName || "tag"}
                        </span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-destructive"
                        onClick={() => {
                          setDeletingTagId(tag.id);
                          setIsDeleteDialogOpen(true);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">
                          Delete {tag.tagName || "tag"}
                        </span>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="mt-6">
              <PaginationComponent
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          )}
        </>
      )}

      {/* Add Tag Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Tag</DialogTitle>
            <DialogDescription>
              Create a new tag for categorizing API services
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="tagName" className="text-sm font-medium">
                Tag Name
              </label>
              <Input
                id="tagName"
                placeholder="Tag name"
                value={newTag.tagName}
                onChange={(e) =>
                  setNewTag({ ...newTag, tagName: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="description" className="text-sm font-medium">
                Description
              </label>
              <Textarea
                id="description"
                placeholder="Tag description (optional)"
                value={newTag.description}
                onChange={(e) =>
                  setNewTag({ ...newTag, description: e.target.value })
                }
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddTag}>
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Tag Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Tag</DialogTitle>
            <DialogDescription>Update the tag details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="edit-tagName" className="text-sm font-medium">
                Tag Name
              </label>
              <Input
                id="edit-tagName"
                placeholder="Tag name"
                value={editingTag?.tagName || ""}
                onChange={(e) =>
                  setEditingTag(
                    editingTag
                      ? { ...editingTag, tagName: e.target.value }
                      : null
                  )
                }
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="edit-description" className="text-sm font-medium">
                Description
              </label>
              <Textarea
                id="edit-description"
                placeholder="Tag description (optional)"
                value={editingTag?.description || ""}
                onChange={(e) =>
                  setEditingTag(
                    editingTag
                      ? { ...editingTag, description: e.target.value }
                      : null
                  )
                }
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsEditDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleUpdateTag}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Tag Confirmation */}
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              tag.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteTag}
              className="bg-destructive text-destructive-foreground"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

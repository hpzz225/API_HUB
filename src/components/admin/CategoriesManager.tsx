"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Save,
  X,
  Search,
  FolderIcon,
} from "lucide-react";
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
import { useToast } from "@/hooks/use-toast";
import { PaginationComponent } from "@/components/admin/AdminPagination";

// Update the interface to match the actual API response format
interface Category {
  id: string;
  name: string;
  description: string;
  updatedAt: string;
  createdAt: string;
  isDeleted: boolean;
}

// API response interface
interface ApiResponse {
  success: boolean;
  data: Category[];
  message: string;
  statusCode: number;
}

const ITEMS_PER_PAGE = 12;

export function CategoriesManager() {
  const { toast } = useToast();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: "", description: "" });
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deletingCategoryId, setDeletingCategoryId] = useState<string | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Load categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://apihub-official.duckdns.org/api/categories"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const responseData: ApiResponse = await response.json();

        // Check if the response has the expected structure
        if (responseData.success && Array.isArray(responseData.data)) {
          setCategories(responseData.data);
        } else {
          console.error("Unexpected API response format:", responseData);
          setError("Unexpected API response format");
          setCategories([]);
        }

        setLoading(false);
      } catch (err) {
        setError("Failed to load categories");
        console.error("Error fetching categories:", err);
        setCategories([]);
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Filtered categories based on search
  const filteredCategories = useMemo(() => {
    return Array.isArray(categories)
      ? categories.filter((category) => {
          if (!category || typeof category.name !== "string") return false;
          return (
            category.name
              .toLowerCase()
              .includes((searchQuery || "").toLowerCase()) ||
            (category.description &&
              category.description
                .toLowerCase()
                .includes((searchQuery || "").toLowerCase()))
          );
        })
      : [];
  }, [categories, searchQuery]);

  // Reset to first page when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Calculate total pages
  const totalPages = Math.ceil(filteredCategories.length / ITEMS_PER_PAGE);

  // Get current page items
  const currentCategories = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredCategories.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredCategories, currentPage]);

  // Add a new category
  const handleAddCategory = async () => {
    if (!newCategory.name.trim()) return;

    try {
      const response = await fetch(
        "https://apihub-official.duckdns.org/api/categories",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            Name: newCategory.name,
            Description: newCategory.description,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const responseData = await response.json();

      // Check if the response has the expected structure
      if (responseData.success && responseData.data) {
        setCategories([...categories, responseData.data]);
        toast({
          title: "Category created",
          description: `Category "${newCategory.name}" has been created successfully.`,
        });
      } else {
        // If the API returns the new category directly without wrapping it
        const newCategoryData = responseData.data || responseData;
        setCategories([...categories, newCategoryData]);
        toast({
          title: "Category created",
          description: `Category "${newCategory.name}" has been created successfully.`,
        });
      }

      setNewCategory({ name: "", description: "" });
      setIsAddDialogOpen(false);
    } catch (err) {
      setError("Failed to add category");
      console.error("Error adding category:", err);
      toast({
        title: "Error",
        description: "Failed to create category. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Update a category
  const handleUpdateCategory = async () => {
    if (
      !editingCategory ||
      !editingCategory.name ||
      !editingCategory.name.trim()
    )
      return;

    try {
      const response = await fetch(
        `https://apihub-official.duckdns.org/api/categories/${editingCategory.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            Name: editingCategory.name,
            Description: editingCategory.description,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setCategories(
        categories.map((category) =>
          category.id === editingCategory.id ? editingCategory : category
        )
      );
      setEditingCategory(null);
      setIsEditDialogOpen(false);
      toast({
        title: "Category updated",
        description: `Category "${editingCategory.name}" has been updated successfully.`,
      });
    } catch (err) {
      setError("Failed to update category");
      console.error("Error updating category:", err);
      toast({
        title: "Error",
        description: "Failed to update category. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Delete a category
  const handleDeleteCategory = async () => {
    if (!deletingCategoryId) return;

    try {
      const categoryToDelete = categories.find(
        (category) => category.id === deletingCategoryId
      );
      const response = await fetch(
        `https://apihub-official.duckdns.org/api/categories/${deletingCategoryId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setCategories(
        categories.filter((category) => category.id !== deletingCategoryId)
      );
      setDeletingCategoryId(null);
      setIsDeleteDialogOpen(false);
      toast({
        title: "Category deleted",
        description: categoryToDelete
          ? `Category "${categoryToDelete.name}" has been deleted.`
          : "Category has been deleted successfully.",
      });

      // If we delete the last item on the current page, go to the previous page
      if (currentCategories.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    } catch (err) {
      setError("Failed to delete category");
      console.error("Error deleting category:", err);
      toast({
        title: "Error",
        description: "Failed to delete category. Please try again.",
        variant: "destructive",
      });
    }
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
            placeholder="Search categories..."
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
          Add Category
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="flex flex-col items-center gap-2">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
            <p>Loading categories...</p>
          </div>
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="bg-muted/50 rounded-md p-8 text-center">
          <p className="text-muted-foreground">
            {searchQuery
              ? "No categories match your search criteria"
              : "No categories available"}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 gap-y-6 ">
            {currentCategories.map((category) => (
              <div
                key={category.id}
                className="group relative border rounded-md p-3 hover:shadow-md transition-shadow duration-200 bg-white h-[120px] flex flex-col"
              >
                <div className="flex items-start justify-between flex-1">
                  <div className="flex-1 overflow-hidden">
                    <div className="flex items-center mb-2">
                      <FolderIcon className="h-4 w-4 mr-2 text-muted-foreground flex-shrink-0" />
                      <h3 className="font-medium truncate text-sm">
                        {category.name}
                      </h3>
                    </div>
                    {category.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {category.description}
                      </p>
                    )}
                  </div>
                  <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => {
                        setEditingCategory(category);
                        setIsEditDialogOpen(true);
                      }}
                    >
                      <Pencil className="h-4 w-4" />
                      <span className="sr-only">Edit {category.name}</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive"
                      onClick={() => {
                        setDeletingCategoryId(category.id);
                        setIsDeleteDialogOpen(true);
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Delete {category.name}</span>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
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

      {/* Add Category Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Category</DialogTitle>
            <DialogDescription>
              Create a new category for organizing API services
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <Input
                id="name"
                placeholder="Category name"
                value={newCategory.name}
                onChange={(e) =>
                  setNewCategory({ ...newCategory, name: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="description" className="text-sm font-medium">
                Description
              </label>
              <Textarea
                id="description"
                placeholder="Category description"
                value={newCategory.description}
                onChange={(e) =>
                  setNewCategory({
                    ...newCategory,
                    description: e.target.value,
                  })
                }
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddCategory}>
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Category Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
            <DialogDescription>Update the category details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="edit-name" className="text-sm font-medium">
                Name
              </label>
              <Input
                id="edit-name"
                placeholder="Category name"
                value={editingCategory?.name || ""}
                onChange={(e) =>
                  setEditingCategory(
                    editingCategory
                      ? { ...editingCategory, name: e.target.value }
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
                placeholder="Category description"
                value={editingCategory?.description || ""}
                onChange={(e) =>
                  setEditingCategory(
                    editingCategory
                      ? { ...editingCategory, description: e.target.value }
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
            <Button onClick={handleUpdateCategory}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Category Confirmation */}
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              category.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteCategory}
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

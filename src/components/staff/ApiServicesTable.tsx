"use client";

import type React from "react";
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useCategory } from "@/hooks/use-category-staff";
import type { ApiSchemaType } from "@/validation/apiSchema";
import { Button } from "@/components/ui/button";
import { useStaffServices } from "@/hooks/use-staff-services";
import { ConfirmationDialog } from "./ConfirmationApiDialog";

interface ApiTableProps {
  apis: ApiSchemaType[];
  isLoading: boolean;
  onViewDetails: (api: ApiSchemaType) => void;
}

// Update the CategoryCell component to accept null values
const CategoryCell: React.FC<{ categoryId: string | undefined | null }> = ({
  categoryId,
}) => {
  const { category, isLoading, error } = useCategory(categoryId);

  if (isLoading) return <Skeleton className="h-6 w-[100px]" />;

  if (error) {
    // Check if it's an authentication error
    if (error.message.includes("Authentication")) {
      return <span className="text-destructive">Auth error</span>;
    }
    return <span className="text-destructive">Error loading</span>;
  }

  if (!category)
    return <span className="text-muted-foreground">Uncategorized</span>;

  return <span>{category.name}</span>;
};

export const ApiTable: React.FC<ApiTableProps> = ({
  apis,
  isLoading,
  onViewDetails,
}) => {
  // Add these states for the confirmation dialogs
  const [apiToAction, setApiToAction] = useState<ApiSchemaType | null>(null);
  const [isSuspendDialogOpen, setIsSuspendDialogOpen] = useState(false);
  const [isUnsuspendDialogOpen, setIsUnsuspendDialogOpen] = useState(false);

  // Get the suspend/unsuspend handlers from the hook
  const { handleSuspendApi, handleUnsuspendApi } = useStaffServices();

  // Function to handle suspend button click
  const handleSuspendClick = (e: React.MouseEvent, api: ApiSchemaType) => {
    e.stopPropagation(); // Prevent row click event
    setApiToAction(api);
    setIsSuspendDialogOpen(true);
  };

  // Function to handle unsuspend button click
  const handleUnsuspendClick = (e: React.MouseEvent, api: ApiSchemaType) => {
    e.stopPropagation(); // Prevent row click event
    setApiToAction(api);
    setIsUnsuspendDialogOpen(true);
  };

  // Function to confirm suspend action
  const confirmSuspend = async () => {
    if (apiToAction) {
      await handleSuspendApi(apiToAction.id);
      setIsSuspendDialogOpen(false);
    }
  };

  // Function to confirm unsuspend action
  const confirmUnsuspend = async () => {
    if (apiToAction) {
      await handleUnsuspendApi(apiToAction.id);
      setIsUnsuspendDialogOpen(false);
    }
  };

  // Function to get badge color based on API state
  const getStateBadge = (state: string) => {
    switch (state) {
      case "Draft":
        return <Badge variant="outline">Draft</Badge>;
      case "Submitted":
        return <Badge variant="secondary">Submitted</Badge>;
      case "UnderReviewed":
        return <Badge className="bg-yellow-500 text-white">UnderReview</Badge>;
      case "Published":
        return <Badge className="bg-green-500 text-white">Published</Badge>;
      case "Rejected":
        return <Badge variant="destructive">Rejected</Badge>;
      case "Suspended":
        return <Badge className="text-white">Suspended</Badge>;
      default:
        return <Badge variant="outline">{state}</Badge>;
    }
  };

  return (
    <div className="bg-white rounded-md">
      <Table className="border-collapse">
        <TableHeader>
          <TableRow>
            <TableHead className="border-b border-gray-200 border-x-0">
              Name
            </TableHead>
            <TableHead className="border-b border-gray-200 border-x-0">
              Category
            </TableHead>
            <TableHead className="border-b border-gray-200 border-x-0">
              Status
            </TableHead>
            <TableHead className="border-b border-gray-200 border-x-0">
              Submitted At
            </TableHead>
            <TableHead className="border-b border-gray-200 border-x-0">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            // Loading skeletons
            Array.from({ length: 5 }).map((_, index) => (
              <TableRow key={`loading-${index}`}>
                <TableCell className="border-b border-t border-gray-200 border-x-0">
                  <Skeleton className="h-6 w-[250px]" />
                </TableCell>
                <TableCell className="border-b border-t border-gray-200 border-x-0">
                  <Skeleton className="h-6 w-[100px]" />
                </TableCell>
                <TableCell className="border-b border-t border-gray-200 border-x-0">
                  <Skeleton className="h-6 w-[80px]" />
                </TableCell>
                <TableCell className="border-b border-t border-gray-200 border-x-0">
                  <Skeleton className="h-6 w-[100px]" />
                </TableCell>
                <TableCell className="border-b border-t border-gray-200 border-x-0">
                  <Skeleton className="h-6 w-[100px]" />
                </TableCell>
              </TableRow>
            ))
          ) : apis.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="text-center py-6 border-b border-t border-gray-200 border-x-0"
              >
                No APIs found. Try adjusting your filters.
              </TableCell>
            </TableRow>
          ) : (
            apis.map((api) => (
              <TableRow
                key={api.id}
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => onViewDetails(api)}
              >
                <TableCell className="font-medium border-b border-t border-gray-200 border-x-0">
                  {api.name}
                </TableCell>
                <TableCell className="border-b border-t border-gray-200 border-x-0">
                  <CategoryCell categoryId={api.category} />
                </TableCell>
                <TableCell className="border-b border-t border-gray-200 border-x-0">
                  {getStateBadge(api.state)}
                </TableCell>
                <TableCell className="border-b border-t border-gray-200 border-x-0">
                  {new Date(api.submittedAt).toLocaleDateString()}
                </TableCell>
                <TableCell
                  className="border-b border-t border-gray-200 border-x-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  {api.state === "Published" && (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={(e) => handleSuspendClick(e, api)}
                    >
                      Suspend
                    </Button>
                  )}
                  {api.state === "Suspended" && (
                    <Button
                      variant="default"
                      size="sm"
                      onClick={(e) => handleUnsuspendClick(e, api)}
                    >
                      Unsuspend
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* Confirmation Dialogs */}
      <ConfirmationDialog
        isOpen={isSuspendDialogOpen}
        onOpenChange={setIsSuspendDialogOpen}
        title="Suspend API"
        description={`Are you sure you want to suspend ${apiToAction?.name}? This will make the API unavailable to users.`}
        onConfirm={confirmSuspend}
        confirmText="Suspend"
      />

      <ConfirmationDialog
        isOpen={isUnsuspendDialogOpen}
        onOpenChange={setIsUnsuspendDialogOpen}
        title="Unsuspend API"
        description={`Are you sure you want to unsuspend ${apiToAction?.name}? This will make the API available to users again.`}
        onConfirm={confirmUnsuspend}
        confirmText="Unsuspend"
      />
    </div>
  );
};

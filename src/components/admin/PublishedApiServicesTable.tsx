"use client";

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

import type { ApiSchemaType } from "@/validation/apiSchema";
import { useCategory } from "@/hooks/use-category-staff";
import { AdminApiDetailsDialog } from "./AdminApiDetailsDialog";

// Component con cho CategoryCell - định nghĩa trong cùng file
const CategoryCell = ({
  categoryId,
}: {
  categoryId: string | null | undefined;
}) => {
  const { category, isLoading, error } = useCategory(categoryId);

  if (isLoading) return <Skeleton className="h-6 w-[100px]" />;

  if (error) {
    if (error.message.includes("Authentication")) {
      return <span className="text-destructive">Auth error</span>;
    }
    return <span className="text-destructive">Error loading</span>;
  }

  if (!categoryId || !category)
    return <span className="text-muted-foreground">Uncategorized</span>;

  return <span>{category.name}</span>;
};

interface PublishedApiServicesTableProps {
  apiServices: ApiSchemaType[];
  isLoading?: boolean;
}

export function PublishedApiServicesTable({
  apiServices,
  isLoading,
}: PublishedApiServicesTableProps) {
  const [selectedApiDetails, setSelectedApiDetails] =
    useState<ApiSchemaType | null>(null);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);

  const getStatusBadge = (state: string) => {
    switch (state.toLowerCase()) {
      case "approved":
        return <Badge className="bg-green-500">Approved</Badge>;
      case "rejected":
        return <Badge className="bg-red-500">Rejected</Badge>;
      case "pending":
        return <Badge className="bg-yellow-500">Pending Review</Badge>;
      default:
        return <Badge>{state}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const handleRowClick = (api: ApiSchemaType) => {
    setSelectedApiDetails(api);
    setIsDetailsDialogOpen(true);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-md p-8 text-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-8 w-32 bg-gray-200 rounded mb-4"></div>
          <div className="h-4 w-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (apiServices.length === 0) {
    return (
      <div className="bg-white rounded-md p-8 text-center">
        <p className="text-muted-foreground">No published APIs available</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-md">
        <Table className="border-collapse">
          <TableHeader>
            <TableRow>
              <TableHead className="border-b border-gray-200 border-x-0">
                API Name
              </TableHead>
              <TableHead className="border-b border-gray-200 border-x-0">
                Category
              </TableHead>
              <TableHead className="border-b border-gray-200 border-x-0">
                Published Date
              </TableHead>
              <TableHead className="border-b border-gray-200 border-x-0">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {apiServices.map((api) => (
              <TableRow
                key={api.id}
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => handleRowClick(api)}
              >
                <TableCell className="border-b border-t border-gray-200 border-x-0">
                  <div className="flex items-center gap-2">
                    {api.logoUrl && (
                      <img
                        src={
                          api.logoUrl || "/placeholder.svg?height=40&width=40"
                        }
                        alt={`${api.name} logo`}
                        className="w-6 h-6 rounded-full"
                      />
                    )}
                    <span className="font-medium">{api.name}</span>
                  </div>
                </TableCell>
                <TableCell className="border-b border-t border-gray-200 border-x-0">
                  <CategoryCell categoryId={api.category} />
                </TableCell>
                <TableCell className="border-b border-t border-gray-200 border-x-0">
                  {formatDate(api.submittedAt)}
                </TableCell>
                <TableCell className="border-b border-t border-gray-200 border-x-0">
                  {getStatusBadge(api.state)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AdminApiDetailsDialog
        api={selectedApiDetails}
        isOpen={isDetailsDialogOpen}
        onOpenChange={setIsDetailsDialogOpen}
      />
    </>
  );
}

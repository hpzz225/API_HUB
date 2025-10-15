"use client";

import type React from "react";
import { useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { ApiSchemaType } from "@/validation/apiSchema";
import { useCategory } from "@/hooks/use-category-staff";

import { DocumentViewer } from "../customs/document-viewer";
import { CodeViewer } from "../customs/code-viewer";

interface AdminApiDetailsDialogProps {
  api: ApiSchemaType | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AdminApiDetailsDialog: React.FC<AdminApiDetailsDialogProps> = ({
  api,
  isOpen,
  onOpenChange,
}) => {
  // Only get the category ID if api is not null
  const categoryId = useMemo(
    () => (api?.category ? api.category : null),
    [api]
  );

  // Call useCategory at the top level
  const { category, isLoading: isCategoryLoading } = useCategory(categoryId);

  if (!api) return null;

  const getCategoryDisplay = () => {
    if (!api.category) return "Not categorized";
    if (isCategoryLoading) return "Loading category...";
    return category?.name || `Category ${api.category}`;
  };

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
      case "Suspends":
        return <Badge variant="destructive">Suspended</Badge>;
      default:
        return <Badge variant="outline">{state}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {api.name} {getStateBadge(api.state)}
          </DialogTitle>
          <DialogDescription>
            Submitted: {formatDate(api.submittedAt)}
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-1 h-[60vh] pr-4 overflow-y-auto pb-4">
          <div className="space-y-6 max-w-2xl">
            {/* Basic Information */}
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Description</h3>
              <p className="text-sm text-muted-foreground">{api.description}</p>
            </div>

            <Separator />

            {/* Repository Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Repository Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">
                    GitHub Repository
                  </Label>
                  <p className="text-sm">{api.githubRepo || "Not specified"}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Branch</Label>
                  <p className="text-sm">{api.branch || "Not specified"}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Category</Label>
                  <p className="text-sm">{getCategoryDisplay()}</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Docker Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Docker Configuration</h3>
              {api.dockerCompose && (
                <div>
                  <CodeViewer code={api.dockerCompose} />
                </div>
              )}
            </div>

            <Separator />

            {/* Documentation */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Documentation</h3>
              <DocumentViewer
                content={
                  api.documentation
                    ? api.documentation
                    : "No documentation provided"
                }
              />
            </div>

            <Separator />

            {/* Previous Approval Notes */}
            {api.approvalNotes && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Review Notes</h3>
                <div className="border p-4 rounded-md bg-muted/50">
                  <pre className="whitespace-pre-wrap text-sm">
                    {api.approvalNotes}
                  </pre>
                </div>
              </div>
            )}

            {/* Staff Assignment Information */}
            {api.assignedStaff && (
              <>
                <Separator />
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    Assignment Information
                  </h3>
                  <div>
                    <Label className="text-sm font-medium">
                      Assigned Staff ID
                    </Label>
                    <p className="text-sm">{api.assignedStaff}</p>
                  </div>
                  {/* {api.assignedAt && (
                    <div>
                      <Label className="text-sm font-medium">
                        Assigned Date
                      </Label>
                      <p className="text-sm">{formatDate(api.assignedAt)}</p>
                    </div>
                  )} */}
                </div>
              </>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

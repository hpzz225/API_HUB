"use client";

import type React from "react";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { ApiSchemaType } from "@/validation/apiSchema";
import { useCategory } from "@/hooks/use-category-staff";
import { NodeTierDialog } from "./StaffTierDialog";
import { useToast } from "@/hooks/use-toast";
import { store } from "@/store/store";

import { DocumentViewer } from "../customs/document-viewer";
import { CodeViewer } from "../customs/code-viewer";

interface ApiDetailsDialogProps {
  api: ApiSchemaType | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onApprove: (note: string) => void;
  onReject: (note: string) => void;
}

export const ApiDetailsDialog: React.FC<ApiDetailsDialogProps> = ({
  api,
  isOpen,
  onOpenChange,
  onApprove,
  onReject,
}) => {
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isTestDialogOpen, setIsTestDialogOpen] = useState(false);
  const { toast } = useToast();
  const [hasExistingTestData, setHasExistingTestData] = useState(false);

  useEffect(() => {
    const checkExistingTestData = async () => {
      if (!api || !isOpen) return;

      try {
        // Get the authentication token
        const token = store.getState().auth.token;
        if (!token) {
          console.error("Authentication token not found");
          return;
        }

        // Fetch data from the API
        const response = await fetch(
          "https://apihub-official.duckdns.org/api/me/nodes",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          console.error(`API request failed with status ${response.status}`);
          return;
        }

        const data = await response.json();

        // Check if there's any node data at all (staff can only have one node)
        const hasData = Array.isArray(data.data) && data.data.length > 0;

        setHasExistingTestData(hasData);
      } catch (err) {
        console.error("Error checking for existing test data:", err);
      }
    };

    checkExistingTestData();
  }, [api, isOpen]);

  if (!api) return null;

  // Create a CategoryDisplay component to show category names
  const CategoryDisplay = ({
    categoryId,
  }: {
    categoryId: string | undefined | null;
  }) => {
    const { category, isLoading, error } = useCategory(categoryId);

    if (isLoading) return <span>Loading category...</span>;

    if (error) {
      // Check if it's an authentication error
      if (error.message.includes("Authentication")) {
        return <span className="text-destructive">Authentication error</span>;
      }
      return <span className="text-destructive">Error loading category</span>;
    }

    if (!category) return <span>Not categorized</span>;

    return <span>{category.name}</span>;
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

  const handleAction = async (action: "approve" | "reject") => {
    if (!note.trim()) {
      return; // Note is required
    }

    setIsSubmitting(true);
    try {
      if (action === "approve") {
        await onApprove(note);
      } else {
        await onReject(note);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const canReviewApi =
    api.state === "Submitted" || api.state === "UnderReviewed";

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const handleSelectTier = (
    _tierId: string,
    tierName: string,
    interval: string
  ) => {
    toast({
      title: "Tier Selected",
      description: `Selected ${tierName} (${interval}) for ${api.name}`,
    });
    setIsTestDialogOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col ">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {api.name} {getStateBadge(api.state)}
          </DialogTitle>
          <DialogDescription>
            Submitted: {formatDate(api.submittedAt)}
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-1 h-[50vh] pr-4 overflow-y-auto pb-4">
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
                  <p className="text-sm">
                    <CategoryDisplay categoryId={api.category} />
                  </p>
                </div>
                {/* <div>
                  <Label className="text-sm font-medium">Owner ID</Label>
                  <p className="text-sm">{api.ownerId}</p>
                </div> */}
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
                <h3 className="text-lg font-semibold">Previous Review Notes</h3>
                <div className="border p-4 rounded-md bg-muted/50">
                  <pre className="whitespace-pre-wrap text-sm">
                    {api.approvalNotes}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {canReviewApi && (
          <>
            <div className="space-y-2">
              <Label htmlFor="review-note" className="font-medium">
                Review Note <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="review-note"
                placeholder="Enter your review notes here..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="max-h-[100px]"
              />
              <p className="text-xs text-muted-foreground">
                Please provide detailed feedback about your decision.
              </p>
            </div>

            <DialogFooter className="mt-4">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              {api.state === "UnderReviewed" && !hasExistingTestData && (
                <Button
                  variant="secondary"
                  onClick={() => setIsTestDialogOpen(true)}
                >
                  Test API
                </Button>
              )}
              {api.state === "UnderReviewed" && hasExistingTestData && (
                <Button
                  variant="secondary"
                  disabled
                  title="Staff can only have one test node at a time"
                >
                  Test Limit Reached
                </Button>
              )}
              <Button
                variant="destructive"
                onClick={() => handleAction("reject")}
                disabled={!note.trim() || isSubmitting}
              >
                Reject
              </Button>
              <Button
                onClick={() => handleAction("approve")}
                disabled={!note.trim() || isSubmitting}
              >
                Approve
              </Button>
            </DialogFooter>
          </>
        )}
        {/* Test API Dialog */}
        <NodeTierDialog
          isOpen={isTestDialogOpen}
          onClose={() => setIsTestDialogOpen(false)}
          api={api}
          onSelectTier={handleSelectTier}
        />
      </DialogContent>
    </Dialog>
  );
};

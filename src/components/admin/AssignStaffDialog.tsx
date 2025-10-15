"use client";

import { useState, useEffect, useCallback, memo, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { UserSchemaType } from "@/validation/accountSchema";
import type { ApiSchemaType } from "@/validation/apiSchema";

// Memoized API list component to prevent re-renders
const ApiList = memo(
  ({ apis, selectedIds }: { apis: ApiSchemaType[]; selectedIds: string[] }) => {
    // Create a map for faster lookups instead of using find() in a loop
    const apiMap = new Map(apis.map((api) => [api.id, api]));

    return (
      <ul className="list-disc pl-5 mt-2">
        {selectedIds.map((id) => {
          const api = apiMap.get(id);
          return api ? <li key={id}>{api.name}</li> : null;
        })}
      </ul>
    );
  }
);

ApiList.displayName = "ApiList";

interface AssignStaffDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedApis: string[];
  singleApiToAssign: string | null;
  apiServices: ApiSchemaType[];
  staffMembers: UserSchemaType[];
  onAssign: (staffId: string) => void;
}

export function AssignStaffDialog({
  open,
  onOpenChange,
  selectedApis,
  singleApiToAssign,
  apiServices,
  staffMembers,
  onAssign,
}: AssignStaffDialogProps) {
  const [selectedStaff, setSelectedStaff] = useState<string | undefined>();

  // Reset selected staff when dialog opens or closes
  useEffect(() => {
    if (!open) {
      // Reset state when dialog is closed
      setSelectedStaff(undefined);
    }
  }, [open]);

  // Memoize the handler to prevent recreation on each render
  const handleAssignStaff = useCallback(() => {
    if (selectedStaff) {
      onAssign(selectedStaff);
    }
  }, [selectedStaff, onAssign]);

  // Find the single API outside of render for better performance
  const singleApi = useMemo(() => {
    if (!singleApiToAssign) return null;
    return apiServices.find((api) => api.id === singleApiToAssign);
  }, [apiServices, singleApiToAssign]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign API to Staff Member</DialogTitle>
          <DialogDescription>
            {singleApiToAssign
              ? `Select a staff member to review this API.`
              : `Assign ${selectedApis.length} selected API${
                  selectedApis.length > 1 ? "s" : ""
                } to a staff member for review.`}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <Select onValueChange={setSelectedStaff} value={selectedStaff}>
            <SelectTrigger>
              <SelectValue placeholder="Select a staff member" />
            </SelectTrigger>
            <SelectContent>
              {staffMembers.map((staff) => (
                <SelectItem key={staff.id} value={staff.id}>
                  {staff.username} - {staff.email}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {singleApi && (
            <div className="mt-4 p-3 border rounded-md">
              <p className="">Selected API:</p>
              <h4 className="font-semibold">{singleApi.name}</h4>
            </div>
          )}

          {!singleApiToAssign && selectedApis.length > 0 && (
            <div className="mt-4 p-3 border rounded-md max-h-40 overflow-y-auto">
              <p className="font-medium">Selected APIs:</p>
              <ApiList apis={apiServices} selectedIds={selectedApis} />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            type="button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleAssignStaff}
            disabled={!selectedStaff}
            type="button"
          >
            Assign
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

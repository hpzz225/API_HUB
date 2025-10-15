"use client";

import { useState, useEffect, useCallback, memo, useRef } from "react";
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

interface UserSchemaType {
  id: string;
  username: string;
  email: string;
  role: string;
}

interface SupportTicketType {
  id: string;
  subject: string;
  // Other properties as needed
}

interface AssignTicketDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedTickets: string[];
  singleTicketToAssign: string | null;
  tickets: SupportTicketType[];
  staffMembers: UserSchemaType[];
  onAssign: (staffId: string) => void;
}

// Memoized ticket list component to prevent re-renders
const TicketList = memo(
  ({
    tickets,
    selectedIds,
  }: {
    tickets: SupportTicketType[];
    selectedIds: string[];
  }) => {
    // Create a map for faster lookups instead of using find() in a loop
    const ticketMap = new Map(tickets.map((ticket) => [ticket.id, ticket]));

    return (
      <ul className="list-disc pl-5 mt-2">
        {selectedIds.map((id) => {
          const ticket = ticketMap.get(id);
          return ticket ? <li key={id}>{ticket.subject}</li> : null;
        })}
      </ul>
    );
  }
);

TicketList.displayName = "TicketList";

export function AssignTicketDialog({
  open,
  onOpenChange,
  selectedTickets,
  singleTicketToAssign,
  tickets,
  staffMembers,
  onAssign,
}: AssignTicketDialogProps) {
  const [selectedStaff, setSelectedStaff] = useState<string | undefined>();
  const previousOpenRef = useRef(open);
  const dialogContentRef = useRef<HTMLDivElement>(null);

  // Reset selected staff when dialog closes
  useEffect(() => {
    // Only reset when dialog transitions from open to closed
    if (previousOpenRef.current && !open) {
      setTimeout(() => {
        setSelectedStaff(undefined);
      }, 300); // Delay to ensure animation completes
    }
    previousOpenRef.current = open;
  }, [open]);

  // Memoize the handler to prevent recreation on each render
  const handleAssignStaff = useCallback(() => {
    if (selectedStaff) {
      onAssign(selectedStaff);
    }
  }, [selectedStaff, onAssign]);

  // Handle dialog close with cleanup
  const handleOpenChange = useCallback(
    (newOpen: boolean) => {
      if (!newOpen) {
        // First update the open state
        onOpenChange(newOpen);
      } else {
        // When opening, update state immediately
        onOpenChange(newOpen);
      }
    },
    [onOpenChange]
  );

  // Find the single ticket outside of render for better performance
  const singleTicket = useMemo(() => {
    if (!singleTicketToAssign) return null;
    return tickets.find((ticket) => ticket.id === singleTicketToAssign);
  }, [tickets, singleTicketToAssign]);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md" ref={dialogContentRef}>
        <DialogHeader>
          <DialogTitle>Assign Support Ticket to Staff Member</DialogTitle>
          <DialogDescription>
            {singleTicketToAssign
              ? `Select a staff member to handle this support ticket.`
              : `Assign ${selectedTickets.length} selected ticket${
                  selectedTickets.length > 1 ? "s" : ""
                } to a staff member.`}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <Select
            onValueChange={setSelectedStaff}
            value={selectedStaff}
            disabled={!open} // Prevent interactions when dialog is closing
          >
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

          {singleTicket && (
            <div className="mt-4 p-3 border rounded-md">
              <p className="">Selected Ticket:</p>
              <h4 className="font-semibold">{singleTicket.subject}</h4>
            </div>
          )}

          {!singleTicketToAssign && selectedTickets.length > 0 && (
            <div className="mt-4 p-3 border rounded-md max-h-40 overflow-y-auto">
              <p className="font-medium">Selected Tickets:</p>
              <TicketList tickets={tickets} selectedIds={selectedTickets} />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => handleOpenChange(false)}
            type="button"
            disabled={!open} // Prevent multiple clicks
          >
            Cancel
          </Button>
          <Button
            onClick={handleAssignStaff}
            disabled={!selectedStaff || !open}
            type="button"
          >
            Assign
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Add missing useMemo import
import { useMemo } from "react";

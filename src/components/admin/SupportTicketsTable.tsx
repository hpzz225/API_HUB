"use client";

import { memo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { UserCheck } from "lucide-react";

// Update the interface to match the actual data structure
interface SupportTicketType {
  id: string;
  clientId: string;
  staffId: string | null;
  providerIds: string[];
  relatedServiceIds: string[];
  subject: string;
  message: string;
  state: string;
  responseCount?: number;
  updatedAt: string;
  isDeleted?: boolean;
  createdAt: string;
}

interface SupportTicketsTableProps {
  tickets: SupportTicketType[];
  selectedTickets: string[];
  onSelectTicket: (ticketId: string) => void;
  onSelectAll: () => void;
  onAssignStaff: (ticketId?: string) => void;
  onTicketClick: (ticketId: string) => void;
  isLoading?: boolean;
  currentFilter: string;
}

// Memoize the table row to prevent unnecessary re-renders
const TableRowMemo = memo(
  ({
    ticket,
    isSelected,
    showCheckboxes,
    onSelectTicket,
    onAssignStaff,
    onTicketClick,
  }: {
    ticket: SupportTicketType;
    isSelected: boolean;
    showCheckboxes: boolean;
    onSelectTicket: (id: string) => void;
    onAssignStaff: (id?: string) => void;
    onTicketClick: (id: string) => void;
  }) => {
    const getStatusBadge = (state: string) => {
      switch (state.toLowerCase()) {
        case "resolved":
          return <Badge className="bg-green-500">Resolved</Badge>;
        case "escalated":
          return <Badge className="bg-purple-500">Escalated</Badge>;
        case "inprogress":
          return <Badge className="bg-blue-500">In Progress</Badge>;
        case "open":
          return <Badge className="bg-yellow-500">Open</Badge>;
        default:
          return <Badge>{state}</Badge>;
      }
    };

    const formatDate = (dateString: string) => {
      return new Date(dateString).toLocaleDateString();
    };

    return (
      <TableRow
        key={ticket.id}
        className={`${
          isSelected ? "bg-primary/5" : ""
        } cursor-pointer hover:bg-muted/50`}
        onClick={(e) => {
          // Prevent row click when clicking on checkbox or button
          if ((e.target as HTMLElement).closest('button, [role="checkbox"]')) {
            return;
          }
          onTicketClick(ticket.id);
        }}
      >
        {showCheckboxes && (
          <TableCell className="border-x-0">
            <Checkbox
              checked={isSelected}
              onCheckedChange={() => onSelectTicket(ticket.id)}
              aria-label={`Select ticket ${ticket.id}`}
            />
          </TableCell>
        )}
        <TableCell className="border-x-0">
          <div className="font-medium truncate w-full" title={ticket.subject}>
            {ticket.subject}
          </div>
        </TableCell>
        <TableCell className="border-x-0">
          {formatDate(ticket.createdAt)}
        </TableCell>
        <TableCell className="border-x-0">
          {formatDate(ticket.updatedAt)}
        </TableCell>
        <TableCell className="border-x-0">
          {getStatusBadge(ticket.state)}
        </TableCell>
        <TableCell className="border-x-0">
          <Badge variant="outline">{ticket.responseCount ?? 0}</Badge>
        </TableCell>
        <TableCell className="border-x-0">
          {ticket.state.toLowerCase() === "open" ? (
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation(); // Prevent row click
                onAssignStaff(ticket.id);
              }}
            >
              <UserCheck className="mr-2 h-4 w-4" />
              Assign
            </Button>
          ) : ticket.staffId ? (
            <Button
              variant="outline"
              size="sm"
              disabled
              className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-50 hover:text-blue-700"
            >
              <UserCheck className="mr-2 h-4 w-4" />
              Assigned
            </Button>
          ) : (
            <Button variant="outline" size="sm" disabled>
              <UserCheck className="mr-2 h-4 w-4" />
              Assign
            </Button>
          )}
        </TableCell>
      </TableRow>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.isSelected === nextProps.isSelected &&
      prevProps.ticket.state === nextProps.ticket.state &&
      prevProps.ticket.subject === nextProps.ticket.subject &&
      prevProps.ticket.responseCount === nextProps.ticket.responseCount &&
      prevProps.ticket.updatedAt === nextProps.ticket.updatedAt &&
      prevProps.showCheckboxes === nextProps.showCheckboxes
    );
  }
);

TableRowMemo.displayName = "TableRowMemo";

// Memoize the entire table component
export const SupportTicketsTable = memo(function SupportTicketsTable({
  tickets,
  selectedTickets,
  onSelectTicket,
  onSelectAll,
  onAssignStaff,
  onTicketClick,
  isLoading,
  currentFilter,
}: SupportTicketsTableProps) {
  const showCheckboxes = currentFilter === "open";

  if (isLoading) {
    return (
      <div className="bg-white rounded-md shadow p-8 text-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-8 w-32 bg-gray-200 rounded mb-4"></div>
          <div className="h-4 w-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (tickets.length === 0) {
    return (
      <div className="bg-white rounded-md shadow p-8 text-center">
        <p className="text-muted-foreground">No support tickets found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-md">
      <Table className="border-collapse table-fixed w-full">
        <TableHeader>
          <TableRow>
            {showCheckboxes && (
              <TableHead className="w-12 border-x-0">
                <Checkbox
                  checked={
                    selectedTickets.length === tickets.length &&
                    tickets.length > 0
                  }
                  onCheckedChange={onSelectAll}
                  aria-label="Select all"
                />
              </TableHead>
            )}
            <TableHead className="border-x-0 w-[30%]">Subject</TableHead>
            <TableHead className="border-x-0 w-[15%]">Created</TableHead>
            <TableHead className="border-x-0 w-[15%]">Updated</TableHead>
            <TableHead className="border-x-0 w-[12%]">Status</TableHead>
            <TableHead className="border-x-0 w-[10%]">Responses</TableHead>
            <TableHead className="border-x-0 w-[110px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tickets.map((ticket) => (
            <TableRowMemo
              key={ticket.id}
              ticket={ticket}
              isSelected={selectedTickets.includes(ticket.id)}
              showCheckboxes={showCheckboxes}
              onSelectTicket={onSelectTicket}
              onAssignStaff={onAssignStaff}
              onTicketClick={onTicketClick}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
});

SupportTicketsTable.displayName = "SupportTicketsTable";

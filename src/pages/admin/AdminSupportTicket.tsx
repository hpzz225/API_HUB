"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { UserCheck } from "lucide-react";
import { PaginationComponent } from "@/components/admin/AdminPagination";

import { SupportTicketsTable } from "@/components/admin/SupportTicketsTable";
import { AssignTicketDialog } from "@/components/admin/AssignTicketDialog";
import { SupportTicketsFilter } from "@/components/admin/SupportTicketsFilter";
import { useSupportTicketManagement } from "@/hooks/use-admin-support-tickets";
import { TicketDetailDialog } from "@/components/admin/TicketDetailDialog";

export default function AdminSupportTicket() {
  // Custom hook for API calls and data management
  const {
    tickets,
    staffMembers,
    allUsers,
    loading,
    error,
    assignStaffToTickets,
  } = useSupportTicketManagement();

  // Local state
  const [selectedTickets, setSelectedTickets] = useState<string[]>([]);
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);
  const [singleTicketToAssign, setSingleTicketToAssign] = useState<
    string | null
  >(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState<{
    field: string;
    direction: "asc" | "desc";
  }>({
    field: "createdAt",
    direction: "desc",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 8;

  // Add state for ticket detail dialog
  const [isTicketDetailOpen, setIsTicketDetailOpen] = useState(false);
  const [selectedTicketDetail, setSelectedTicketDetail] = useState<
    string | null
  >(null);

  // Memoize filtered tickets for better performance
  const filteredTickets = useMemo(() => {
    if (!tickets.length) return [];

    let result = [...tickets];

    // Apply status filter
    if (statusFilter !== "all") {
      result = result.filter(
        (ticket) => ticket.state.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (ticket) =>
          ticket.subject.toLowerCase().includes(query) ||
          ticket.message.toLowerCase().includes(query) ||
          ticket.id.toLowerCase().includes(query)
      );
    }

    // Apply sorting
    return result.sort((a, b) => {
      const fieldA = a[sortConfig.field as keyof typeof a] as string;
      const fieldB = b[sortConfig.field as keyof typeof b] as string;

      if (sortConfig.direction === "asc") {
        return fieldA.localeCompare(fieldB);
      } else {
        return fieldB.localeCompare(fieldA);
      }
    });
  }, [tickets, statusFilter, searchQuery, sortConfig]);

  // Paginate the filtered tickets
  const paginatedTickets = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredTickets.slice(startIndex, endIndex);
  }, [filteredTickets, currentPage]);

  // Clear selected tickets when filter changes to non-open state
  useEffect(() => {
    if (statusFilter !== "open") {
      setSelectedTickets([]);
    }
    setCurrentPage(1); // Reset to first page when filter changes
  }, [statusFilter, searchQuery]);

  const handleSelectTicket = useCallback((ticketId: string) => {
    setSelectedTickets((prev) =>
      prev.includes(ticketId)
        ? prev.filter((id) => id !== ticketId)
        : [...prev, ticketId]
    );
  }, []);

  const handleSelectAll = useCallback(() => {
    setSelectedTickets((prev) =>
      prev.length === filteredTickets.length
        ? []
        : filteredTickets.map((ticket) => ticket.id)
    );
  }, [filteredTickets]);

  const openAssignDialog = useCallback(
    (ticketId?: string) => {
      // If a specific ticket ID is provided, check if it's in "open" state
      if (ticketId) {
        const ticket = tickets.find((t) => t.id === ticketId);
        if (!ticket || ticket.state.toLowerCase() !== "open") {
          return; // Silently do nothing if ticket is not in open state
        }
        setSingleTicketToAssign(ticketId);
      } else {
        setSingleTicketToAssign(null);
      }

      // Set dialog open state after setting the ticket
      // Use a small timeout to ensure state updates don't conflict
      setTimeout(() => {
        setIsAssignDialogOpen(true);
      }, 0);
    },
    [tickets]
  );

  // Handle dialog open state changes
  const handleDialogOpenChange = useCallback((open: boolean) => {
    if (!open) {
      // First close the dialog
      setIsAssignDialogOpen(false);

      // Then clean up state after animation completes
      setTimeout(() => {
        setSingleTicketToAssign(null);
      }, 300);
    } else {
      setIsAssignDialogOpen(open);
    }
  }, []);

  const handleAssignStaff = useCallback(
    async (staffId: string) => {
      const ticketsToAssign = singleTicketToAssign
        ? [singleTicketToAssign]
        : selectedTickets;

      // Close dialog first
      setIsAssignDialogOpen(false);

      // Then clean up state after animation completes
      setTimeout(() => {
        if (!singleTicketToAssign) setSelectedTickets([]);
        setSingleTicketToAssign(null);
      }, 300);

      // Call the API through our custom hook
      await assignStaffToTickets(staffId, ticketsToAssign);
    },
    [singleTicketToAssign, selectedTickets, assignStaffToTickets]
  );

  const handleFilterChange = useCallback((status: string) => {
    setStatusFilter(status);
    setSelectedTickets([]);
  }, []);

  const handleSearchChange = useCallback(
    (query: string) => {
      setSearchQuery(query);
      if (statusFilter !== "open") {
        setSelectedTickets([]);
      }
    },
    [statusFilter]
  );

  const handleSortChange = useCallback(
    (field: string, direction: "asc" | "desc") => {
      setSortConfig({ field, direction });
    },
    []
  );

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    // Reset selected tickets when changing pages
    setSelectedTickets([]);
  }, []);

  // Add handler for ticket click
  const handleTicketClick = useCallback((ticketId: string) => {
    setSelectedTicketDetail(ticketId);
    setIsTicketDetailOpen(true);
  }, []);

  const isLoading = loading.tickets || loading.staff;

  return (
    <div className="pb-20">
      <h1 className="text-2xl font-bold mb-4">Support Ticket Management</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          Error: {error}
        </div>
      )}

      <SupportTicketsFilter
        onFilterChange={handleFilterChange}
        onSearchChange={handleSearchChange}
        onSortChange={handleSortChange}
        currentFilter={statusFilter}
        currentSort={sortConfig}
      />

      <div className="flex justify-end items-center mb-6 h-10">
        {selectedTickets.length > 0 && statusFilter === "open" && (
          <Button
            variant="outline"
            onClick={() => openAssignDialog()}
            disabled={loading.assignment}
          >
            <UserCheck className="h-4 w-4 mr-2" />
            Assign {selectedTickets.length} Ticket
            {selectedTickets.length > 1 ? "s" : ""} to Staff
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-screen">
          <div className="flex flex-col items-center gap-2">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
            <p>Loading tickets data...</p>
          </div>
        </div>
      ) : (
        <SupportTicketsTable
          tickets={paginatedTickets}
          selectedTickets={selectedTickets}
          onSelectTicket={handleSelectTicket}
          onSelectAll={handleSelectAll}
          onAssignStaff={openAssignDialog}
          onTicketClick={handleTicketClick}
          isLoading={isLoading}
          currentFilter={statusFilter}
        />
      )}

      {filteredTickets.length > 0 && (
        <PaginationComponent
          currentPage={currentPage}
          totalPages={Math.ceil(filteredTickets.length / ITEMS_PER_PAGE)}
          onPageChange={handlePageChange}
        />
      )}

      <AssignTicketDialog
        open={isAssignDialogOpen}
        onOpenChange={handleDialogOpenChange}
        selectedTickets={selectedTickets}
        singleTicketToAssign={singleTicketToAssign}
        tickets={tickets}
        staffMembers={staffMembers}
        onAssign={handleAssignStaff}
      />

      <TicketDetailDialog
        open={isTicketDetailOpen}
        onOpenChange={setIsTicketDetailOpen}
        ticket={tickets.find((t) => t.id === selectedTicketDetail) || null}
        staffMembers={staffMembers}
        allUsers={allUsers} // Pass allUsers to the dialog
      />
    </div>
  );
}

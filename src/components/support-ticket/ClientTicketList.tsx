"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Filter, Plus, Search, X } from "lucide-react";
import type { Ticket } from "@/validation/ticketSchema";
// Remove the DialogTrigger import
// import { DialogTrigger } from "@/components/ui/dialog"

interface ClientTicketListProps {
  tickets: Ticket[];
  allTicketsCount: number;
  selectedTicketId: string | null;
  searchQuery: string;
  statusFilters: string[];
  isConnected: boolean;
  isConnecting: boolean;
  loadingTickets: boolean;
  createDialogOpen: boolean;
  setCreateDialogOpen: (open: boolean) => void;
  onSelectTicket: (ticketId: string) => void;
  onSearchChange: (query: string) => void;
  onToggleStatusFilter: (status: string) => void;
  onClearFilters: () => void;
  onRefreshTickets: () => void;
  formatDate: (dateString: string) => string;
  getStatusColor: (status: string) => string;
}

export function ClientTicketList({
  tickets,
  allTicketsCount,
  selectedTicketId,
  searchQuery,
  statusFilters,
  isConnected,
  isConnecting,
  loadingTickets,
  //   createDialogOpen,
  setCreateDialogOpen,
  onSelectTicket,
  onSearchChange,
  onToggleStatusFilter,
  onClearFilters,
  onRefreshTickets,
  formatDate,
  getStatusColor,
}: ClientTicketListProps) {
  return (
    <div className="w-1/4 bg-white border-r border-gray-200 overflow-hidden flex flex-col mt-16">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold">Client Support Tickets</h2>
      </div>

      {/* Search and Filter */}
      <div className="p-2 border-b border-gray-200">
        <div className="relative mb-2">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search tickets..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-8 pr-8"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-2 top-2.5"
            >
              <X className="h-4 w-4 text-gray-400" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-1"
              >
                <Filter className="h-4 w-4" />
                Filter
                {statusFilters.length > 0 && (
                  <Badge className="ml-1 bg-blue-500 text-white">
                    {statusFilters.length}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={statusFilters.includes("open")}
                onCheckedChange={() => onToggleStatusFilter("open")}
              >
                Open
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={statusFilters.includes("in-progress")}
                onCheckedChange={() => onToggleStatusFilter("in-progress")}
              >
                In Progress
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={statusFilters.includes("escalated")}
                onCheckedChange={() => onToggleStatusFilter("escalated")}
              >
                Escalated
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={statusFilters.includes("resolved")}
                onCheckedChange={() => onToggleStatusFilter("resolved")}
              >
                Resolved
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {(searchQuery || statusFilters.length > 0) && (
            <Button variant="ghost" size="sm" onClick={onClearFilters}>
              Clear All
            </Button>
          )}
        </div>
      </div>

      <div className="p-2 flex space-x-2">
        <Button
          variant="outline"
          className="flex-1 justify-start"
          onClick={onRefreshTickets}
          disabled={loadingTickets}
        >
          {loadingTickets ? "Loading..." : "Refresh Tickets"}
        </Button>

        {/* Replace the DialogTrigger with a regular Button */}
        {/* <DialogTrigger asChild>
          <Button size="icon" onClick={() => setCreateDialogOpen(true)}>
            <Plus className="h-4 w-4" />
          </Button>
        </DialogTrigger> */}
        <Button size="icon" onClick={() => setCreateDialogOpen(true)}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-2 p-2">
          {tickets.length === 0 ? (
            <div className="text-center p-4 text-gray-500">
              {loadingTickets
                ? "Loading tickets..."
                : searchQuery || statusFilters.length > 0
                ? "No tickets match your search or filters"
                : "No tickets found"}
            </div>
          ) : (
            tickets.map((ticket) => (
              <Card
                key={ticket.id}
                className={`cursor-pointer hover:bg-gray-50 ${
                  selectedTicketId === ticket.id ? "ring-2 ring-blue-500" : ""
                }`}
                onClick={() => onSelectTicket(ticket.id)}
              >
                <CardHeader className="p-3 pb-1">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-sm font-medium line-clamp-1">
                      {ticket.subject}
                    </CardTitle>
                    <Badge className={`${getStatusColor(ticket.status)}`}>
                      {ticket.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-xs">
                    {formatDate(ticket.createdAt)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-3 pt-0">
                  <p className="text-xs text-gray-500 line-clamp-2">
                    {ticket.description}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </ScrollArea>

      <div className="p-2 border-t border-gray-200">
        <div className="text-xs text-gray-500 flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <div
              className={`w-2 h-2 rounded-full ${
                isConnected
                  ? "bg-green-500"
                  : isConnecting
                  ? "bg-yellow-500"
                  : "bg-red-500"
              }`}
            ></div>
            <span>
              {isConnected
                ? "Connected"
                : isConnecting
                ? "Connecting..."
                : "Disconnected"}
            </span>
          </div>
          <div>
            {tickets.length} of {allTicketsCount} tickets
          </div>
        </div>
      </div>
    </div>
  );
}

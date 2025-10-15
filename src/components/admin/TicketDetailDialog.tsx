"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { User, Calendar, MessageSquare, Hash, Server } from "lucide-react";
import { useMemo } from "react";

// Match the actual ticket data structure
interface TicketType {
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

interface UserSchemaType {
  id: string;
  username: string;
  email: string;
  role: string;
}

interface TicketDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  ticket: TicketType | null;
  staffMembers?: UserSchemaType[];
  allUsers?: any[]; // Add allUsers prop
}

export function TicketDetailDialog({
  open,
  onOpenChange,
  ticket,
  staffMembers = [],
  allUsers = [],
}: TicketDetailDialogProps) {
  // Find the assigned staff member if any
  const assignedStaff = useMemo(() => {
    if (!ticket?.staffId) return null;

    // First try to find in staffMembers (for backward compatibility)
    if (staffMembers.length) {
      const staff = staffMembers.find((staff) => staff.id === ticket.staffId);
      if (staff) return staff;
    }

    // If not found or no staffMembers, try to find in allUsers
    if (allUsers.length) {
      return allUsers.find((user) => user.id === ticket.staffId);
    }

    return null;
  }, [ticket?.staffId, staffMembers, allUsers]);

  // Find the client user
  const clientUser = useMemo(() => {
    if (!ticket?.clientId || !allUsers.length) return null;
    return allUsers.find((user) => user.id === ticket.clientId);
  }, [ticket?.clientId, allUsers]);

  // Find provider users
  const providerUsers = useMemo(() => {
    if (!ticket?.providerIds?.length || !allUsers.length) return [];
    return ticket.providerIds
      .map((providerId) => allUsers.find((user) => user.id === providerId))
      .filter(Boolean); // Remove undefined values
  }, [ticket?.providerIds, allUsers]);

  if (!ticket) return null;

  const getStatusBadge = (state: string) => {
    const stateLC = state.toLowerCase();

    switch (stateLC) {
      case "resolved":
        return (
          <Badge className="bg-green-500 text-white font-medium px-3 py-0.5">
            Resolved
          </Badge>
        );
      case "escalated":
        return (
          <Badge className="bg-purple-500 text-white font-medium px-3 py-0.5">
            Escalated
          </Badge>
        );
      case "inprogress":
        return (
          <Badge className="bg-blue-500 text-white font-medium px-3 py-0.5">
            In Progress
          </Badge>
        );
      case "open":
        return (
          <Badge className="bg-yellow-500 text-white font-medium px-3 py-0.5">
            Open
          </Badge>
        );
      default:
        return <Badge className="px-3 py-0.5 font-medium">{state}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px] max-h-[85vh] overflow-hidden flex flex-col p-0 gap-0 rounded-lg shadow-lg">
        <DialogHeader className="px-6 pt-5 pb-4 bg-white border-b">
          <DialogTitle className="text-lg flex items-center gap-2 font-medium">
            {ticket.subject}
            {getStatusBadge(ticket.state)}
          </DialogTitle>
          <div className="flex items-center justify-between mt-2 text-sm">
            <div className="flex items-center gap-1.5 text-slate-600">
              <Calendar className="h-3.5 w-3.5" />
              <span>{formatDate(ticket.createdAt)}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-100 px-2.5 py-0.5 rounded-full text-slate-600">
              <MessageSquare className="h-3.5 w-3.5" />
              <span>
                {ticket.responseCount || 0} Response
                {ticket.responseCount !== 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </DialogHeader>

        {/* Main content */}
        <div className="overflow-y-auto flex-1 bg-slate-50">
          {/* Client and Staff info */}
          <div className="p-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-md p-3 border border-slate-200 shadow-sm">
                <h3 className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" /> Client
                </h3>
                {clientUser ? (
                  <div className="flex flex-col">
                    <p className="text-sm font-medium truncate">
                      {clientUser.username}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {clientUser.email}
                    </p>
                  </div>
                ) : (
                  <p
                    className="font-mono text-xs bg-slate-50 p-1.5 rounded border border-slate-200 truncate"
                    title={ticket.clientId}
                  >
                    {ticket.clientId}
                  </p>
                )}
              </div>

              <div className="bg-white rounded-md p-3 border border-slate-200 shadow-sm">
                <h3 className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" /> Staff
                </h3>
                {ticket.staffId ? (
                  <div className="flex flex-col">
                    {assignedStaff ? (
                      <>
                        <p className="text-sm font-medium truncate">
                          {assignedStaff.username}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {assignedStaff.email}
                        </p>
                      </>
                    ) : (
                      <p
                        className="font-mono text-xs bg-slate-50 p-1.5 rounded border border-slate-200 truncate"
                        title={ticket.staffId}
                      >
                        {ticket.staffId}
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">Not assigned</p>
                )}
              </div>
            </div>
          </div>

          {/* Provider Information */}
          {ticket.providerIds && ticket.providerIds.length > 0 && (
            <div className="px-5 pb-5">
              <h3 className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1.5">
                <Server className="h-3.5 w-3.5" /> Providers
              </h3>
              <div className="bg-white rounded-md p-3 border border-slate-200 shadow-sm">
                {providerUsers.length > 0 ? (
                  <div className="space-y-2">
                    {providerUsers.map((provider, index) => (
                      <div key={index} className="flex flex-col">
                        <p className="text-sm font-medium truncate">
                          {provider.username}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {provider.email}
                        </p>
                        {index < providerUsers.length - 1 && (
                          <hr className="my-2 border-slate-100" />
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {ticket.providerIds.map((providerId, index) => (
                      <div key={index}>
                        <p
                          className="font-mono text-xs bg-slate-50 p-1.5 rounded border border-slate-200 truncate"
                          title={providerId}
                        >
                          {providerId}
                        </p>
                        {index < ticket.providerIds.length - 1 && (
                          <hr className="my-2 border-slate-100" />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Ticket Information */}
          <div className="px-5 pb-5">
            <div className="space-y-4">
              <div className="bg-white p-3 rounded-md border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <Hash className="h-3.5 w-3.5 text-slate-400" />
                    <h3 className="text-xs font-medium text-slate-500">ID:</h3>
                  </div>
                  <p
                    className="font-mono text-xs text-slate-600 bg-slate-50 px-2 py-1 rounded border border-slate-200 truncate flex-1"
                    title={ticket.id}
                  >
                    {ticket.id}
                  </p>
                </div>
              </div>

              <div className="bg-white p-3 rounded-md border border-slate-200 shadow-sm">
                <div className="flex items-center gap-1.5 mb-2">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  <h3 className="text-xs font-medium text-slate-500">Dates</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 p-1.5 rounded border border-slate-200">
                    <span className="text-xs text-slate-500 block mb-1">
                      Created
                    </span>
                    <p className="text-xs text-slate-600">
                      {formatDate(ticket.createdAt)}
                    </p>
                  </div>
                  <div className="bg-slate-50 p-1.5 rounded border border-slate-200">
                    <span className="text-xs text-slate-500 block mb-1">
                      Updated
                    </span>
                    <p className="text-xs text-slate-600">
                      {formatDate(ticket.updatedAt)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="flex justify-end items-center px-6 py-3 bg-white border-t">
          {/* Footer maintained without close button */}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

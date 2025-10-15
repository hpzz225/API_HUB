"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { CreateTicketRequest } from "@/validation/ticketSchema";

interface ClientTicketDialogsProps {
  createDialogOpen: boolean;
  closeTicketDialogOpen: boolean;
  newTicket: CreateTicketRequest;
  loadingAction: boolean;
  setCreateDialogOpen: (open: boolean) => void;
  setCloseTicketDialogOpen: (open: boolean) => void;
  setNewTicket: (ticket: CreateTicketRequest) => void;
  onCreateTicket: () => void;
  onCloseTicket: () => void;
}

export function ClientTicketDialogs({
  createDialogOpen,
  closeTicketDialogOpen,
  newTicket,
  loadingAction,
  setCreateDialogOpen,
  setCloseTicketDialogOpen,
  setNewTicket,
  onCreateTicket,
  onCloseTicket,
}: ClientTicketDialogsProps) {
  return (
    <>
      {/* Create Ticket Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Support Ticket</DialogTitle>
            <DialogDescription>
              Fill out the form below to create a new support ticket.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Input
                placeholder="Enter ticket subject"
                value={newTicket.header}
                onChange={(e) =>
                  setNewTicket({ ...newTicket, header: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea
                placeholder="Describe your issue..."
                value={newTicket.message}
                onChange={(e) =>
                  setNewTicket({ ...newTicket, message: e.target.value })
                }
                rows={5}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setCreateDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={onCreateTicket}
              disabled={
                loadingAction ||
                !newTicket.header.trim() ||
                !newTicket.message.trim()
              }
            >
              Create Ticket
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Close Ticket Dialog */}
      <Dialog
        open={closeTicketDialogOpen}
        onOpenChange={setCloseTicketDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Close Ticket</DialogTitle>
            <DialogDescription>
              Are you sure you want to close this ticket? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex space-x-2 justify-end">
            <Button
              variant="outline"
              onClick={() => setCloseTicketDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={onCloseTicket} disabled={loadingAction}>
              Yes, Close Ticket
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

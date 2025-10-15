/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useEffect, useState, useRef } from "react";
import { useSupportTickets } from "@/hooks/use-staff-tickets";
import { store } from "@/store/store";
import type {
  Ticket,
  SupportTicketSignalRResponseDTO,
} from "@/validation/ticketSchema";
import { TicketList } from "@/components/staff/TicketList";
import { TicketDetail } from "@/components/staff/TicketDetails";
import { ForwardDialog } from "@/components/staff/ForwardDialog";

export default function StaffSupportTickets() {
  const {
    services,
    providers,
    activeTicket,
    isConnected,
    isConnecting,
    getServices,
    getTicketsByStaff,
    getTicketById,
    addResponse,
    forwardToProvider,
    connectToTicket,
    registerForUpdates,
  } = useSupportTickets();

  // Lấy currentUserId từ store hoặc từ activeTicket
  // Ưu tiên lấy từ store nếu có, nếu không thì lấy từ activeTicket
  const authUser = store.getState().auth.user;
  const currentUserId = authUser?.userId || activeTicket?.staffId || "";

  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
  const [loadingTickets, setLoadingTickets] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [forwardDialogOpen, setForwardDialogOpen] = useState(false);

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilters, setStatusFilters] = useState<string[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<Ticket[]>([]);

  // Load tickets on mount
  useEffect(() => {
    const loadTickets = async () => {
      setLoadingTickets(true);
      try {
        await getServices();
        const staffTickets = await getTicketsByStaff();
        if (staffTickets) {
          // Sort tickets by the most recent message timestamp
          const sortedTickets = sortTicketsByLatestActivity(staffTickets);
          setTickets(sortedTickets);
          // Auto-select the first ticket if available
          if (sortedTickets.length > 0 && !selectedTicketId) {
            setSelectedTicketId(sortedTickets[0].id);
            connectToTicket(sortedTickets[0].id, sortedTickets[0]);
          }
        }
      } catch (err) {
        console.error("Error loading tickets:", err);
      } finally {
        setLoadingTickets(false);
      }
    };

    loadTickets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Apply search and filters whenever tickets, search query, or filters change
  useEffect(() => {
    let filtered = [...tickets];

    // Apply status filters if any are selected
    if (statusFilters.length > 0) {
      filtered = filtered.filter((ticket) =>
        statusFilters.includes(ticket.status)
      );
    }

    // Apply search query if it exists
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (ticket) =>
          ticket.subject.toLowerCase().includes(query) ||
          ticket.description.toLowerCase().includes(query) ||
          ticket.client.name.toLowerCase().includes(query) ||
          ticket.client.email.toLowerCase().includes(query) ||
          (ticket.messages &&
            ticket.messages.some((msg) =>
              msg.content.toLowerCase().includes(query)
            ))
      );
    }

    setFilteredTickets(filtered);
  }, [tickets, searchQuery, statusFilters]);

  // Register for real-time updates
  useEffect(() => {
    const handleUpdate = (message: SupportTicketSignalRResponseDTO) => {
      // If the message is for the active ticket, refresh it
      if (message.supportTicketId === selectedTicketId) {
        getTicketById(message.supportTicketId).then((updatedTicket) => {
          if (updatedTicket) {
            // Update the active ticket
            setTickets((prevTickets) => {
              const updatedTickets = prevTickets.map((ticket) =>
                ticket.id === updatedTicket.id ? updatedTicket : ticket
              );
              // Re-sort tickets after update
              return sortTicketsByLatestActivity(updatedTickets);
            });
          }
        });
      }
    };

    const unregister = registerForUpdates(handleUpdate);
    return () => {
      unregister();
    };
  }, [registerForUpdates, selectedTicketId, getTicketById]);

  // Scroll to bottom of messages when they update
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeTicket?.messages]);

  const handleSelectTicket = async (ticketId: string) => {
    if (ticketId === selectedTicketId) return;

    setSelectedTicketId(ticketId);
    const ticket = tickets.find((t) => t.id === ticketId);

    if (ticket) {
      await connectToTicket(ticketId, ticket);
    } else {
      const fetchedTicket = await getTicketById(ticketId);
      if (fetchedTicket) {
        setTickets((prevTickets) => {
          // Add the ticket if it doesn't exist
          if (!prevTickets.some((t) => t.id === fetchedTicket.id)) {
            return [...prevTickets, fetchedTicket];
          }
          return prevTickets;
        });
        await connectToTicket(ticketId, fetchedTicket);
      }
    }
  };

  // Update the handleSendMessage function to re-sort tickets after sending a message
  const handleSendMessage = async () => {
    if (!selectedTicketId || !newMessage.trim()) return;

    setLoadingAction(true);
    try {
      await addResponse(selectedTicketId, newMessage);
      setNewMessage("");

      // Refresh and resort the ticket list after sending a message
      const updatedTicket = await getTicketById(selectedTicketId);
      if (updatedTicket) {
        setTickets((prevTickets) => {
          const updatedTickets = prevTickets.map((ticket) =>
            ticket.id === updatedTicket.id ? updatedTicket : ticket
          );
          return sortTicketsByLatestActivity(updatedTickets);
        });
      }
    } catch (err) {
      console.error("Error sending message:", err);
      // Show error to user
      const errorMessage =
        err instanceof Error ? err.message : "Failed to send message";
      alert(`Error: ${errorMessage}`);

      // If the error is about connection, try to reconnect
      if (
        errorMessage.includes("connection") ||
        errorMessage.includes("disconnected")
      ) {
        try {
          // Try to reconnect to the ticket
          const ticket = tickets.find((t) => t.id === selectedTicketId);
          if (ticket) {
            await connectToTicket(selectedTicketId, ticket);
          }
        } catch (reconnectErr) {
          console.error("Error reconnecting:", reconnectErr);
        }
      }
    } finally {
      setLoadingAction(false);
    }
  };

  // Also update the handleForwardToProvider function to maintain sorting
  const handleForwardToProvider = async () => {
    if (!selectedTicketId || selectedProviders.length === 0) return;

    setLoadingAction(true);
    try {
      await forwardToProvider(selectedTicketId, selectedProviders);
      // Refresh the ticket
      const updatedTicket = await getTicketById(selectedTicketId);
      if (updatedTicket) {
        setTickets((prevTickets) => {
          const updatedTickets = prevTickets.map((ticket) =>
            ticket.id === updatedTicket.id ? updatedTicket : ticket
          );
          return sortTicketsByLatestActivity(updatedTickets);
        });
      }
      setSelectedProviders([]);
      setForwardDialogOpen(false);
    } catch (err) {
      console.error("Error forwarding ticket:", err);
    } finally {
      setLoadingAction(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "open":
        return "Clock";
      case "in-progress":
        return "MessageSquare";
      case "escalated":
        return "AlertCircle";
      case "resolved":
        return "CheckCircle";
      default:
        return "Clock";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-blue-100 text-blue-800";
      case "in-progress":
        return "bg-yellow-100 text-yellow-800";
      case "escalated":
        return "bg-red-100 text-red-800";
      case "resolved":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    }).format(date);
  };

  const sortTicketsByLatestActivity = (tickets: Ticket[]) => {
    return [...tickets].sort((a, b) => {
      // Get the latest message timestamp for each ticket
      const latestMessageA =
        a.messages && a.messages.length > 0
          ? Math.max(
              ...a.messages.map((msg) => new Date(msg.timestamp).getTime())
            )
          : new Date(a.updatedAt || a.createdAt).getTime();

      const latestMessageB =
        b.messages && b.messages.length > 0
          ? Math.max(
              ...b.messages.map((msg) => new Date(msg.timestamp).getTime())
            )
          : new Date(b.updatedAt || b.createdAt).getTime();

      // Sort in descending order (newest first)
      return latestMessageB - latestMessageA;
    });
  };

  const toggleStatusFilter = (status: string) => {
    setStatusFilters((prev) => {
      if (prev.includes(status)) {
        return prev.filter((s) => s !== status);
      } else {
        return [...prev, status];
      }
    });
  };

  const clearFilters = () => {
    setSearchQuery("");
    setStatusFilters([]);
  };

  // Group services by provider
  const servicesByProvider = services.reduce((acc, service) => {
    const providerId = service.ownerId || "unknown";

    // Skip services that are already related to this ticket
    if (activeTicket?.relatedServiceIds?.includes(service.id)) {
      return acc;
    }

    // Skip services from providers that are already part of this ticket
    if (activeTicket?.providerIds?.includes(service.ownerId || "")) {
      return acc;
    }

    if (!acc[providerId]) {
      const provider = providers.find((p) => p.id === providerId) || {
        id: providerId,
        name: `Provider ${providerId.substring(0, 6)}`,
      };
      acc[providerId] = {
        provider,
        services: [],
      };
    }
    acc[providerId].services.push(service);
    return acc;
  }, {} as Record<string, { provider: { id: string; name: string }; services: typeof services }>);

  // Filter out providers with no services (all their services might have been filtered)
  const filteredServicesByProvider = Object.entries(servicesByProvider)
    .filter(([_, { services }]) => services.length > 0)
    .reduce((acc, [key, value]) => {
      acc[key] = value;
      return acc;
    }, {} as Record<string, { provider: { id: string; name: string }; services: typeof services }>);

  const displayedTickets =
    filteredTickets.length > 0 || searchQuery || statusFilters.length > 0
      ? filteredTickets
      : tickets;

  return (
    <div className="flex h-full bg-gray-100 ">
      <TicketList
        tickets={displayedTickets}
        allTicketsCount={tickets.length}
        selectedTicketId={selectedTicketId}
        searchQuery={searchQuery}
        statusFilters={statusFilters}
        isConnected={isConnected}
        isConnecting={isConnecting}
        loadingTickets={loadingTickets}
        onSelectTicket={handleSelectTicket}
        onSearchChange={setSearchQuery}
        onToggleStatusFilter={toggleStatusFilter}
        onClearFilters={clearFilters}
        onRefreshTickets={() =>
          getTicketsByStaff().then((staffTickets) => {
            if (staffTickets) {
              const sortedTickets = sortTicketsByLatestActivity(staffTickets);
              setTickets(sortedTickets);
            }
          })
        }
        formatDate={formatDate}
        getStatusColor={getStatusColor}
      />

      <TicketDetail
        activeTicket={activeTicket}
        selectedTicketId={selectedTicketId}
        newMessage={newMessage}
        loadingAction={loadingAction}
        providers={providers}
        messagesEndRef={messagesEndRef}
        onNewMessageChange={setNewMessage}
        onSendMessage={handleSendMessage}
        onOpenForwardDialog={() => setForwardDialogOpen(true)}
        formatDate={formatDate}
        getStatusIcon={getStatusIcon}
        getStatusColor={getStatusColor}
        filteredServicesByProvider={filteredServicesByProvider}
        currentUserId={currentUserId} // Thêm dòng này
      />

      <ForwardDialog
        open={forwardDialogOpen}
        onOpenChange={setForwardDialogOpen}
        filteredServicesByProvider={filteredServicesByProvider}
        selectedProviders={selectedProviders}
        services={services}
        providers={providers}
        loadingAction={loadingAction}
        onSelectProvider={(serviceId, checked) => {
          if (checked) {
            setSelectedProviders((prev) => [...prev, serviceId]);
          } else {
            setSelectedProviders((prev) =>
              prev.filter((id) => id !== serviceId)
            );
          }
        }}
        onClearSelection={() => setSelectedProviders([])}
        onForward={handleForwardToProvider}
      />
    </div>
  );
}

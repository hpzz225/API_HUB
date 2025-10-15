/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useEffect, useState, useRef } from "react";
import { useProviderTickets } from "@/hooks/use-provider-tickets";
import { store } from "@/store/store";
import type {
  Ticket,
  SupportTicketSignalRResponseDTO,
} from "@/validation/ticketSchema";
import { ProviderTicketList } from "@/components/support-ticket/ProviderTicketList";
import { ProviderTicketDetail } from "@/components/support-ticket/ProviderTicketDetail";

export function ProviderTicketsPage() {
  const {
    activeTicket,
    isConnected,
    isConnecting,
    getServices,
    getProviderTickets,
    addResponse,
    getTicketById,
    connectToTicket,
    registerForUpdates,
  } = useProviderTickets();

  // Lấy currentUserId từ store hoặc từ activeTicket
  const authUser = store.getState().auth.user;
  // Đối với provider, chúng ta cần lấy providerId thay vì staffId
  const currentUserId = authUser?.userId || "";

  const [providerTickets, setProviderTickets] = useState<Ticket[]>([]);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [loadingTickets, setLoadingTickets] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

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
        const tickets = await getProviderTickets();
        if (tickets) {
          // Sort tickets by the most recent message timestamp
          const sortedTickets = sortTicketsByLatestActivity(tickets);
          setProviderTickets(sortedTickets);
          // Auto-select the first ticket if available and none selected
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
    let filtered = [...providerTickets];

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
          (ticket.messages &&
            ticket.messages.some((msg) =>
              msg.content.toLowerCase().includes(query)
            ))
      );
    }

    setFilteredTickets(filtered);
  }, [providerTickets, searchQuery, statusFilters]);

  // Register for real-time updates
  useEffect(() => {
    const handleUpdate = (message: SupportTicketSignalRResponseDTO) => {
      // If the message is for the active ticket, refresh it
      if (message.supportTicketId === selectedTicketId) {
        getTicketById(message.supportTicketId).then((updatedTicket) => {
          if (updatedTicket) {
            // Update the active ticket in the appropriate list
            setProviderTickets((prevTickets) => {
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
    const ticket = providerTickets.find((t) => t.id === ticketId);

    if (ticket) {
      await connectToTicket(ticketId, ticket);
    } else {
      const fetchedTicket = await getTicketById(ticketId);
      if (fetchedTicket) {
        setProviderTickets((prevTickets) => {
          if (!prevTickets.some((t) => t.id === fetchedTicket.id)) {
            return [...prevTickets, fetchedTicket];
          }
          return prevTickets;
        });
        await connectToTicket(ticketId, fetchedTicket);
      }
    }
  };

  const handleSendMessage = async () => {
    if (!selectedTicketId || !newMessage.trim()) return;

    setLoadingAction(true);
    try {
      await addResponse(selectedTicketId, newMessage);
      setNewMessage("");

      // Refresh and resort the ticket list after sending a message
      const updatedTicket = await getTicketById(selectedTicketId);
      if (updatedTicket) {
        setProviderTickets((prevTickets) => {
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
          const ticket = providerTickets.find((t) => t.id === selectedTicketId);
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

  const displayedTickets = filteredTickets;

  return (
    <div className="flex h-screen bg-gray-100 ">
      <ProviderTicketList
        tickets={displayedTickets}
        allTicketsCount={providerTickets.length}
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
          getProviderTickets().then((tickets) => {
            if (tickets) {
              const sortedTickets = sortTicketsByLatestActivity(tickets);
              setProviderTickets(sortedTickets);
            }
          })
        }
        formatDate={formatDate}
        getStatusColor={getStatusColor}
      />

      <ProviderTicketDetail
        activeTicket={activeTicket}
        selectedTicketId={selectedTicketId}
        newMessage={newMessage}
        loadingAction={loadingAction}
        messagesEndRef={messagesEndRef}
        onNewMessageChange={setNewMessage}
        onSendMessage={handleSendMessage}
        formatDate={formatDate}
        getStatusIcon={getStatusIcon}
        getStatusColor={getStatusColor}
        currentUserId={currentUserId} // Thêm dòng này
      />
    </div>
  );
}

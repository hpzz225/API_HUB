"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { store } from "@/store/store"
import { useSupportTicketSignalR } from "./use-support-ticket-signalr"
import type {
  ApiService,
  ApiTicket,
  Ticket,
  CreateTicketRequest,
  SupportTicketSignalRResponseDTO,
  ApiResponse,
  Message,
} from "@/validation/ticketSchema"

// Helper function to convert API ticket format to UI ticket format
const mapApiTicketToUiTicket = (apiTicket: ApiTicket, services: ApiService[] = []): Ticket => {
  const statusMap: Record<string, "open" | "in-progress" | "escalated" | "resolved"> = {
    Open: "open",
    InProgress: "in-progress",
    Escalated: "escalated",
    Resolved: "resolved",
  }

  const safeSubstring = (str: string | null | undefined, start: number, end: number): string =>
    str ? str.substring(start, end) : "Unknown"

  const ticketServices = services.filter((service) => apiTicket.relatedServiceIds?.includes(service.id))

  const messages: Message[] = [
    {
      id: `initial-${apiTicket.id}`,
      content: apiTicket.message || "No message",
      sender: {
        name: `Client ${safeSubstring(apiTicket.clientId, 0, 6)}`,
        role: "client",
      },
      timestamp: apiTicket.createdAt,
    },
    ...(apiTicket.supportTicketResponses?.map((response) => ({
      id: response.id || `resp-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      content: response.message || "No content",
      sender: (() => {
        if (response.responderId === apiTicket.staffId) return { name: "Support Staff", role: "staff" as const }
        if (response.responderId === apiTicket.clientId)
          return { name: `Client ${safeSubstring(apiTicket.clientId, 0, 6)}`, role: "client" as const }
        return { name: "Provider", role: "provider" as const }
      })(),
      timestamp: response.createdAt || new Date().toISOString(),
      responderId: response.responderId,
    })) || []),
  ]

  return {
    id: apiTicket.id,
    subject: apiTicket.subject || "No subject",
    description: apiTicket.message || "No description",
    status: statusMap[apiTicket.state] || "open",
    client: {
      name: `Client ${safeSubstring(apiTicket.clientId, 0, 6)}`,
      email: `client-${safeSubstring(apiTicket.clientId, 0, 6)}@example.com`,
    },
    createdAt: apiTicket.createdAt,
    updatedAt: apiTicket.updatedAt,
    messages,
    services: ticketServices.map((service) => ({
      id: service.id,
      name: service.name || `Service ${safeSubstring(service.id, 0, 6)}`,
    })),
    clientId: apiTicket.clientId || "",
    staffId: apiTicket.staffId || "",
    providerIds: apiTicket.providerIds || [],
    relatedServiceIds: apiTicket.relatedServiceIds || [],
  }
}

// Get authentication headers
const getHeaders = () => {
  const token = store.getState().auth.token
  if (!token) throw new Error("Authentication token not found. Please log in again.")

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  }
}

export function useClientTickets() {
  const [state, setState] = useState({
    isLoading: false,
    error: null as string | null,
    services: [] as ApiService[],
    activeTicketId: null as string | null,
    activeTicket: null as Ticket | null,
    connectionEstablished: false,
    allTickets: new Map<string, Ticket>(),
  })

  const connectionAttemptTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const signalR = useSupportTicketSignalR()
  const getTicketByIdRef = useRef<(ticketId: string) => Promise<Ticket | null>>()

  // Get list of services
  const getServices = async () => {
    try {
      const response = await fetch("https://apihub-official.duckdns.org/api/v1/odata/published-apis", {
        headers: getHeaders(),
      })

      if (!response.ok) throw new Error(`Error fetching services: ${response.status}`)

      const data = await response.json()
      const fetchedServices: ApiService[] = data.value || []

      setState((prev) => ({ ...prev, services: fetchedServices }))
      return fetchedServices
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred"
      setState((prev) => ({ ...prev, error: errorMessage }))
      return []
    }
  }

  // Connect to SignalR for a specific ticket
  const connectToTicket = useCallback(
    async (ticketId: string, ticket?: Ticket) => {
      try {
        if (connectionAttemptTimeoutRef.current) {
          clearTimeout(connectionAttemptTimeoutRef.current)
          connectionAttemptTimeoutRef.current = null
        }

        // If already connected to this ticket, do nothing
        if (state.activeTicketId === ticketId && signalR.isConnected) {
          setState((prev) => ({ ...prev, connectionEstablished: true }))
          return true
        }

        // If connected to a different ticket, disconnect first
        if (state.activeTicketId && state.activeTicketId !== ticketId && signalR.isConnected) {
          await signalR.closeConnection()
          setState((prev) => ({ ...prev, connectionEstablished: false }))
        }

        // Find ticket in cache if available
        if (!ticket && state.allTickets.has(ticketId)) {
          ticket = state.allTickets.get(ticketId)
        }

        // Connect to the new ticket
        const success = await signalR.initConnection(ticketId)

        if (success) {
          setState((prev) => ({
            ...prev,
            activeTicketId: ticketId,
            connectionEstablished: true,
            activeTicket: ticket || prev.activeTicket,
          }))
          return true
        } else {
          setState((prev) => ({ ...prev, connectionEstablished: false }))

          // Schedule retry after 5 seconds
          connectionAttemptTimeoutRef.current = setTimeout(() => {
            connectToTicket(ticketId, ticket)
          }, 5000)

          return false
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred"
        setState((prev) => ({ ...prev, error: errorMessage, connectionEstablished: false }))

        // Schedule retry after 5 seconds
        connectionAttemptTimeoutRef.current = setTimeout(() => {
          connectToTicket(ticketId, ticket)
        }, 5000)

        return false
      }
    },
    [state.activeTicketId, state.allTickets, signalR],
  )

  // Get client tickets
  const getClientTickets = async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))

    try {
      // First, get services if we don't have them
      if (state.services.length === 0) {
        await getServices()
      }

      const response = await fetch("https://apihub-official.duckdns.org/api/me/support-tickets", {
        headers: getHeaders(),
      })

      if (!response.ok) throw new Error(`Error fetching client tickets: ${response.status}`)

      const apiResponse: ApiResponse<ApiTicket[]> = await response.json()

      if (!apiResponse.success && !apiResponse.message.includes("successfully")) {
        throw new Error(`API Error: ${apiResponse.message}`)
      }

      // Convert API tickets to UI tickets
      const tickets = (apiResponse.data || []).map((ticket: ApiTicket) =>
        mapApiTicketToUiTicket(ticket, state.services),
      )

      // Save all tickets to cache
      const ticketMap = new Map<string, Ticket>(state.allTickets)
      tickets.forEach((ticket: Ticket) => {
        ticketMap.set(ticket.id, ticket)
      })

      setState((prev) => ({ ...prev, allTickets: ticketMap, isLoading: false }))
      return tickets
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred"
      setState((prev) => ({ ...prev, error: errorMessage, isLoading: false }))
      return null
    }
  }

  // Create new ticket as client
  const createTicket = async (ticketData: CreateTicketRequest) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))

    try {
      const response = await fetch("https://apihub-official.duckdns.org/api/support-tickets", {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(ticketData),
      })

      if (!response.ok) throw new Error(`Error creating ticket: ${response.status}`)

      const apiResponse = await response.json()
      if (!apiResponse.success) throw new Error(`API Error: ${apiResponse.message}`)

      setState((prev) => ({ ...prev, isLoading: false }))
      return apiResponse.data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred"
      setState((prev) => ({ ...prev, error: errorMessage, isLoading: false }))
      return null
    }
  }

  // Close ticket
  const closeTicket = async (ticketId: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))

    try {
      const response = await fetch(`https://apihub-official.duckdns.org/api/support-tickets/close-ticket?ticketId=${ticketId}`, {
        method: "POST",
        headers: getHeaders(),
      })

      if (!response.ok) throw new Error(`Error closing ticket: ${response.status}`)

      const apiResponse = await response.json()
      if (!apiResponse.success) throw new Error(`API Error: ${apiResponse.message}`)

      setState((prev) => ({ ...prev, isLoading: false }))
      return apiResponse.data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred"
      setState((prev) => ({ ...prev, error: errorMessage, isLoading: false }))
      return null
    }
  }

  // Get ticket by ID
  const getTicketById = useCallback(
    async (ticketId: string) => {
      setState((prev) => ({ ...prev, isLoading: true, error: null }))

      try {
        const response = await fetch(`https://apihub-official.duckdns.org/api/support-tickets/${ticketId}`, {
          headers: getHeaders(),
        })

        if (!response.ok) throw new Error(`Error fetching ticket: ${response.status}`)

        const apiResponse = await response.json()
        if (!apiResponse.success) throw new Error(`API Error: ${apiResponse.message}`)

        // Convert API ticket to UI ticket
        const ticket = mapApiTicketToUiTicket(apiResponse.data, state.services)

        // Update cache and active ticket
        const ticketMap = new Map(state.allTickets)
        ticketMap.set(ticket.id, ticket)

        setState((prev) => ({
          ...prev,
          activeTicket: ticket,
          allTickets: ticketMap,
          isLoading: false,
        }))

        return ticket
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred"
        setState((prev) => ({ ...prev, error: errorMessage, isLoading: false }))
        return null
      }
    },
    [state.services, state.allTickets],
  )

  // Update ref when getTicketById changes
  useEffect(() => {
    getTicketByIdRef.current = getTicketById
  }, [getTicketById])

  // Add response to ticket using SignalR
  const addResponse = useCallback(
    async (ticketId: string, message: string) => {
      setState((prev) => ({ ...prev, isLoading: true, error: null }))

      try {
        // Get ticket if we don't have it
        let ticket = state.activeTicket
        if (!ticket || ticket.id !== ticketId) {
          ticket = await getTicketById(ticketId)
          if (!ticket) throw new Error("Could not fetch ticket data")
        }

        // Ensure we are connected to the ticket
        if (!state.connectionEstablished || state.activeTicketId !== ticketId) {
          const connected = await connectToTicket(ticketId, ticket)
          if (!connected) throw new Error("Could not connect to ticket")
        }

        // Prepare message
        const signalRMessage: SupportTicketSignalRResponseDTO = {
          message,
          supportTicketId: ticketId,
          userId: ticket.clientId,
          role: "client",
        }

        // Send message via SignalR
        const response = await signalR.sendMessage(signalRMessage)
        setState((prev) => ({ ...prev, isLoading: false }))
        return response
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred"
        setState((prev) => ({ ...prev, error: errorMessage, isLoading: false }))
        throw err
      }
    },
    [state.activeTicket, state.activeTicketId, state.connectionEstablished, connectToTicket, getTicketById, signalR],
  )

  // Register for real-time updates
  const registerForUpdates = useCallback(
    (callback: (message: SupportTicketSignalRResponseDTO) => void) => {
      return signalR.onMessage(callback)
    },
    [signalR],
  )

  // Update connection state when signalR.isConnected changes
  useEffect(() => {
    setState((prev) => ({ ...prev, connectionEstablished: signalR.isConnected }))
  }, [signalR.isConnected])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (connectionAttemptTimeoutRef.current) {
        clearTimeout(connectionAttemptTimeoutRef.current)
      }
      if (signalR.isConnected) {
        signalR.closeConnection()
      }
    }
  }, [signalR])

  return {
    isLoading: state.isLoading,
    error: state.error,
    services: state.services,
    activeTicket: state.activeTicket,
    isConnected: state.connectionEstablished,
    isConnecting: signalR.isConnecting,
    getServices,
    getClientTickets,
    createTicket,
    closeTicket,
    addResponse,
    getTicketById,
    connectToTicket,
    registerForUpdates,
  }
}

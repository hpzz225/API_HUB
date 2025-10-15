"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { store } from "@/store/store"
import { useSupportTicketSignalR } from "./use-support-ticket-signalr"
import type {
  ApiService,
  ApiTicket,
  Message,
  Provider,
  Ticket,
  SupportTicketSignalRResponseDTO,
  ApiResponse,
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

export function useSupportTickets() {
  const [state, setState] = useState({
    isLoading: false,
    error: null as string | null,
    services: [] as ApiService[],
    providers: [] as Provider[],
    activeTicketId: null as string | null,
    activeTicket: null as Ticket | null,
    connectionEstablished: false,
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
      const uniqueProviders = new Map<string, Provider>()

      fetchedServices.forEach((service: ApiService) => {
        if (service.ownerId && !uniqueProviders.has(service.ownerId)) {
          uniqueProviders.set(service.ownerId, {
            id: service.ownerId,
            name: service.ownerName || `Provider ${service.ownerId.substring(0, 6)}`,
          })
        }
      })

      setState((prev) => ({
        ...prev,
        services: fetchedServices,
        providers: Array.from(uniqueProviders.values()),
      }))

      return {
        services: fetchedServices,
        providers: Array.from(uniqueProviders.values()),
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred"
      setState((prev) => ({ ...prev, error: errorMessage }))
      return null
    }
  }

  // Get staff tickets
  const getTicketsByStaff = async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))

    try {
      if (state.services.length === 0) await getServices()

      const response = await fetch("https://apihub-official.duckdns.org/api/support-tickets/by-staff", {
        headers: getHeaders(),
      })

      if (!response.ok) throw new Error(`Error fetching tickets: ${response.status}`)

      const apiResponse: ApiResponse<ApiTicket[]> = await response.json()
      if (!apiResponse.success && !apiResponse.message.includes("successfully")) {
        throw new Error(`API Error: ${apiResponse.message}`)
      }

      const tickets = apiResponse.data.map((ticket: ApiTicket) => mapApiTicketToUiTicket(ticket, state.services))

      setState((prev) => ({ ...prev, isLoading: false }))
      return tickets
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred"
      setState((prev) => ({ ...prev, error: errorMessage, isLoading: false }))
      return null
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

        // Connect to the new ticket
        const success = await signalR.initConnection(ticketId)

        if (success) {
          setState((prev) => ({
            ...prev,
            activeTicketId: ticketId,
            connectionEstablished: true,
            activeTicket: ticket || prev.activeTicket,
          }))

          if (!ticket && (!state.activeTicket || state.activeTicket.id !== ticketId)) {
            if (getTicketByIdRef.current) {
              const fetchedTicket = await getTicketByIdRef.current(ticketId)
              if (fetchedTicket) {
                setState((prev) => ({ ...prev, activeTicket: fetchedTicket }))
              }
            }
          }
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
    [state.activeTicketId, state.activeTicket, signalR],
  )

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

        const ticket = mapApiTicketToUiTicket(apiResponse.data, state.services)
        setState((prev) => ({ ...prev, activeTicket: ticket, isLoading: false }))
        return ticket
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred"
        setState((prev) => ({ ...prev, error: errorMessage, isLoading: false }))
        return null
      }
    },
    [state.services],
  )

  // Update ref when getTicketById changes
  useEffect(() => {
    getTicketByIdRef.current = getTicketById
  }, [getTicketById])

  // Add response to ticket using only SignalR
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

        // Prepare message with the structure expected by the backend
        const signalRMessage: SupportTicketSignalRResponseDTO = {
          message,
          supportTicketId: ticketId,
          userId: ticket.staffId,
          role: "staff", // Backend will override this based on user info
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

  // Forward ticket to provider
  // Sửa đổi hàm forwardToProvider
const forwardToProvider = async (ticketId: string, newApiIds: string[]) => {
  setState((prev) => ({ ...prev, isLoading: true, error: null }))

  try {
    // Bước 1: Lấy thông tin mới nhất của ticket
    const ticketResponse = await fetch(`https://apihub-official.duckdns.org/api/support-tickets/${ticketId}`, {
      headers: getHeaders(),
    })

    if (!ticketResponse.ok) throw new Error(`Error fetching ticket: ${ticketResponse.status}`)

    const ticketData = await ticketResponse.json()
    if (!ticketData.success) throw new Error(`API Error: ${ticketData.message}`)

    // Bước 2: Lấy danh sách API ID (dịch vụ) hiện tại
    // Sử dụng relatedServiceIds vì đó là trường chứa danh sách dịch vụ liên quan
    const currentApiIds = ticketData.data.relatedServiceIds || []
    
    // Bước 3: Kết hợp API ID hiện tại với API ID mới
    const combinedApiIds = [...currentApiIds]
    
    // Thêm các API ID mới nếu chưa có trong danh sách
    newApiIds.forEach(apiId => {
      if (!combinedApiIds.includes(apiId)) {
        combinedApiIds.push(apiId)
      }
    })
    
    // Bước 4: Gửi danh sách đã kết hợp đến API endpoint
    const forwardResponse = await fetch("https://apihub-official.duckdns.org/api/support-tickets/forward-provider", {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ ticketId, apiIds: combinedApiIds }),
    })

    if (!forwardResponse.ok) throw new Error(`Error forwarding ticket: ${forwardResponse.status}`)

    const forwardData = await forwardResponse.json()
    if (!forwardData.success) throw new Error(`API Error: ${forwardData.message}`)

    // Bước 5: Cập nhật state và lấy lại thông tin ticket
    setState((prev) => ({ ...prev, isLoading: false }))
    
    // Cập nhật lại thông tin ticket sau khi chuyển tiếp thành công
    await getTicketById(ticketId)
    
    return forwardData.data
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "An unknown error occurred"
    setState((prev) => ({ ...prev, error: errorMessage, isLoading: false }))
    return null
  }
}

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
    providers: state.providers,
    activeTicket: state.activeTicket,
    isConnected: state.connectionEstablished,
    isConnecting: signalR.isConnecting,
    getServices,
    getTicketsByStaff,
    getTicketById,
    addResponse,
    forwardToProvider,
    connectToTicket,
    registerForUpdates,
  }
}

/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { store } from '@/store/store';
import { useSupportTicketSignalR } from './use-support-ticket-signalr';
import type {
    ApiService,
    ApiTicket,
    Ticket,
    SupportTicketSignalRResponseDTO,
    Message,
} from '@/validation/ticketSchema';

// Helper function to convert API ticket format to UI ticket format
const mapApiTicketToUiTicket = (
    apiTicket: ApiTicket,
    services: ApiService[] = []
): Ticket => {
    const statusMap: Record<
        string,
        'open' | 'in-progress' | 'escalated' | 'resolved'
    > = {
        Open: 'open',
        InProgress: 'in-progress',
        Escalated: 'escalated',
        Resolved: 'resolved',
    };

    const safeSubstring = (
        str: string | null | undefined,
        start: number,
        end: number
    ): string => (str ? str.substring(start, end) : 'Unknown');

    const ticketServices = services.filter((service) =>
        apiTicket.relatedServiceIds?.includes(service.id)
    );

    const messages: Message[] = [
        {
            id: `initial-${apiTicket.id}`,
            content: apiTicket.message || 'No message',
            sender: {
                name: `Client ${safeSubstring(apiTicket.clientId, 0, 6)}`,
                role: 'client',
            },
            timestamp: apiTicket.createdAt,
        },
        ...(apiTicket.supportTicketResponses?.map((response) => ({
            id:
                response.id ||
                `resp-${Date.now()}-${Math.random()
                    .toString(36)
                    .substring(2, 9)}`,
            content: response.message || 'No content',
            sender: (() => {
                if (response.responderId === apiTicket.staffId)
                    return { name: 'Support Staff', role: 'staff' as const };
                if (response.responderId === apiTicket.clientId)
                    return {
                        name: `Client ${safeSubstring(
                            apiTicket.clientId,
                            0,
                            6
                        )}`,
                        role: 'client' as const,
                    };
                return { name: 'Provider', role: 'provider' as const };
            })(),
            timestamp: response.createdAt || new Date().toISOString(),
            responderId: response.responderId,
        })) || []),
    ];

    return {
        id: apiTicket.id,
        subject: apiTicket.subject || 'No subject',
        description: apiTicket.message || 'No description',
        status: statusMap[apiTicket.state] || 'open',
        client: {
            name: `Client ${safeSubstring(apiTicket.clientId, 0, 6)}`,
            email: `client-${safeSubstring(
                apiTicket.clientId,
                0,
                6
            )}@example.com`,
        },
        createdAt: apiTicket.createdAt,
        updatedAt: apiTicket.updatedAt,
        messages,
        services: ticketServices.map((service) => ({
            id: service.id,
            name: service.name || `Service ${safeSubstring(service.id, 0, 6)}`,
        })),
        clientId: apiTicket.clientId || '',
        staffId: apiTicket.staffId || '',
        providerIds: apiTicket.providerIds || [],
        relatedServiceIds: apiTicket.relatedServiceIds || [],
    };
};

// Get authentication headers
const getHeaders = () => {
    const token = store.getState().auth.token;
    if (!token)
        throw new Error('Authentication token not found. Please log in again.');

    return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
    };
};

export function useProviderTickets() {
    const [state, setState] = useState({
        isLoading: false,
        error: null as string | null,
        services: [] as ApiService[],
        activeTicketId: null as string | null,
        activeTicket: null as Ticket | null,
        connectionEstablished: false,
    });

    const connectionAttemptTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const signalR = useSupportTicketSignalR();
    const getTicketByIdRef =
        useRef<(ticketId: string) => Promise<Ticket | null>>();

    // Get list of services
    const getServices = async () => {
        try {
            const response = await fetch(
                'https://apihub-official.duckdns.org/api/v1/odata/published-apis',
                {
                    headers: getHeaders(),
                }
            );

            if (!response.ok)
                throw new Error(`Error fetching services: ${response.status}`);

            const data = await response.json();
            const fetchedServices: ApiService[] = data.value || [];

            setState((prev) => ({ ...prev, services: fetchedServices }));
            return fetchedServices;
        } catch (err) {
            const errorMessage =
                err instanceof Error
                    ? err.message
                    : 'An unknown error occurred';
            setState((prev) => ({ ...prev, error: errorMessage }));
            return [];
        }
    };

    // Connect to SignalR for a specific ticket
    const connectToTicket = useCallback(
        async (ticketId: string, ticket?: Ticket) => {
            try {
                if (connectionAttemptTimeoutRef.current) {
                    clearTimeout(connectionAttemptTimeoutRef.current);
                    connectionAttemptTimeoutRef.current = null;
                }

                // If already connected to this ticket, do nothing
                if (state.activeTicketId === ticketId && signalR.isConnected) {
                    setState((prev) => ({
                        ...prev,
                        connectionEstablished: true,
                    }));
                    return true;
                }

                // If connected to a different ticket, disconnect first
                if (
                    state.activeTicketId &&
                    state.activeTicketId !== ticketId &&
                    signalR.isConnected
                ) {
                    await signalR.closeConnection();
                    setState((prev) => ({
                        ...prev,
                        connectionEstablished: false,
                    }));
                }

                // Connect to the new ticket
                const success = await signalR.initConnection(ticketId);

                if (success) {
                    setState((prev) => ({
                        ...prev,
                        activeTicketId: ticketId,
                        connectionEstablished: true,
                        activeTicket: ticket || prev.activeTicket,
                    }));
                    return true;
                } else {
                    setState((prev) => ({
                        ...prev,
                        connectionEstablished: false,
                    }));

                    // Schedule retry after 5 seconds
                    connectionAttemptTimeoutRef.current = setTimeout(() => {
                        connectToTicket(ticketId, ticket);
                    }, 5000);

                    return false;
                }
            } catch (err) {
                const errorMessage =
                    err instanceof Error
                        ? err.message
                        : 'An unknown error occurred';
                setState((prev) => ({
                    ...prev,
                    error: errorMessage,
                    connectionEstablished: false,
                }));

                // Schedule retry after 5 seconds
                connectionAttemptTimeoutRef.current = setTimeout(() => {
                    connectToTicket(ticketId, ticket);
                }, 5000);

                return false;
            }
        },
        [state.activeTicketId, signalR]
    );

    // Get provider tickets
    const getProviderTickets = async () => {
        setState((prev) => ({ ...prev, isLoading: true, error: null }));

        try {
            // Ensure services are loaded
            if (state.services.length === 0) {
                await getServices();
            }

            const headers = getHeaders();

            // Get ticket list from OData endpoint
            const listResponse = await fetch(
                'https://apihub-official.duckdns.org/api/v1/odata/provider-support-tickets',
                { headers }
            );
            if (!listResponse.ok)
                throw new Error(
                    `Error fetching provider tickets: ${listResponse.status}`
                );

            const listData = await listResponse.json();
            const ticketSummaries =
                listData.value ||
                listData.data ||
                (Array.isArray(listData) ? listData : []);

            // Fetch detailed ticket data for each ticket
            const detailedTickets = await Promise.all(
                ticketSummaries.map(async (summary: ApiTicket) => {
                    try {
                        const detailResponse = await fetch(
                            `https://apihub-official.duckdns.org/api/support-tickets/${summary.id}`,
                            { headers }
                        );
                        if (!detailResponse.ok) return summary; // fallback to summary

                        const detailData = await detailResponse.json();
                        return detailData.data || detailData;
                    } catch (err) {
                        return summary; // fallback to summary
                    }
                })
            );

            // Map to UI tickets
            const tickets = detailedTickets.map((ticket: ApiTicket) => {
                try {
                    return mapApiTicketToUiTicket(ticket, state.services);
                } catch (err) {
                    // Fallback for malformed tickets
                    return {
                        id: ticket.id || `unknown-${Date.now()}`,
                        subject: ticket.subject || 'Unknown subject',
                        description: ticket.message || 'No description',
                        status: 'open' as const,
                        client: {
                            name: 'Unknown client',
                            email: 'unknown@example.com',
                        },
                        createdAt: ticket.createdAt || new Date().toISOString(),
                        updatedAt: ticket.updatedAt || new Date().toISOString(),
                        messages: [],
                        services: [],
                        clientId: '',
                        staffId: '',
                        providerIds: [],
                        relatedServiceIds: [],
                    } as Ticket;
                }
            });

            setState((prev) => ({ ...prev, isLoading: false }));
            return tickets;
        } catch (err) {
            const errorMessage =
                err instanceof Error
                    ? err.message
                    : 'An unknown error occurred';
            setState((prev) => ({
                ...prev,
                error: errorMessage,
                isLoading: false,
            }));
            return [];
        }
    };

    // Get ticket by ID
    const getTicketById = useCallback(
        async (ticketId: string) => {
            setState((prev) => ({ ...prev, isLoading: true, error: null }));

            try {
                const response = await fetch(
                    `https://apihub-official.duckdns.org/api/support-tickets/${ticketId}`,
                    {
                        headers: getHeaders(),
                    }
                );

                if (!response.ok)
                    throw new Error(
                        `Error fetching ticket: ${response.status}`
                    );

                const apiResponse = await response.json();
                if (!apiResponse.success)
                    throw new Error(`API Error: ${apiResponse.message}`);

                // Convert API ticket to UI ticket
                const ticket = mapApiTicketToUiTicket(
                    apiResponse.data,
                    state.services
                );
                setState((prev) => ({
                    ...prev,
                    activeTicket: ticket,
                    isLoading: false,
                }));
                return ticket;
            } catch (err) {
                const errorMessage =
                    err instanceof Error
                        ? err.message
                        : 'An unknown error occurred';
                setState((prev) => ({
                    ...prev,
                    error: errorMessage,
                    isLoading: false,
                }));
                return null;
            }
        },
        [state.services]
    );

    // Update ref when getTicketById changes
    useEffect(() => {
        getTicketByIdRef.current = getTicketById;
    }, [getTicketById]);

    // Add response to ticket using SignalR
    const addResponse = useCallback(
        async (ticketId: string, message: string) => {
            setState((prev) => ({ ...prev, isLoading: true, error: null }));

            try {
                // Get ticket if we don't have it
                let ticket = state.activeTicket;
                if (!ticket || ticket.id !== ticketId) {
                    ticket = await getTicketById(ticketId);
                    if (!ticket) throw new Error('Could not fetch ticket data');
                }

                // Ensure we are connected to the ticket
                if (
                    !state.connectionEstablished ||
                    state.activeTicketId !== ticketId
                ) {
                    const connected = await connectToTicket(ticketId, ticket);
                    if (!connected)
                        throw new Error('Could not connect to ticket');
                }

                // Prepare message
                const signalRMessage: SupportTicketSignalRResponseDTO = {
                    message,
                    supportTicketId: ticketId,
                    userId: ticket.providerIds[0],
                    role: 'provider',
                };

                // Send message via SignalR
                const response = await signalR.sendMessage(signalRMessage);
                setState((prev) => ({ ...prev, isLoading: false }));
                return response;
            } catch (err) {
                const errorMessage =
                    err instanceof Error
                        ? err.message
                        : 'An unknown error occurred';
                setState((prev) => ({
                    ...prev,
                    error: errorMessage,
                    isLoading: false,
                }));
                throw err;
            }
        },
        [
            state.activeTicket,
            state.activeTicketId,
            state.connectionEstablished,
            connectToTicket,
            getTicketById,
            signalR,
        ]
    );

    // Register for real-time updates
    const registerForUpdates = useCallback(
        (callback: (message: SupportTicketSignalRResponseDTO) => void) => {
            return signalR.onMessage(callback);
        },
        [signalR]
    );

    // Update connection state when signalR.isConnected changes
    useEffect(() => {
        setState((prev) => ({
            ...prev,
            connectionEstablished: signalR.isConnected,
        }));
    }, [signalR.isConnected]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (connectionAttemptTimeoutRef.current) {
                clearTimeout(connectionAttemptTimeoutRef.current);
            }
            if (signalR.isConnected) {
                signalR.closeConnection();
            }
        };
    }, [signalR]);

    return {
        isLoading: state.isLoading,
        error: state.error,
        services: state.services,
        activeTicket: state.activeTicket,
        isConnected: state.connectionEstablished,
        isConnecting: signalR.isConnecting,
        getServices,
        getProviderTickets,
        addResponse,
        getTicketById,
        connectToTicket,
        registerForUpdates,
    };
}

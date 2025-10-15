/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import * as signalR from '@microsoft/signalr';
import { store } from '@/store/store';
import type { SupportTicketSignalRResponseDTO } from '@/validation/ticketSchema';

// Helper function to get authentication token
const getAuthToken = () => {
    const token = store.getState().auth.token;
    if (!token) {
        throw new Error('Authentication token not found. Please log in again.');
    }
    return token;
};

// Function to get userId from JWT token
const getUserIdFromToken = () => {
    try {
        const token = getAuthToken();
        const base64Url = token.split('.')[1];
        if (!base64Url) {
            return null;
        }

        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map(
                    (c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
                )
                .join('')
        );

        const payload = JSON.parse(jsonPayload);

        // Check common fields in JWT payload
        const userId =
            payload.nameid || payload.sub || payload.id || payload.userId;

        if (userId) {
            return userId;
        }

        return null;
    } catch (err) {
        return null;
    }
};

export function useSupportTicketSignalR() {
    const [isConnected, setIsConnected] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isConnecting, setIsConnecting] = useState(false);
    const connectionRef = useRef<signalR.HubConnection | null>(null);
    const messageCallbacksRef = useRef<
        ((message: SupportTicketSignalRResponseDTO) => void)[]
    >([]);
    const connectionAttemptsRef = useRef(0);
    const activeTicketIdRef = useRef<string | null>(null);
    const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const heartbeatIntervalRef = useRef<NodeJS.Timeout | null>(null);

    // Update initConnection with correct URL and connection configuration
    const initConnection = useCallback(
        async (ticketId: string) => {
            // Validate ticket ID
            if (!ticketId) {
                const errorMsg = 'Cannot connect: Invalid ticket ID';
                setError(errorMsg);
                return false;
            }

            // If already connected to this ticket, return true
            if (
                isConnected &&
                connectionRef.current &&
                connectionRef.current.state ===
                    signalR.HubConnectionState.Connected &&
                activeTicketIdRef.current === ticketId
            ) {
                console.log(
                    'Already connected to this ticket, reusing connection'
                );
                return true;
            }

            // Save current ticket ID
            activeTicketIdRef.current = ticketId;

            // If already connecting, wait for connection to be established
            if (isConnecting) {
                return new Promise<boolean>((resolve) => {
                    const checkInterval = setInterval(() => {
                        if (!isConnecting) {
                            clearInterval(checkInterval);
                            resolve(isConnected);
                        }
                    }, 500);
                });
            }

            setIsConnecting(true);
            setError(null);
            connectionAttemptsRef.current += 1;

            try {
                // Close current connection if it exists and we're connecting to a different ticket
                if (
                    connectionRef.current &&
                    (connectionRef.current.state ===
                        signalR.HubConnectionState.Connected ||
                        connectionRef.current.state ===
                            signalR.HubConnectionState.Connecting) &&
                    activeTicketIdRef.current !== ticketId
                ) {
                    console.log(
                        'Closing previous connection before creating new one'
                    );
                    try {
                        // Clear heartbeat if exists
                        if (heartbeatIntervalRef.current) {
                            clearInterval(heartbeatIntervalRef.current);
                            heartbeatIntervalRef.current = null;
                        }

                        await connectionRef.current.stop();
                        connectionRef.current = null;
                        setIsConnected(false);
                    } catch (err) {
                        console.log(
                            'Error when closing current connection:',
                            err
                        );
                    }
                }

                // Clear any existing reconnect timeout
                if (reconnectTimeoutRef.current) {
                    clearTimeout(reconnectTimeoutRef.current);
                    reconnectTimeoutRef.current = null;
                }

                // Get authentication token
                let token;
                try {
                    token = getAuthToken();
                } catch (err) {
                    const errorMsg = 'Could not get authentication token';
                    setError(errorMsg);
                    setIsConnecting(false);
                    return false;
                }

                // Set token directly in URL as in working version
                const hubUrl = `https://apihub-official.duckdns.org/support-ticket?access_token=${token}&ticket_id=${ticketId}`;

                // Use configuration as in working version
                const connection = new signalR.HubConnectionBuilder()
                    .withUrl(hubUrl, {
                        skipNegotiation: true,
                        transport: signalR.HttpTransportType.WebSockets,
                        logMessageContent: true,
                    })
                    .withAutomaticReconnect([0, 2000, 5000, 10000, 30000])
                    .configureLogging(signalR.LogLevel.Debug)
                    .build();

                // Set up connection event handlers
                connection.onreconnecting((error) => {
                    console.log('Connection reconnecting:', error);
                    setIsConnected(false);
                });

                connection.onreconnected((connectionId) => {
                    console.log(
                        'Connection reconnected with ID:',
                        connectionId
                    );
                    setIsConnected(true);
                });

                connection.onclose((error) => {
                    console.log('Connection closed:', error);
                    setIsConnected(false);

                    // Try reconnecting after a delay if not intentionally closed
                    if (activeTicketIdRef.current) {
                        reconnectTimeoutRef.current = setTimeout(() => {
                            console.log(
                                'Attempting reconnection after connection close'
                            );
                            initConnection(activeTicketIdRef.current!);
                        }, 5000);
                    }
                });

                // Set up message handlers for both methods
                connection.on(
                    'ReceiveSupportTicketResponse',
                    (message: SupportTicketSignalRResponseDTO) => {
                        console.log(
                            'Received message via ReceiveSupportTicketResponse:',
                            message
                        );
                        // Notify all registered callbacks
                        messageCallbacksRef.current.forEach((callback) =>
                            callback(message)
                        );
                    }
                );

                // Add handler for SendingSupportTicketResponse
                connection.on(
                    'SendingSupportTicketResponse',
                    (message: SupportTicketSignalRResponseDTO) => {
                        console.log(
                            'Received message via SendingSupportTicketResponse:',
                            message
                        );
                        // Notify all registered callbacks
                        messageCallbacksRef.current.forEach((callback) =>
                            callback(message)
                        );
                    }
                );

                // Start connection with timeout
                // Create a promise that will reject after 15 seconds
                const connectionTimeout = new Promise<never>((_, reject) => {
                    setTimeout(
                        () =>
                            reject(
                                new Error(
                                    'SignalR connection timed out after 15 seconds'
                                )
                            ),
                        15000
                    );
                });

                // Race between connection and timeout
                await Promise.race([connection.start(), connectionTimeout]);
                console.log('Connection established successfully');

                // Set up heartbeat to keep connection alive
                heartbeatIntervalRef.current = setInterval(() => {
                    if (
                        connection &&
                        connection.state ===
                            signalR.HubConnectionState.Connected
                    ) {
                        console.log('Connection heartbeat: active');
                        // You could implement a server-side ping/heartbeat method if available
                        // connection.invoke("Heartbeat").catch(err => {
                        //   console.log("Heartbeat error:", err)
                        // })
                    } else {
                        console.log(
                            'Connection heartbeat: not connected, state:',
                            connection.state
                        );
                    }
                }, 30000); // Check every 30 seconds

                connectionRef.current = connection;
                setIsConnected(true);
                setIsConnecting(false);
                connectionAttemptsRef.current = 0;
                return true;
            } catch (err) {
                const errorMessage =
                    err instanceof Error
                        ? err.message
                        : 'An unknown error occurred';
                console.error('Connection error:', errorMessage);
                setError(errorMessage);
                setIsConnecting(false);

                // If we've tried less than 3 times, retry after a delay
                if (connectionAttemptsRef.current < 3) {
                    console.log(
                        `Retry attempt ${connectionAttemptsRef.current} after delay`
                    );
                    return new Promise<boolean>((resolve) => {
                        reconnectTimeoutRef.current = setTimeout(() => {
                            resolve(initConnection(ticketId));
                        }, 2000);
                    });
                }

                return false;
            }
        },
        [isConnected, isConnecting]
    );

    // Close connection - only use when absolutely necessary
    const closeConnection = useCallback(async (force = false) => {
        // Don't close active connections unless forced or component unmounting
        if (!force && activeTicketIdRef.current) {
            console.log("Keeping connection open as it's still active");
            return;
        }

        // Clear heartbeat interval if exists
        if (heartbeatIntervalRef.current) {
            clearInterval(heartbeatIntervalRef.current);
            heartbeatIntervalRef.current = null;
        }

        // Clear any reconnect timeout
        if (reconnectTimeoutRef.current) {
            clearTimeout(reconnectTimeoutRef.current);
            reconnectTimeoutRef.current = null;
        }

        if (connectionRef.current) {
            try {
                console.log('Closing SignalR connection');
                await connectionRef.current.stop();
                connectionRef.current = null;
                setIsConnected(false);
                activeTicketIdRef.current = null;
            } catch (err) {
                const errorMessage =
                    err instanceof Error
                        ? err.message
                        : 'An unknown error occurred';
                console.error('Error closing connection:', errorMessage);
            }
        }
    }, []);

    // Register message callback
    const onMessage = useCallback(
        (callback: (message: SupportTicketSignalRResponseDTO) => void) => {
            messageCallbacksRef.current.push(callback);

            // Return unregister function
            return () => {
                messageCallbacksRef.current =
                    messageCallbacksRef.current.filter((cb) => cb !== callback);
            };
        },
        []
    );

    // Ensure connection is established before sending message
    const ensureConnection = useCallback(
        async (ticketId: string): Promise<boolean> => {
            // Check if connection exists and is connected
            if (
                connectionRef.current &&
                connectionRef.current.state ===
                    signalR.HubConnectionState.Connected &&
                activeTicketIdRef.current === ticketId
            ) {
                return true;
            }

            console.log(
                'Connection needs to be established before sending message'
            );
            // Initialize connection with retry logic
            return await initConnection(ticketId);
        },
        [initConnection]
    );

    // Updated sendMessage with retry logic
    const sendMessage = useCallback(
        async (message: SupportTicketSignalRResponseDTO) => {
            // Validate message
            if (!message.supportTicketId) {
                const errorMsg = 'Cannot send message: Missing ticket ID';
                setError(errorMsg);
                throw new Error(errorMsg);
            }

            const maxRetries = 2;
            let attempts = 0;

            while (attempts <= maxRetries) {
                try {
                    console.log(
                        `Send message attempt ${attempts + 1}/${maxRetries + 1}`
                    );

                    // Ensure connection is established
                    const connected = await ensureConnection(
                        message.supportTicketId
                    );

                    if (!connected || !connectionRef.current) {
                        const errorMsg =
                            'Cannot send message: SignalR connection not established';
                        setError(errorMsg);
                        throw new Error(errorMsg);
                    }

                    // Double check connection state right before sending
                    if (
                        connectionRef.current.state !==
                        signalR.HubConnectionState.Connected
                    ) {
                        throw new Error(
                            `Connection not in Connected state. Current state: ${connectionRef.current.state}`
                        );
                    }

                    // Get userId from token
                    const userId = getUserIdFromToken();
                    if (!userId) {
                        const errorMsg =
                            'Cannot send message: Could not get userId from token';
                        setError(errorMsg);
                        throw new Error(errorMsg);
                    }

                    // Send message with userId from token
                    const completeMessage = {
                        message: message.message,
                        supportTicketId: message.supportTicketId,
                        userId: userId,
                    };

                    console.log('Sending message:', completeMessage);
                    await connectionRef.current.invoke(
                        'SendingSupportTicketResponse',
                        completeMessage
                    );
                    console.log('Message sent successfully');

                    // Return success response
                    const response = {
                        success: true,
                        data: {
                            id: `resp-${Date.now()}-${Math.random()
                                .toString(36)
                                .substring(2, 9)}`,
                            message: message.message,
                            supportTicketId: message.supportTicketId,
                            userId: userId,
                            createdAt: new Date().toISOString(),
                        },
                    };
                    return response;
                } catch (err) {
                    attempts++;
                    const errorMessage =
                        err instanceof Error
                            ? err.message
                            : 'An unknown error occurred';
                    console.error(
                        `Send message error (attempt ${attempts}/${
                            maxRetries + 1
                        }):`,
                        errorMessage
                    );

                    // If connection closed error and we have retries left
                    if (
                        (errorMessage.includes('connection being closed') ||
                            errorMessage.includes('not in Connected state')) &&
                        attempts <= maxRetries
                    ) {
                        console.log(
                            `Will retry after delay, attempt ${attempts}/${maxRetries}`
                        );
                        // Wait before retrying
                        await new Promise((resolve) =>
                            setTimeout(resolve, 1000 * attempts)
                        );
                        // Try to reconnect explicitly
                        try {
                            await initConnection(message.supportTicketId);
                        } catch (reconnectErr) {
                            console.error(
                                'Reconnection failed during retry:',
                                reconnectErr
                            );
                        }
                    } else if (attempts > maxRetries) {
                        // No more retries left
                        setError(
                            `Failed after ${maxRetries} retries: ${errorMessage}`
                        );
                        throw err;
                    } else {
                        // Other error not related to connection
                        setError(errorMessage);
                        throw err;
                    }
                }
            }
        },
        [ensureConnection, initConnection]
    );

    // Periodically check connection status and keep alive
    useEffect(() => {
        const checkConnection = () => {
            if (
                activeTicketIdRef.current &&
                (!connectionRef.current ||
                    connectionRef.current.state !==
                        signalR.HubConnectionState.Connected) &&
                !isConnecting &&
                connectionAttemptsRef.current < 3
            ) {
                console.log('Periodic connection check: reconnecting');
                initConnection(activeTicketIdRef.current);
            } else if (
                connectionRef.current &&
                connectionRef.current.state ===
                    signalR.HubConnectionState.Connected &&
                !isConnected
            ) {
                // Fix state inconsistency
                console.log('Fixing inconsistent connection state');
                setIsConnected(true);
            }
        };

        const interval = setInterval(checkConnection, 30000); // Check every 30 seconds
        return () => clearInterval(interval);
    }, [isConnected, isConnecting, initConnection]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            console.log('Component unmounting, cleaning up SignalR resources');
            if (heartbeatIntervalRef.current) {
                clearInterval(heartbeatIntervalRef.current);
            }
            if (reconnectTimeoutRef.current) {
                clearTimeout(reconnectTimeoutRef.current);
            }
            closeConnection(true); // Force close on unmount
        };
    }, [closeConnection]);

    return {
        isConnected,
        isConnecting,
        error,
        initConnection,
        closeConnection,
        sendMessage,
        onMessage,
    };
}

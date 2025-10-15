/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState, useEffect, useCallback } from "react"
import { useToast } from "@/hooks/use-toast"
import { apiConfig } from "@/services/apiConfig"
import { store } from "@/store/store"
import type { ApiTicket, AssignmentResult, SupportTicketResponse, UserTicket } from "@/validation/ticketSchema"

export function useSupportTicketManagement() {
  const [tickets, setTickets] = useState<ApiTicket[]>([])
  const [staffMembers, setStaffMembers] = useState<UserTicket[]>([])
  const [allUsers, setAllUsers] = useState<any[]>([]) // Add state for all users
  const [loading, setLoading] = useState({
    tickets: true,
    staff: true,
    assignment: false,
  })
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  // Fetch staff accounts
  useEffect(() => {
    let isMounted = true

    const fetchStaffAccounts = async () => {
      try {
        const response = await apiConfig.getOdata()
        if (!isMounted) return

        // Store all users for reference
        setAllUsers(response.payload.value || [])

        const staffAccounts = response.payload.value
          ?.filter((account) => account.role === "Staff")
          .map((staff) => ({ ...staff }))

        setStaffMembers(staffAccounts || [])
      } catch (err) {
        if (!isMounted) return
        console.error("Failed to load staff accounts:", err)
        setError("Failed to load staff accounts")
      } finally {
        if (isMounted) {
          setLoading((prev) => ({ ...prev, staff: false }))
        }
      }
    }

    fetchStaffAccounts()

    return () => {
      isMounted = false
    }
  }, [])

  // Fetch support tickets
  const fetchSupportTickets = useCallback(async () => {
    let isMounted = true

    try {
      setLoading((prev) => ({ ...prev, tickets: true }))
      const response = await apiConfig.getOdataSupportTicket()
      if (!isMounted) return

      const data = (response.payload as SupportTicketResponse).value
      setTickets(data || [])
      console.log("Support Tickets:", data)
      setError(null)
    } catch (err) {
      if (!isMounted) return
      console.error("Failed to load support tickets:", err)
      setError("Failed to load support tickets")
    } finally {
      if (isMounted) {
        setLoading((prev) => ({ ...prev, tickets: false }))
      }
    }

    return () => {
      isMounted = false
    }
  }, [])

  // Initial fetch of support tickets
  useEffect(() => {
    fetchSupportTickets()
  }, [fetchSupportTickets])

  // Get auth token
  const getAuthToken = useCallback(() => {
    const token = store.getState().auth.token
    if (!token) {
      throw new Error("Authentication token not found. Please log in again.")
    }
    return token
  }, [])

  // Assign staff to tickets
  const assignStaffToTickets = useCallback(
    async (staffId: string, ticketsToAssign: string[]): Promise<{ success: boolean; successCount: number }> => {
      if (!staffId) throw new Error("Missing staff ID for assignment")
      if (ticketsToAssign.length === 0) throw new Error("No tickets selected for assignment")

      setLoading((prev) => ({ ...prev, assignment: true }))
      setError(null)

      try {
        const token = getAuthToken()

        // Use Promise.all for parallel processing
        const results = await Promise.all(
          ticketsToAssign.map(async (ticketId) => {
            try {
              const response = await fetch("https://apihub-official.duckdns.org/api/support-tickets/assign-staff", {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${token}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ ticketId, staffId }),
              })

              if (!response.ok) {
                let errorMessage = `HTTP ${response.status}: ${response.statusText}`
                try {
                  const errorData = await response.json()
                  errorMessage = errorData.message || errorMessage
                } catch (parseError) {
                  console.error("Failed to parse error response:", parseError)
                }
                throw new Error(errorMessage)
              }

              return {
                ticketId,
                success: true,
              } as AssignmentResult
            } catch (error: any) {
              return {
                ticketId,
                success: false,
                error: error?.message,
              } as AssignmentResult
            }
          }),
        )

        const successAssignments = results.filter((r) => r.success).length
        const failedAssignments = results.filter((r) => !r.success)

        if (failedAssignments.length > 0) {
          setError(`${successAssignments} succeeded, ${failedAssignments.length} failed.`)

          // Changed from "warning" to "destructive" to match available variants
          toast({
            title: "Partial Assignment Success",
            description: `${successAssignments} succeeded, ${failedAssignments.length} failed.`,
            variant: "destructive",
            duration: 5000,
          })

          return {
            success: successAssignments > 0,
            successCount: successAssignments,
          }
        }

        toast({
          title: "Assignment Successful",
          description: `Successfully assigned ${successAssignments} ticket(s) to staff.`,
          variant: "default",
          duration: 3000,
        })

        // Refresh tickets data
        await fetchSupportTickets()

        return { success: true, successCount: successAssignments }
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to assign staff"
        setError(message)

        toast({
          title: "Assignment Failed",
          description: message,
          variant: "destructive",
          duration: 5000,
        })

        return { success: false, successCount: 0 }
      } finally {
        setLoading((prev) => ({ ...prev, assignment: false }))
      }
    },
    [getAuthToken, toast, fetchSupportTickets],
  )

  return {
    tickets,
    staffMembers,
    allUsers, // Expose all users
    loading,
    error,
    fetchSupportTickets,
    assignStaffToTickets,
    setError,
  }
}

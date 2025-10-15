"use client"

import { useState, useEffect, useCallback } from "react"
import { toast } from "@/hooks/use-toast"
import { store } from "@/store/store"
import type { ApiSchemaType } from "@/validation/apiSchema"

// Types for better type safety
type ApiState = ApiSchemaType["state"]
type SortOption = "newest" | "oldest" | "a-z" | "z-a"
type TabOption = "all" | "pending" | "published" | "rejected" | "suspended"
type ActionType = "publish" | "reject" | "submit" | "suspend" | "review"

// API endpoints configuration
const API_ENDPOINTS = {
  STAFF_APIS: "https://apihub-official.duckdns.org/api/v1/odata/staff-apis",
  APPROVE_API: "https://apihub-official.duckdns.org/api/apiservice/approve-api",
  REJECT_API: "https://apihub-official.duckdns.org/api/apiservice/reject-api",
  SUSPEND_API: (id: string) => `https://apihub-official.duckdns.org/api/apiservice/${id}/suspend`,
  UNSUSPEND_API: (id: string) => `https://apihub-official.duckdns.org/api/apiservice/${id}/unsuspend`,
} as const

export function useStaffServices() {
  // State management
  const [apis, setApis] = useState<ApiSchemaType[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [filteredApis, setFilteredApis] = useState<ApiSchemaType[]>([])
  const [currentTab, setCurrentTab] = useState<TabOption>("all")
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [sortFilter, setSortFilter] = useState<SortOption>("newest")
  const [selectedApi, setSelectedApi] = useState<ApiSchemaType | null>(null)
  const [noteText, setNoteText] = useState<string>("")
  const [currentAction, setCurrentAction] = useState<ActionType | "">("")
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState<boolean>(false)

  // Utility functions
  const getAuthToken = useCallback(() => {
    const token = store.getState().auth.token
    if (!token) {
      throw new Error("Authentication token not found. Please log in again.")
    }
    return token
  }, [])

  const sortApis = useCallback((apiList: ApiSchemaType[], sortType: SortOption): ApiSchemaType[] => {
    const sorted = [...apiList]

    switch (sortType) {
      case "a-z":
        return sorted.sort((a, b) => a.name.localeCompare(b.name))
      case "z-a":
        return sorted.sort((a, b) => b.name.localeCompare(a.name))
      case "newest":
        return sorted.sort((a, b) => {
          const dateA = new Date(a.submittedAt || 0)
          const dateB = new Date(b.submittedAt || 0)
          return dateB.getTime() - dateA.getTime()
        })
      case "oldest":
        return sorted.sort((a, b) => {
          const dateA = new Date(a.submittedAt || 0)
          const dateB = new Date(b.submittedAt || 0)
          return dateA.getTime() - dateB.getTime()
        })
      default:
        return sorted
    }
  }, [])

  const filterApisByTab = useCallback((apiList: ApiSchemaType[], tab: TabOption): ApiSchemaType[] => {
    if (tab === "all") return apiList

    return apiList.filter((api) => {
      switch (tab) {
        case "pending":
          return api.state === "UnderReviewed"
        case "published":
          return api.state === "Published"
        case "rejected":
          return api.state === "Rejected"
        case "suspended":
          return api.state === "Suspended"
        default:
          return true
      }
    })
  }, [])

  const filterApisBySearch = useCallback((apiList: ApiSchemaType[], query: string): ApiSchemaType[] => {
    if (!query) return apiList

    const lowerQuery = query.toLowerCase()
    return apiList.filter(
      (api) =>
        api.name.toLowerCase().includes(lowerQuery) ||
        api.description.toLowerCase().includes(lowerQuery) ||
        (api.category && api.category.toLowerCase().includes(lowerQuery)),
    )
  }, [])

  // API functions
  const fetchApis = useCallback(async () => {
    setIsLoading(true)
    try {
      const token = getAuthToken()
      const response = await fetch(API_ENDPOINTS.STAFF_APIS, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error("Failed to fetch API services")
      }

      const data = await response.json()
      const sortedApis = sortApis(data.value, "newest")
      setApis(sortedApis)
    } catch (error) {
      console.error("Error fetching API services:", error)
      toast({
        title: "Error",
        description: "Failed to load API services. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }, [getAuthToken, sortApis])

  const makeApiRequest = useCallback(
    async (endpoint: string, method = "POST", payload?: Record<string, any>) => {
      const token = getAuthToken()
      const response = await fetch(endpoint, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        ...(payload && { body: JSON.stringify(payload) }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`API request failed: ${errorText}`)
      }

      return response.json()
    },
    [getAuthToken],
  )

  // Action handlers
  const handleStatusChange = useCallback((apiId: string, newState: ApiState) => {
    setApis((prevApis) => prevApis.map((api) => (api.id === apiId ? { ...api, state: newState } : api)))
    setSelectedApi(null)
    setNoteText("")
    setIsDetailsDialogOpen(false)
  }, [])

  const executeApiAction = useCallback(
    async (action: ActionType, api: ApiSchemaType, note?: string) => {
      const payload = {
        apI_Id: api.id,
        approvalNotes: note || api.approvalNotes || "",
      }

      try {
        switch (action) {
          case "publish":
            await makeApiRequest(API_ENDPOINTS.APPROVE_API, "POST", payload)
            handleStatusChange(api.id, "Published")
            toast({
              title: "API Approved",
              description: "The API has been successfully approved and published.",
            })
            break

          case "reject":
            await makeApiRequest(API_ENDPOINTS.REJECT_API, "POST", payload)
            handleStatusChange(api.id, "Rejected")
            toast({
              title: "API Rejected",
              description: "The API has been rejected.",
            })
            break

          case "submit":
            handleStatusChange(api.id, "Submitted")
            toast({
              title: "API Submitted",
              description: "The API has been submitted successfully.",
            })
            break

          case "suspend":
            handleStatusChange(api.id, "Suspended")
            toast({
              title: "API Suspended",
              description: "The API has been suspended.",
            })
            break

          case "review":
            handleStatusChange(api.id, "UnderReviewed")
            toast({
              title: "API Under Review",
              description: "The API has been marked for review.",
            })
            break

          default:
            throw new Error(`Unknown action: ${action}`)
        }

        await fetchApis()
      } catch (error) {
        console.error(`Error executing ${action} action:`, error)
        toast({
          title: "Action Failed",
          description: `Failed to ${action} the API. Please try again.`,
          variant: "destructive",
        })
      }
    },
    [makeApiRequest, handleStatusChange, fetchApis],
  )

  const executeAction = useCallback(async () => {
    if (!selectedApi || !currentAction) return

    // Validate required notes for certain actions
    if ((currentAction === "publish" || currentAction === "reject") && !noteText.trim()) {
      toast({
        title: "Note Required",
        description: `Please add a note explaining why you are ${
          currentAction === "publish" ? "approving" : "rejecting"
        } this API.`,
        variant: "destructive",
      })
      return
    }

    await executeApiAction(currentAction as ActionType, selectedApi, noteText)
  }, [selectedApi, currentAction, noteText, executeApiAction])

  const handleSuspendApi = useCallback(
    async (apiId: string) => {
      try {
        await makeApiRequest(API_ENDPOINTS.SUSPEND_API(apiId), "PUT")
        handleStatusChange(apiId, "Suspended")
        toast({
          title: "API Suspended",
          description: "The API has been suspended successfully.",
        })
        await fetchApis()
      } catch (error) {
        console.error("Error suspending API:", error)
        toast({
          title: "Action Failed",
          description: "Failed to suspend the API. Please try again.",
          variant: "destructive",
        })
      }
    },
    [makeApiRequest, handleStatusChange, fetchApis],
  )

  const handleUnsuspendApi = useCallback(
    async (apiId: string) => {
      try {
        await makeApiRequest(API_ENDPOINTS.UNSUSPEND_API(apiId), "PUT")
        handleStatusChange(apiId, "Published")
        toast({
          title: "API Unsuspended",
          description: "The API has been unsuspended successfully.",
        })
        await fetchApis()
      } catch (error) {
        console.error("Error unsuspending API:", error)
        toast({
          title: "Action Failed",
          description: "Failed to unsuspend the API. Please try again.",
          variant: "destructive",
        })
      }
    },
    [makeApiRequest, handleStatusChange, fetchApis],
  )

  // Dialog handlers
  const openDetailsDialog = useCallback((api: ApiSchemaType) => {
    setSelectedApi(api)
    setIsDetailsDialogOpen(true)
  }, [])

  const handleApproveFromDetails = useCallback(
    async (note: string) => {
      if (!selectedApi) return
      await executeApiAction("publish", selectedApi, note)
    },
    [selectedApi, executeApiAction],
  )

  const handleRejectFromDetails = useCallback(
    async (note: string) => {
      if (!selectedApi) return
      await executeApiAction("reject", selectedApi, note)
    },
    [selectedApi, executeApiAction],
  )

  // Effects
  useEffect(() => {
    fetchApis()
  }, [fetchApis])

  useEffect(() => {
    let filtered = filterApisByTab(apis, currentTab)
    filtered = filterApisBySearch(filtered, searchQuery)
    filtered = sortApis(filtered, sortFilter)
    setFilteredApis(filtered)
  }, [apis, currentTab, searchQuery, sortFilter, filterApisByTab, filterApisBySearch, sortApis])

  // Return all necessary values and functions
  return {
    // State
    apis,
    filteredApis,
    isLoading,
    currentTab,
    searchQuery,
    sortFilter,
    selectedApi,
    noteText,
    currentAction,
    isDetailsDialogOpen,

    // Setters
    setCurrentTab,
    setSearchQuery,
    setSortFilter,
    setSelectedApi,
    setNoteText,
    setCurrentAction,
    setIsDetailsDialogOpen,

    // Actions
    openDetailsDialog,
    executeAction,
    handleApproveFromDetails,
    handleRejectFromDetails,
    handleSuspendApi,
    handleUnsuspendApi,
    refreshData: fetchApis,
  }
}

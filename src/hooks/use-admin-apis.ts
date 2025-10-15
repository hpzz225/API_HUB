"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { apiConfig } from "@/services/apiConfig"
import { store } from "@/store/store"
import { useToast } from "@/hooks/use-toast"
import type { ApiSchemaType } from "@/validation/apiSchema"
import type { UserSchemaType } from "@/validation/accountSchema"

// Number of APIs to display per page
const ITEMS_PER_PAGE = 8

export function useAdminApis() {
  // API data states
  const [apiServiceData, setApiServiceData] = useState<ApiSchemaType[]>([])
  const [publishedApiData, setPublishedApiData] = useState<ApiSchemaType[]>([])
  const [staffMembers, setStaffMembers] = useState<UserSchemaType[]>([])

  // UI states
  const [selectedApis, setSelectedApis] = useState<string[]>([])
  const [singleApiToAssign, setSingleApiToAssign] = useState<string | null>(null)
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("submitted")

  // Loading and error states
  const [loading, setLoading] = useState(true)
  const [publishedLoading, setPublishedLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [publishedError, setPublishedError] = useState<string | null>(null)
  const [isAssigning, setIsAssigning] = useState(false)

  // Search states
  const [searchQuery, setSearchQuery] = useState("")
  const [publishedSearchQuery, setPublishedSearchQuery] = useState("")

  // Pagination states
  const [submittedCurrentPage, setSubmittedCurrentPage] = useState(1)
  const [publishedCurrentPage, setPublishedCurrentPage] = useState(1)

  const { toast } = useToast()

  // Reset page when search query changes
  useEffect(() => {
    setSubmittedCurrentPage(1)
  }, [searchQuery])

  useEffect(() => {
    setPublishedCurrentPage(1)
  }, [publishedSearchQuery])

  // Filter and sort submitted APIs based on search query and submission date
  const filteredSubmittedApis = useMemo(() => {
    let result = apiServiceData;

    // Apply search filter if query exists
    if (searchQuery.trim()) {
      result = apiServiceData.filter((api) => {
        const matchesSearch =
          api.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (api.description && api.description.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesSearch;
      });
    }

    // Sort by submission date (newest first)
    return result.sort((a, b) => {
      const dateA = new Date(a.submittedAt || 0);
      const dateB = new Date(b.submittedAt || 0);
      return dateB.getTime() - dateA.getTime(); // Descending order
    });
  }, [apiServiceData, searchQuery])

  // Filter and sort published APIs based on search query and updated date
  const filteredPublishedApis = useMemo(() => {
    let result = publishedApiData;

    // Apply search filter if query exists
    if (publishedSearchQuery.trim()) {
      result = publishedApiData.filter((api) => {
        const matchesSearch =
          api.name.toLowerCase().includes(publishedSearchQuery.toLowerCase()) ||
          (api.description && api.description.toLowerCase().includes(publishedSearchQuery.toLowerCase()));
        return matchesSearch;
      });
    }

    // Sort by updated date (newest first)
    return result.sort((a, b) => {
      const dateA = new Date(a.updatedAt || 0);
      const dateB = new Date(b.updatedAt || 0);
      return dateB.getTime() - dateA.getTime(); // Descending order
    });
  }, [publishedApiData, publishedSearchQuery])

  // Calculate total pages
  const submittedTotalPages = Math.max(1, Math.ceil(filteredSubmittedApis.length / ITEMS_PER_PAGE))
  const publishedTotalPages = Math.max(1, Math.ceil(filteredPublishedApis.length / ITEMS_PER_PAGE))

  // Get current page data
  const currentSubmittedApis = useMemo(() => {
    const startIndex = (submittedCurrentPage - 1) * ITEMS_PER_PAGE
    return filteredSubmittedApis.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [filteredSubmittedApis, submittedCurrentPage])

  const currentPublishedApis = useMemo(() => {
    const startIndex = (publishedCurrentPage - 1) * ITEMS_PER_PAGE
    return filteredPublishedApis.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [filteredPublishedApis, publishedCurrentPage])

  // Function to fetch staff accounts
  const fetchStaffAccounts = useCallback(async () => {
    try {
      const response = await apiConfig.getOdata()

      const staffAccounts = response.payload.value
        ?.filter((account) => account.role === "Staff")
        .map((staff) => ({
          ...staff,
        }))

      console.log("Staff Accounts:", staffAccounts)

      setStaffMembers(staffAccounts)
    } catch (err) {
      console.error(err)
      setError("Failed to load staff accounts")
    }
  }, [])

  // Function to fetch API service data
  const fetchApiService = useCallback(async () => {
    setLoading(true)

    try {
      const response = await apiConfig.getOdataApisSubmitted()
      console.log("API Response:", response)
      const data = response.payload.value
      setApiServiceData(response.payload.value || [])

      // Update assigned APIs count for each staff member
      if (staffMembers.length > 0 && data) {
        const assignedApiCounts: Record<string, number> = {}

        // Count assigned APIs for each staff member
        data.forEach((api) => {
          if (api.assignedStaff) {
            assignedApiCounts[api.assignedStaff] = (assignedApiCounts[api.assignedStaff] || 0) + 1
          }
        })

        // Update staff members with assigned API counts
        setStaffMembers((current) =>
          current.map((staff) => ({
            ...staff,
            assignedApis: assignedApiCounts[staff.id] || 0,
          })),
        )
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setLoading(false)
    }
  }, [staffMembers.length])

  // Function to fetch published APIs
  const fetchPublishedApis = useCallback(async () => {
    setPublishedLoading(true)
    try {
      const response = await fetch("https://apihub-official.duckdns.org/api/v1/odata/published-apis")

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      const data = await response.json()
      setPublishedApiData(data.value || [])
    } catch (err) {
      console.error("Failed to fetch published APIs:", err)
      setPublishedError(err instanceof Error ? err.message : "Failed to load published APIs")
    } finally {
      setPublishedLoading(false)
    }
  }, [])

  // Function to refresh all data
  const refreshData = useCallback(async () => {
    await Promise.all([fetchStaffAccounts(), fetchApiService(), fetchPublishedApis()])
  }, [fetchStaffAccounts, fetchApiService, fetchPublishedApis])

  // Initial data loading
  useEffect(() => {
    fetchStaffAccounts()
  }, [fetchStaffAccounts])

  useEffect(() => {
    fetchApiService()
  }, [fetchApiService])

  useEffect(() => {
    fetchPublishedApis()
  }, [fetchPublishedApis])

  // Function to get the authentication token with proper error handling
  const getAuthToken = useCallback(() => {
    const token = store.getState().auth.token
    if (!token) {
      throw new Error("Authentication token not found. Please log in again.")
    }
    console.log("Using Auth Token:", token) // Debug
    return token
  }, [])

  // Handle API selection
  const handleSelectApi = useCallback((apiId: string) => {
    setSelectedApis((prev) => (prev.includes(apiId) ? prev.filter((id) => id !== apiId) : [...prev, apiId]))
  }, [])

  const handleSelectAll = useCallback(() => {
    setSelectedApis((prev) => {
      if (prev.length === currentSubmittedApis.length) {
        return []
      } else {
        return currentSubmittedApis.map((api) => api.id)
      }
    })
  }, [currentSubmittedApis])

  // Handle assign dialog
  const openAssignDialog = useCallback((apiId?: string) => {
    if (apiId) {
      setSingleApiToAssign(apiId)
    } else {
      setSingleApiToAssign(null)
    }
    setIsAssignDialogOpen(true)
  }, [])

  // Handle assign staff
  const handleAssignStaff = useCallback(
    async (staffId: string) => {
      setIsAssigning(true)
      try {
        const token = getAuthToken()
        const apisToAssign = singleApiToAssign ? [singleApiToAssign] : selectedApis

        const assignments = apisToAssign.map(async (apiId) => {
          try {
            const response = await fetch("https://apihub-official.duckdns.org/api/apiservice/assign-staff", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({ staffId, apI_Id: apiId }),
            })

            if (!response.ok) {
              let errorMessage = `HTTP ${response.status}: ${response.statusText}`
              try {
                const errorData = await response.json()
                errorMessage = errorData.message || errorMessage
              } catch {
                throw new Error(errorMessage)
              }
            }

            return { apiId, success: true }
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
          } catch (error: any) {
            console.error(`Failed to assign API ${apiId}:`, error)
            return { apiId, success: false, error: error?.message }
          }
        })

        const results = await Promise.allSettled(assignments)

        const successAssignments = results.filter((r) => r.status === "fulfilled" && r.value.success).length
        const failedAssignments = results.filter((r) => r.status === "fulfilled" && !r.value.success)

        if (failedAssignments.length > 0) {
          setError(`${successAssignments} assignments succeeded, but ${failedAssignments.length} failed.`)
        } else {
          setError(null)
        }

        setIsAssignDialogOpen(false)
        if (!singleApiToAssign) {
          setSelectedApis([])
        }

        // Hiển thị toast thông báo thành công
        toast({
          title: "Assignment Successful",
          description: `Successfully assigned ${successAssignments} API(s) to staff.`,
          variant: "default", // Hoặc "destructive" nếu là lỗi
          duration: 3000,
        })

        // Refresh data instead of reloading the page
        await refreshData()
      } catch (err) {
        console.error("Assignment error:", err)
        setError(err instanceof Error ? err.message : "Failed to assign staff")
      } finally {
        setIsAssigning(false)
      }
    },
    [getAuthToken, refreshData, selectedApis, singleApiToAssign, toast],
  )

  // Handle search
  const handleSearch = useCallback(
    (query: string) => {
      if (activeTab === "submitted") {
        setSearchQuery(query)
      } else {
        setPublishedSearchQuery(query)
      }
    },
    [activeTab],
  )

  // Clear search
  const clearSearch = useCallback(() => {
    if (activeTab === "submitted") {
      setSearchQuery("")
    } else {
      setPublishedSearchQuery("")
    }
  }, [activeTab])

  return {
    // Data
    apiServiceData,
    publishedApiData,
    staffMembers,
    filteredSubmittedApis,
    filteredPublishedApis,
    currentSubmittedApis,
    currentPublishedApis,

    // UI state
    selectedApis,
    singleApiToAssign,
    isAssignDialogOpen,
    activeTab,

    // Loading and error states
    loading,
    publishedLoading,
    error,
    publishedError,
    isAssigning,

    // Search state
    searchQuery,
    publishedSearchQuery,

    // Pagination state
    submittedCurrentPage,
    publishedCurrentPage,
    submittedTotalPages,
    publishedTotalPages,

    // Actions
    setActiveTab,
    setIsAssignDialogOpen,
    handleSelectApi,
    handleSelectAll,
    openAssignDialog,
    handleAssignStaff,
    handleSearch,
    clearSearch,
    setSubmittedCurrentPage,
    setPublishedCurrentPage,
    refreshData,
  }
}
"use client"

import { useState } from "react"
import { store } from "@/store/store"

export interface Transaction {
  userId: string
  nodeId: string | null
  previousTransactionId: string | null
  description: string
  transactionType: string
  state: string
  transactionAmount: number
  additionalFee: number | null
  notes: string | null
  discountRate: number
  stripeTransactionId: string | null
  stripeSessionId: string | null
  id: string
  updatedAt: string
  isDeleted: boolean
  createdAt: string
}

export interface ApiCommission {
  apiId: string
  commissionAmount: number
}

export interface ProviderCommission {
  providerId: string
  totalCommission: number
  apiCommissions: ApiCommission[]
}

export interface ApiService {
  success: boolean
  data: {
    id: string
    name: string
    description?: string
    logoUrl?: string
    githubRepo?: string
    branch?: string
    documentation?: string
    tags?: string[]
    category?: string
    ownerId?: string
    state?: string
  }
  message: string
  statusCode: number
}

export interface ApiCommissionWithName extends ApiCommission {
  apiName?: string
}

export interface ProviderCommissionWithNames extends Omit<ProviderCommission, "apiCommissions"> {
  apiCommissions: ApiCommissionWithName[]
}

export const useDashboardApi = () => {
  const [loading, setLoading] = useState(false)
  const [commissionsLoading, setCommissionsLoading] = useState(false)

  // 🔑 Get auth token from store
  const getAuthToken = () => {
    return store.getState().auth.token
  }

  // 🔍 Decode JWT để lấy userId
  const getUserIdFromToken = (): string | null => {
    try {
      const token = getAuthToken()
      if (!token) return null

      const base64Url = token.split(".")[1]
      if (!base64Url) return null

      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/")
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join(""),
      )

      const payload = JSON.parse(jsonPayload)
      console.log("🔍 JWT Payload:", payload)

      // Ưu tiên các trường phổ biến chứa userId
      return payload.userId || payload.nameid || payload.sub || payload.id || null
    } catch (err) {
      console.error("❌ Error decoding JWT:", err)
      return null
    }
  }

  // 🔍 Fetch transactions
  const fetchTransactions = async (): Promise<Transaction[]> => {
    setLoading(true)
    try {
      const response = await fetch("https://apihub-official.duckdns.org/api/v1/odata/transactions", {
        headers: {
          Authorization: `Bearer ${getAuthToken()}`,
          "Content-Type": "application/json",
        },
      })

      console.log(`📡 Transaction API Response Status: ${response.status}`)

      if (!response.ok) {
        throw new Error(`Failed to fetch transactions: ${response.statusText}`)
      }
      const data = await response.json()
      console.log("✅ Transaction data:", data)
      return data.value
    } catch (err) {
      console.error("❌ Error fetching transactions:", err)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // 🔍 Fetch API service details by ID
  const fetchApiService = async (apiId: string): Promise<string | null> => {
    try {
      const response = await fetch(`https://apihub-official.duckdns.org/api/apiservice/${apiId}`, {
        headers: {
          Authorization: `Bearer ${getAuthToken()}`,
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        console.error(`❌ Failed to fetch API service ${apiId}: ${response.statusText}`)
        return null
      }

      const apiServiceResponse: ApiService = await response.json()
      console.log(`✅ API service data for ${apiId}:`, apiServiceResponse)

      // Extract name from the nested data structure
      if (apiServiceResponse.success && apiServiceResponse.data) {
        return apiServiceResponse.data.name
      }

      return null
    } catch (err) {
      console.error(`❌ Error fetching API service ${apiId}:`, err)
      return null
    }
  }

  // 🔍 Fetch multiple API services and add names to commissions
  const enrichCommissionsWithApiNames = async (commissions: ApiCommission[]): Promise<ApiCommissionWithName[]> => {
    const enrichedCommissions: ApiCommissionWithName[] = []

    for (const commission of commissions) {
      const apiName = await fetchApiService(commission.apiId)
      enrichedCommissions.push({
        ...commission,
        apiName: apiName || `API ${commission.apiId.substring(0, 8)}...`,
      })
    }

    return enrichedCommissions
  }

  // 🔍 Fetch provider commissions with time range
  const fetchProviderCommissions = async (timeRange = "30d"): Promise<ProviderCommissionWithNames | null> => {
    const userId = getUserIdFromToken()
    if (!userId) {
      console.log("❌ No user ID found in token")
      return null
    }

    console.log(`🔍 Fetching commissions for user: ${userId}, timeRange: ${timeRange}`)
    setCommissionsLoading(true)
    try {
      const response = await fetch(
        `https://apihub-official.duckdns.org/api/metrics/commission-by-providerId?providerId=${userId}&timeRange=${timeRange}`,
        {
          headers: {
            Authorization: `Bearer ${getAuthToken()}`,
            "Content-Type": "application/json",
          },
        },
      )

      console.log(`📡 Commission API Response Status: ${response.status}`)

      if (!response.ok) {
        if (response.status === 404) {
          console.log("ℹ️ User is not a provider or has no commissions for this time period")
          return null
        }
        throw new Error(`Failed to fetch commissions: ${response.statusText}`)
      }
      const data: ProviderCommission = await response.json()
      console.log("✅ Commission data:", data)

      // Enrich commissions with API names
      console.log("🔍 Fetching API names for commissions...")
      const enrichedApiCommissions = await enrichCommissionsWithApiNames(data.apiCommissions)

      return {
        ...data,
        apiCommissions: enrichedApiCommissions,
      }
    } catch (err) {
      console.error("❌ Error fetching commissions:", err)
      return null
    } finally {
      setCommissionsLoading(false)
    }
  }

  return {
    loading,
    commissionsLoading,
    fetchTransactions,
    fetchProviderCommissions,
    getUserIdFromToken,
  }
}

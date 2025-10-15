"use client"

import { useState, useEffect, useCallback } from "react"
import { store } from "@/store/store" // Assuming this is where your Redux store is exported

interface Category {
  id: string
  name: string
  description?: string
}

// Update the type to accept null as well
export function useCategory(categoryId: string | undefined | null) {
  const [category, setCategory] = useState<Category | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const getAuthToken = useCallback(() => {
    const token = store.getState().auth.token
    if (!token) {
      throw new Error("Authentication token not found. Please log in again.")
    }
    return token
  }, [])

  useEffect(() => {
    // Check for null or undefined
    if (categoryId == null) {
      setCategory(null)
      return
    }

    const fetchCategory = async () => {
      setIsLoading(true)
      setError(null)

      try {
        // Get the authentication token
        const token = getAuthToken()

        const response = await fetch(`https://apihub-official.duckdns.org/api/categories/${categoryId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })

        if (response.status === 401 || response.status === 403) {
          throw new Error("Authentication failed. Please log in again.")
        }

        if (!response.ok) {
          throw new Error(`Failed to fetch category: ${response.status}`)
        }

        const data = await response.json()
        setCategory(data.data)
      } catch (err) {
        console.error("Error fetching category:", err)
        setError(err instanceof Error ? err : new Error(String(err)))
      } finally {
        setIsLoading(false)
      }
    }

    fetchCategory()
  }, [categoryId, getAuthToken])

  return { category, isLoading, error }
}

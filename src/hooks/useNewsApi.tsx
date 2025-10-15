import { useState } from "react";
import { apiConfig } from "@/services/apiConfig";
import { store } from "@/store/store";
import { NewsItemSchemaType } from "@/validation/newSchema";

export const useNewsApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Get auth token from store
  const getAuthToken = () => {
    const token = store.getState().auth.token;
    if (!token) {
      throw new Error("Authentication token not found. Please log in again.");
    }
    return token;
  };

  // Fetch all news items
  const fetchNews = async () => {
    if (isProcessing) return null;

    setLoading(true);
    try {
      console.log("Fetching news items from OData API");
      const response = await apiConfig.getOdataNews();

      console.log("OData API response received");
      const data = response.payload.value;
      // Sort by published date
      const sortedData = [...data].sort(
        (a, b) =>
          new Date(b.createdAt || b.publishAt).getTime() -
          new Date(a.createdAt || a.publishAt).getTime()
      );
      return sortedData;
    } catch (error) {
      console.error("Error fetching news:", error);
      setError("Failed to fetch news items");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Create a new news item
  const createNews = async (newsItem: Partial<NewsItemSchemaType>) => {
    if (isProcessing)
      return {
        success: false,
        error: "Another operation is in progress",
      };
    setIsProcessing(true);
    setError(null);

    try {
      //   console.log("Creating news item");
      const token = getAuthToken();
      const response = await fetch(
        "https://apihub-official.duckdns.org/api/news",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(newsItem),
        }
      );

      if (response.ok) {
        return { success: true };
      } else {
        let errorMessage = "Failed to create news item";
        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
          try {
            const text = await response.text();
            if (text) {
              const errorData = JSON.parse(text);
              errorMessage = errorData.message || errorMessage;
            }
          } catch (parseError) {
            console.error("Error parsing error response:", parseError);
          }
        }
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (error) {
      const errorMessage = "An error occurred while creating the news item";
      console.error("Error creating news:", error);
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsProcessing(false);
    }
  };

  // Update an existing news item
  const updateNews = async (
    id: string,
    updatedNews: Partial<NewsItemSchemaType>
  ) => {
    if (isProcessing)
      return {
        success: false,
        error: "Another operation is in progress",
      };
    setIsProcessing(true);
    setError(null);

    try {
      console.log("Updating news item:", id);
      const response = await fetch(
        `https://apihub-official.duckdns.org/api/news/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getAuthToken()}`,
          },
          body: JSON.stringify(updatedNews),
        }
      );

      if (response.ok) {
        return { success: true };
      } else {
        let errorMessage = "Failed to update news item";
        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
          try {
            const text = await response.text();
            if (text) {
              const errorData = JSON.parse(text);
              errorMessage = errorData.message || errorMessage;
            }
          } catch (parseError) {
            console.error("Error parsing error response:", parseError);
          }
        }
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (error) {
      const errorMessage = "An error occurred while updating the news item";
      console.error("Error updating news:", error);
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsProcessing(false);
    }
  };

  // Delete a news item
  const deleteNews = async (id: string) => {
    if (isProcessing)
      return {
        success: false,
        error: "Another operation is in progress",
      };
    setIsProcessing(true);
    setError(null);

    try {
      console.log("Deleting news item:", id);
      const response = await fetch(
        `https://apihub-official.duckdns.org/api/news/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${getAuthToken()}`,
          },
        }
      );

      if (response.ok) {
        return { success: true };
      } else {
        let errorMessage = "Failed to delete news item";
        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
          try {
            const text = await response.text();
            if (text) {
              const errorData = JSON.parse(text);
              errorMessage = errorData.message || errorMessage;
            }
          } catch (parseError) {
            console.error("Error parsing error response:", parseError);
          }
        }
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (error) {
      const errorMessage = "An error occurred while deleting the news item";
      console.error("Error deleting news:", error);
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsProcessing(false);
    }
  };

  // Publish a news item
  const publishNews = async (id: string) => {
    if (isProcessing)
      return {
        success: false,
        error: "Another operation is in progress",
      };
    setIsProcessing(true);
    setError(null);

    try {
      console.log("Publishing news item:", id);
      const response = await fetch(
        `https://apihub-official.duckdns.org/api/news/${id}/publish`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${getAuthToken()}`,
          },
        }
      );

      if (response.ok) {
        return { success: true };
      } else {
        let errorMessage = "Failed to publish news item";
        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
          try {
            const text = await response.text();
            if (text) {
              const errorData = JSON.parse(text);
              errorMessage = errorData.message || errorMessage;
            }
          } catch (parseError) {
            console.error("Error parsing error response:", parseError);
          }
        }
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (error) {
      const errorMessage = "An error occurred while publishing the news item";
      console.error("Error publishing news:", error);
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsProcessing(false);
    }
  };

  // Toggle pin status
  const togglePinNews = async (id: string, currentPinStatus: boolean) => {
    if (isProcessing)
      return {
        success: false,
        error: "Another operation is in progress",
      };
    setIsProcessing(true);
    setError(null);

    try {
      console.log("Toggling pin status for news item:", id);
      const response = await fetch(
        `https://apihub-official.duckdns.org/api/news/${id}/pin-toggle`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getAuthToken()}`,
          },
          body: JSON.stringify({ pinned: !currentPinStatus }),
        }
      );

      if (response.ok) {
        return { success: true, pinned: !currentPinStatus };
      } else {
        let errorMessage = "Failed to update pin status";
        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
          try {
            const text = await response.text();
            if (text) {
              const errorData = JSON.parse(text);
              errorMessage = errorData.message || errorMessage;
            }
          } catch (parseError) {
            console.error("Error parsing error response:", parseError);
          }
        }
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (error) {
      const errorMessage = "An error occurred while updating the pin status";
      console.error("Error toggling pin status:", error);
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsProcessing(false);
    }
  };

  // Toggle visibility (hide/unhide)
  const toggleVisibility = async (id: string, currentState: string) => {
    if (isProcessing)
      return {
        success: false,
        error: "Another operation is in progress",
      };
    setIsProcessing(true);
    setError(null);

    try {
      // If the current state is "Hide", we want to unhide it (make it "Published")
      // If the current state is "Published", we want to hide it (make it "Hide")
      const endpoint =
        currentState === "Hide"
          ? `https://apihub-official.duckdns.org/api/news/${id}/unhide`
          : `https://apihub-official.duckdns.org/api/news/${id}/hide`;

      const actionType = currentState === "Hide" ? "unhidden" : "hidden";

      console.log(
        "Toggling visibility for news item:",
        id,
        "Current state:",
        currentState,
        "Using endpoint:",
        endpoint
      );

      const response = await fetch(endpoint, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${getAuthToken()}`,
        },
      });

      if (response.ok) {
        return { success: true, action: actionType };
      } else {
        let errorMessage = "Failed to update visibility";
        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
          try {
            const text = await response.text();
            if (text) {
              const errorData = JSON.parse(text);
              errorMessage = errorData.message || errorMessage;
            }
          } catch (parseError) {
            console.error("Error parsing error response:", parseError);
          }
        }
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (error) {
      const errorMessage = "An error occurred while updating visibility";
      console.error("Error toggling visibility:", error);
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsProcessing(false);
    }
  };

  return {
    loading,
    error,
    isProcessing,
    fetchNews,
    createNews,
    updateNews,
    deleteNews,
    publishNews,
    togglePinNews,
    toggleVisibility,
    setError,
  };
};

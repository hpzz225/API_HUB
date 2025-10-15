/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import type React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useEffect, useState } from "react";
import { store } from "@/store/store";
import { useCategory } from "@/hooks/use-category-staff";
import {
  ChevronDown,
  ChevronRight,
  FileText,
  Copy,
  Check,
  Cpu,
  MemoryStick,
  Activity,
  RefreshCw,
} from "lucide-react";

interface TestApiDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

interface PodsResponse {
  success: boolean;
  data: string[];
  message: string;
  statusCode: number;
}

interface ParsedPod {
  name: string;
  status: string;
}

interface PodLogsResponse {
  success: boolean;
  data: {
    nodeId: string;
    namespace: string;
    podName: string;
    containerName: string | null;
    logs: string;
    retrievedAt: string;
  };
  message: string;
  statusCode: number;
}

interface ResourceUsageResponse {
  success: boolean;
  data: {
    namespace: string;
    totalCpuMillicores: number;
    totalMemoryMiB: number;
    retrievedAt: string;
  };
  message: string;
  statusCode: number;
}

// Create a CategoryDisplay component to show category names
const CategoryDisplay = ({
  categoryId,
}: {
  categoryId: string | undefined | null;
}) => {
  const { category, isLoading, error } = useCategory(categoryId);

  if (isLoading) return <span>Loading category...</span>;

  if (error) {
    // Check if it's an authentication error
    if (error.message?.includes("Authentication")) {
      return <span className="text-destructive">Authentication error</span>;
    }
    return <span className="text-destructive">Error loading category</span>;
  }

  if (!category) return <span>Not categorized</span>;

  return <span>{category.name}</span>;
};

export const TestApiDialog = ({ isOpen, onOpenChange }: TestApiDialogProps) => {
  const [apiData, setApiData] = useState<any>(null);
  const [apiDetails, setApiDetails] = useState<any>(null);
  const [podsData, setPodsData] = useState<ParsedPod[]>([]);
  const [resourceUsage, setResourceUsage] = useState<
    ResourceUsageResponse["data"] | null
  >(null);
  const [podLogs, setPodLogs] = useState<
    Record<string, PodLogsResponse["data"] | null>
  >({});
  const [expandedPods, setExpandedPods] = useState<Record<string, boolean>>({});
  const [loadingLogs, setLoadingLogs] = useState<Record<string, boolean>>({});
  const [copiedLogs, setCopiedLogs] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingPods, setIsLoadingPods] = useState(false);
  const [isLoadingResourceUsage, setIsLoadingResourceUsage] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [, setIsLoadingApiDetails] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [podsError, setPodsError] = useState<string | null>(null);
  const [resourceUsageError, setResourceUsageError] = useState<string | null>(
    null
  );
  const [, setApiDetailsError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("information");

  useEffect(() => {
    if (isOpen) {
      fetchAllData(false);
    }
  }, [isOpen]);

  const fetchAllData = async (isRefresh = false) => {
    try {
      setIsLoading(!isRefresh);
      setIsRefreshing(isRefresh);

      // Clear all existing data if this is a refresh
      if (isRefresh) {
        setApiData(null);
        setApiDetails(null);
        setPodsData([]);
        setResourceUsage(null);
        setPodLogs({});
        setExpandedPods({});
        setCopiedLogs({});
        setError(null);
        setPodsError(null);
        setResourceUsageError(null);
        setApiDetailsError(null);
      }

      // Get the authentication token
      const token = store.getState().auth.token;
      if (!token) {
        throw new Error("Authentication token not found. Please log in again.");
      }

      // Fetch data from the API
      const response = await fetch(
        "https://apihub-official.duckdns.org/api/me/nodes",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
      setApiData(data.data);

      // Get the first node's API ID to fetch additional details
      const nodeData =
        Array.isArray(data.data) && data.data.length > 0
          ? data.data[0]
          : data.data;

      if (nodeData && nodeData.apiId) {
        await Promise.all([
          fetchApiDetails(nodeData.apiId, token),
          fetchPodsData(nodeData.id, nodeData.apiId, token),
          fetchResourceUsage(nodeData.id, token),
        ]);
      }

      setError(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unknown error occurred"
      );
      console.error("Error fetching API data:", err);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const fetchApiDetails = async (apiId: string, token: string) => {
    try {
      setIsLoadingApiDetails(true);

      // Fetch API details from OData endpoint
      const response = await fetch(
        `https://apihub-official.duckdns.org/api/v1/odata/staff-apis?$filter=id eq '${apiId}'`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          `API details request failed with status ${response.status}`
        );
      }

      const data = await response.json();
      setApiDetails(data.value && data.value.length > 0 ? data.value[0] : null);
      setApiDetailsError(null);
    } catch (err) {
      setApiDetailsError(
        err instanceof Error ? err.message : "An unknown error occurred"
      );
      console.error("Error fetching API details:", err);
    } finally {
      setIsLoadingApiDetails(false);
    }
  };

  const fetchPodsData = async (
    nodeId: string,
    apiId: string,
    token: string
  ) => {
    try {
      setIsLoadingPods(true);
      setPodsError(null);

      // Fetch pods data from the K8s API
      const response = await fetch(
        `https://apihub-official.duckdns.org/api/k8s/${nodeId}/${apiId}/pods`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Pods request failed with status ${response.status}`);
      }

      const data: PodsResponse = await response.json();

      if (data.success && data.data) {
        // Parse the pod strings in format "pod-name - status"
        const parsedPods: ParsedPod[] = data.data.map((podString) => {
          const parts = podString.split(" - ");
          return {
            name: parts[0] || podString,
            status: parts[1] || "Unknown",
          };
        });
        setPodsData(parsedPods);
      } else {
        setPodsData([]);
      }
    } catch (err) {
      setPodsError(
        err instanceof Error ? err.message : "Failed to fetch pods data"
      );
      console.error("Error fetching pods data:", err);
    } finally {
      setIsLoadingPods(false);
    }
  };

  const fetchResourceUsage = async (nodeId: string, token: string) => {
    try {
      setIsLoadingResourceUsage(true);
      setResourceUsageError(null);

      // Fetch resource usage data from the K8s API
      const response = await fetch(
        `https://apihub-official.duckdns.org/api/k8s/${nodeId}/resource-usage`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          `Resource usage request failed with status ${response.status}`
        );
      }

      const data: ResourceUsageResponse = await response.json();

      if (data.success && data.data) {
        setResourceUsage(data.data);
      } else {
        setResourceUsage(null);
      }
    } catch (err) {
      setResourceUsageError(
        err instanceof Error
          ? err.message
          : "Failed to fetch resource usage data"
      );
      console.error("Error fetching resource usage:", err);
    } finally {
      setIsLoadingResourceUsage(false);
    }
  };

  const fetchPodLogs = async (podName: string) => {
    const node = getNodeData();
    if (!node?.id) return;

    try {
      setLoadingLogs((prev) => ({ ...prev, [podName]: true }));

      const token = store.getState().auth.token;
      if (!token) {
        throw new Error("Authentication token not found");
      }

      const response = await fetch(
        `https://apihub-official.duckdns.org/api/k8s/${node.id}/pods/${podName}/logs`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch logs: ${response.status}`);
      }

      const data: PodLogsResponse = await response.json();

      if (data.success && data.data) {
        setPodLogs((prev) => ({ ...prev, [podName]: data.data }));
      }
    } catch (err) {
      console.error("Error fetching pod logs:", err);
      setPodLogs((prev) => ({ ...prev, [podName]: null }));
    } finally {
      setLoadingLogs((prev) => ({ ...prev, [podName]: false }));
    }
  };

  const togglePodExpansion = async (podName: string) => {
    const isCurrentlyExpanded = expandedPods[podName];

    setExpandedPods((prev) => ({ ...prev, [podName]: !isCurrentlyExpanded }));

    // If expanding and we don't have logs yet, fetch them
    if (!isCurrentlyExpanded && !podLogs[podName]) {
      await fetchPodLogs(podName);
    }
  };

  const copyLogsToClipboard = async (podName: string, logs: string) => {
    try {
      await navigator.clipboard.writeText(logs);
      setCopiedLogs((prev) => ({ ...prev, [podName]: true }));
      setTimeout(() => {
        setCopiedLogs((prev) => ({ ...prev, [podName]: false }));
      }, 2000);
    } catch (err) {
      console.error("Failed to copy logs:", err);
    }
  };

  const handleRefresh = () => {
    // Reset all states and fetch fresh data
    fetchAllData(true);
  };

  // Format date strings to be more readable
  const formatDate = (dateString: string) => {
    return dateString ? new Date(dateString).toLocaleString() : "N/A";
  };

  // Format CPU millicores to a readable format
  const formatCpu = (millicores: number) => {
    if (millicores >= 1000) {
      return `${(millicores / 1000).toFixed(2)} cores`;
    }
    return `${millicores.toFixed(2)}m`;
  };

  // Format memory MiB to a readable format
  const formatMemory = (mib: number) => {
    if (mib >= 1024) {
      return `${(mib / 1024).toFixed(2)} GiB`;
    }
    return `${mib.toFixed(2)} MiB`;
  };

  // Get the node data to display (first item if array, or the object itself)
  const getNodeData = () => {
    if (!apiData) return null;
    return Array.isArray(apiData)
      ? apiData.length > 0
        ? apiData[0]
        : null
      : apiData;
  };

  // Render a section with title and content
  const renderSection = (title: string, content: React.ReactNode) => (
    <div className="mb-6">
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <Card className="p-4">{content}</Card>
    </div>
  );

  // Get state badge with appropriate styling
  const getStateBadge = (state: string) => {
    if (!state) return <Badge variant="outline">Unknown</Badge>;

    switch (state) {
      case "Draft":
        return <Badge variant="outline">Draft</Badge>;
      case "Submitted":
        return <Badge variant="secondary">Submitted</Badge>;
      case "UnderReviewed":
        return <Badge className="bg-yellow-500 text-white">UnderReview</Badge>;
      case "Published":
        return <Badge className="bg-green-500 text-white">Published</Badge>;
      case "Rejected":
        return <Badge variant="destructive">Rejected</Badge>;
      case "Suspends":
        return <Badge variant="destructive">Suspended</Badge>;
      case "Active":
        return <Badge className="bg-green-500 text-white">Active</Badge>;
      case "Inactive":
        return <Badge variant="outline">Inactive</Badge>;
      case "Running":
        return <Badge className="bg-green-500 text-white">Running</Badge>;
      case "Pending":
        return <Badge className="bg-yellow-500 text-white">Pending</Badge>;
      case "Failed":
        return <Badge variant="destructive">Failed</Badge>;
      case "Succeeded":
        return <Badge className="bg-green-500 text-white">Succeeded</Badge>;
      default:
        return <Badge variant="outline">{state}</Badge>;
    }
  };

  const renderResourceUsageSection = () => {
    if (isLoadingResourceUsage) {
      return (
        <div className="flex justify-center items-center py-8">
          <div className="flex items-center gap-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
            <span>Loading resource usage...</span>
          </div>
        </div>
      );
    }

    if (resourceUsageError) {
      return (
        <div className="p-4 border border-red-300 bg-red-50 rounded-md">
          <p className="text-red-500">
            Error loading resource usage: {resourceUsageError}
          </p>
        </div>
      );
    }

    if (!resourceUsage) {
      return (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="rounded-full bg-gray-100 p-3 mb-4">
            <Activity className="h-6 w-6 text-gray-500" />
          </div>
          <h3 className="text-lg font-medium">No Resource Data</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Resource usage information is not available.
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {/* Resource Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* CPU Usage */}
          <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
            <div className="rounded-full bg-blue-100 p-2">
              <Cpu className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">CPU Usage</p>
              <p className="text-lg font-semibold">
                {formatCpu(resourceUsage.totalCpuMillicores)}
              </p>
              <p className="text-xs text-muted-foreground">
                {resourceUsage.totalCpuMillicores.toFixed(3)} millicores
              </p>
            </div>
          </div>

          {/* Memory Usage */}
          <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
            <div className="rounded-full bg-green-100 p-2">
              <MemoryStick className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Memory Usage</p>
              <p className="text-lg font-semibold">
                {formatMemory(resourceUsage.totalMemoryMiB)}
              </p>
              <p className="text-xs text-muted-foreground">
                {resourceUsage.totalMemoryMiB.toFixed(2)} MiB
              </p>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
          <div>
            <p className="text-sm text-muted-foreground">Namespace</p>
            <p className="font-medium font-mono text-sm">
              {resourceUsage.namespace}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Last Updated</p>
            <p className="font-medium text-sm">
              {formatDate(resourceUsage.retrievedAt)}
            </p>
          </div>
        </div>
      </div>
    );
  };

  const renderPodsSection = () => {
    if (isLoadingPods) {
      return (
        <div className="flex justify-center items-center py-8">
          <div className="flex items-center gap-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
            <span>Loading pods...</span>
          </div>
        </div>
      );
    }

    if (podsError) {
      return (
        <div className="p-4 border border-red-300 bg-red-50 rounded-md">
          <p className="text-red-500">Error loading pods: {podsError}</p>
        </div>
      );
    }

    if (!podsData || podsData.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="rounded-full bg-gray-100 p-3 mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gray-500"
            >
              <rect width="7" height="7" x="3" y="3" rx="1" />
              <rect width="7" height="7" x="14" y="3" rx="1" />
              <rect width="7" height="7" x="14" y="14" rx="1" />
              <rect width="7" height="7" x="3" y="14" rx="1" />
            </svg>
          </div>
          <h3 className="text-lg font-medium">No Pods Found</h3>
          <p className="text-sm text-muted-foreground mt-1">
            There are currently no pods running for this API.
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-3">
        <h3 className="text-lg font-medium mb-2">
          Kubernetes Pods ({podsData.length})
        </h3>
        {podsData.map((pod, index) => (
          <Collapsible
            key={index}
            open={expandedPods[pod.name]}
            onOpenChange={() => togglePodExpansion(pod.name)}
          >
            <div className="border rounded-lg">
              <CollapsibleTrigger asChild>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-t-lg hover:bg-gray-100 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-blue-100 p-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-blue-600"
                      >
                        <rect width="7" height="7" x="3" y="3" rx="1" />
                        <rect width="7" height="7" x="14" y="3" rx="1" />
                        <rect width="7" height="7" x="14" y="14" rx="1" />
                        <rect width="7" height="7" x="3" y="14" rx="1" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-sm">{pod.name}</p>
                      <p className="text-xs text-muted-foreground">Pod</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStateBadge(pod.status)}
                    {expandedPods[pod.name] ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </div>
                </div>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <div className="p-4 border-t">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      <span className="font-medium text-sm">Pod Logs</span>
                    </div>
                    {podLogs[pod.name] && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          copyLogsToClipboard(pod.name, podLogs[pod.name]!.logs)
                        }
                        className="flex items-center gap-1"
                      >
                        {copiedLogs[pod.name] ? (
                          <>
                            <Check className="h-3 w-3" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </Button>
                    )}
                  </div>

                  {loadingLogs[pod.name] && (
                    <div className="flex justify-center items-center py-8">
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
                        <span>Loading logs...</span>
                      </div>
                    </div>
                  )}

                  {podLogs[pod.name] && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground">
                        <div>
                          <span className="font-medium">Namespace:</span>{" "}
                          {podLogs[pod.name]!.namespace}
                        </div>
                        <div>
                          <span className="font-medium">Retrieved:</span>{" "}
                          {formatDate(podLogs[pod.name]!.retrievedAt)}
                        </div>
                        {podLogs[pod.name]!.containerName && (
                          <div>
                            <span className="font-medium">Container:</span>{" "}
                            {podLogs[pod.name]!.containerName}
                          </div>
                        )}
                      </div>

                      <div className="bg-black text-green-400 p-4 rounded-md font-mono text-xs overflow-x-auto max-h-96 overflow-y-auto">
                        <pre className="whitespace-pre-wrap">
                          {podLogs[pod.name]!.logs}
                        </pre>
                      </div>
                    </div>
                  )}

                  {!loadingLogs[pod.name] && !podLogs[pod.name] && (
                    <div className="text-center py-4 text-muted-foreground">
                      <p>Failed to load logs for this pod</p>
                    </div>
                  )}
                </div>
              </CollapsibleContent>
            </div>
          </Collapsible>
        ))}
      </div>
    );
  };

  const renderAccessPointsSection = () => {
    const node = getNodeData();
    if (!node?.subdomains || node.subdomains.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="rounded-full bg-gray-100 p-3 mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gray-500"
            >
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          </div>
          <h3 className="text-lg font-medium">No Access Points</h3>
          <p className="text-sm text-muted-foreground mt-1">
            There are no access points available for this API.
          </p>
        </div>
      );
    }

    return (
      <div>
        <h3 className="text-lg font-medium mb-2">Access Points</h3>
        <Card className="p-4">
          <ul className="space-y-2">
            {node.subdomains.map((subdomain: string, index: number) => (
              <li key={index} className="break-all">
                <a
                  href={`https://${subdomain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  {subdomain}
                </a>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    );
  };

  const renderResourceLabelsSection = () => {
    const node = getNodeData();
    if (!node?.resourceLabels || node.resourceLabels.length === 0) return null;

    return (
      <div className="mt-6">
        <h3 className="text-lg font-medium mb-2">Resource Labels</h3>
        <Card className="p-4">
          <div className="flex flex-wrap gap-2">
            {node.resourceLabels.map((label: string, index: number) => (
              <Badge key={index} variant="outline">
                {label}
              </Badge>
            ))}
          </div>
        </Card>
      </div>
    );
  };

  const renderEnvironmentVariablesSection = () => {
    const node = getNodeData();
    if (
      !node?.environmentVariables ||
      Object.keys(node.environmentVariables).length === 0
    )
      return null;

    return (
      <div className="mt-6">
        <h3 className="text-lg font-medium mb-2">Environment Variables</h3>
        <Card className="p-4">
          <pre className="text-sm bg-gray-50 p-3 rounded overflow-x-auto">
            {JSON.stringify(node.environmentVariables, null, 2)}
          </pre>
        </Card>
      </div>
    );
  };

  const renderApiKeySection = () => {
    const node = getNodeData();
    if (!node?.apiKey) return null;

    return (
      <div className="mt-6">
        <h3 className="text-lg font-medium mb-2">API Key</h3>
        <Card className="p-4">
          <p className="font-mono text-sm bg-gray-50 p-3 rounded overflow-x-auto">
            {node.apiKey}
          </p>
        </Card>
      </div>
    );
  };

  // Render information tab content
  const renderInformationTab = () => {
    const node = getNodeData();
    if (!node && !apiDetails) return renderEmptyState();

    // Get the API name from either source
    const apiName = apiDetails?.name || node?.name || "Unnamed API";
    const apiState = apiDetails?.state || node?.state || "Unknown";

    return (
      <div className="space-y-6">
        {/* API Overview */}
        {renderSection(
          "API Overview",
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{apiName}</h2>
              {getStateBadge(apiState)}
            </div>

            {apiDetails?.description && (
              <p className="text-gray-600">{apiDetails.description}</p>
            )}

            {apiDetails?.category && (
              <div>
                <span className="text-sm text-muted-foreground mr-2">
                  Category:
                </span>
                <CategoryDisplay categoryId={apiDetails.category} />
              </div>
            )}
          </div>
        )}

        {/* Deployment Information */}
        {renderSection(
          "Deployment Information",
          <div className="grid grid-cols-2 gap-4">
            {node?.interval && (
              <div>
                <p className="text-sm text-muted-foreground">Update Interval</p>
                <p className="font-medium">{node.interval}</p>
              </div>
            )}

            {node?.state && (
              <div>
                <p className="text-sm text-muted-foreground">Node Status</p>
                {getStateBadge(node.state)}
              </div>
            )}

            {node?.replicaNumber !== undefined && (
              <div>
                <p className="text-sm text-muted-foreground">Replica Number</p>
                <p className="font-medium">{node.replicaNumber}</p>
              </div>
            )}

            {node?.isDeleted !== undefined && (
              <div>
                <p className="text-sm text-muted-foreground">Is Deleted</p>
                <p className="font-medium">{node.isDeleted ? "Yes" : "No"}</p>
              </div>
            )}
          </div>
        )}

        {/* Timeline */}
        {renderSection(
          "Timeline",
          <div className="space-y-3">
            {node?.createdAt && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Created</span>
                <span>{formatDate(node.createdAt)}</span>
              </div>
            )}

            {node?.updatedAt && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">
                  Last Updated
                </span>
                <span>{formatDate(node.updatedAt)}</span>
              </div>
            )}

            {apiDetails?.submittedAt && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Submitted</span>
                <span>{formatDate(apiDetails.submittedAt)}</span>
              </div>
            )}

            {apiDetails?.publishedAt && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Published</span>
                <span>{formatDate(apiDetails.publishedAt)}</span>
              </div>
            )}

            {node?.outdateAt && (
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">
                  Outdate At
                </span>
                <span>{formatDate(node.outdateAt)}</span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // Render empty state
  const renderEmptyState = () => (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="rounded-full bg-gray-100 p-3 mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-gray-500"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M7 7h10" />
          <path d="M7 12h10" />
          <path d="M7 17h10" />
        </svg>
      </div>
      <h3 className="text-lg font-medium">No Node Available</h3>
      <p className="text-sm text-muted-foreground mt-1">
        There is currently no Node information to display.
      </p>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px]">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle>Node Information</DialogTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-1"
          >
            <RefreshCw
              className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
            />
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </Button>
        </DialogHeader>

        {isLoading && !isRefreshing ? (
          <div className="flex justify-center items-center h-40">
            <div className="flex items-center gap-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
              <p>Loading API data...</p>
            </div>
          </div>
        ) : error ? (
          <div className="p-4 border border-red-300 bg-red-50 rounded-md">
            <p className="text-red-500">Error: {error}</p>
          </div>
        ) : (
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="information">Information</TabsTrigger>
              <TabsTrigger value="pods">
                Pods {podsData.length > 0 && `(${podsData.length})`}
              </TabsTrigger>
              <TabsTrigger value="endpoints">Endpoints & Usage</TabsTrigger>
            </TabsList>

            <ScrollArea className="h-[500px] mt-4 pr-4">
              <TabsContent value="information" className="space-y-4">
                {renderInformationTab()}
              </TabsContent>

              <TabsContent value="pods" className="space-y-4">
                {renderPodsSection()}
              </TabsContent>

              <TabsContent value="endpoints" className="space-y-6">
                {renderResourceUsageSection()}
                {renderAccessPointsSection()}
                {renderResourceLabelsSection()}
                {renderEnvironmentVariablesSection()}
                {renderApiKeySection()}
              </TabsContent>
            </ScrollArea>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  );
};

"use client";

import { useState, useEffect } from "react";
import { SystemConfigDisplay } from "@/components/admin/ConfigCurrent";
import { SystemConfigForm } from "@/components/admin/SystemConfigForm";
import { ConfirmDialog } from "@/components/admin/ConfirmUpdateSystemDialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export interface SystemConfig {
  id: string;
  updatedAt: string;
  isDeleted: boolean;
  createdAt: string;
  applyFrom: string;
  configs: {
    maxActiveNode: number;
    serverWarningThreshold: number;
    apiCommissionPer1000Request: number;
    downgradeFee: number;
    faq: string;
    termsOfService: string;
  };
  notes: string;
}

export default function AdminSystem() {
  const [config, setConfig] = useState<SystemConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  //   const [updateStatus, setUpdateStatus] = useState<{
  //     success: boolean;
  //     message: string;
  //   } | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingConfig, setPendingConfig] = useState<SystemConfig | null>(null);
  const [activeTab, setActiveTab] = useState("view");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchSystemConfig();
  }, []);

  const fetchSystemConfig = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        "https://apihub-official.duckdns.org/api/system-config/current"
      );
      const result = await response.json();

      if (result.success) {
        setConfig(result.data);
      } else {
        setError(result.message || "Failed to fetch system configuration");
        toast({
          variant: "destructive",
          title: "Error",
          description: result.message || "Failed to fetch system configuration",
        });
      }
    } catch (err) {
      setError("Error connecting to the server");
      toast({
        variant: "destructive",
        title: "Connection Error",
        description: "Error connecting to the server",
      });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateRequest = (updatedConfig: SystemConfig) => {
    setPendingConfig(updatedConfig);
    setShowConfirmDialog(true);
  };

  const handleConfirmUpdate = async () => {
    if (!pendingConfig) return;

    setShowConfirmDialog(false);
    setIsSubmitting(true);
    await updateSystemConfig(pendingConfig);
    setPendingConfig(null);
    setIsSubmitting(false);
  };

  const handleCancelUpdate = () => {
    setShowConfirmDialog(false);
    setPendingConfig(null);
  };

  const updateSystemConfig = async (updatedConfig: SystemConfig) => {
    try {
      const response = await fetch(
        `https://apihub-official.duckdns.org/api/system-config/${updatedConfig.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedConfig),
        }
      );

      // Check if response is ok first
      if (!response.ok) {
        throw new Error(`Server responded with status: ${response.status}`);
      }

      // Check if there's content to parse
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const text = await response.text();

        // Only try to parse if there's actual content
        if (text.trim()) {
          try {
            const result = JSON.parse(text);
            if (result.success) {
              setConfig(result.data);
              toast({
                title: "Success",
                description: "System configuration updated successfully",
              });
              // Switch to view tab after successful update
              setActiveTab("view");
            } else {
              toast({
                variant: "destructive",
                title: "Update Failed",
                description:
                  result.message || "Failed to update system configuration",
              });
            }
          } catch (parseError) {
            console.error("JSON parse error:", parseError);
            toast({
              variant: "destructive",
              title: "Error",
              description:
                "Error parsing server response. The update may have succeeded, please refresh to verify.",
            });
          }
        } else {
          // Empty response but status was OK
          toast({
            title: "Success",
            description: "Update successful. Refreshing data...",
          });
          // Refresh the data since we can't rely on the response
          fetchSystemConfig();
          // Switch to view tab after successful update
          setActiveTab("view");
        }
      } else {
        // Non-JSON response
        toast({
          title: "Success",
          description: "Update successful. Refreshing data...",
        });
        // Refresh the data since we can't rely on the response
        fetchSystemConfig();
        // Switch to view tab after successful update
        setActiveTab("view");
      }
    } catch (err) {
      console.error("Update error:", err);
      toast({
        variant: "destructive",
        title: "Error",
        description:
          err instanceof Error ? err.message : "Error connecting to the server",
      });
    }
  };

  return (
    <div className="pb-20">
      <h1 className="text-2xl font-bold mb-4">System Configuration</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          Error: {error}
        </div>
      )}

      {loading ? (
        <Card className="border-none shadow-md">
          <CardContent className="pt-6">
            <div className="flex items-center justify-center h-40">
              <div className="flex flex-col items-center gap-2">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
                <p>Loading system configuration...</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : config ? (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full max-w-md"
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="view">View Configuration</TabsTrigger>
                <TabsTrigger value="edit">Edit Configuration</TabsTrigger>
              </TabsList>
            </Tabs>

            {activeTab === "edit" && (
              <Button
                onClick={() =>
                  pendingConfig && handleUpdateRequest(pendingConfig)
                }
                disabled={isSubmitting || !pendingConfig}
                className="h-9 bg-slate-900 hover:bg-slate-800"
              >
                {isSubmitting ? "Updating..." : "Update Configuration"}
              </Button>
            )}
          </div>

          {activeTab === "view" ? (
            <SystemConfigDisplay config={config} />
          ) : (
            <SystemConfigForm
              config={config}
              onUpdate={setPendingConfig}
              pendingConfig={pendingConfig}
            />
          )}
        </div>
      ) : null}

      {showConfirmDialog && pendingConfig && (
        <ConfirmDialog
          isOpen={showConfirmDialog}
          onConfirm={handleConfirmUpdate}
          onCancel={handleCancelUpdate}
          title="Confirm System Update"
          description="Are you sure you want to update the system configuration? This action will affect all users and services."
        />
      )}
    </div>
  );
}

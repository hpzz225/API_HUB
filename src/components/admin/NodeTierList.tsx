"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  SaveIcon,
  XIcon,
  PencilIcon,
  CheckIcon,
  CalendarIcon,
} from "lucide-react";
import type { NodeTierSchemaType } from "@/validation/nodetierSchema";
import { NodeTierDetail } from "./NodeTierDetail";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NodeTierForm } from "./NodeTierForm";
import { log } from "@/lib/utils";

// Define a type for the history tier configuration
interface TierConfiguration {
  applyFrom: string;
  tiers: NodeTierSchemaType[];
  notes: string;
  id: string;
  updatedAt: string;
  isDeleted: boolean;
  createdAt: string;
}

interface NodeTierListProps {
  currentTiers: NodeTierSchemaType[];
  historyConfigurations: TierConfiguration[];
  onSaveTiers: (tiers: NodeTierSchemaType[]) => void;
}

export function NodeTierList({
  currentTiers,
  historyConfigurations,
  onSaveTiers,
}: NodeTierListProps) {
  // Keep track of the original tiers for comparison and reset
  const [originalTiers] = useState<NodeTierSchemaType[]>(currentTiers);

  // Working copy of tiers that will be edited
  const [editableTiers, setEditableTiers] =
    useState<NodeTierSchemaType[]>(currentTiers);

  // Track which tiers are currently being edited
  const [editingTierIds, setEditingTierIds] = useState<string[]>([]);

  // Track if there are any pending changes
  const [hasChanges, setHasChanges] = useState(false);

  const [selectedTier, setSelectedTier] = useState<NodeTierSchemaType | null>(
    null
  );
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"current" | "history">("current");
  log("activeTab", activeTab);
  // State for selected history configuration
  const [selectedConfigId, setSelectedConfigId] = useState<string>(
    historyConfigurations && historyConfigurations.length > 0
      ? historyConfigurations[0].id
      : ""
  );

  const handleView = (tier: NodeTierSchemaType) => {
    if (!editingTierIds.includes(tier.id)) {
      setSelectedTier(tier);
      setIsViewDialogOpen(true);
    }
  };

  const handleEdit = (tierId: string) => {
    setEditingTierIds([...editingTierIds, tierId]);
  };

  const handleFinishEdit = (
    tierId: string,
    updatedTier: NodeTierSchemaType
  ) => {
    console.log("Finishing edit for tier:", tierId, updatedTier);
    // Update the tier in our working copy
    setEditableTiers((tiers) =>
      tiers.map((tier) => (tier.id === tierId ? updatedTier : tier))
    );

    // Remove from editing state
    setEditingTierIds((ids) => ids.filter((id) => id !== tierId));

    // Mark that we have pending changes
    setHasChanges(true);
  };

  const handleCancelEdit = (tierId: string) => {
    // Find the original tier and reset to it
    const originalTier = originalTiers.find((tier) => tier.id === tierId);
    if (originalTier) {
      setEditableTiers((tiers) =>
        tiers.map((tier) => (tier.id === tierId ? originalTier : tier))
      );
    }

    // Remove from editing state
    setEditingTierIds((ids) => ids.filter((id) => id !== tierId));
  };

  const handleSaveAll = () => {
    console.log("Saving all tiers:", editableTiers);
    // Send all tiers to the API
    onSaveTiers(editableTiers);
    setHasChanges(false);
  };

  const handleCancelAll = () => {
    // Reset to original tiers
    setEditableTiers([...originalTiers]);
    setEditingTierIds([]);
    setHasChanges(false);
  };

  // Format price in Vietnamese dong
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Get the selected history configuration
  const getSelectedHistoryConfig = () => {
    if (!historyConfigurations || historyConfigurations.length === 0) {
      return null;
    }

    return (
      historyConfigurations.find((config) => config.id === selectedConfigId) ||
      historyConfigurations[0]
    );
  };

  // Get tiers from the selected history configuration
  const getHistoryTiers = () => {
    const config = getSelectedHistoryConfig();
    return config ? config.tiers : [];
  };

  return (
    <div className="">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {hasChanges && (
            <Button
              onClick={handleSaveAll}
              className="bg-green-600 hover:bg-green-700"
            >
              <SaveIcon className="h-4 w-4 mr-2" />
              Save All Changes
            </Button>
          )}
          {(hasChanges || editingTierIds.length > 0) && (
            <Button variant="outline" onClick={handleCancelAll}>
              <XIcon className="h-4 w-4 mr-2" />
              Cancel All
            </Button>
          )}
        </div>
      </div>

      {hasChanges && (
        <div className="bg-amber-50 border border-amber-200 rounded-md p-3 text-amber-800 flex items-center justify-between">
          <div>
            <span className="font-medium">You have unsaved changes.</span> Click
            "Save All Changes" when you're done editing.
          </div>
          {/* <Button
            size="sm"
            onClick={handleSaveAll}
            className="bg-green-600 hover:bg-green-700"
          >
            <SaveIcon className="h-4 w-4 mr-2" />
            Save Now
          </Button> */}
        </div>
      )}

      <Tabs
        defaultValue="current"
        className="w-full"
        onValueChange={(value) => setActiveTab(value as "current" | "history")}
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="current">Current Tiers</TabsTrigger>
          <TabsTrigger value="history">History Tiers</TabsTrigger>
        </TabsList>

        <TabsContent value="current">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {editableTiers && editableTiers.length > 0 ? (
              editableTiers.map((tier) => (
                <div key={tier.id}>
                  {editingTierIds.includes(tier.id) ? (
                    <NodeTierForm
                      tier={tier}
                      onSave={(updatedTier) =>
                        handleFinishEdit(tier.id, updatedTier)
                      }
                      onCancel={() => handleCancelEdit(tier.id)}
                    />
                  ) : (
                    <Card
                      className={`cursor-pointer hover:shadow-md transition-shadow ${
                        hasChanges &&
                        !originalTiers.some((t) => t.id === tier.id)
                          ? "border-green-400"
                          : ""
                      }`}
                      onClick={() => handleView(tier)}
                    >
                      {hasChanges &&
                        originalTiers.some(() => {
                          const original = originalTiers.find(
                            (ot) => ot.id === tier.id
                          );
                          return (
                            original &&
                            JSON.stringify(original) !== JSON.stringify(tier)
                          );
                        }) && (
                          <div className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full p-1">
                            <CheckIcon className="h-4 w-4" />
                          </div>
                        )}
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle>{tier.name}</CardTitle>
                            <div className="text-sm text-muted-foreground">
                              Tier Value: {tier.tierValue}
                            </div>
                          </div>
                          <Badge
                            variant={tier.forProvider ? "secondary" : "default"}
                          >
                            {tier.forProvider ? "Provider" : "Client"}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium mb-1">
                              Pricing
                            </h4>
                            <div className="space-y-2">
                              {tier.prices &&
                                tier.prices.map((price) => (
                                  <div
                                    key={price.interval}
                                    className="p-2 border rounded-sm"
                                  >
                                    <div className="flex items-baseline">
                                      <span className="text-sm text-muted-foreground mr-1">
                                        {price.interval}:
                                      </span>
                                      <span className="font-medium">
                                        {formatPrice(price.amount)}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium mb-1">
                              Resources
                            </h4>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div>
                                CPU: {tier.requestsCpu} / {tier.limitsCpu}
                              </div>
                              <div>
                                Memory: {tier.requestsMemory} /{" "}
                                {tier.limitsMemory}
                              </div>
                              <div className="col-span-2">
                                Max Pods: {tier.maxPod}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEdit(tier.id);
                          }}
                        >
                          <PencilIcon className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                      </CardFooter>
                    </Card>
                  )}
                </div>
              ))
            ) : (
              <div className="col-span-4 text-center py-8 text-muted-foreground">
                No current tiers available
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="history">
          {historyConfigurations && historyConfigurations.length > 0 ? (
            <>
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Select Configuration:</span>
                </div>
                <Select
                  value={selectedConfigId}
                  onValueChange={setSelectedConfigId}
                >
                  <SelectTrigger className="w-full md:w-[350px]">
                    <SelectValue placeholder="Select a configuration" />
                  </SelectTrigger>
                  <SelectContent>
                    {historyConfigurations.map((config) => (
                      <SelectItem key={config.id} value={config.id}>
                        {formatDate(config.applyFrom)} - {config.notes}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {getHistoryTiers().length > 0 ? (
                  getHistoryTiers().map((tier) => (
                    <Card
                      key={tier.id}
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => handleView(tier)}
                    >
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle>{tier.name}</CardTitle>
                            <div className="text-sm text-muted-foreground">
                              Tier Value: {tier.tierValue}
                            </div>
                          </div>
                          <Badge
                            variant={tier.forProvider ? "secondary" : "default"}
                          >
                            {tier.forProvider ? "Provider" : "Client"}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium mb-1">
                              Pricing
                            </h4>
                            <div className="space-y-2">
                              {tier.prices &&
                                tier.prices.map((price) => (
                                  <div
                                    key={price.interval}
                                    className="p-2 border rounded-sm"
                                  >
                                    <div className="flex items-baseline">
                                      <span className="text-sm text-muted-foreground mr-1">
                                        {price.interval}:
                                      </span>
                                      <span className="font-medium">
                                        {formatPrice(price.amount)}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium mb-1">
                              Resources
                            </h4>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div>
                                CPU: {tier.requestsCpu} / {tier.limitsCpu}
                              </div>
                              <div>
                                Memory: {tier.requestsMemory} /{" "}
                                {tier.limitsMemory}
                              </div>
                              <div className="col-span-2">
                                Max Pods: {tier.maxPod}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="col-span-4 text-center py-8 text-muted-foreground">
                    No tiers available for this configuration
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No history configurations available
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* View Dialog */}
      {selectedTier && (
        <NodeTierDetail
          tier={selectedTier}
          isOpen={isViewDialogOpen}
          onClose={() => setIsViewDialogOpen(false)}
        />
      )}
    </div>
  );
}

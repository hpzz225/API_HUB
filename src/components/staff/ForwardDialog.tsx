/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { X } from "lucide-react";

interface ForwardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  filteredServicesByProvider: Record<
    string,
    { provider: { id: string; name: string }; services: any[] }
  >;
  selectedProviders: string[];
  services: any[];
  providers: any[];
  loadingAction: boolean;
  onSelectProvider: (serviceId: string, checked: boolean) => void;
  onClearSelection: () => void;
  onForward: () => void;
}

export function ForwardDialog({
  open,
  onOpenChange,
  filteredServicesByProvider,
  selectedProviders,
  services,
  providers,
  loadingAction,
  onSelectProvider,
  onClearSelection,
  onForward,
}: ForwardDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Forward to Provider</DialogTitle>
          <DialogDescription>
            Select service providers to forward this ticket to.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <ScrollArea className="h-[300px] pr-4">
            {Object.keys(filteredServicesByProvider).length === 0 ? (
              <div className="text-center p-4 text-gray-500">
                All available providers are already assigned to this ticket.
              </div>
            ) : (
              Object.values(filteredServicesByProvider).map(
                ({ provider, services }) => (
                  <div key={provider.id} className="mb-4">
                    <h4 className="text-sm font-semibold bg-gray-100 p-2 rounded-md mb-2">
                      {provider.name}
                    </h4>
                    <div className="space-y-2 pl-2">
                      {services.map((service) => (
                        <div
                          key={service.id}
                          className="flex items-start space-x-2"
                        >
                          <Checkbox
                            id={service.id}
                            checked={selectedProviders.includes(service.id)}
                            onCheckedChange={(checked) => {
                              onSelectProvider(service.id, checked as boolean);
                            }}
                          />
                          <div className="grid gap-1.5 leading-none">
                            <label
                              htmlFor={service.id}
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              {service.name ||
                                `Service ${service.id.substring(0, 6)}`}
                            </label>
                            {/* {service.description && (
                              <p className="text-xs text-muted-foreground">
                                {service.description}
                              </p>
                            )} */}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )
            )}
          </ScrollArea>
        </div>

        {/* Selected providers display */}
        {selectedProviders.length > 0 && (
          <div className="border-t pt-4">
            <h4 className="text-sm font-medium mb-2">Selected providers:</h4>
            <div className="flex flex-wrap gap-2">
              {selectedProviders.map((serviceId) => {
                const service = services.find((s) => s.id === serviceId);
                const provider = providers.find(
                  (p) => p.id === service?.ownerId
                );
                return (
                  <Badge
                    key={serviceId}
                    variant="secondary"
                    className="flex items-center gap-1 py-1 px-2"
                  >
                    <span className="font-medium">
                      {service?.name || serviceId.substring(0, 8)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      ({provider?.name || "Unknown"})
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProvider(serviceId, false);
                      }}
                      className="ml-1 hover:bg-gray-200 rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                );
              })}
            </div>
          </div>
        )}

        <DialogFooter className="flex justify-between">
          <Button
            variant="outline"
            onClick={onClearSelection}
            disabled={selectedProviders.length === 0}
          >
            Clear Selection
          </Button>
          <Button
            onClick={onForward}
            disabled={selectedProviders.length === 0 || loadingAction}
          >
            {loadingAction ? "Forwarding..." : "Forward Selected"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import type React from "react";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Cpu,
  MemoryStickIcon as Memory,
  Server,
  Package,
  Info,
} from "lucide-react";
import type { NodeTierSchemaType } from "@/validation/nodetierSchema";

interface NodeTierDetailProps {
  tier: NodeTierSchemaType;
  isOpen: boolean;
  onClose: () => void;
}

export function NodeTierDetail({ tier, isOpen, onClose }: NodeTierDetailProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Format price in Vietnamese dong
  const formatPrice = (amount: number) => {
    try {
      return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
        maximumFractionDigits: 0,
      }).format(amount);
    } catch (error) {
      console.error("Error formatting price:", error);
      return `${amount.toLocaleString()} VND`;
    }
  };

  if (!tier && mounted) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden border">
        <DialogHeader className="px-6 py-3 bg-gray-50 border-b">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-gray-500" />
              <DialogTitle className="text-lg font-medium">
                {tier.name}
              </DialogTitle>
            </div>
            <Badge
              variant={tier.forProvider ? "secondary" : "default"}
              className="mr-6"
            >
              {tier.forProvider ? "Provider" : "Client"}
            </Badge>
          </div>
          <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
            <span>Tier Value:</span>
            <Badge
              variant="secondary"
              className="rounded-full text-xs px-2 py-0 bg-gray-200"
            >
              {tier.tierValue}
            </Badge>
          </div>
        </DialogHeader>

        <div className="p-4 space-y-4">
          {/* Description and Pricing in a grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Description Section */}
            <section className="space-y-1.5">
              <SectionHeader
                icon={<Info className="h-3.5 w-3.5" />}
                title="Description"
              />
              <p className="text-sm leading-tight text-gray-700">
                {tier.description || "No description provided."}
              </p>
            </section>

            {/* Pricing Section */}
            <section className="space-y-1.5">
              <SectionHeader title="Pricing" />
              <div className="space-y-1.5">
                {tier.prices.map((price) => (
                  <div
                    key={price.interval}
                    className="border rounded p-2 bg-white"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-700 uppercase">
                        {price.interval}:
                      </span>
                      <span className="font-medium">
                        {formatPrice(price.amount)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Resource Allocation Section */}
          <section className="space-y-2">
            <SectionHeader title="Resource Allocation" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* CPU Resources */}
              <div className="space-y-2">
                <h4 className="text-xs font-medium text-black uppercase tracking-wider flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5" /> CPU
                </h4>
                <div className="space-y-2">
                  <CompactResourceItem
                    label="Requests"
                    value={tier.requestsCpu}
                  />
                  <CompactResourceItem label="Limits" value={tier.limitsCpu} />
                </div>
              </div>

              {/* Memory Resources */}
              <div className="space-y-2">
                <h4 className="text-xs font-medium text-black uppercase tracking-wider flex items-center gap-1.5">
                  <Memory className="h-3.5 w-3.5" /> Memory
                </h4>
                <div className="space-y-2">
                  <CompactResourceItem
                    label="Requests"
                    value={tier.requestsMemory}
                  />
                  <CompactResourceItem
                    label="Limits"
                    value={tier.limitsMemory}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Pod Configuration Section */}
          <section className="space-y-2">
            <h4 className="text-xs font-medium text-black uppercase tracking-wider flex items-center gap-1.5">
              <Server className="h-3.5 w-3.5" /> Pod Configuration
            </h4>
            <div className="border rounded p-2 flex items-center justify-between bg-white">
              <span className="text-sm text-gray-700">Maximum Pods</span>
              <span className="text-sm font-medium bg-gray-100 px-2 py-0.5 rounded">
                {String(tier.maxPod)}
              </span>
            </div>
          </section>
        </div>

        <DialogFooter className="px-2 py-2">
          {/* <Button
            onClick={onClose}
            variant="outline"
            className="h-8 px-4 text-sm"
          >
            Close
          </Button> */}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Helper component for section headers
function SectionHeader({
  icon,
  title,
}: {
  icon?: React.ReactNode;
  title: string;
}) {
  return (
    <h3 className="text-xs font-medium text-black uppercase tracking-wider flex items-center gap-1.5">
      {icon}
      {title}
    </h3>
  );
}

// More compact resource item component
function CompactResourceItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="border rounded p-2 bg-white">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm text-gray-700">{label}</span>
        <span className="text-sm font-medium bg-gray-100 px-2 py-0.5 rounded">
          {value}
        </span>
      </div>
      <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
        <div
          className="bg-gray-700 h-full rounded-full"
          style={{ width: `${Math.min(Number.parseFloat(value) * 10, 100)}%` }}
        ></div>
      </div>
    </div>
  );
}

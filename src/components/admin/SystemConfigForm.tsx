"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { MarkdownPreview } from "./MarkdownPreview";
import type { SystemConfig } from "@/pages/admin/AdminSystem";
interface SystemConfigFormProps {
  config: SystemConfig;
  onUpdate: (updatedConfig: SystemConfig) => void;
  pendingConfig: SystemConfig | null;
}

export function SystemConfigForm({
  config,
  onUpdate,
  pendingConfig,
}: SystemConfigFormProps) {
  const [formData, setFormData] = useState<SystemConfig>({ ...config });
  const [faqTab, setFaqTab] = useState<"edit" | "preview">("edit");
  const [tosTab, setTosTab] = useState<"edit" | "preview">("edit");

  // Update the parent component whenever form data changes
  useEffect(() => {
    onUpdate(formData);
  }, [formData, onUpdate]);

  // If pendingConfig is null, reset to original config
  useEffect(() => {
    if (!pendingConfig) {
      setFormData({ ...config });
    }
  }, [pendingConfig, config]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    if (name.includes(".")) {
      const [parent, child] = name.split(".");

      if (parent === "configs") {
        setFormData({
          ...formData,
          configs: {
            ...formData.configs,
            [child]: value,
          },
        });
      } else {
        // Handle other nested objects if needed
        console.warn(`Unhandled parent object: ${parent}`);
      }
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name.includes(".")) {
      const [parent, child] = name.split(".");

      if (parent === "configs") {
        setFormData({
          ...formData,
          configs: {
            ...formData.configs,
            [child]: Number.parseFloat(value),
          },
        });
      } else {
        // Handle other nested objects if needed
        console.warn(`Unhandled parent object: ${parent}`);
      }
    } else {
      setFormData({
        ...formData,
        [name]: Number.parseFloat(value),
      });
    }
  };

  const handleSliderChange = (name: string, value: number[]) => {
    const [parent, child] = name.split(".");

    if (parent === "configs") {
      setFormData({
        ...formData,
        configs: {
          ...formData.configs,
          [child]: value[0],
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border-none shadow-md">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 pb-4">
          <CardTitle className="text-lg font-medium">
            System Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {/* Sliders Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <Label
                  htmlFor="configs.maxActiveNode"
                  className="text-sm font-medium"
                >
                  Max Active Nodes
                </Label>
                <span className="text-sm font-semibold bg-slate-100 px-2 py-0.5 rounded-md">
                  {formData.configs.maxActiveNode}
                </span>
              </div>
              <div className="px-1">
                <Slider
                  id="configs.maxActiveNode"
                  min={2}
                  max={15}
                  step={1}
                  value={[formData.configs.maxActiveNode]}
                  onValueChange={(value) =>
                    handleSliderChange("configs.maxActiveNode", value)
                  }
                  className="h-1.5"
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground px-1">
                <span>2</span>
                <span>15</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <Label
                  htmlFor="configs.serverWarningThreshold"
                  className="text-sm font-medium"
                >
                  Server Warning Threshold
                </Label>
                <span className="text-sm font-semibold bg-slate-100 px-2 py-0.5 rounded-md">
                  {Math.round(formData.configs.serverWarningThreshold * 100)}%
                </span>
              </div>
              <div className="px-1">
                <Slider
                  id="configs.serverWarningThreshold"
                  min={0}
                  max={1}
                  step={0.01}
                  value={[formData.configs.serverWarningThreshold]}
                  onValueChange={(value) =>
                    handleSliderChange("configs.serverWarningThreshold", value)
                  }
                  className="h-1.5"
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground px-1">
                <span>0%</span>
                <span>100%</span>
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Currency Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-2">
              <Label
                htmlFor="configs.apiCommissionPer1000Request"
                className="text-sm font-medium"
              >
                API Commission (per 1000 requests)
              </Label>
              <div className="relative">
                <Input
                  id="configs.apiCommissionPer1000Request"
                  name="configs.apiCommissionPer1000Request"
                  type="number"
                  value={formData.configs.apiCommissionPer1000Request}
                  onChange={handleNumberChange}
                  min={0}
                  step={0.01}
                  required
                  className="pl-7 h-9 border-slate-200 focus:border-slate-400"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  ₫
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Vietnamese Dong (₫)
              </p>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="configs.downgradeFee"
                className="text-sm font-medium"
              >
                Downgrade Fee
              </Label>
              <div className="relative">
                <Input
                  id="configs.downgradeFee"
                  name="configs.downgradeFee"
                  type="number"
                  value={formData.configs.downgradeFee}
                  onChange={handleNumberChange}
                  min={0}
                  step={0.01}
                  required
                  className="pl-7 h-9 border-slate-200 focus:border-slate-400"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  ₫
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Vietnamese Dong (₫)
              </p>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Notes Field */}
          <div className="space-y-2">
            <Label htmlFor="notes" className="text-sm font-medium">
              Notes
            </Label>
            <Textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows={2}
              className="resize-none border-slate-200 focus:border-slate-400"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden border-none shadow-md">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 pb-4">
          <CardTitle className="text-lg font-medium">FAQ</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <Tabs
            value={faqTab}
            onValueChange={(value) => setFaqTab(value as "edit" | "preview")}
          >
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="edit">Edit</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
            </TabsList>
            <TabsContent value="edit">
              <Textarea
                id="configs.faq"
                name="configs.faq"
                value={formData.configs.faq}
                onChange={handleInputChange}
                rows={10}
                className="border-slate-200 focus:border-slate-400"
              />
            </TabsContent>
            <TabsContent value="preview">
              <div className="border border-slate-200 rounded-md p-4 min-h-[200px] bg-white">
                <MarkdownPreview content={formData.configs.faq} />
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="overflow-hidden border-none shadow-md">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 pb-4">
          <CardTitle className="text-lg font-medium">
            Terms of Service
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <Tabs
            value={tosTab}
            onValueChange={(value) => setTosTab(value as "edit" | "preview")}
          >
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="edit">Edit</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
            </TabsList>
            <TabsContent value="edit">
              <Textarea
                id="configs.termsOfService"
                name="configs.termsOfService"
                value={formData.configs.termsOfService}
                onChange={handleInputChange}
                rows={10}
                className="border-slate-200 focus:border-slate-400"
              />
            </TabsContent>
            <TabsContent value="preview">
              <div className="border border-slate-200 rounded-md p-4 min-h-[200px] bg-white">
                <MarkdownPreview content={formData.configs.termsOfService} />
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

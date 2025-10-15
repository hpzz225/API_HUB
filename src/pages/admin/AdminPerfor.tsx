import type React from "react";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

export default function PerformancePage() {
  const [config, setConfig] = useState({
    tier1Quality: "90",
    tier2Quality: "80",
    tier3Quality: "70",
    commissionRate: "10",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfig({ ...config, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the config to your backend
    console.log("Saving config:", config);
    toast({
      title: "Configuration Updated",
      description: "Your changes have been saved successfully.",
    });
  };

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">System Configuration</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="tier1Quality">Tier 1 Quality</Label>
          <Input
            id="tier1Quality"
            value={config.tier1Quality}
            onChange={handleChange}
            placeholder="Enter Tier 1 quality"
          />
        </div>
        <div>
          <Label htmlFor="tier2Quality">Tier 2 Quality</Label>
          <Input
            id="tier2Quality"
            value={config.tier2Quality}
            onChange={handleChange}
            placeholder="Enter Tier 2 quality"
          />
        </div>
        <div>
          <Label htmlFor="tier3Quality">Tier 3 Quality</Label>
          <Input
            id="tier3Quality"
            value={config.tier3Quality}
            onChange={handleChange}
            placeholder="Enter Tier 3 quality"
          />
        </div>
        <div>
          <Label htmlFor="commissionRate">Commission Rate (%)</Label>
          <Input
            id="commissionRate"
            type="number"
            value={config.commissionRate}
            onChange={handleChange}
            placeholder="Enter commission rate"
          />
        </div>
        <Button type="submit">Save Configuration</Button>
      </form>
    </>
  );
}

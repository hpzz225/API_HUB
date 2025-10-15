"use client";

import { useNavigate } from "react-router-dom";
import ApisList from "@/components/provider/api-management/api-list/ApiList";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ApiManagementPage() {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 my-20">
      {/* Simple Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            My Provided APIs
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage the APIs you have provided to others.
            <br />
            Control their status, access, and updates to ensure smooth API
            delivery and collaboration.
          </p>
        </div>
        <Button onClick={() => navigate("/provider/new")}>
          <Plus className="h-4 w-4 mr-2" />
          Provide Your API
        </Button>
      </div>

      {/* API List Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <ApisList />
      </div>
    </div>
  );
}

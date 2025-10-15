"use client";

import type React from "react";

import { memo, useState } from "react";
import { Search, Filter, ArrowUpDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SupportTicketsFilterProps {
  onFilterChange: (status: string) => void;
  onSearchChange: (query: string) => void;
  onSortChange: (sortBy: string, direction: "asc" | "desc") => void;
  currentFilter: string;
  currentSort: { field: string; direction: "asc" | "desc" };
}

export const SupportTicketsFilter = memo(function SupportTicketsFilter({
  onFilterChange,
  onSearchChange,
  onSortChange,
  currentFilter,
  currentSort,
}: SupportTicketsFilterProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    onSearchChange(searchQuery);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="flex-1 flex items-center gap-1">
        <Input
          placeholder="Search tickets..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="max-w-sm"
        />
        <Button variant="outline" size="icon" onClick={handleSearch}>
          <Search className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <Select
          value={currentFilter}
          onValueChange={(value) => onFilterChange(value)}
        >
          <SelectTrigger className="w-[180px]">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <SelectValue placeholder="Filter by status" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Tickets</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="inprogress">In Progress</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
            <SelectItem value="escalated">Escalated</SelectItem>
          </SelectContent>
        </Select>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowUpDown className="h-4 w-4" />
              Sort by
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[200px]">
            <DropdownMenuRadioGroup
              value={`${currentSort.field}-${currentSort.direction}`}
              onValueChange={(value) => {
                const [field, direction] = value.split("-") as [
                  string,
                  "asc" | "desc"
                ];
                onSortChange(field, direction);
              }}
            >
              <DropdownMenuRadioItem value="createdAt-desc">
                Created (Newest First)
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="createdAt-asc">
                Created (Oldest First)
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="updatedAt-desc">
                Updated (Newest First)
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="updatedAt-asc">
                Updated (Oldest First)
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
});

SupportTicketsFilter.displayName = "SupportTicketsFilter";

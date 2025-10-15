import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";

export type FilterOptions = {
  role: string | null;
  verificationStatus: string | null;
  banStatus: string | null;
  name: string;
  sortBy: string | null;
};

interface AccountFiltersProps {
  onFilterChange: (filters: FilterOptions) => void;
  className?: string;
}

export default function AccountFilters({
  onFilterChange,
  className,
}: AccountFiltersProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    role: null,
    verificationStatus: null,
    banStatus: null,
    name: "",
    sortBy: null,
  });

  const handleFilterChange = <K extends keyof FilterOptions>(
    key: K,
    value: FilterOptions[K]
  ) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const resetFilters = () => {
    const resetFilters = {
      role: null,
      verificationStatus: null,
      banStatus: null,
      name: "",
      sortBy: null,
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <div className={`bg-card border rounded-md p-4 mb-6 ${className || ""}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium">Filters</h3>
        <Button variant="ghost" size="sm" onClick={resetFilters}>
          <X className="h-4 w-4 mr-2" />
          Reset
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Role Filter */}
        <div className="space-y-2">
          <Label htmlFor="role-filter">Role</Label>
          <Select
            value={filters.role || ""}
            onValueChange={(value) =>
              handleFilterChange("role", value === "all" ? null : value)
            }
          >
            <SelectTrigger id="role-filter">
              <SelectValue placeholder="All Roles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="Staff">Staff</SelectItem>
              <SelectItem value="User">User</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Verification Status Filter */}
        <div className="space-y-2">
          <Label htmlFor="verification-filter">Verification Status</Label>
          <Select
            value={filters.verificationStatus || ""}
            onValueChange={(value) =>
              handleFilterChange(
                "verificationStatus",
                value === "all" ? null : value
              )
            }
          >
            <SelectTrigger id="verification-filter">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="verified">Verified</SelectItem>
              <SelectItem value="not-verified">Not Verified</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Ban Status Filter */}
        <div className="space-y-2">
          <Label htmlFor="ban-filter">Ban Status</Label>
          <Select
            value={filters.banStatus || ""}
            onValueChange={(value) =>
              handleFilterChange("banStatus", value === "all" ? null : value)
            }
          >
            <SelectTrigger id="ban-filter">
              <SelectValue placeholder="All Accounts" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Accounts</SelectItem>
              <SelectItem value="banned">Banned</SelectItem>
              <SelectItem value="active">Active</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Name Filter */}
        <div className="space-y-2">
          <Label htmlFor="name-filter">Name</Label>
          <Input
            id="name-filter"
            placeholder="Filter by name"
            value={filters.name}
            onChange={(e) => handleFilterChange("name", e.target.value)}
          />
        </div>

        {/* Sort By Creation Date */}
        <div className="space-y-2">
          <Label htmlFor="sort-by">Sort By Creation Date</Label>
          <Select
            value={filters.sortBy || ""}
            onValueChange={(value) =>
              handleFilterChange("sortBy", value === "all" ? null : value)
            }
          >
            <SelectTrigger id="sort-by">
              <SelectValue placeholder="Default" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Default</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}

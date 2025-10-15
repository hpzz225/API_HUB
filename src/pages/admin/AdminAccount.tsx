"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { apiConfig } from "@/services/apiConfig";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Search } from "lucide-react";
import { PaginationComponent } from "@/components/admin/AdminPagination";
import UserDetailModal from "@/components/admin/UserDetailModal";
import AccountFilters, {
  type FilterOptions,
} from "@/components/admin/AccountFilters";
import type { UserSchemaType } from "@/validation/accountSchema";
import { store } from "@/store/store";

export default function AdminAccount() {
  const [accounts, setAccounts] = useState<UserSchemaType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const [selectedUser, setSelectedUser] = useState<UserSchemaType | null>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6; // Changed from 10 to 6 accounts per page
  const [totalAccounts, setTotalAccounts] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredAccounts, setFilteredAccounts] = useState<UserSchemaType[]>(
    []
  );
  const [filters, setFilters] = useState<FilterOptions>({
    role: null,
    verificationStatus: null,
    banStatus: null,
    name: "",
    sortBy: "newest", // Default sort to newest
  });

  const [newStaffForm, setNewStaffForm] = useState({
    username: "",
    fullName: "",
    email: "",
    password: "",
  });
  const [isCreatingStaff, setIsCreatingStaff] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const response = await apiConfig.getOdata();
        console.log("Raw API Response:", response.payload.value);

        const filteredAccounts = response.payload.value
          ?.filter((user) => user.role === "Staff" || user.role === "User")
          .map((user) => ({
            ...user,
          }));

        // console.log('Processed Accounts:', filteredAccounts);
        setAccounts(filteredAccounts);
        setTotalAccounts(filteredAccounts.length);
        setFilteredAccounts(filteredAccounts);
      } catch (err) {
        console.error(err);
        setError("Failed to load accounts");
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, []);

  // Apply filters, search, and sorting
  useEffect(() => {
    let filtered = [...accounts];

    // Apply search query
    if (searchQuery.trim() !== "") {
      const lowercaseQuery = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (account) =>
          account.username.toLowerCase().includes(lowercaseQuery) ||
          account.email.toLowerCase().includes(lowercaseQuery) ||
          account.role.toLowerCase().includes(lowercaseQuery)
      );
    }

    // Apply role filter
    if (filters.role) {
      filtered = filtered.filter((account) => account.role === filters.role);
    }

    // Apply verification status filter
    if (filters.verificationStatus) {
      const isVerified = filters.verificationStatus === "verified";
      filtered = filtered.filter(
        (account) => account.isVerified === isVerified
      );
    }

    // Apply ban status filter
    if (filters.banStatus) {
      const isBanned = filters.banStatus === "banned";
      filtered = filtered.filter((account) => account.isSuspended === isBanned);
    }

    // Apply name filter
    if (filters.name) {
      const lowercaseName = filters.name.toLowerCase();
      filtered = filtered.filter(
        (account) =>
          account.username.toLowerCase().includes(lowercaseName) ||
          (account.fullName &&
            account.fullName.toLowerCase().includes(lowercaseName))
      );
    }

    // Apply sorting by creation date
    // Sort by newest by default, even if filters.sortBy is null
    filtered.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      if (filters.sortBy === "oldest") {
        return dateA - dateB; // Oldest first (ascending)
      }
      // Default to newest first
      return dateB - dateA; // Newest first (descending)
    });

    setFilteredAccounts(filtered);
    setTotalAccounts(filtered.length);
    setCurrentPage(1); // Reset to first page when filters change
  }, [searchQuery, accounts, filters]);

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  const handleStatusAction = (
    id: string,
    _username: string,
    isSuspended: boolean
  ) => {
    const user = accounts.find((account) => account.id === id);
    if (!user) return;

    if (isSuspended) {
      performStatusToggle(id, isSuspended);
    } else {
      setSelectedUser(user); // Đảm bảo object có đầy đủ thuộc tính
      setConfirmDialogOpen(true);
    }
  };

  const performStatusToggle = async (id: string, isSuspended: boolean) => {
    try {
      if (isSuspended) {
        await apiConfig.unbanUser(id); // Unban if suspended
        toast({
          title: "User Activated",
          description: "The user has been successfully unbanned.",
          variant: "default",
          duration: 3000,
        });
      } else {
        await apiConfig.banUser(id); // Ban if active
        toast({
          title: "User Suspended",
          description: "The user has been successfully banned.",
          variant: "destructive",
          duration: 3000,
        });
      }

      // Update state after successful API call
      setAccounts((prevAccounts) =>
        prevAccounts.map((account) =>
          account.id === id
            ? { ...account, isSuspended: !isSuspended }
            : account
        )
      );

      // Also update filtered accounts
      setFilteredAccounts((prevAccounts) =>
        prevAccounts.map((account) =>
          account.id === id
            ? { ...account, isSuspended: !isSuspended }
            : account
        )
      );
    } catch (error) {
      console.error("Error updating status:", error);
      setError("Failed to update account status");
      toast({
        title: "Error",
        description: "Failed to update account status. Please try again.",
        variant: "destructive",
        duration: 3000,
      });
    } finally {
      // Close the dialog if it was open
      setConfirmDialogOpen(false);
      setSelectedUser(null);
    }
  };

  // Calculate pagination values
  const totalPages = Math.ceil(totalAccounts / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalAccounts);
  const currentAccounts = filteredAccounts.slice(startIndex, endIndex);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setNewStaffForm((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleCreateStaffAccount = async () => {
    try {
      setIsCreatingStaff(true);

      // Validate form data
      if (
        !newStaffForm.username ||
        !newStaffForm.fullName ||
        !newStaffForm.email ||
        !newStaffForm.password
      ) {
        toast({
          title: "Validation Error",
          description: "Please fill in all required fields.",
          variant: "destructive",
          duration: 3000,
        });
        return;
      }

      // Prepare the request payload
      const staffData = {
        ...newStaffForm,
        role: "Staff",
      };
      const getAuthToken = () => {
        const token = store.getState().auth.token;
        if (!token) {
          throw new Error(
            "Authentication token not found. Please log in again."
          );
        }
        return token;
      };
      // Make API call with authorization token
      const token = getAuthToken();
      const response = await fetch(
        "https://apihub-official.duckdns.org/api/accounts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // Add authorization token
          },
          body: JSON.stringify(staffData),
        }
      );

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const result = await response.json();

      // Update local state with the new account
      const newAccount = {
        ...result,
        isSuspended: false,
        isVerified: false,
      };

      setAccounts((prev) => [...prev, newAccount]);
      setFilteredAccounts((prev) => [...prev, newAccount]);

      // Reset form and close dialog
      setNewStaffForm({
        username: "",
        fullName: "",
        email: "",
        password: "",
      });
      setCreateDialogOpen(false);

      toast({
        title: "Success",
        description: "Staff account created successfully.",
        duration: 3000,
      });
    } catch (error) {
      console.error("Error creating staff account:", error);
      toast({
        title: "Error",
        description: "Failed to create staff account. Please try again.",
        variant: "destructive",
        duration: 3000,
      });
    } finally {
      setIsCreatingStaff(false);
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p>Loading account data...</p>
        </div>
      </div>
    );
  if (error) return <p className="text-red-500">{error}</p>;
  const openUserDetail = (user: UserSchemaType) => {
    setSelectedUser(user);
    setIsDetailModalOpen(true);
  };
  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return "N/A";
    try {
      return format(new Date(dateString), "MMM d, yyyy h:mm a"); // e.g., "May 1, 2023 11:22 AM"
    } catch (error) {
      return dateString;
    }
  };
  return (
    <div className="pb-20">
      <h1 className="text-2xl font-bold mb-4">Manage Accounts</h1>

      {/* Search and Create Account Button */}
      <div className="flex justify-between mb-4">
        <div className="relative w-64">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            className="pl-8 w-full"
            placeholder="Search accounts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setCreateDialogOpen(true)}>
              Create New Staff Account
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Staff Account</DialogTitle>
              <DialogDescription>
                Fill in the details to create a new staff account.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="username" className="text-right">
                  Username
                </Label>
                <Input
                  id="username"
                  value={newStaffForm.username}
                  onChange={handleFormChange}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="fullName" className="text-right">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  value={newStaffForm.fullName}
                  onChange={handleFormChange}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={newStaffForm.email}
                  onChange={handleFormChange}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="password" className="text-right">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={newStaffForm.password}
                  onChange={handleFormChange}
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                onClick={handleCreateStaffAccount}
                disabled={isCreatingStaff}
              >
                {isCreatingStaff ? "Creating..." : "Create Account"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Account Filters Component */}
      <AccountFilters onFilterChange={handleFilterChange} />

      <div className="overflow-x-auto">
        <Table className="table-fixed w-full">
          <TableHeader>
            <TableRow>
              <TableHead className="w-2/6">Username</TableHead>
              <TableHead className="w-2/6">Email</TableHead>
              <TableHead className="w-1/6">Role</TableHead>
              <TableHead className="w-2/6">Create At</TableHead>
              <TableHead className="w-1/6">Status</TableHead>
              <TableHead className="w-1/6">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentAccounts.length > 0 ? (
              currentAccounts.map((account) => (
                <TableRow
                  key={account.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => openUserDetail(account)}
                >
                  <TableCell className="truncate">{account.username}</TableCell>
                  <TableCell className="truncate" title={account.email}>
                    {account.email}
                  </TableCell>
                  <TableCell>{account.role}</TableCell>
                  <TableCell> {formatDate(account.createdAt)}</TableCell>

                  <TableCell>
                    {account.isVerified ? "Verified" : "Not Verified"}
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Button
                      variant={account.isSuspended ? "default" : "destructive"}
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusAction(
                          account.id,
                          account.username,
                          account.isSuspended
                        );
                      }}
                    >
                      {account.isSuspended ? "Unban" : "Ban"}
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  No accounts found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Display pagination info */}
      {/* <div className="text-sm text-muted-foreground mt-2 mb-2">
        Showing {startIndex + 1}-{endIndex} of {totalAccounts} accounts
      </div> */}

      {/* UserDetailModal */}
      {selectedUser && (
        <UserDetailModal
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          user={selectedUser}
        />
      )}

      {/* Pagination Component - Always show if there are accounts */}
      {totalAccounts > 0 && (
        <PaginationComponent
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {/* Confirmation Dialog for Ban Action */}
      <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Ban</DialogTitle>
            <DialogDescription>
              Are you sure you want to ban user "{selectedUser?.username}"? This
              will prevent them from accessing the system.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex space-x-2 justify-end">
            <Button
              variant="outline"
              onClick={() => setConfirmDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (selectedUser) {
                  performStatusToggle(
                    selectedUser.id,
                    selectedUser.isSuspended
                  );
                }
              }}
            >
              Ban User
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

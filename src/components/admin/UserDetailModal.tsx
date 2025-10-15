"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, Mail, MapPin, User, Clock } from "lucide-react";
import type { UserSchemaType } from "@/validation/accountSchema";
import { format } from "date-fns";

interface UserDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserSchemaType;
}

export default function UserDetailModal({
  isOpen,
  onClose,
  user,
}: UserDetailModalProps) {
  // Format dates if they exist
  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return "N/A";
    try {
      return format(new Date(dateString), "MMM d, yyyy h:mm a"); // e.g., "May 1, 2023 11:22 AM"
    } catch (error) {
      return dateString;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-center">
            User Profile
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col space-y-5">
          {/* User Avatar and Basic Info */}
          <div className="flex items-center space-x-4">
            <Avatar className="h-16 w-16 border-2 border-primary/10">
              <AvatarImage
                src={user.profilePictureUrl || undefined}
                alt={user.username}
              />
              <AvatarFallback className="bg-gradient-to-br from-primary/80 to-primary/50 text-white">
                {user.username.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-lg font-semibold">{user.username}</h3>
              <div className="flex items-center space-x-2 mt-1">
                <Badge variant={user.role === "Staff" ? "default" : "outline"}>
                  {user.role}
                </Badge>
                <Badge variant={user.isVerified ? "secondary" : "destructive"}>
                  {user.isVerified ? "Verified" : "Not Verified"}
                </Badge>
              </div>
            </div>
          </div>

          {/* User Details */}
          <div className="grid grid-cols-1 gap-3 bg-muted/20 rounded-lg p-3">
            <div className="flex items-start">
              <Mail className="h-4 w-4 text-muted-foreground mt-0.5 mr-2 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="font-medium truncate" title={user.email}>
                  {user.email}
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <User className="h-4 w-4 text-muted-foreground mt-0.5 mr-2 flex-shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Full Name</p>
                <p className="font-medium">{user.fullName || "N/A"}</p>
              </div>
            </div>

            <div className="flex items-start">
              <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 mr-2 flex-shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Address</p>
                <p className="font-medium">
                  {user.address
                    ? `${user.address.street}, ${user.address.city}, ${user.address.country}`
                    : "N/A"}
                </p>
              </div>
            </div>
          </div>

          {/* Timestamps */}
          <div className="grid grid-cols-2 gap-3 bg-muted/20 rounded-lg p-3">
            <div className="flex items-start">
              <CalendarIcon className="h-4 w-4 text-muted-foreground mt-0.5 mr-2 flex-shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Created At</p>
                <p className="font-medium text-sm">
                  {formatDate(user.createdAt)}
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <Clock className="h-4 w-4 text-muted-foreground mt-0.5 mr-2 flex-shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Last Login</p>
                <p className="font-medium text-sm">
                  {formatDate(user.lastLoginAt)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          {/* <Button className="w-full" onClick={onClose}>
            Close
          </Button> */}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

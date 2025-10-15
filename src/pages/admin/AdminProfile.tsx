"use client";

import {
  Loader2,
  RefreshCw,
  User,
  UserCheck,
  Mail,
  Home,
  CalendarIcon,
} from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useProfile } from "@/hooks/use-profile";
import ProfileEditForm from "@/components/profile/ProfileEditForm";

const ProfilePage = () => {
  const { state, actions } = useProfile();
  const { profile, isLoading, isError, error, isFetching } = state;
  const { refetch } = actions;

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p>Loading profile data...</p>
        </div>
      </div>
    );
  }

  if (isError || !profile) {
    return (
      <div className="container mx-auto px-4 pt-[calc(65px+2rem)] pb-8">
        <div className="text-center py-12">
          <p className="text-gray-500">
            {error instanceof Error
              ? error.message
              : "No profile data available"}
          </p>
          <Button
            variant="outline"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            {isFetching ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4 mr-2" />
            )}
            Refresh
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 mt-4 pb-8">
      <div className="relative bg-gradient-to-r from-gray-800 to-black rounded-lg p-6 mb-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <Avatar className="h-24 w-24 sm:h-32 sm:w-32 border-4 border-white">
            <AvatarImage
              src={profile.profilePictureUrl ?? "/default-avatar.png"}
              alt={profile.username}
            />
            <AvatarFallback className="text-3xl bg-gray-700 text-white">
              {profile.username.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="text-center sm:text-left flex-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white">
                  {profile.fullName}
                </h1>
                <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400">
                  <User className="h-4 w-4" />
                  <span>@{profile.username}</span>
                </div>
                <div className="flex gap-2 mt-3 justify-center md:justify-start flex-wrap">
                  <Badge
                    variant="secondary"
                    className="text-primary border-none"
                  >
                    {profile.role}
                  </Badge>
                  {profile.isVerified && (
                    <Badge className="bg-green-500/20 text-green-500 border-none hover:bg-green-900">
                      <UserCheck className="h-3 w-3 mr-1" /> Verified
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="min-h-[400px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">
                  Profile Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium">{profile.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Home className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500">Address</p>
                      <p className="font-medium">
                        {profile.address &&
                        profile.address.street &&
                        profile.address.city &&
                        profile.address.country
                          ? `${profile.address.street}, ${profile.address.city}, ${profile.address.country}`
                          : "Not provided"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <CalendarIcon className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500">Member since</p>
                      <p className="font-medium">
                        {formatDate(profile.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <CalendarIcon className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500">Last login</p>
                      <p className="font-medium">
                        {profile.lastLoginAt
                          ? formatDate(profile.lastLoginAt)
                          : "Never"}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-2">
            <Card className="h-full">
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Edit Profile</h2>
                <ProfileEditForm
                  profile={profile}
                  refetch={refetch}
                  isFetching={isFetching}
                  updateProfile={actions.updateProfile}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

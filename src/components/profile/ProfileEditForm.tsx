'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    type ProfileUpdateFormData,
    ProfileUpdateBody,
    type ProfileResType,
    type ProfileUpdateResType,
} from '@/validation/accountSchema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { handleErrorApi } from '@/lib/utils';
import { RefreshCw, Loader2, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect } from 'react';
import { ImageUpload } from '@/components/customs/image-upload';

interface ProfileEditFormProps {
    profile: ProfileResType['data'] | null;
    refetch: () => void;
    isFetching: boolean;
    updateProfile: {
        mutate: (data: ProfileUpdateFormData) => void;
        mutateAsync: (
            data: ProfileUpdateFormData
        ) => Promise<ProfileUpdateResType>;
        isPending: boolean;
        isError: boolean;
        error: Error | null;
        reset: () => void;
    };
}

const ProfileEditForm = ({
    profile,
    refetch,
    isFetching,
    updateProfile,
}: ProfileEditFormProps) => {
    const defaultValues: ProfileUpdateFormData = {
        username: profile?.username || '',
        fullName: profile?.fullName || '',
        profilePictureUrl: profile?.profilePictureUrl || '',
        address: profile?.address || {
            street: '',
            city: '',
            country: '',
        },
    };

    const form = useForm<ProfileUpdateFormData>({
        resolver: zodResolver(ProfileUpdateBody),
        defaultValues,
    });

    // Update form values when profile changes
    useEffect(() => {
        if (profile) {
            form.reset({
                username: profile.username || '',
                fullName: profile.fullName || '',
                profilePictureUrl: profile.profilePictureUrl || '',
                address: {
                    street: profile.address?.street || '',
                    city: profile.address?.city || '',
                    country: profile.address?.country || '',
                },
            });
        }
    }, [profile, form]);

    const onSubmit = async (data: ProfileUpdateFormData) => {
        try {
            const response = await updateProfile.mutateAsync(data);
            form.reset({
                username: response.data?.username || data.username,
                fullName: response.data?.fullName || data.fullName,
                profilePictureUrl:
                    response.data?.profilePictureUrl || data.profilePictureUrl,
                address: {
                    street:
                        response.data?.address?.street || data.address.street,
                    city: response.data?.address?.city || data.address.city,
                    country:
                        response.data?.address?.country || data.address.country,
                },
            });
        } catch (err) {
            handleErrorApi(err);
        }
    };

    const handleRefresh = () => {
        refetch();
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="username"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Username</FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        disabled={
                                            updateProfile.isPending ||
                                            isFetching
                                        }
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        disabled={
                                            updateProfile.isPending ||
                                            isFetching
                                        }
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <FormField
                    control={form.control}
                    name="profilePictureUrl"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Profile Picture</FormLabel>
                            <FormControl>
                                <ImageUpload
                                    onImageUploaded={(url) =>
                                        field.onChange(url)
                                    }
                                    disabled={
                                        updateProfile.isPending || isFetching
                                    }
                                    folder="sample/profile"
                                    initialImage={field.value}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <FormField
                        control={form.control}
                        name="address.street"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Street</FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        disabled={
                                            updateProfile.isPending ||
                                            isFetching
                                        }
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="address.city"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>City</FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        disabled={
                                            updateProfile.isPending ||
                                            isFetching
                                        }
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="address.country"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Country</FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        disabled={
                                            updateProfile.isPending ||
                                            isFetching
                                        }
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <div className="flex gap-4 justify-end">
                    <Button
                        type="submit"
                        disabled={
                            updateProfile.isPending ||
                            isFetching ||
                            !form.formState.isDirty
                        }
                        className="flex items-center gap-2"
                    >
                        {updateProfile.isPending ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Updating...
                            </>
                        ) : (
                            <>
                                <Save className="h-4 w-4" />
                                Save Changes
                            </>
                        )}
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleRefresh}
                        disabled={updateProfile.isPending || isFetching}
                        className="flex items-center gap-2"
                    >
                        <RefreshCw
                            className={cn(
                                'h-4 w-4',
                                isFetching && 'animate-spin'
                            )}
                        />
                        Refresh
                    </Button>
                </div>
            </form>
        </Form>
    );
};

export default ProfileEditForm;

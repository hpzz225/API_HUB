import type React from 'react';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';

export default function Settings() {
    const [loading, setLoading] = useState(false);

    const handleSaveGeneral = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            toast({
                title: 'Settings saved',
                description:
                    'Your general settings have been updated successfully.',
            });
        }, 1000);
    };

    const handleSaveNotifications = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            toast({
                title: 'Notification preferences saved',
                description:
                    'Your notification settings have been updated successfully.',
            });
        }, 1000);
    };

    const handleSaveBilling = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            toast({
                title: 'Billing information saved',
                description:
                    'Your billing information has been updated successfully.',
            });
        }, 1000);
    };

    const handleSaveApi = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            toast({
                title: 'API settings saved',
                description:
                    'Your API settings have been updated successfully.',
            });
        }, 1000);
    };

    return (
        <Tabs defaultValue="general" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="billing">Billing</TabsTrigger>
                <TabsTrigger value="api">API Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="general">
                <Card>
                    <form onSubmit={handleSaveGeneral}>
                        <CardHeader>
                            <CardTitle>General Settings</CardTitle>
                            <CardDescription>
                                Manage your account settings and preferences.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">
                                    Company Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="company-name">
                                            Company Name
                                        </Label>
                                        <Input
                                            id="company-name"
                                            defaultValue="Acme Inc."
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="website">Website</Label>
                                        <Input
                                            id="website"
                                            defaultValue="https://acme.com"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="description">
                                        Company Description
                                    </Label>
                                    <Textarea
                                        id="description"
                                        defaultValue="Acme Inc. provides enterprise-grade API solutions for businesses of all sizes."
                                        rows={3}
                                    />
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">
                                    Contact Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="contact-email">
                                            Contact Email
                                        </Label>
                                        <Input
                                            id="contact-email"
                                            defaultValue="contact@acme.com"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="support-email">
                                            Support Email
                                        </Label>
                                        <Input
                                            id="support-email"
                                            defaultValue="support@acme.com"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">
                                            Phone Number
                                        </Label>
                                        <Input
                                            id="phone"
                                            defaultValue="+1 (555) 123-4567"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="timezone">
                                            Timezone
                                        </Label>
                                        <Select defaultValue="america_new_york">
                                            <SelectTrigger id="timezone">
                                                <SelectValue placeholder="Select timezone" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="america_new_york">
                                                    America/New York
                                                </SelectItem>
                                                <SelectItem value="america_los_angeles">
                                                    America/Los Angeles
                                                </SelectItem>
                                                <SelectItem value="europe_london">
                                                    Europe/London
                                                </SelectItem>
                                                <SelectItem value="asia_tokyo">
                                                    Asia/Tokyo
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end">
                            <Button type="submit" disabled={loading}>
                                {loading ? 'Saving...' : 'Save Changes'}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </TabsContent>

            <TabsContent value="notifications">
                <Card>
                    <form onSubmit={handleSaveNotifications}>
                        <CardHeader>
                            <CardTitle>Notification Preferences</CardTitle>
                            <CardDescription>
                                Configure how and when you receive
                                notifications.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">
                                    Email Notifications
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label htmlFor="api-usage">
                                                API Usage Alerts
                                            </Label>
                                            <p className="text-sm text-muted-foreground">
                                                Receive notifications when your
                                                API usage reaches certain
                                                thresholds.
                                            </p>
                                        </div>
                                        <Switch id="api-usage" defaultChecked />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label htmlFor="billing-alerts">
                                                Billing Alerts
                                            </Label>
                                            <p className="text-sm text-muted-foreground">
                                                Receive notifications about
                                                billing events and invoice
                                                updates.
                                            </p>
                                        </div>
                                        <Switch
                                            id="billing-alerts"
                                            defaultChecked
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label htmlFor="security-alerts">
                                                Security Alerts
                                            </Label>
                                            <p className="text-sm text-muted-foreground">
                                                Receive notifications about
                                                security events and suspicious
                                                activities.
                                            </p>
                                        </div>
                                        <Switch
                                            id="security-alerts"
                                            defaultChecked
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label htmlFor="marketing-emails">
                                                Marketing Emails
                                            </Label>
                                            <p className="text-sm text-muted-foreground">
                                                Receive updates about new
                                                features, promotions, and
                                                events.
                                            </p>
                                        </div>
                                        <Switch
                                            id="marketing-emails"
                                            defaultChecked
                                        />
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">
                                    Notification Delivery
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="notification-email">
                                            Notification Email
                                        </Label>
                                        <Input
                                            id="notification-email"
                                            defaultValue="alerts@acme.com"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="notification-frequency">
                                            Notification Frequency
                                        </Label>
                                        <Select defaultValue="realtime">
                                            <SelectTrigger id="notification-frequency">
                                                <SelectValue placeholder="Select frequency" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="realtime">
                                                    Real-time
                                                </SelectItem>
                                                <SelectItem value="daily">
                                                    Daily Digest
                                                </SelectItem>
                                                <SelectItem value="weekly">
                                                    Weekly Summary
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end">
                            <Button type="submit" disabled={loading}>
                                {loading ? 'Saving...' : 'Save Preferences'}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </TabsContent>

            <TabsContent value="billing">
                <Card>
                    <form onSubmit={handleSaveBilling}>
                        <CardHeader>
                            <CardTitle>Billing Information</CardTitle>
                            <CardDescription>
                                Manage your billing details and payment methods.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">
                                    Billing Contact
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="billing-name">
                                            Billing Name
                                        </Label>
                                        <Input
                                            id="billing-name"
                                            defaultValue="Acme Inc."
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="billing-email">
                                            Billing Email
                                        </Label>
                                        <Input
                                            id="billing-email"
                                            defaultValue="billing@acme.com"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="billing-address">
                                        Billing Address
                                    </Label>
                                    <Textarea
                                        id="billing-address"
                                        defaultValue="123 Main St, Suite 100, San Francisco, CA 94105, USA"
                                        rows={3}
                                    />
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">
                                    Payment Method
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="card-number">
                                            Card Number
                                        </Label>
                                        <Input
                                            id="card-number"
                                            defaultValue="•••• •••• •••• 4242"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="expiry">
                                                Expiry Date
                                            </Label>
                                            <Input
                                                id="expiry"
                                                defaultValue="12/25"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="cvc">CVC</Label>
                                            <Input
                                                id="cvc"
                                                defaultValue="•••"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">
                                    Billing Preferences
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label htmlFor="auto-renew">
                                                Auto-renew Subscriptions
                                            </Label>
                                            <p className="text-sm text-muted-foreground">
                                                Automatically renew your
                                                subscriptions when they expire.
                                            </p>
                                        </div>
                                        <Switch
                                            id="auto-renew"
                                            defaultChecked
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-0.5">
                                            <Label htmlFor="invoice-emails">
                                                Receive Invoice Emails
                                            </Label>
                                            <p className="text-sm text-muted-foreground">
                                                Receive email notifications when
                                                new invoices are generated.
                                            </p>
                                        </div>
                                        <Switch
                                            id="invoice-emails"
                                            defaultChecked
                                        />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end">
                            <Button type="submit" disabled={loading}>
                                {loading
                                    ? 'Saving...'
                                    : 'Save Billing Information'}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </TabsContent>

            <TabsContent value="api">
                <Card>
                    <form onSubmit={handleSaveApi}>
                        <CardHeader>
                            <CardTitle>API Settings</CardTitle>
                            <CardDescription>
                                Configure global settings for your API services.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">
                                    Rate Limiting
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="rate-limit">
                                            Default Rate Limit (requests per
                                            minute)
                                        </Label>
                                        <Input
                                            id="rate-limit"
                                            type="number"
                                            defaultValue="100"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="burst-limit">
                                            Burst Limit (requests per second)
                                        </Label>
                                        <Input
                                            id="burst-limit"
                                            type="number"
                                            defaultValue="10"
                                        />
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label htmlFor="rate-limit-notifications">
                                            Rate Limit Notifications
                                        </Label>
                                        <p className="text-sm text-muted-foreground">
                                            Receive notifications when your APIs
                                            approach rate limits.
                                        </p>
                                    </div>
                                    <Switch
                                        id="rate-limit-notifications"
                                        defaultChecked
                                    />
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">
                                    Authentication
                                </h3>
                                <div className="space-y-2">
                                    <Label htmlFor="auth-method">
                                        Default Authentication Method
                                    </Label>
                                    <Select defaultValue="api_key">
                                        <SelectTrigger id="auth-method">
                                            <SelectValue placeholder="Select authentication method" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="api_key">
                                                API Key
                                            </SelectItem>
                                            <SelectItem value="oauth2">
                                                OAuth 2.0
                                            </SelectItem>
                                            <SelectItem value="jwt">
                                                JWT
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label htmlFor="enforce-https">
                                            Enforce HTTPS
                                        </Label>
                                        <p className="text-sm text-muted-foreground">
                                            Require all API requests to use
                                            HTTPS.
                                        </p>
                                    </div>
                                    <Switch id="enforce-https" defaultChecked />
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h3 className="text-lg font-medium">
                                    CORS Settings
                                </h3>
                                <div className="space-y-2">
                                    <Label htmlFor="allowed-origins">
                                        Allowed Origins
                                    </Label>
                                    <Textarea
                                        id="allowed-origins"
                                        defaultValue="https://acme.com, https://app.acme.com"
                                        placeholder="Enter comma-separated domains"
                                        rows={2}
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label htmlFor="allow-credentials">
                                            Allow Credentials
                                        </Label>
                                        <p className="text-sm text-muted-foreground">
                                            Allow cookies and authentication
                                            headers in cross-origin requests.
                                        </p>
                                    </div>
                                    <Switch
                                        id="allow-credentials"
                                        defaultChecked
                                    />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end">
                            <Button type="submit" disabled={loading}>
                                {loading ? 'Saving...' : 'Save API Settings'}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </TabsContent>
        </Tabs>
    );
}

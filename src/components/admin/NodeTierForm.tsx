/* eslint-disable no-case-declarations */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useEffect } from 'react';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckIcon, XIcon, AlertCircleIcon } from 'lucide-react';
import type { NodeTierSchemaType } from '@/validation/nodetierSchema';
import {
    validateCpuFormat,
    validateMemoryFormat,
    validateResourceRelationship,
    validatePrice,
} from '@/utils/tier-validation';

interface NodeTierFormProps {
    tier: NodeTierSchemaType;
    onSave: (tier: NodeTierSchemaType) => void;
    onCancel: () => void;
}

export function NodeTierForm({ tier, onSave, onCancel }: NodeTierFormProps) {
    // Ensure tier has prices array with all required intervals
    const ensurePrices = (tier: NodeTierSchemaType) => {
        const requiredIntervals = ['Monthly', 'Quarterly', 'Annual'];
        let prices = [...(tier.prices || [])];

        // Add missing price intervals with default value 0
        requiredIntervals.forEach((interval) => {
            if (!prices.some((p) => p.interval === interval)) {
                prices.push({ interval, amount: 0 });
            }
        });

        // Make sure prices are numbers, not strings
        prices = prices.map((price) => ({
            interval: price.interval,
            amount:
                typeof price.amount === 'string'
                    ? Number(price.amount)
                    : price.amount,
        }));

        return {
            ...tier,
            prices,
        };
    };

    const [editedTier, setEditedTier] = useState<NodeTierSchemaType>(
        ensurePrices(tier)
    );
    const [activeTab, setActiveTab] = useState('general');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});

    // Validate a field and return error message if invalid
    const validateField = (field: string, value: any): string => {
        switch (field) {
            case 'name':
                return !value.trim() ? 'Name is required' : '';

            case 'tierValue':
                return value <= 0 ? 'Tier value must be greater than 0' : '';

            case 'description':
                return !value.trim() ? 'Description is required' : '';

            case 'requestsCpu':
                return !validateCpuFormat(value)
                    ? "Invalid CPU format. Use '500m' or '1'"
                    : '';

            case 'limitsCpu':
                return !validateCpuFormat(value)
                    ? "Invalid CPU format. Use '500m' or '1'"
                    : !validateResourceRelationship(
                          editedTier.requestsCpu,
                          value,
                          'cpu'
                      )
                    ? 'CPU limit must be greater than or equal to request'
                    : '';

            case 'requestsMemory':
                return !validateMemoryFormat(value)
                    ? "Invalid memory format. Use '512Mi' or '2Gi'"
                    : '';

            case 'limitsMemory':
                return !validateMemoryFormat(value)
                    ? "Invalid memory format. Use '512Mi' or '2Gi'"
                    : !validateResourceRelationship(
                          editedTier.requestsMemory,
                          value,
                          'memory'
                      )
                    ? 'Memory limit must be greater than or equal to request'
                    : '';

            case 'maxPod':
                // Convert to number if it's a string
                const maxPodValue =
                    typeof value === 'string'
                        ? Number.parseInt(value, 10)
                        : value;
                // Check if it's a valid number
                return !Number.isInteger(maxPodValue) || maxPodValue <= 0
                    ? 'Max pods must be a positive integer'
                    : '';

            default:
                if (field.startsWith('price_')) {
                    const amount = value;
                    return !validatePrice(amount)
                        ? 'Price must be a non-negative number'
                        : '';
                }
                return '';
        }
    };

    // Validate all fields
    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        // Validate general fields
        newErrors.name = validateField('name', editedTier.name);
        newErrors.tierValue = validateField('tierValue', editedTier.tierValue);
        newErrors.description = validateField(
            'description',
            editedTier.description
        );

        // Validate resource fields
        newErrors.requestsCpu = validateField(
            'requestsCpu',
            editedTier.requestsCpu
        );
        newErrors.limitsCpu = validateField('limitsCpu', editedTier.limitsCpu);
        newErrors.requestsMemory = validateField(
            'requestsMemory',
            editedTier.requestsMemory
        );
        newErrors.limitsMemory = validateField(
            'limitsMemory',
            editedTier.limitsMemory
        );

        // Special handling for maxPod
        const maxPodValue = editedTier.maxPod;
        console.log(
            'Validating maxPod:',
            maxPodValue,
            'Type:',
            typeof maxPodValue
        );
        newErrors.maxPod = validateField('maxPod', maxPodValue);

        // Validate prices
        editedTier.prices.forEach((price) => {
            newErrors[`price_${price.interval}`] = validateField(
                `price_${price.interval}`,
                price.amount
            );
        });

        // Filter out empty error messages
        const filteredErrors = Object.fromEntries(
            Object.entries(newErrors).filter(([_, value]) => value !== '')
        );

        console.log('Validation errors:', filteredErrors);

        setErrors(filteredErrors);
        return Object.keys(filteredErrors).length === 0;
    };

    // Handle field change
    const updateField = (field: string, value: any) => {
        // Special handling for maxPod to ensure it's a number
        if (field === 'maxPod') {
            // Allow string input but convert to number for validation
            console.log('Updating maxPod:', value, 'Type:', typeof value);
        }

        setEditedTier({ ...editedTier, [field]: value });
        setTouched({ ...touched, [field]: true });

        // Validate the field
        const errorMessage = validateField(field, value);

        // Update errors
        setErrors((prev) => {
            if (errorMessage) {
                return { ...prev, [field]: errorMessage };
            } else {
                const { [field]: _, ...rest } = prev;
                return rest;
            }
        });

        // Special handling for related fields
        if (field === 'requestsCpu') {
            // Re-validate limitsCpu when requestsCpu changes
            const limitsCpuError = validateField(
                'limitsCpu',
                editedTier.limitsCpu
            );
            if (limitsCpuError) {
                setErrors((prev) => ({ ...prev, limitsCpu: limitsCpuError }));
            } else {
                setErrors((prev) => {
                    const { limitsCpu, ...rest } = prev;
                    return rest;
                });
            }
        }

        if (field === 'requestsMemory') {
            // Re-validate limitsMemory when requestsMemory changes
            const limitsMemoryError = validateField(
                'limitsMemory',
                editedTier.limitsMemory
            );
            if (limitsMemoryError) {
                setErrors((prev) => ({
                    ...prev,
                    limitsMemory: limitsMemoryError,
                }));
            } else {
                setErrors((prev) => {
                    const { limitsMemory, ...rest } = prev;
                    return rest;
                });
            }
        }
    };

    // Handle price change
    const updatePrice = (interval: string, amount: number) => {
        // Ensure amount is a number
        amount = Number(amount) || 0;

        console.log(`Updating ${interval} price to:`, amount);

        const updatedPrices = editedTier.prices.map((price) => {
            if (price.interval === interval) {
                return { ...price, amount };
            }
            return price;
        });

        setEditedTier({ ...editedTier, prices: updatedPrices });
        setTouched({ ...touched, [`price_${interval}`]: true });

        // Validate the price
        const errorMessage = validateField(`price_${interval}`, amount);

        // Update errors
        setErrors((prev) => {
            if (errorMessage) {
                return { ...prev, [`price_${interval}`]: errorMessage };
            } else {
                const { [`price_${interval}`]: _, ...rest } = prev;
                return rest;
            }
        });
    };

    // Handle form submission
    const handleFinishEdit = () => {
        // Mark all fields as touched
        const allTouched = {
            name: true,
            tierValue: true,
            description: true,
            requestsCpu: true,
            limitsCpu: true,
            requestsMemory: true,
            limitsMemory: true,
            maxPod: true,
            ...editedTier.prices.reduce(
                (acc, price) => ({
                    ...acc,
                    [`price_${price.interval}`]: true,
                }),
                {}
            ),
        };

        setTouched(allTouched);

        if (validateForm()) {
            // Log the tier data before saving
            console.log(
                'Saving tier with prices:',
                JSON.stringify(editedTier.prices)
            );
            console.log(
                'Final maxPod value:',
                editedTier.maxPod,
                'Type:',
                typeof editedTier.maxPod
            );

            // Make sure prices are numbers and maxPod is a string
            const finalTier = {
                ...editedTier,
                // Ensure maxPod is a string
                maxPod:
                    typeof editedTier.maxPod === 'number'
                        ? String(editedTier.maxPod)
                        : editedTier.maxPod,
                prices: editedTier.prices.map((price) => ({
                    interval: price.interval,
                    amount: Number(price.amount),
                })),
            };

            onSave(finalTier);
        } else {
            // If there are errors, switch to the tab that has errors
            if (errors.name || errors.tierValue || errors.description) {
                setActiveTab('general');
            } else if (
                errors.requestsCpu ||
                errors.limitsCpu ||
                errors.requestsMemory ||
                errors.limitsMemory ||
                errors.maxPod
            ) {
                setActiveTab('resources');
            } else {
                // Check if there are price errors
                const hasPriceErrors = Object.keys(errors).some((key) =>
                    key.startsWith('price_')
                );
                if (hasPriceErrors) {
                    setActiveTab('pricing');
                }
            }
        }
    };

    // Run validation on initial load
    useEffect(() => {
        validateForm();
    }, []);

    // Helper function to render error message
    const renderError = (field: string) => {
        if (touched[field] && errors[field]) {
            return (
                <p className="text-xs text-red-500 flex items-center">
                    <AlertCircleIcon className="h-3 w-3 mr-1 flex-shrink-0" />
                    <span>{errors[field]}</span>
                </p>
            );
        }
        return null;
    };

    // Helper function to render a resource field with label on the same line
    const renderResourceField = (
        id: string,
        label: string,
        value: any,
        placeholder: string,
        onChange: (value: any) => void
    ) => {
        return (
            <div className="mb-4">
                <div className="flex items-center">
                    <Label
                        htmlFor={id}
                        className="text-sm font-medium w-32 flex-shrink-0"
                    >
                        {label}:
                    </Label>
                    <div className="flex-1">
                        <Input
                            id={id}
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                            onBlur={() =>
                                setTouched({ ...touched, [id]: true })
                            }
                            placeholder={placeholder}
                            className={
                                touched[id] && errors[id]
                                    ? 'border-red-500'
                                    : ''
                            }
                        />
                    </div>
                </div>
                <div className="ml-32 mt-1">{renderError(id)}</div>
            </div>
        );
    };

    return (
        <Card className="border-primary">
            <CardHeader className="pb-2">
                <CardTitle>
                    <div className="space-y-1">
                        <Input
                            value={editedTier.name}
                            onChange={(e) =>
                                updateField('name', e.target.value)
                            }
                            onBlur={() =>
                                setTouched({ ...touched, name: true })
                            }
                            className={`font-bold text-lg ${
                                touched.name && errors.name
                                    ? 'border-red-500'
                                    : ''
                            }`}
                            placeholder="Tier Name"
                        />
                        {renderError('name')}
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent className="pb-2">
                <Tabs
                    value={activeTab}
                    onValueChange={setActiveTab}
                    className="w-full"
                >
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger
                            value="general"
                            className={
                                Object.keys(errors).some((k) =>
                                    [
                                        'name',
                                        'tierValue',
                                        'description',
                                    ].includes(k)
                                )
                                    ? 'text-red-500'
                                    : ''
                            }
                        >
                            General
                            {Object.keys(errors).some((k) =>
                                ['name', 'tierValue', 'description'].includes(k)
                            ) && (
                                <AlertCircleIcon className="h-4 w-4 ml-1 text-red-500" />
                            )}
                        </TabsTrigger>
                        <TabsTrigger
                            value="pricing"
                            className={
                                Object.keys(errors).some((k) =>
                                    k.startsWith('price_')
                                )
                                    ? 'text-red-500'
                                    : ''
                            }
                        >
                            Pricing
                            {Object.keys(errors).some((k) =>
                                k.startsWith('price_')
                            ) && (
                                <AlertCircleIcon className="h-4 w-4 ml-1 text-red-500" />
                            )}
                        </TabsTrigger>
                        <TabsTrigger
                            value="resources"
                            className={
                                Object.keys(errors).some((k) =>
                                    [
                                        'requestsCpu',
                                        'requestsMemory',
                                        'limitsCpu',
                                        'limitsMemory',
                                        'maxPod',
                                    ].includes(k)
                                )
                                    ? 'text-red-500'
                                    : ''
                            }
                        >
                            Resources
                            {Object.keys(errors).some((k) =>
                                [
                                    'requestsCpu',
                                    'requestsMemory',
                                    'limitsCpu',
                                    'limitsMemory',
                                    'maxPod',
                                ].includes(k)
                            ) && (
                                <AlertCircleIcon className="h-4 w-4 ml-1 text-red-500" />
                            )}
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="general" className="space-y-4 pt-4">
                        <div className="mb-4">
                            <Label
                                htmlFor="tierValue"
                                className="text-sm font-medium mb-1.5 block"
                            >
                                Tier Value
                            </Label>
                            <Input
                                id="tierValue"
                                type="number"
                                value={editedTier.tierValue}
                                onChange={(e) =>
                                    updateField(
                                        'tierValue',
                                        Number(e.target.value) || 1
                                    )
                                }
                                onBlur={() =>
                                    setTouched({ ...touched, tierValue: true })
                                }
                                className={
                                    touched.tierValue && errors.tierValue
                                        ? 'border-red-500'
                                        : ''
                                }
                            />
                            {renderError('tierValue')}
                        </div>

                        <div className="mb-4">
                            <div className="flex items-center h-10">
                                <Switch
                                    id="forProvider"
                                    checked={editedTier.forProvider}
                                    onCheckedChange={(checked) =>
                                        updateField('forProvider', checked)
                                    }
                                />
                                <Label htmlFor="forProvider" className="ml-2">
                                    Provider Tier
                                </Label>
                            </div>
                        </div>

                        <div className="mb-4">
                            <Label
                                htmlFor="description"
                                className="text-sm font-medium mb-1.5 block"
                            >
                                Description
                            </Label>
                            <Textarea
                                id="description"
                                value={editedTier.description}
                                onChange={(e) =>
                                    updateField('description', e.target.value)
                                }
                                onBlur={() =>
                                    setTouched({
                                        ...touched,
                                        description: true,
                                    })
                                }
                                placeholder="Tier description"
                                className={`min-h-[100px] ${
                                    touched.description && errors.description
                                        ? 'border-red-500'
                                        : ''
                                }`}
                            />
                            {renderError('description')}
                        </div>
                    </TabsContent>

                    <TabsContent value="pricing" className="pt-4">
                        <div className="space-y-4">
                            {editedTier.prices.map((price) => (
                                <div key={price.interval} className="mb-4">
                                    <Label
                                        htmlFor={`price-${price.interval}`}
                                        className="text-sm font-medium mb-1.5 block"
                                    >
                                        {price.interval} Price (VND)
                                        {price.interval === 'Monthly' && (
                                            <span className="text-red-500 ml-1">
                                                *
                                            </span>
                                        )}
                                    </Label>
                                    <Input
                                        id={`price-${price.interval}`}
                                        type="number"
                                        value={price.amount}
                                        onChange={(e) =>
                                            updatePrice(
                                                price.interval,
                                                Number(e.target.value)
                                            )
                                        }
                                        onBlur={() =>
                                            setTouched({
                                                ...touched,
                                                [`price_${price.interval}`]:
                                                    true,
                                            })
                                        }
                                        className={
                                            touched[
                                                `price_${price.interval}`
                                            ] &&
                                            errors[`price_${price.interval}`]
                                                ? 'border-red-500'
                                                : ''
                                        }
                                    />
                                    {renderError(`price_${price.interval}`)}
                                </div>
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="resources" className="pt-4">
                        {renderResourceField(
                            'requestsCpu',
                            'CPU Requests',
                            editedTier.requestsCpu,
                            'e.g. 500m',
                            (value) => updateField('requestsCpu', value)
                        )}

                        {renderResourceField(
                            'limitsCpu',
                            'CPU Limits',
                            editedTier.limitsCpu,
                            'e.g. 1',
                            (value) => updateField('limitsCpu', value)
                        )}

                        {renderResourceField(
                            'requestsMemory',
                            'Memory Requests',
                            editedTier.requestsMemory,
                            'e.g. 1Gi',
                            (value) => updateField('requestsMemory', value)
                        )}

                        {renderResourceField(
                            'limitsMemory',
                            'Memory Limits',
                            editedTier.limitsMemory,
                            'e.g. 2Gi',
                            (value) => updateField('limitsMemory', value)
                        )}

                        {renderResourceField(
                            'maxPod',
                            'Max Pods',
                            editedTier.maxPod,
                            'e.g. 3',
                            (value) => updateField('maxPod', value)
                        )}
                    </TabsContent>
                </Tabs>
            </CardContent>
            <CardFooter className="flex justify-between pt-2">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={onCancel}
                    className="px-4"
                >
                    <XIcon className="h-4 w-4 mr-2" />
                    Cancel
                </Button>
                <Button
                    size="sm"
                    onClick={handleFinishEdit}
                    disabled={Object.keys(errors).length > 0}
                    className="px-4"
                >
                    <CheckIcon className="h-4 w-4 mr-2" />
                    Done
                </Button>
            </CardFooter>
        </Card>
    );
}

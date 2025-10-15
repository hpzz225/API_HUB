'use client';

import { useEffect, useState } from 'react';
import {
    useResourceUsage,
    useResourceQuota,
    useNodeRequests,
    useNodeTierById,
} from '@/hooks/use-node';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    RefreshCw,
    Cpu,
    HardDrive,
    BarChart3,
    Activity,
    Info,
    Server,
} from 'lucide-react';
import type {
    NodeSchemaType,
    NodeTierSchemaType,
} from '@/validation/nodetierSchema';
import { Badge } from '@/components/ui/badge';
import { handleErrorApi, parseResourceValue } from '@/lib/utils';

const formatResourceValue = (value: number, type: 'cpu' | 'memory'): string => {
    if (type === 'cpu') {
        return `${value}m`;
    } else {
        // Memory
        if (value >= 1024) {
            return `${(value / 1024).toFixed(1)}Gi`;
        } else {
            return `${Math.round(value)}Mi`;
        }
    }
};

// Function to get color based on usage percentage
const getUsageColor = (percentage: number): string => {
    if (percentage < 50) return 'text-green-500';
    if (percentage < 80) return 'text-yellow-500';
    return 'text-red-500';
};

// Function to get progress color based on usage percentage
const getProgressColor = (percentage: number): string => {
    if (percentage < 50) return 'bg-green-500';
    if (percentage < 80) return 'bg-yellow-500';
    return 'bg-red-500';
};

interface ResourcesTabProps {
    node: NodeSchemaType;
    nodeTierFromMap: NodeTierSchemaType | null;
}

export function ResourcesTab({ node, nodeTierFromMap }: ResourcesTabProps) {
    const [timeRange, setTimeRange] = useState('24h');

    const {
        data: resourceUsage,
        refetch: refetchResourceUsage,
        isFetching: isFetchingResourceUsage,
        isError: isErrorResourceUsage,
        error: errorResourceUsage,
    } = useResourceUsage(node?.id);
    useEffect(() => {
        if (isErrorResourceUsage && errorResourceUsage instanceof Error) {
            handleErrorApi(errorResourceUsage);
        }
    }, [isErrorResourceUsage, errorResourceUsage]);
    const {
        data: resourceQuota,
        refetch: refetchResourceQuota,
        isFetching: isFetchingResourceQuota,
    } = useResourceQuota(node?.id);

    const {
        data: nodeRequests,
        refetch: refetchNodeRequests,
        isFetching: isFetchingNodeRequests,
    } = useNodeRequests(node?.id, timeRange);

    // Use useNodeTierById as fallback when nodeTier is not available from tierMap
    const { data: nodeTierFromApi } = useNodeTierById(
        // Only call API if not found in map
        nodeTierFromMap ? undefined : node?.nodeTierId,
        !nodeTierFromMap && !!node?.nodeTierId
    );

    // Use nodeTier from map if available, otherwise use from API
    const nodeTier = nodeTierFromMap || nodeTierFromApi;

    const isResourcesFetching =
        isFetchingResourceUsage ||
        isFetchingResourceQuota ||
        isFetchingNodeRequests;

    const refreshResources = () => {
        if (node?.id) {
            refetchResourceUsage();
            refetchResourceQuota();
            refetchNodeRequests();
        }
    };

    const timeRangeOptions = [
        { value: '1h', label: '1 hour' },
        { value: '6h', label: '6 hours' },
        { value: '12h', label: '12 hours' },
        { value: '24h', label: '24 hours' },
        { value: '3d', label: '3 days' },
        { value: '7d', label: '7 days' },
        { value: '30d', label: '30 days' },
    ];

    const nodeStats = (() => {
        if (!resourceUsage) {
            return {
                cpu: 0,
                memory: 0,
                requests: 0,
                actualCpuMillicores: 0,
                actualMemoryMiB: 0,
            };
        }

        const cpuMillicores = resourceUsage.totalCpuMillicores || 0;
        const memoryMiB = resourceUsage.totalMemoryMiB || 0;
        let cpuPercentage = 0;
        let memoryPercentage = 0;

        try {
            if (resourceQuota && resourceQuota.hardLimits) {
                const cpuLimit = resourceQuota.hardLimits['limits.cpu'];
                const totalCpuMillicores = parseResourceValue(cpuLimit);
                cpuPercentage =
                    totalCpuMillicores > 0
                        ? Math.min(
                              (cpuMillicores / totalCpuMillicores) * 100,
                              100
                          )
                        : 0;

                const memoryLimit = resourceQuota.hardLimits['limits.memory'];
                const totalMemoryMiB = parseResourceValue(memoryLimit);
                memoryPercentage =
                    totalMemoryMiB > 0
                        ? Math.min((memoryMiB / totalMemoryMiB) * 100, 100)
                        : 0;
            } else if (nodeTier) {
                const cpuLimitStr = nodeTier.limitsCpu || '0';
                const totalCpuMillicores = parseResourceValue(cpuLimitStr);
                cpuPercentage =
                    totalCpuMillicores > 0
                        ? Math.min(
                              (cpuMillicores / totalCpuMillicores) * 100,
                              100
                          )
                        : 0;

                const memoryLimitStr = nodeTier.limitsMemory || '0';
                const totalMemoryMiB = parseResourceValue(memoryLimitStr);
                memoryPercentage =
                    totalMemoryMiB > 0
                        ? Math.min((memoryMiB / totalMemoryMiB) * 100, 100)
                        : 0;
            }
        } catch (error) {
            console.error('Error calculating resource percentages:', error);
        }

        return {
            cpu: Number(cpuPercentage.toFixed(2)),
            memory: Number(memoryPercentage.toFixed(2)),
            requests: nodeRequests?.totalRequests || 0,
            actualCpuMillicores: cpuMillicores,
            actualMemoryMiB: memoryMiB,
        };
    })();

    if (isFetchingResourceUsage || isFetchingResourceQuota) {
        return (
            <div className="space-y-4 relative h-full overflow-y-auto">
                <div className="flex justify-end mb-1">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={refreshResources}
                        className="ml-auto"
                    >
                        <RefreshCw className="w-3 h-3" />
                    </Button>
                </div>
                <Card>
                    <CardHeader className="pb-2 pt-3 px-4">
                        <CardTitle className="text-base">
                            Resource Usage
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-4 py-2">
                        <div className="flex justify-center items-center h-32">
                            <RefreshCw className="w-8 h-8 animate-spin text-gray-400" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-4 relative h-full overflow-y-auto pb-4 px-4">
            {isResourcesFetching && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                    <RefreshCw className="w-6 h-6 animate-spin text-gray-400" />
                </div>
            )}

            <div className="flex justify-between items-center">
                <h2 className="text-lg font-medium flex items-center">
                    <Activity className="w-4 h-4 mr-2 text-gray-500" />
                    Resource Monitoring
                </h2>
                <Button variant="ghost" size="sm" onClick={refreshResources}>
                    <RefreshCw className="w-3 h-3" />
                </Button>
            </div>

            {/* Resource Usage Gauges */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* CPU Usage Card */}
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center">
                                <Cpu className="w-4 h-4 mr-2 text-gray-500" />
                                <h3 className="font-medium text-sm">
                                    CPU Usage
                                </h3>
                            </div>
                            <div
                                className={`text-lg font-bold ${getUsageColor(
                                    nodeStats.cpu
                                )}`}
                            >
                                {nodeStats.cpu}%
                            </div>
                        </div>

                        <div className="relative pt-1">
                            <div className="flex mb-2 items-center justify-between">
                                <div>
                                    <span className="text-xs font-semibold inline-block text-gray-600">
                                        {formatResourceValue(
                                            nodeStats.actualCpuMillicores,
                                            'cpu'
                                        )}
                                    </span>
                                </div>
                                <div>
                                    <span className="text-xs font-semibold inline-block text-gray-600">
                                        {nodeTier?.limitsCpu ||
                                            resourceQuota?.hardLimits?.[
                                                'limits.cpu'
                                            ] ||
                                            'N/A'}
                                    </span>
                                </div>
                            </div>
                            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
                                <div
                                    style={{ width: `${nodeStats.cpu}%` }}
                                    className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${getProgressColor(
                                        nodeStats.cpu
                                    )}`}
                                ></div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-center">
                            <div className="bg-gray-50 rounded p-2">
                                <p className="text-xs text-gray-500 mb-1">
                                    Requests
                                </p>
                                <p className="font-medium text-sm">
                                    {nodeTier?.requestsCpu || 'N/A'}
                                </p>
                            </div>
                            <div className="bg-gray-50 rounded p-2">
                                <p className="text-xs text-gray-500 mb-1">
                                    Limits
                                </p>
                                <p className="font-medium text-sm">
                                    {nodeTier?.limitsCpu || 'N/A'}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Memory Usage Card */}
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center">
                                <HardDrive className="w-4 h-4 mr-2 text-gray-500" />
                                <h3 className="font-medium text-sm">
                                    Memory Usage
                                </h3>
                            </div>
                            <div
                                className={`text-lg font-bold ${getUsageColor(
                                    nodeStats.memory
                                )}`}
                            >
                                {nodeStats.memory}%
                            </div>
                        </div>

                        <div className="relative pt-1">
                            <div className="flex mb-2 items-center justify-between">
                                <div>
                                    <span className="text-xs font-semibold inline-block text-gray-600">
                                        {formatResourceValue(
                                            nodeStats.actualMemoryMiB,
                                            'memory'
                                        )}
                                    </span>
                                </div>
                                <div>
                                    <span className="text-xs font-semibold inline-block text-gray-600">
                                        {nodeTier?.limitsMemory ||
                                            resourceQuota?.hardLimits?.[
                                                'limits.memory'
                                            ] ||
                                            'N/A'}
                                    </span>
                                </div>
                            </div>
                            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
                                <div
                                    style={{ width: `${nodeStats.memory}%` }}
                                    className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${getProgressColor(
                                        nodeStats.memory
                                    )}`}
                                ></div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-center">
                            <div className="bg-gray-50 rounded p-2">
                                <p className="text-xs text-gray-500 mb-1">
                                    Requests
                                </p>
                                <p className="font-medium text-sm">
                                    {nodeTier?.requestsMemory || 'N/A'}
                                </p>
                            </div>
                            <div className="bg-gray-50 rounded p-2">
                                <p className="text-xs text-gray-500 mb-1">
                                    Limits
                                </p>
                                <p className="font-medium text-sm">
                                    {nodeTier?.limitsMemory || 'N/A'}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* API Requests Card */}
            <Card>
                <CardHeader className="pb-2 pt-3 px-4">
                    <CardTitle className="text-base flex items-center justify-between">
                        <div className="flex items-center">
                            <BarChart3 className="w-4 h-4 mr-2 text-gray-500" />
                            <span>API Requests</span>
                        </div>
                        <Select value={timeRange} onValueChange={setTimeRange}>
                            <SelectTrigger className="h-7 w-24 text-xs">
                                <SelectValue placeholder="24h" />
                            </SelectTrigger>
                            <SelectContent>
                                {timeRangeOptions.map((option) => (
                                    <SelectItem
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </CardTitle>
                </CardHeader>
                <CardContent className="px-4 py-2">
                    {isFetchingNodeRequests ? (
                        <div className="flex justify-center items-center h-20">
                            <RefreshCw className="w-4 h-4 animate-spin text-gray-400" />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="md:col-span-1 flex flex-col items-center justify-center">
                                <div className="text-3xl font-bold mb-1">
                                    {Math.round(
                                        nodeStats.requests
                                    ).toLocaleString()}
                                </div>
                                <div className="text-sm text-gray-500">
                                    Total requests
                                </div>
                            </div>

                            <div className="md:col-span-2 grid grid-cols-2 gap-3">
                                <Card className="bg-gray-50">
                                    <CardContent className="p-3 text-center">
                                        <h4 className="text-xs text-gray-500 mb-1">
                                            Average Requests
                                        </h4>
                                        <div className="text-lg font-bold">
                                            {Math.round(
                                                nodeStats.requests /
                                                    (timeRange.includes('h')
                                                        ? Number.parseInt(
                                                              timeRange
                                                          )
                                                        : Number.parseInt(
                                                              timeRange
                                                          ) * 24)
                                            ).toLocaleString()}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            per hour
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="bg-gray-50">
                                    <CardContent className="p-3 text-center">
                                        <h4 className="text-xs text-gray-500 mb-1">
                                            Estimated Monthly
                                        </h4>
                                        <div className="text-lg font-bold">
                                            {Math.round(
                                                nodeStats.requests *
                                                    (timeRange.includes('h')
                                                        ? 720 /
                                                          Number.parseInt(
                                                              timeRange
                                                          )
                                                        : 30 /
                                                          Number.parseInt(
                                                              timeRange
                                                          ))
                                            ).toLocaleString()}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            requests
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Resource Specifications */}
            <Card>
                <CardHeader className="pb-2 pt-3 px-4">
                    <CardTitle className="text-base flex items-center">
                        <Server className="w-4 h-4 mr-2 text-gray-500" />
                        <span>Resource Specifications</span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="px-4 py-2">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th
                                        scope="col"
                                        className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        Resource
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        Requests
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        Limits
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        Current Usage
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        Usage %
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                <tr>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm font-medium">
                                        <div className="flex items-center">
                                            <Cpu className="w-4 h-4 mr-2 text-gray-500" />
                                            CPU
                                        </div>
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm">
                                        {nodeTier?.requestsCpu || 'N/A'}
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm">
                                        {nodeTier?.limitsCpu || 'N/A'}
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm">
                                        {formatResourceValue(
                                            nodeStats.actualCpuMillicores,
                                            'cpu'
                                        )}
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm">
                                        <Badge
                                            className={getUsageColor(
                                                nodeStats.cpu
                                            )}
                                        >
                                            {nodeStats.cpu}%
                                        </Badge>
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm font-medium">
                                        <div className="flex items-center">
                                            <HardDrive className="w-4 h-4 mr-2 text-gray-500" />
                                            Memory
                                        </div>
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm">
                                        {nodeTier?.requestsMemory || 'N/A'}
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm">
                                        {nodeTier?.limitsMemory || 'N/A'}
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm">
                                        {formatResourceValue(
                                            nodeStats.actualMemoryMiB,
                                            'memory'
                                        )}
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm">
                                        <Badge
                                            className={getUsageColor(
                                                nodeStats.memory
                                            )}
                                        >
                                            {nodeStats.memory}%
                                        </Badge>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-4 bg-gray-50 p-3 rounded-md">
                        <div className="flex items-center mb-2">
                            <Info className="w-4 h-4 mr-2 text-gray-500" />
                            <h3 className="text-sm font-medium">
                                Additional Information
                            </h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                            <div>
                                <p className="text-xs text-gray-500 mb-1">
                                    Tier Name
                                </p>
                                <p className="font-medium">
                                    {nodeTier?.name || 'Unknown'}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 mb-1">
                                    Tier Value
                                </p>
                                <p className="font-medium">
                                    {nodeTier?.tierValue || 'N/A'}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 mb-1">
                                    Max Pods
                                </p>
                                <p className="font-medium">
                                    {nodeTier?.maxPod || 'N/A'}
                                </p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

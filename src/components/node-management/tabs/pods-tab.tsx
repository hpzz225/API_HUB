import { useState } from 'react';
import { usePods, usePodLogs } from '@/hooks/use-node';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    RefreshCw,
    Server,
    Terminal,
    Search,
    Copy,
    Download,
    AlertTriangle,
} from 'lucide-react';
import type { NodeSchemaType } from '@/validation/nodetierSchema';

interface PodsTabProps {
    node: NodeSchemaType;
}

export function PodsTab({ node }: PodsTabProps) {
    const [selectedPod, setSelectedPod] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const {
        data: pods,
        refetch: refetchPods,
        isFetching: isFetchingPods,
    } = usePods(node?.id, node?.apiId);

    const { data: podLogs, isLoading: isLoadingLogs } = usePodLogs(
        node?.id,
        selectedPod || ''
    );

    const refreshPods = () => {
        if (node?.id && node?.apiId) {
            refetchPods();
        }
    };

    const filteredPods =
        pods?.filter((pod) =>
            pod.name.toLowerCase().includes(searchTerm.toLowerCase())
        ) || [];

    const hasNonRunningPods = filteredPods.some(
        (pod) => pod.status.toLowerCase() !== 'running'
    );

    const copyLogs = () => {
        if (podLogs?.logs) {
            navigator.clipboard.writeText(podLogs.logs);
            alert('Logs copied to clipboard');
        }
    };

    const downloadLogs = () => {
        if (podLogs?.logs) {
            const blob = new Blob([podLogs.logs], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${selectedPod}-logs.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
    };

    if (isFetchingPods && !pods) {
        return (
            <div className="h-full overflow-y-auto pb-4">
                <div className="flex justify-end mb-1">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={refreshPods}
                        className="ml-auto"
                    >
                        <RefreshCw className="w-3 h-3" />
                    </Button>
                </div>
                <div className="flex justify-center items-center h-32">
                    <RefreshCw className="w-6 h-6 animate-spin text-gray-400" />
                </div>
            </div>
        );
    }

    if (!pods || pods.length === 0) {
        return (
            <div className="h-full overflow-y-auto pb-4">
                <div className="flex justify-end mb-1">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={refreshPods}
                        className="ml-auto"
                    >
                        <RefreshCw className="w-3 h-3" />
                    </Button>
                </div>
                <div className="text-center py-6 text-gray-500">
                    <Server className="w-8 h-8 mx-auto mb-2 opacity-20" />
                    <p className="text-sm">No pods found for this node</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full overflow-y-auto pb-4 relative px-4">
            {isFetchingPods && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                    <RefreshCw className="w-6 h-6 animate-spin text-gray-400" />
                </div>
            )}
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium flex items-center">
                    <Server className="w-4 h-4 mr-2 text-gray-500" />
                    Pods & Logs
                </h2>
                <Button variant="ghost" size="sm" onClick={refreshPods}>
                    <RefreshCw className="w-3 h-3" />
                </Button>
            </div>

            {hasNonRunningPods && (
                <div className="bg-yellow-50 p-3 rounded-md flex items-center text-yellow-700 mb-4">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    <p className="text-sm">
                        Some pods are not running. The endpoint may not be fully
                        operational.
                    </p>
                </div>
            )}

            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                        <CardHeader className="pb-2 pt-3 px-4">
                            <CardTitle className="text-base flex items-center justify-between">
                                <span>Pods ({filteredPods.length})</span>
                                <div className="relative w-40">
                                    <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-3 w-3" />
                                    <Input
                                        placeholder="Search pods..."
                                        className="pl-7 h-7 text-xs"
                                        value={searchTerm}
                                        onChange={(e) =>
                                            setSearchTerm(e.target.value)
                                        }
                                    />
                                </div>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-4 py-2">
                            <div className="border rounded-md overflow-hidden">
                                <div className="max-h-[calc(100vh-450px)] overflow-y-auto">
                                    {filteredPods.length === 0 ? (
                                        <div className="p-3 text-center text-gray-500 text-xs">
                                            No pods match your search
                                        </div>
                                    ) : (
                                        filteredPods.map((pod, index) => (
                                            <div
                                                key={index}
                                                className={`flex items-center justify-between p-2 border-b last:border-b-0 cursor-pointer hover:bg-gray-50 ${
                                                    selectedPod === pod.name
                                                        ? 'bg-blue-50 border-l-2 border-l-blue-500'
                                                        : ''
                                                }`}
                                                onClick={() =>
                                                    setSelectedPod(pod.name)
                                                }
                                            >
                                                <div className="flex items-center">
                                                    <Server className="w-3.5 h-3.5 mr-1.5 text-gray-500" />
                                                    <span className="text-xs font-medium truncate max-w-[150px]">
                                                        {pod.name}
                                                    </span>
                                                </div>
                                                <Badge
                                                    variant="outline"
                                                    className={
                                                        pod.status.toLowerCase() ===
                                                        'running'
                                                            ? 'bg-green-50 text-green-700 border-green-200'
                                                            : 'bg-amber-50 text-amber-700 border-amber-200'
                                                    }
                                                >
                                                    {pod.status}
                                                </Badge>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2 pt-3 px-4">
                            <CardTitle className="text-base flex items-center justify-between">
                                <span>Pod Logs</span>
                                {selectedPod && (
                                    <div className="flex gap-1">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={copyLogs}
                                            disabled={
                                                isLoadingLogs || !podLogs?.logs
                                            }
                                        >
                                            <Copy className="w-3 h-3" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={downloadLogs}
                                            disabled={
                                                isLoadingLogs || !podLogs?.logs
                                            }
                                        >
                                            <Download className="w-3 h-3" />
                                        </Button>
                                    </div>
                                )}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-4 py-2">
                            {selectedPod ? (
                                isLoadingLogs ? (
                                    <div className="flex justify-center items-center h-32">
                                        <RefreshCw className="w-6 h-6 animate-spin text-gray-400" />
                                    </div>
                                ) : podLogs?.logs ? (
                                    // <pre className="bg-gray-100 p-3 rounded-md text-xs overflow-x-auto max-h-[calc(100vh-450px)]">
                                    //     {podLogs.logs}
                                    // </pre>
                                    <div className="bg-black text-green-400 p-4 rounded-md font-mono text-xs overflow-x-auto max-h-96 overflow-y-auto">
                                        <pre className="whitespace-pre-wrap">
                                            {podLogs.logs}
                                        </pre>
                                    </div>
                                ) : (
                                    <div className="text-center py-6 text-gray-500">
                                        <Terminal className="w-8 h-8 mx-auto mb-2 opacity-20" />
                                        <p className="text-sm">
                                            No logs available for this pod
                                        </p>
                                    </div>
                                )
                            ) : (
                                <div className="text-center py-6 text-gray-500">
                                    <Terminal className="w-8 h-8 mx-auto mb-2 opacity-20" />
                                    <p className="text-sm">
                                        Select a pod to view logs
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

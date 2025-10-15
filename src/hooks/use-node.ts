import { apiConfig } from '@/services/apiConfig';
import {
    NodeSchemaType,
    NodeTierSchemaType,
    ReDeployBodyType,
    RenewBodyType,
    UpgradeBodyType,
} from '@/validation/nodetierSchema';
import {
    useMutation,
    useQuery,
    useQueryClient,
    UseQueryResult,
} from '@tanstack/react-query';
import { useMemo } from 'react';

export const QUERY_KEYS = {
    MY_NODES: ['my-nodes'],
    NODE_TIERS: ['node-tiers'],
};

// Định nghĩa types cho kết quả của useNodeTiers
export type NodeTiersResult = UseQueryResult<NodeTierSchemaType[], Error>;

/**
 * Hook để lấy tất cả node tiers
 * @returns Kết quả query chứa danh sách node tiers
 */
export const useNodeTiers = (): NodeTiersResult => {
    return useQuery({
        queryKey: QUERY_KEYS.NODE_TIERS,
        queryFn: async () => {
            const response = await apiConfig.getNodeTiersHistory();
            if (!response.payload) {
                throw new Error(
                    `Error fetching node tiers: ${response.status}`
                );
            }

            // Tạo một Map để lưu trữ tất cả các tier từ tất cả các lịch sử
            const tierMap = new Map<string, NodeTierSchemaType>();

            // Duyệt qua tất cả các lịch sử tier
            for (const tierHistory of response.payload.data) {
                if (!tierHistory.tiers || !Array.isArray(tierHistory.tiers)) {
                    console.warn('Invalid tier history format:', tierHistory);
                    continue;
                }

                // Duyệt qua tất cả các tier trong mỗi lịch sử
                for (const tier of tierHistory.tiers) {
                    // Kiểm tra tier có hợp lệ không
                    if (!tier.id || !tier.name) {
                        console.warn('Invalid tier data:', tier);
                        continue;
                    }

                    // Chỉ thêm vào Map nếu tier chưa tồn tại
                    if (!tierMap.has(tier.id)) {
                        tierMap.set(tier.id, tier as NodeTierSchemaType);
                    }
                }
            }

            return Array.from(tierMap.values());
        },
    });
};

// Định nghĩa types cho kết quả của useMyNodes
export type MyNodesResult = UseQueryResult<NodeSchemaType[], Error>;

/**
 * Hook để lấy tất cả nodes
 * @returns Kết quả query chứa danh sách nodes
 */
export const useMyNodes = (): MyNodesResult => {
    return useQuery<NodeSchemaType[], Error>({
        queryKey: QUERY_KEYS.MY_NODES,
        queryFn: async () => {
            const response = await apiConfig.getMyNodes();
            if (!response.payload) {
                throw new Error(`Error fetching my nodes: ${response.status}`);
            }
            return response.payload.data;
        },
    });
};

// Định nghĩa type cho dữ liệu kết hợp từ useClientNodes
export interface ClientNodesData {
    nodes: NodeSchemaType[];
    tiers: NodeTierSchemaType[];
    tierMap: Map<string, NodeTierSchemaType>;
}

// Định nghĩa type cho kết quả của useClientNodes
export interface ClientNodesResult {
    data: ClientNodesData;
    isLoading: boolean;
    isFetching: boolean;
    isError: boolean;
    error: Error | null;
    refetch: () => void;
}

/**
 * Hook để lấy các node dành cho client (không phải provider)
 * Chỉ trả về các node có tier và tier đó có forProvider = false
 * @returns Kết quả chứa danh sách client nodes, tiers và tierMap
 */
export const useClientNodes = (): ClientNodesResult => {
    // Fetch nodes
    const nodesQuery = useMyNodes();

    // Fetch node tiers
    const tiersQuery = useNodeTiers();

    // Kết hợp dữ liệu từ cả hai query
    const combinedData = useMemo<ClientNodesData>(() => {
        // Nếu một trong hai query đang loading hoặc có lỗi, return null
        if (
            nodesQuery.isLoading ||
            tiersQuery.isLoading ||
            nodesQuery.isError ||
            tiersQuery.isError ||
            !nodesQuery.data ||
            !tiersQuery.data
        ) {
            return {
                nodes: [], // Mảng rỗng thay vì null
                tiers: [], // Mảng rỗng thay vì null
                tierMap: new Map(), // Map rỗng
            };
        }

        // Tạo map của node tiers để dễ dàng tra cứu
        const tierMap = new Map<string, NodeTierSchemaType>(
            tiersQuery.data.map((tier) => [tier.id, tier])
        );

        // Lọc nodes dựa trên forProvider của tier tương ứng
        const clientNodes = nodesQuery.data.filter((node) => {
            const tier = tierMap.get(node.nodeTierId);
            // Chỉ giữ lại node nếu tier tồn tại VÀ tier không phải của provider
            return tier && !tier.forProvider;
        });

        return {
            nodes: clientNodes, // Có thể là mảng rỗng nếu không có node nào thỏa mãn
            tiers: tiersQuery.data,
            tierMap,
        };
    }, [
        nodesQuery.data,
        tiersQuery.data,
        nodesQuery.isLoading,
        tiersQuery.isLoading,
        nodesQuery.isError,
        tiersQuery.isError,
    ]);

    // Trả về trạng thái kết hợp
    return {
        data: combinedData,
        isLoading: nodesQuery.isLoading || tiersQuery.isLoading,
        isFetching: nodesQuery.isFetching || tiersQuery.isFetching,

        isError: nodesQuery.isError || tiersQuery.isError,
        error: nodesQuery.error || tiersQuery.error,
        refetch: () => {
            nodesQuery.refetch();
            tiersQuery.refetch();
        },
    };
};
// Thêm hook mới để lấy các nodeTier hiện tại (mới nhất) cho việc upgrade
export const useCurrentNodeTiers = () => {
    return useQuery({
        queryKey: ['currentNodeTiers'],
        queryFn: async () => {
            const response = await apiConfig.getCurrentNodeTiers(); // Gọi API mới
            if (!response.payload) {
                throw new Error(
                    `Error fetching current node tiers: ${response.status}`
                );
            }
            return response.payload.data;
        },
    });
};

//get node tier detail
export const useNodeTierById = (nodeTierId?: string, enabled = true) => {
    return useQuery<NodeTierSchemaType>({
        queryKey: ['nodeTier', nodeTierId],
        queryFn: async () => {
            if (!nodeTierId) throw new Error('No node tier ID provided');
            const response = await apiConfig.getNodeTierById(nodeTierId);
            if (!response.payload) throw new Error('Failed to fetch node tier');
            return response.payload.data;
        },
        enabled: !!nodeTierId && enabled,
    });
};

// Lấy resource usage
export const useResourceUsage = (nodeId?: string) => {
    return useQuery({
        queryKey: ['resourceUsage', nodeId],
        queryFn: async () => {
            if (!nodeId) throw new Error('Node ID is required');
            const response = await apiConfig.getResourceUsage(nodeId);
            if (!response.payload) {
                throw new Error(
                    `Error fetching resource usage: ${response.status}`
                );
            }
            return response.payload.data;
        },
        enabled: !!nodeId,
    });
};

// Lấy resource-quota
export const useResourceQuota = (nodeId?: string) => {
    return useQuery({
        // Thêm tham số vào query key
        queryKey: ['resourceQuota', nodeId],
        queryFn: async () => {
            if (!nodeId) throw new Error('Node ID is required');
            const response = await apiConfig.getResourceQuota(nodeId);
            if (!response.payload) {
                throw new Error(
                    `Error fetching resource quota: ${response.status}`
                );
            }
            if (
                response.payload.data &&
                response.payload.data.hardLimits &&
                response.payload.data.usedResources
            ) {
                return response.payload.data;
            } else {
                return null;
            }
        },
        // Chỉ enable khi có nodeId
        enabled: !!nodeId,
    });
};
// Check node requests
export const useNodeRequests = (nodeId?: string, timeRange?: string) => {
    return useQuery({
        queryKey: ['nodeRequests', nodeId, timeRange],
        queryFn: async () => {
            if (!nodeId) throw new Error('Node ID is required');
            if (!timeRange) throw new Error('Time range is required');

            const response = await apiConfig.checkNodesRequest(
                nodeId,
                timeRange
            );
            if (!response.payload) {
                throw new Error(
                    `Error fetching node requests: ${response.status}`
                );
            }
            return response.payload;
        },
        enabled: !!nodeId && !!timeRange,
    });
};
// Lấy pod
export const usePods = (
    nodeId?: string,
    nodeApiId?: string,
    enabled = true
) => {
    return useQuery({
        // Thêm tham số vào query key
        queryKey: ['pods', nodeId, nodeApiId],

        queryFn: async () => {
            if (!nodeId) throw new Error('Node ID is required');
            if (!nodeApiId) throw new Error('Node API ID is required');
            const response = await apiConfig.getPods(nodeId, nodeApiId);
            if (!response.payload) {
                throw new Error(`Error fetching pods: ${response.status}`);
            }

            const parsedPods = response.payload.data.map((podString) => {
                const [name, status] = podString.split(' - ');
                return { name, status };
            });
            return parsedPods;
        },
        // Chỉ enable khi có nodeId và nodeApiId
        enabled: !!nodeId && !!nodeApiId && enabled,
    });
};

// Lấy pod logs
export const usePodLogs = (nodeId?: string, podName?: string) => {
    return useQuery({
        // Thêm tham số vào query key
        queryKey: ['podLogs', nodeId, podName],
        queryFn: async () => {
            if (!nodeId) throw new Error('Node ID is required');
            if (!podName) throw new Error('Pod name is required');
            const response = await apiConfig.getPodLogs(nodeId, podName);
            if (!response.payload) {
                throw new Error(`Error fetching pod logs: ${response.status}`);
            }
            return response.payload.data;
        },
        // Chỉ enable khi có nodeId và podName
        enabled: !!nodeId && !!podName,
    });
};

export function useRefundNode() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (nodeId: string) => {
            const response = await apiConfig.refundNode(nodeId);
            return response.payload.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.MY_NODES });
        },
    });
}
export function useUpgradeNode() {
    return useMutation({
        mutationFn: async (data: UpgradeBodyType) => {
            const response = await apiConfig.upgradeTier(data);

            return response.payload.data;
        },
        onSuccess: (data) => {
            // Redirect to Stripe Checkout URL
            window.location.href = data;
        },
    });
}
//renew node
export const useRenewNode = () => {
    return useMutation({
        mutationFn: async (data: RenewBodyType) => {
            const response = await apiConfig.renewNode(data);
            return response.payload.data;
        },
        onSuccess: (data) => {
            window.location.href = data;
        },
    });
};
//redeploy
export const useRedeploy = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: ReDeployBodyType) => {
            const response = await apiConfig.reDeploy(data);
            return response.payload.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.MY_NODES });
        },
    });
};

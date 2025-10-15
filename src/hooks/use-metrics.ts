import { apiConfig } from '@/services/apiConfig';
import { useQuery } from '@tanstack/react-query';

// Define types for the provider commissions response
// interface ProviderCommission {
//     providerId: string;
//     commissionAmount: number;
// }

// interface ProviderCommissionsResponse {
//     providerCommissions: ProviderCommission[];
// }

// Define query keys
export const metricsKeys = {
    base: ['metrics'] as const,
    providerCommissions: (timeRange: string) =>
        [...metricsKeys.base, 'provider-commissions', timeRange] as const,
};

// Hook to fetch provider commissions
export const useProviderCommissions = (timeRange = '15d') => {
    return useQuery({
        queryKey: metricsKeys.providerCommissions(timeRange),
        queryFn: async () => {
            try {
                const response = await apiConfig.getProviderCommissions(
                    timeRange
                );
                return response.payload;
            } catch (error) {
                console.error('Error fetching provider commissions:', error);
                throw error;
            }
        },
    });
};

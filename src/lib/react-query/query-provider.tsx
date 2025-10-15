// import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// const queryClient = new QueryClient({
//     defaultOptions: {
//         queries: {
//             retry: 1,
//             staleTime: 5 * 60 * 1000,
//         },
//     },
// });

// export default function QueryProvider({
//     children,
// }: {
//     children: React.ReactNode;
// }) {
//     return (
//         <QueryClientProvider client={queryClient}>
//             {children}
//             <ReactQueryDevtools initialIsOpen={false} />
//         </QueryClientProvider>
//     );
// }
import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

export default function QueryProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        staleTime: 0, // Dữ liệu sẽ luôn là stale ngay lập tức
                        gcTime: 0, // Dữ liệu sẽ không được lưu vào cache
                        refetchOnWindowFocus: false,
                        refetchOnMount: 'always',
                        retry: 2,
                    },
                    mutations: {
                        retry: 0, // Không retry mutations
                    },
                },
            })
    );

    return (
        <QueryClientProvider client={queryClient}>
            {children}
            {import.meta.env.DEV && (
                <ReactQueryDevtools initialIsOpen={false} />
            )}
        </QueryClientProvider>
    );
}

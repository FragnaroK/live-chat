import { FC } from 'react';
import { DefaultProps } from '@Types/common';
import { AuthProvider } from '@App/contexts/AuthProvider';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export const Providers: FC<Omit<DefaultProps, "user">> = ({ children }) => {
    return (
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                {children}
            </AuthProvider>
        </QueryClientProvider>
    )
}

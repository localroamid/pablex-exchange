import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutos
      refetchOnWindowFocus: false,
      refetchInterval: false, // IMPORTANTE: Sin actualizaciones automáticas
      refetchIntervalInBackground: false,
      refetchOnMount: true,
      retry: 3,
    },
    mutations: {
      retry: 1,
    },
  },
});

export async function apiRequest(
  path: string,
  options: RequestInit = {}
): Promise<any> {
  const url = path.startsWith('/') ? path : `/${path}`;
  
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}
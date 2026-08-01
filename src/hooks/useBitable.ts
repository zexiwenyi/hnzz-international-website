import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

export function useServices() {
  const { data, error, isLoading } = useSWR('/api/services', fetcher);
  return {
    services: data?.data || [],
    isLoading,
    isError: error,
  };
}

export function useNews() {
  const { data, error, isLoading } = useSWR('/api/news', fetcher);
  return {
    news: data?.data || [],
    isLoading,
    isError: error,
  };
}

export function useCompany() {
  const { data, error, isLoading } = useSWR('/api/company', fetcher);
  return {
    company: data?.data || null,
    isLoading,
    isError: error,
  };
}

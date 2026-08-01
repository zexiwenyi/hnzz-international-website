import useSWR from 'swr';

// MCP工具调用函数
async function callMcpTool(tool: string, args: Record<string, unknown> = {}) {
  const response = await fetch('/api/mcp', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ tool, arguments: args }),
  });

  if (!response.ok) {
    throw new Error('MCP调用失败');
  }

  const data = await response.json();
  if (!data.success) {
    throw new Error(data.error || '查询失败');
  }

  return data;
}

// 使用MCP查询产品与服务
export function useMcpServices(keyword?: string) {
  const { data, error, isLoading } = useSWR(
    keyword ? ['mcp_services', keyword] : 'mcp_services',
    () => callMcpTool('query_services', { keyword }),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000, // 1分钟内不重复请求
    }
  );

  return {
    services: data?.data || [],
    isLoading,
    isError: error,
  };
}

// 使用MCP查询新闻动态
export function useMcpNews(limit = 5) {
  const { data, error, isLoading } = useSWR(
    ['mcp_news', limit],
    () => callMcpTool('query_news', { limit }),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  );

  return {
    news: data?.data || [],
    isLoading,
    isError: error,
  };
}

// 使用MCP查询公司信息
export function useMcpCompany() {
  const { data, error, isLoading } = useSWR(
    'mcp_company',
    () => callMcpTool('query_company', {}),
    {
      revalidateOnFocus: false,
      dedupingInterval: 300000, // 5分钟内不重复请求
    }
  );

  return {
    company: data?.data || null,
    isLoading,
    isError: error,
  };
}

// 使用MCP获取统计数据
export function useMcpStatistics() {
  const { data, error, isLoading } = useSWR(
    'mcp_statistics',
    () => callMcpTool('get_statistics', {}),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  );

  return {
    statistics: data?.data || null,
    isLoading,
    isError: error,
  };
}

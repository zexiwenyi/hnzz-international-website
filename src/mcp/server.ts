import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { getBitableRecords, BITABLE_CONFIG } from '../lib/feishu';

// 创建 MCP Server
const server = new McpServer({
  name: 'hnzz-bitable-server',
  version: '1.0.0',
});

// 工具1：查询产品与服务
server.tool(
  'query_services',
  '查询公司的产品与服务信息',
  {
    keyword: z.string().optional().describe('搜索关键词'),
  },
  async ({ keyword }) => {
    try {
      const records = await getBitableRecords(BITABLE_CONFIG.tables.services);
      
      let services = records.map((record: any) => ({
        id: record.record_id,
        title: record.fields?.title || '',
        description: record.fields?.description || '',
        features: record.fields?.features || [],
        published: record.fields?.published || false,
      }));

      // 只返回已发布的服务
      services = services.filter(s => s.published);

      // 如果有关键词，进行过滤
      if (keyword) {
        services = services.filter(s => 
          s.title.includes(keyword) || 
          s.description.includes(keyword)
        );
      }

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              success: true,
              count: services.length,
              data: services,
            }, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              success: false,
              error: '查询失败',
            }),
          },
        ],
        isError: true,
      };
    }
  }
);

// 工具2：查询新闻动态
server.tool(
  'query_news',
  '查询公司的新闻动态',
  {
    limit: z.number().optional().describe('返回数量限制'),
  },
  async ({ limit = 5 }) => {
    try {
      const records = await getBitableRecords(BITABLE_CONFIG.tables.news);
      
      let news = records.map((record: any) => ({
        id: record.record_id,
        title: record.fields?.title || '',
        summary: record.fields?.summary || '',
        publish_date: record.fields?.publish_date || '',
        published: record.fields?.published || false,
      }));

      // 只返回已发布的新闻，按日期倒序
      news = news
        .filter(n => n.published)
        .sort((a, b) => new Date(b.publish_date).getTime() - new Date(a.publish_date).getTime())
        .slice(0, limit);

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              success: true,
              count: news.length,
              data: news,
            }, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              success: false,
              error: '查询失败',
            }),
          },
        ],
        isError: true,
      };
    }
  }
);

// 工具3：查询公司信息
server.tool(
  'query_company',
  '查询公司基本信息',
  {},
  async () => {
    try {
      const records = await getBitableRecords(BITABLE_CONFIG.tables.companyInfo);
      
      if (records.length > 0) {
        const company = records[0].fields;
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                success: true,
                data: {
                  name: company?.name || '',
                  name_en: company?.name_en || '',
                  description: company?.description || '',
                  address: company?.address || '',
                  phone: company?.phone || '',
                  email: company?.email || '',
                },
              }, null, 2),
            },
          ],
        };
      }

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              success: false,
              error: '未找到公司信息',
            }),
          },
        ],
        isError: true,
      };
    } catch (error) {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              success: false,
              error: '查询失败',
            }),
          },
        ],
        isError: true,
      };
    }
  }
);

// 工具4：获取业务统计
server.tool(
  'get_statistics',
  '获取业务数据统计',
  {},
  async () => {
    try {
      const [services, news] = await Promise.all([
        getBitableRecords(BITABLE_CONFIG.tables.services),
        getBitableRecords(BITABLE_CONFIG.tables.news),
      ]);

      const publishedServices = services.filter((r: any) => r.fields?.published).length;
      const publishedNews = news.filter((r: any) => r.fields?.published).length;

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              success: true,
              data: {
                total_services: services.length,
                published_services: publishedServices,
                total_news: news.length,
                published_news: publishedNews,
              },
            }, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              success: false,
              error: '统计失败',
            }),
          },
        ],
        isError: true,
      };
    }
  }
);

// 启动服务器
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('MCP Server running on stdio');
}

main().catch((error) => {
  console.error('MCP Server error:', error);
  process.exit(1);
});

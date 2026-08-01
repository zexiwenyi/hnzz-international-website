import { NextResponse } from 'next/server';
import { getBitableRecords, BITABLE_CONFIG } from '@/lib/feishu';

// MCP工具调用API
// 前端通过此API调用MCP工具，间接访问飞书多维表格
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { tool, arguments: args = {} } = body;

    if (!tool) {
      return NextResponse.json(
        { success: false, error: '缺少工具名称' },
        { status: 400 }
      );
    }

    // 根据工具名称执行相应的查询
    let result: unknown;

    switch (tool) {
      case 'query_services':
        result = await queryServices(args.keyword as string | undefined);
        break;
      case 'query_news':
        result = await queryNews(args.limit as number | undefined);
        break;
      case 'query_company':
        result = await queryCompany();
        break;
      case 'get_statistics':
        result = await getStatistics();
        break;
      default:
        return NextResponse.json(
          { success: false, error: `未知工具: ${tool}` },
          { status: 400 }
        );
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('MCP API Error:', error);
    return NextResponse.json(
      { success: false, error: '请求失败' },
      { status: 500 }
    );
  }
}

// 查询产品与服务
async function queryServices(keyword?: string) {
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
    success: true,
    count: services.length,
    data: services,
  };
}

// 查询新闻动态
async function queryNews(limit = 5) {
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
    success: true,
    count: news.length,
    data: news,
  };
}

// 查询公司信息
async function queryCompany() {
  const records = await getBitableRecords(BITABLE_CONFIG.tables.companyInfo);
  
  if (records.length > 0) {
    const company = records[0].fields;
    return {
      success: true,
      data: {
        name: company?.name || '',
        name_en: company?.name_en || '',
        description: company?.description || '',
        address: company?.address || '',
        phone: company?.phone || '',
        email: company?.email || '',
      },
    };
  }

  return {
    success: false,
    error: '未找到公司信息',
  };
}

// 获取业务统计
async function getStatistics() {
  const [services, news] = await Promise.all([
    getBitableRecords(BITABLE_CONFIG.tables.services),
    getBitableRecords(BITABLE_CONFIG.tables.news),
  ]);

  const publishedServices = services.filter((r: any) => r.fields?.published).length;
  const publishedNews = news.filter((r: any) => r.fields?.published).length;

  return {
    success: true,
    data: {
      total_services: services.length,
      published_services: publishedServices,
      total_news: news.length,
      published_news: publishedNews,
    },
  };
}

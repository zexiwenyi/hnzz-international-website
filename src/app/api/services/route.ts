import { NextResponse } from 'next/server';
import { getBitableRecords, BITABLE_CONFIG } from '@/lib/feishu';

export async function GET() {
  try {
    const records = await getBitableRecords(BITABLE_CONFIG.tables.services);
    
    const services = records.map((record: any) => ({
      id: record.record_id,
      title: record.fields?.title || '',
      description: record.fields?.description || '',
      features: record.fields?.features || [],
      image: record.fields?.image || '',
      order: record.fields?.order || 0,
      published: record.fields?.published || false,
    }));

    // 只返回已发布的服务，并按排序字段排序
    const publishedServices = services
      .filter(s => s.published)
      .sort((a, b) => a.order - b.order);

    return NextResponse.json({
      success: true,
      data: publishedServices,
    });
  } catch (error) {
    console.error('获取服务列表失败:', error);
    return NextResponse.json(
      { success: false, error: '获取服务列表失败' },
      { status: 500 }
    );
  }
}

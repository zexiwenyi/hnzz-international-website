import { NextResponse } from 'next/server';
import { getBitableRecords, BITABLE_CONFIG } from '@/lib/feishu';

export async function GET() {
  try {
    const records = await getBitableRecords(BITABLE_CONFIG.tables.news);
    
    const news = records.map((record: any) => ({
      id: record.record_id,
      title: record.fields?.title || '',
      summary: record.fields?.summary || '',
      content: record.fields?.content || '',
      image: record.fields?.image || '',
      publish_date: record.fields?.publish_date || '',
      published: record.fields?.published || false,
    }));

    // 只返回已发布的新闻，并按发布日期倒序排列
    const publishedNews = news
      .filter(n => n.published)
      .sort((a, b) => new Date(b.publish_date).getTime() - new Date(a.publish_date).getTime());

    return NextResponse.json({
      success: true,
      data: publishedNews,
    });
  } catch (error) {
    console.error('获取新闻列表失败:', error);
    return NextResponse.json(
      { success: false, error: '获取新闻列表失败' },
      { status: 500 }
    );
  }
}

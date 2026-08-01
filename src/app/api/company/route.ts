import { NextResponse } from 'next/server';
import { getBitableRecords, BITABLE_CONFIG } from '@/lib/feishu';

export async function GET() {
  try {
    const records = await getBitableRecords(BITABLE_CONFIG.tables.companyInfo);
    
    if (records.length > 0) {
      const company = records[0].fields;
      return NextResponse.json({
        success: true,
        data: {
          id: records[0].record_id,
          name: company?.name || '',
          name_en: company?.name_en || '',
          description: company?.description || '',
          address: company?.address || '',
          phone: company?.phone || '',
          email: company?.email || '',
          logo: company?.logo || '',
        },
      });
    }

    return NextResponse.json({
      success: false,
      error: '未找到公司信息',
    });
  } catch (error) {
    console.error('获取公司信息失败:', error);
    return NextResponse.json(
      { success: false, error: '获取公司信息失败' },
      { status: 500 }
    );
  }
}

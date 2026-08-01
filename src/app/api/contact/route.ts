import { NextResponse } from 'next/server';
import { addBitableRecord, BITABLE_CONFIG } from '@/lib/feishu';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, message } = body;

    // 验证必填字段
    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { success: false, error: '请填写所有必填字段' },
        { status: 400 }
      );
    }

    // 添加到飞书多维表格
    const record = await addBitableRecord(BITABLE_CONFIG.tables.contacts, {
      name: name,
      phone: phone,
      email: email,
      message: message,
      status: '待处理',
    });

    if (record) {
      return NextResponse.json({
        success: true,
        message: '提交成功，我们将尽快与您联系',
      });
    } else {
      return NextResponse.json(
        { success: false, error: '提交失败，请稍后重试' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('提交联系表单失败:', error);
    return NextResponse.json(
      { success: false, error: '提交失败，请稍后重试' },
      { status: 500 }
    );
  }
}

import { Client } from '@larksuiteoapi/node-sdk';

// 飞书应用配置
const FEISHU_APP_ID = process.env.FEISHU_APP_ID || '';
const FEISHU_APP_SECRET = process.env.FEISHU_APP_SECRET || '';

// 创建飞书客户端
export const feishuClient = new Client({
  appId: FEISHU_APP_ID,
  appSecret: FEISHU_APP_SECRET,
});

// 多维表格配置
export const BITABLE_CONFIG = {
  appToken: process.env.FEISHU_BITABLE_APP_TOKEN || '',
  tables: {
    companyInfo: process.env.FEISHU_TABLE_COMPANY_INFO || 'tbl_company_info',
    services: process.env.FEISHU_TABLE_SERVICES || 'tbl_services',
    news: process.env.FEISHU_TABLE_NEWS || 'tbl_news',
    contacts: process.env.FEISHU_TABLE_CONTACTS || 'tbl_contacts',
  },
};

// 获取多维表格数据
export async function getBitableRecords(tableId: string, filter?: string) {
  try {
    const response = await feishuClient.bitable.v1.appTableRecord.list({
      path: {
        app_token: BITABLE_CONFIG.appToken,
        table_id: tableId,
      },
      params: {
        filter: filter || '',
        page_size: 100,
      },
    });

    if (response.code === 0) {
      return response.data?.items || [];
    } else {
      console.error('飞书API错误:', response.msg);
      return [];
    }
  } catch (error) {
    console.error('获取飞书数据失败:', error);
    return [];
  }
}

// 添加记录到多维表格
export async function addBitableRecord(tableId: string, fields: Record<string, any>) {
  try {
    const response = await feishuClient.bitable.v1.appTableRecord.create({
      path: {
        app_token: BITABLE_CONFIG.appToken,
        table_id: tableId,
      },
      data: {
        fields: fields,
      },
    });

    if (response.code === 0) {
      return response.data?.record;
    } else {
      console.error('飞书API错误:', response.msg);
      return null;
    }
  } catch (error) {
    console.error('添加飞书记录失败:', error);
    return null;
  }
}

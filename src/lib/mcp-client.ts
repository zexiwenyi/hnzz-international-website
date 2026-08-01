import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { spawn } from 'child_process';
import path from 'path';

let mcpClient: Client | null = null;

// 创建MCP客户端
export async function getMcpClient(): Promise<Client> {
  if (mcpClient) {
    return mcpClient;
  }

  // 启动MCP Server进程
  const serverPath = path.join(process.cwd(), '.next', 'server', 'mcp', 'server.js');
  
  const transport = new StdioClientTransport({
    command: 'node',
    args: [serverPath],
    env: {
      ...process.env,
    },
  });

  mcpClient = new Client({
    name: 'hnzz-web-client',
    version: '1.0.0',
  });

  await mcpClient.connect(transport);
  return mcpClient;
}

// 调用MCP工具
export async function callMcpTool(
  toolName: string,
  arguments_: Record<string, unknown> = {}
): Promise<unknown> {
  const client = await getMcpClient();
  
  const result = await client.callTool({
    name: toolName,
    arguments: arguments_,
  });

  return result;
}

// 关闭MCP客户端
export async function closeMcpClient(): Promise<void> {
  if (mcpClient) {
    await mcpClient.close();
    mcpClient = null;
  }
}

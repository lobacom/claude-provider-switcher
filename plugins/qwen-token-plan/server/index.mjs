import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { registerAppResource, registerAppTool, RESOURCE_MIME_TYPE } from '@modelcontextprotocol/ext-apps/server';
import { OpenAIExtensions } from '@openai/mcp-extensions/server';
import { quotaStatus } from './usage.mjs';

const uri = 'ui://qwen-token-plan/panel';
const htmlPath = fileURLToPath(new URL('../dist/panel.html', import.meta.url));

serveStdio(() => {
  const server = new McpServer({ name: 'qwen-token-plan-panel', version: '0.1.2' });
  new OpenAIExtensions(server);
  registerAppResource(server, 'Qwen Token Plan panel', uri, {}, async () => ({
    contents: [{ uri, mimeType: RESOURCE_MIME_TYPE, text: await readFile(htmlPath, 'utf8') }],
  }));
  const status = async () => {
    const data = await quotaStatus();
    return { content: [{ type: 'text', text: JSON.stringify(data) }], structuredContent: data };
  };
  registerAppTool(server, 'qwen_token_plan.open', {
    title: 'Qwen Token Plan',
    description: 'Show current Alibaba Token Plan quota beside this Codex chat.',
    inputSchema: {},
    _meta: { ui: { resourceUri: uri, visibility: ['app'] },
      'openai/ui': { entrypoints: [{ type: 'thread' }] } },
  }, status);
  server.registerTool('qwen_token_plan.status', {
    title: 'Refresh Qwen Token Plan quota',
    description: 'Read the currently selected Codex provider and Alibaba Token Plan quota.',
    inputSchema: {},
    _meta: { ui: { visibility: ['app'] } },
  }, status);
  return server;
});

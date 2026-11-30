import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const child = spawn(process.execPath, [join(root, 'dist', 'index.mjs')], { stdio: ['pipe', 'pipe', 'pipe'] });
const pending = new Map();
const lines = createInterface({ input: child.stdout });
lines.on('line', (line) => {
  const message = JSON.parse(line);
  const done = pending.get(message.id);
  if (done) { pending.delete(message.id); done(message); }
});
const timer = setTimeout(() => { child.kill(); throw new Error('MCP smoke test timed out'); }, 100000);
let id = 0;
function request(method, params = {}) {
  const n = ++id;
  return new Promise((resolve) => {
    pending.set(n, resolve);
    child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id: n, method, params })}\n`);
  });
}

try {
  const init = await request('initialize', {
    protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'qwen-panel-smoke', version: '0.1.0' },
  });
  if (init.error) throw new Error(JSON.stringify(init.error));
  child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' })}\n`);
  const tools = await request('tools/list');
  if (tools.error) throw new Error(JSON.stringify(tools.error));
  const panel = tools.result.tools.find((tool) => tool.name === 'qwen_token_plan.open');
  if (!panel?._meta?.['openai/ui']?.entrypoints?.some((entry) => entry.type === 'thread')) {
    throw new Error('Thread entrypoint missing');
  }
  const status = await request('tools/call', { name: 'qwen_token_plan.status', arguments: {} });
  if (status.error || !status.result?.structuredContent?.state) throw new Error('Status tool failed');
  const resource = await request('resources/read', { uri: 'ui://qwen-token-plan/panel' });
  if (resource.error || !resource.result?.contents?.[0]?.text?.includes('Qwen Token Plan')) {
    throw new Error('Panel resource missing');
  }
  process.stdout.write(`MCP panel ready; provider state: ${status.result.structuredContent.state}\n`);
} finally {
  clearTimeout(timer);
  child.kill();
}

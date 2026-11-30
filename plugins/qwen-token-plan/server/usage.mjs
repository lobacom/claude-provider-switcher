import { readFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { homedir } from 'node:os';
import { join } from 'node:path';

const TOKEN_PLAN_HOST = 'token-plan.ap-southeast-1.maas.aliyuncs.com';

export function activeProvider(configText) {
  const sections = new Map([['', new Map()]]);
  let section = '';
  for (const raw of configText.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const header = /^\[([^\]]+)\]$/.exec(line);
    if (header) {
      section = header[1];
      if (!sections.has(section)) sections.set(section, new Map());
      continue;
    }
    const pair = /^([A-Za-z0-9_-]+)\s*=\s*(["'])(.*?)\2\s*(?:#.*)?$/.exec(line);
    if (pair) sections.get(section).set(pair[1], pair[3]);
  }
  const provider = sections.get('').get('model_provider') || 'openai';
  const baseUrl = sections.get(`model_providers.${provider}`)?.get('base_url') || '';
  let isTokenPlan = false;
  try {
    const url = new URL(baseUrl);
    isTokenPlan = url.hostname === TOKEN_PLAN_HOST
      && url.pathname.replace(/\/+$/, '') === '/compatible-mode/v1';
  } catch { /* built-in provider */ }
  return { provider, model: sections.get('').get('model') || '', isTokenPlan };
}

export function normalizeQuota(value) {
  const windows = [];
  if (!value || typeof value !== 'object' || value.hasQuotaData === false) return windows;
  for (const [key, raw] of Object.entries(value)) {
    const match = /^per(\d+)(Hour|Day|Week|Month)Percentage$/.exec(key);
    if (!match) continue;
    // Bailian CLI calls this Percentage, but its JSON value is a ratio in [0, 1].
    const ratio = Number(raw);
    if (!Number.isFinite(ratio) || ratio < 0 || ratio > 1) continue;
    const used = ratio * 100;
    const prefix = `per${match[1]}${match[2]}`;
    const resetRaw = Number(value[`${prefix}ResetTime`]);
    const resetMs = Number.isFinite(resetRaw) && resetRaw > 0
      ? (resetRaw < 1e12 ? resetRaw * 1000 : resetRaw)
      : null;
    windows.push({ period: `${match[1]} ${match[2]}`, usedPercent: used,
      remainingPercent: Math.max(0, 100 - used), resetAt: resetMs });
  }
  const hours = { Hour: 1, Day: 24, Week: 168, Month: 720 };
  windows.sort((a, b) => {
    const pa = /^(\d+) (\w+)$/.exec(a.period);
    const pb = /^(\d+) (\w+)$/.exec(b.period);
    return Number(pa[1]) * hours[pa[2]] - Number(pb[1]) * hours[pb[2]];
  });
  return windows;
}

export async function readCodexProvider(home = process.env.CODEX_HOME || join(homedir(), '.codex')) {
  try { return activeProvider(await readFile(join(home, 'config.toml'), 'utf8')); }
  catch { return { provider: 'openai', model: '', isTokenPlan: false }; }
}

export function runBailian(timeoutMs = 75000) {
  return new Promise((resolve, reject) => {
    const args = ['usage', 'token-plan', '--console-region', 'ap-southeast-1',
      '--console-site', 'international', '--output', 'json', '--quiet'];
    const windows = process.platform === 'win32';
    const child = spawn(windows ? 'cmd.exe' : 'bl', windows ? ['/d', '/s', '/c', 'bl', ...args] : args,
      { windowsHide: true,
      env: { ...process.env, NO_COLOR: '1' } });
    let stdout = '';
    let stderr = '';
    const timer = setTimeout(() => { child.kill(); reject(new Error('Bailian CLI timed out')); }, timeoutMs);
    child.stdout.on('data', (chunk) => { stdout += chunk; if (stdout.length > 128 * 1024) child.kill(); });
    child.stderr.on('data', (chunk) => { stderr += chunk; if (stderr.length > 128 * 1024) child.kill(); });
    child.on('error', (error) => { clearTimeout(timer); reject(error); });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (code !== 0) {
        reject(new Error(/not recognized|not found|не является|не найден|ENOENT/i.test(stderr)
          ? 'Установите Bailian CLI (bl) и войдите в консоль Alibaba.'
          : 'Не удалось получить квоту. Проверьте вход в Bailian CLI.'));
        return;
      }
      try { resolve(JSON.parse(stdout)); }
      catch { reject(new Error('Bailian CLI вернула неожиданный ответ.')); }
    });
  });
}

export async function quotaStatus({ readProvider = readCodexProvider, fetchUsage = runBailian } = {}) {
  const selected = await readProvider();
  if (!selected.isTokenPlan) return { state: 'inactive', model: selected.model, updatedAt: Date.now() };
  try {
    const windows = normalizeQuota(await fetchUsage());
    return { state: windows.length ? 'ready' : 'no_data', model: selected.model,
      windows, updatedAt: Date.now() };
  } catch (error) {
    return { state: 'error', model: selected.model,
      message: error instanceof Error ? error.message : 'Не удалось получить квоту.',
      updatedAt: Date.now() };
  }
}

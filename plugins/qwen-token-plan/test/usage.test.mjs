import test from 'node:test';
import assert from 'node:assert/strict';
import { activeProvider, normalizeQuota, quotaStatus } from '../server/usage.mjs';

test('detects active Token Plan from the provider endpoint', () => {
  const config = `model = "qwen3.8-max"\nmodel_provider = "cps-qwen"\n\n[model_providers.cps-qwen]\nbase_url = "https://token-plan.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1"\n`;
  assert.deepEqual(activeProvider(config), {
    provider: 'cps-qwen', model: 'qwen3.8-max', isTokenPlan: true,
  });
  assert.equal(activeProvider(config.replace('model_provider = "cps-qwen"', 'model_provider = "openai"')).isTokenPlan, false);
});

test('keeps only actual usage windows and normalizes reset times', () => {
  assert.deepEqual(normalizeQuota({ hasQuotaData: true, per1MonthPercentage: 0.415,
    per1MonthResetTime: 1790000000 }), [
    { period: '1 Month', usedPercent: 41.5, remainingPercent: 58.5, resetAt: 1790000000000 },
  ]);
  assert.deepEqual(normalizeQuota({ hasQuotaData: false, per1MonthPercentage: 0 }), []);
});

test('queries Alibaba only when Qwen Token Plan is selected', async () => {
  let calls = 0;
  const fetchUsage = async () => { calls++; return { hasQuotaData: true, per1MonthPercentage: 0.25 }; };
  const inactive = await quotaStatus({ readProvider: async () => ({ model: 'gpt-6-sol', isTokenPlan: false }), fetchUsage });
  assert.equal(inactive.state, 'inactive');
  assert.equal(calls, 0);
  const ready = await quotaStatus({ readProvider: async () => ({ model: 'qwen3.8-max', isTokenPlan: true }), fetchUsage });
  assert.equal(ready.state, 'ready');
  assert.equal(ready.windows[0].remainingPercent, 75);
});

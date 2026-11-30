const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const cx = require('../src/agents/codex');

// Exercise the real CLI picker code with scripted terminal dialogs and no network.
// Array.from normalizes results: arrays built inside the vm sandbox have a
// different realm's prototype (same trick as test/codexModels.test.js).
function picker({ remote = [], select = [], multi = [], input = [], probe } = {}) {
  const module = { exports: {} };
  const tui = {
    style: new Proxy({}, { get: () => (s) => s }),
    busy: (title, text, promise) => promise,
    select: async (opts) => {
      assert.ok(select.length, 'unexpected select');
      return select.shift()(opts);
    },
    multiSelect: async (opts) => {
      assert.ok(multi.length, 'unexpected multiSelect');
      return multi.shift()(opts);
    },
    prompt: async (opts) => {
      assert.ok(input.length, 'unexpected prompt');
      const next = input.shift();
      return typeof next === 'function' ? next(opts) : next;
    },
  };
  const deps = {
    './tui': tui,
    './strings': { t: (key) => key },
    '../src/agents/codex': cx,
    '../src/http': { probeModelsList: async (...args) => {
      if (probe) probe(...args);
      return { ok: !!remote.length, models: remote };
    } },
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../cli/models.js'), 'utf8'), {
    module, require: (id) => {
      assert.ok(deps[id], `unexpected dependency ${id}`);
      return deps[id];
    },
  });
  return module.exports;
}

const profile = { name: 'Gateway', codex: { base_url: 'https://example.com/v1', model: 'a', models: ['a', 'saved'] } };

test('multi-select combines discovered and saved models and uses profile request options', async () => {
  const p = { ...profile, codex: { ...profile.codex, http_headers: { 'X-Test': 'yes' }, query_params: { plan: 'test' } } };
  const ui = picker({ remote: ['a', 'b'], probe: (url, token, extra) => {
    assert.equal(url, p.codex.base_url);
    assert.equal(token, 'test-key');
    assert.deepEqual(extra, cx.requestExtra(p));
  }, multi: [(opts) => {
    assert.deepEqual(Array.from(opts.items.filter((i) => i.checked), (i) => i.value), ['a', 'saved']);
    return opts.items.filter((i) => ['a', 'b'].includes(i.value));
  }] });
  assert.deepEqual(Array.from(await ui.pickCodexModels(p, 'test-key')), ['a', 'b']);
});

test('manual ids can be mixed with discovered models and deduplicated', async () => {
  const ui = picker({ remote: ['a', 'b'], multi: [
    (opts) => opts.items.filter((i) => i.value === 'a' || (i.value && i.value.manual)),
    (opts) => {
      assert.ok(opts.items.some((i) => i.value === 'manual-model' && i.checked));
      return opts.items.filter((i) => i.checked);
    },
  ], input: [' a, manual-model; manual-model '] });
  assert.deepEqual(Array.from(await ui.pickCodexModels(profile, '')), ['a', 'manual-model']);
});

test('without discovery or saved models manual entry accepts several ids or an empty list', async () => {
  const p = { codex: { base_url: 'http://localhost:1/v1' } };
  assert.deepEqual(Array.from(await picker({ input: [' a, b; a '] }).pickCodexModels(p, '')), ['a', 'b']);
  assert.deepEqual(Array.from(await picker({ input: [''] }).pickCodexModels(p, '')), []);
});

test('failed discovery falls back to manual entry with a reason', async () => {
  const p = { name: 'X', codex: { base_url: 'https://example.com/v1' } };
  const ui = picker({ input: [(opts) => {
    assert.ok(opts.header.length, 'warning header expected');
    return 'm1';
  }] });
  assert.deepEqual(Array.from(await ui.pickCodexModels(p, '')), ['m1']);
});

test('cancelling multi-select or manual entry leaves the existing profile untouched', async () => {
  const before = JSON.stringify(profile);
  assert.equal(await picker({ multi: [() => null] }).pickCodexModels(profile, ''), null);
  assert.equal(await picker({ multi: [(opts) => opts.items.filter((i) => i.value && i.value.manual)], input: [null] })
    .pickCodexModels(profile, ''), null);
  assert.equal(JSON.stringify(profile), before);
});

test('empty multi-select clears models; saved default choices remain usable when discovery fails', async () => {
  assert.deepEqual(Array.from(await picker({ multi: [() => []] }).pickCodexModels(profile, '')), []);
  const ui = picker({ select: [(opts) => ({ item: opts.items.find((i) => i.value && i.value.v === 'saved') })] });
  assert.equal(await ui.pickCodexModel(profile, ''), 'saved');
});

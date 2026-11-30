const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

// Load the real TUI with fake terminal streams so key sequences can be scripted.
function makeTui() {
  const written = [];
  const listeners = {};
  const proc = {
    env: {},
    stdout: { isTTY: true, columns: 80, rows: 24, write: (s) => written.push(s), on() {}, off() {} },
    stdin: {
      setRawMode() {}, resume() {}, pause() {}, setEncoding() {},
      on: (ev, fn) => { listeners[ev] = fn; }, off() {},
    },
    on() {},
  };
  const module = { exports: {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../cli/tui.js'), 'utf8'), {
    module, process: proc, setInterval, clearInterval,
  });
  return { tui: module.exports, written, type: (s) => listeners.data(s) };
}

test('multiSelect toggles with Space and returns checked items on Enter', async () => {
  const { tui, type, written } = makeTui();
  tui.start();
  const promise = tui.multiSelect({
    title: 'Models',
    items: [
      { label: 'auto', value: 'auto', checked: true },
      { label: 'qwen3.8-max', value: 'qwen3.8-max' },
      { label: 'Enter manually…', value: { manual: true } },
    ],
    footer: 'f',
  });
  type(' ');        // uncheck auto
  type('\x1b[B');   // down to qwen3.8-max
  type(' ');        // check it
  type('\r');       // accept
  const res = await promise;
  assert.deepEqual(res.map((i) => i.value), ['qwen3.8-max']);
  assert.ok(written.join('').includes('[x]'), 'checkbox rendered');
  tui.stop();
});

test('multiSelect x toggles too and an empty selection is a valid result', async () => {
  const { tui, type } = makeTui();
  tui.start();
  const promise = tui.multiSelect({ items: [{ label: 'a', value: 'a', checked: true }] });
  type('x');
  type('\r');
  assert.deepEqual(await promise, []);
  tui.stop();
});

test('multiSelect Esc cancels with null', async () => {
  const { tui, type } = makeTui();
  tui.start();
  const promise = tui.multiSelect({ items: [{ label: 'a', value: 'a', checked: true }] });
  type('\x1b');
  assert.equal(await promise, null);
  tui.stop();
});

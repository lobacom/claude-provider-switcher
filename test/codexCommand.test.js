const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const codex = require('../src/agents/codex');

// Discovery of the desktop bundle is Windows-only; keep the suite green elsewhere.
const win = process.platform === 'win32';
const SYSTEM32 = path.join(process.env.SYSTEMROOT || 'C:\\Windows', 'System32');

function tempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'cps-codex-cmd-'));
}

// Run `fn` with a PATH that holds no `codex` (where.exe itself stays resolvable)
// and the given env overrides; restore everything afterwards.
function withEnv(overrides, fn) {
  const saved = {};
  for (const k of ['PATH', 'CODEX_CLI_PATH', 'LOCALAPPDATA']) saved[k] = process.env[k];
  const dir = tempDir();
  try {
    process.env.PATH = `${dir};${SYSTEM32}`;
    delete process.env.CODEX_CLI_PATH;
    Object.assign(process.env, overrides);
    codex.resetCodexCommand();
    return fn(dir);
  } finally {
    for (const [k, v] of Object.entries(saved)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
    codex.resetCodexCommand();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('a codex on PATH wins over any desktop bundle', { skip: !win }, () => {
  withEnv({}, (dir) => {
    fs.writeFileSync(path.join(dir, 'codex.cmd'), '@echo off\r\n');
    assert.equal(codex.codexCommand(), 'codex');
  });
});

test('without a PATH CLI, CODEX_CLI_PATH is used quoted', { skip: !win }, () => {
  const exe = path.join(tempDir(), 'codex.exe');
  fs.writeFileSync(exe, '');
  withEnv({ CODEX_CLI_PATH: exe }, () => {
    assert.equal(codex.codexCommand(), `"${exe}"`);
  });
  fs.rmSync(path.dirname(exe), { recursive: true, force: true });
});

test('without a PATH CLI, the non-Store desktop install is found under LOCALAPPDATA', { skip: !win }, () => {
  withEnv({}, (dir) => {
    // dir plays LOCALAPPDATA; the PATH probe finds no codex in it.
    process.env.LOCALAPPDATA = dir;
    const exe = path.join(dir, 'OpenAI', 'Codex', 'bin', 'codex.exe');
    fs.mkdirSync(path.dirname(exe), { recursive: true });
    fs.writeFileSync(exe, '');
    codex.resetCodexCommand();
    assert.equal(codex.codexCommand(), `"${exe}"`);
  });
});

test('the resolved command is cached until reset', { skip: !win }, () => {
  const dir = tempDir();
  const exe = path.join(dir, 'codex.exe');
  fs.writeFileSync(exe, '');
  withEnv({ CODEX_CLI_PATH: exe }, () => {
    const first = codex.codexCommand();
    fs.rmSync(exe, { force: true });
    assert.equal(codex.codexCommand(), first); // cached, not re-probed
    const other = path.join(dir, 'other.exe');
    fs.writeFileSync(other, '');
    process.env.CODEX_CLI_PATH = other;
    codex.resetCodexCommand();
    assert.equal(codex.codexCommand(), `"${other}"`);
  });
  fs.rmSync(dir, { recursive: true, force: true });
});

test('on other platforms the command stays the PATH CLI', { skip: win }, () => {
  codex.resetCodexCommand();
  assert.equal(codex.codexCommand(), 'codex');
});

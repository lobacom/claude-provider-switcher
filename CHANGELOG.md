# Changelog

## 1.2.2

- **Codex switching on desktop-only machines.** The model-catalog validation now
  falls back to the Codex desktop app's bundled `codex.exe` when no `codex` CLI is
  on PATH: `CODEX_CLI_PATH`, `%LOCALAPPDATA%\OpenAI\Codex\bin`, then the Store
  package location via `Get-AppxPackage`. Previously such machines silently skipped
  `model_catalog_json`, so the Codex app kept the ChatGPT model picker and rewrote
  `model` to an OpenAI id while the left panel showed the third-party provider.
  A cached desktop path that goes stale after an app update is rediscovered once.

## 1.2.1

- **Qwen4 Max reasoning picker.** The Token Plan catalog now advertises `qwen4-max`
  (and the retired `qwen4-max-preview` alias) with its documented effort tiers
  `none / low / high / xhigh`, default `high`; a configured `medium` maps to `high`.
  Previously an unknown model id exposed only the profile's configured effort, so
  Codex offered a single choice. Image input is advertised for both ids, matching
  the plan's capability table.

## 1.2.0

- **Model list editing in the terminal app.** The Codex **Available models** field in
  `claude-providers` now fetches the provider's model list and offers a checkbox
  multi-select, just like the VS Code extension: saved models start checked, Space toggles,
  Enter saves, Esc cancels without changes, and **Enter manually…** mixes hand-typed ids
  with discovered ones. An empty selection clears the list; when the list cannot be fetched,
  saved models remain usable and the reason is shown. The same picker is used when adding
  a Codex provider.

## 1.1.1

- **Codex request compatibility.** Provider and per-model controls can omit
  `tool_choice` and `parallel_tool_calls`, including the unsupported fields on
  Alibaba Token Plan `auto`. An authenticated loopback adapter preserves tools
  and streaming and starts automatically through Codex's credential helper.
  Available in the extension and terminal editors, with JSON export/import.

## 1.1.0

- **Independent terminal application.** The arrow-key menu now works on computers without
  VS Code, storing profiles in `~/.claude-provider-switcher/profiles.json`. Existing editor
  profiles remain supported; `--standalone` / `--config` explicitly select independent storage.
- **Optional clients.** Claude Code and Codex sections are detected independently from commands,
  config files and saved profiles. Settings can show or hide either section, including configuring
  a client before installation. Editor actions and settings are hidden in standalone mode.
- **User-local installers.** `install.cmd` / `install.ps1` on Windows and `sh install.sh` on
  Linux/macOS install the `claude-providers` command with no npm packages, editor or AI clients
  required. An existing Node.js 18+ is reused; otherwise the installer downloads a private
  Node 24 LTS runtime from nodejs.org and checks SHA-256 before use. No system Node installation
  or administrator access is required. Windows adds the command to user PATH.
- **Import extension exports in the CLI.** The main menu's JSON import accepts both
  `claude-providers.json` and `codex-providers.json`, including optional API keys and multiple
  Codex models. Preview before adding; existing profiles remain, duplicate names are made unique,
  local ids are regenerated, and imported providers are activated only when selected.
- Releases now attach a standalone CLI ZIP with installers alongside the VSIX and run tests
  before packaging. The extension's entry point, profile storage, SecretStorage and defaults
  remain unchanged; upgrading the extension does not install or start the CLI or Node.js.

## 1.0.4

- **Codex image attachments for Token Plan.** The model catalog now advertises image input
  for Qwen 3.8 Max/Flash, Qwen 3.7 Plus, Qwen 3.6 Flash and DeepSeek V4.1 Flash.
  Previously every third-party model was marked text-only, so Codex blocked image attachments
  before sending a request. Existing managed catalogs are refreshed on the next sync.

## 1.0.3

- **Token Plan reasoning picker.** The generated catalog advertises each known Alibaba model's
  supported effort levels separately from the profile default, so the desktop app can select
  another effort. Qwen 3.8, DeepSeek V4/V4.1 and GLM 5.2/5.3 use their documented Responses tiers.

- **Multiple models per Codex provider.** Select several models when adding a third-party
  profile, or edit **Available models** later. Discovered and manually entered ids can be
  combined; **Default model** chooses the starting model. The managed Codex model catalog
  includes all models of the active provider. Existing single-model profiles remain compatible.
- Saved models remain selectable when the provider's model list is unavailable. The terminal
  profile editor also supports a comma-separated model list. Profile export/import preserves
  the complete model list.

## 1.0.2

- **Alibaba plan templates.** Separate **Qwen (Alibaba Token Plan)** and **Qwen (Alibaba Coding
  Plan)** templates for Claude Code, each with its own Base URL and models; the existing
  pay-as-you-go **Qwen (Alibaba)** template (Singapore endpoint) is unchanged, and nothing is
  migrated automatically — existing profiles keep working. Keys are plan-specific (`sk-sp-` for
  Token / Coding Plan).
- **Codex catalog: Qwen (Alibaba Token Plan)** on the Responses-compatible
  `/compatible-mode/v1` endpoint (model `qwen3.8-max`, effort `medium`); the generated model
  metadata disables parallel tool calls and reasoning summaries, per Alibaba's docs. Coding Plan
  is not offered for Codex — it has no Responses API support.

## 1.0.1

- **Codex: clearer "start a new chat" hint.** A Codex chat stays on the provider it was started
  with — after a switch the Codex extension only updates the model name in an open chat, so
  continuing a ChatGPT-signed-in chat after switching to a third-party provider (e.g. MiniMax)
  fails with *"The 'MiniMax-M3' model is not supported when using Codex with a ChatGPT account"*.
  The switch / reset messages and the active-provider tooltip (status bar and Codex view) now say
  so and point to a new chat; the README (EN / RU / ZH) explains the error.

## 1.0.0

- **Sidebar renamed:** the Activity Bar panel is now **Providers**, with a **Claude** view and a
  **Codex** view (was *Claude Providers* → *Providers*).
- **Codex provider switcher (stage 1 / MVP).** A second switcher for OpenAI **Codex** next to the
  Claude one: a **Codex** view in the sidebar, a **Codex** status-bar item and a `claude-providers`
  section (plus `claude-providers codex list | current | use <name|#n> | default`).
  - Switching writes `model_provider`, `model` and `model_reasoning_effort` into Codex's
    `~/.codex/config.toml` (or `$CODEX_HOME/config.toml`) — the one file both the `codex` CLI and
    the Codex IDE extension read — plus a managed `[model_providers.*]` block. The rest of the
    file is left byte for byte; your own values come back with *Codex default*, and a one-time
    backup (`config.toml.cps-backup`) is kept before the first write.
  - Built-in catalog: OpenAI (built-in, `codex login`), OpenAI API, OpenRouter, LM Studio, Ollama,
    vLLM, or any endpoint that serves the OpenAI **Responses API** (Codex no longer supports
    Chat Completions). Models can be picked from the endpoint's `/v1/models` list.
  - API keys are kept in SecretStorage (shared with the terminal app through
    `shareKeysWithTerminal`).
  - New settings: `codexProfiles`, `showCodexStatusBarItem`.
- **Codex switcher, stage 2 — on par with the Claude one.**
  - **Keys out of `config.toml`:** each Codex key lives in its own owner-only file
    (`~/.claude-provider-switcher/codex-keys/<id>.key`) and Codex reads it through
    `auth = { command }` (`cat`, or `cmd /c type` on Windows — no Node or PATH setup). The new
    `codexKeyStorage` setting (`file` | `config`) switches back to writing the active key as
    `experimental_bearer_token`; keys an earlier build wrote there move to key files automatically.
  - **Parallel runs:** every profile also gets `~/.codex/<key>.config.toml`, so
    `codex --profile <key>` uses it next to whatever is active (your own profile files are never
    touched).
  - **Editor** for every field (name, badge, hotkey, fallback, Base URL, API key, model from the
    endpoint's list, reasoning effort, HTTP headers, query parameters), in the sidebar and in
    `claude-providers`.
  - **Test connection** (a tiny `POST /responses`), **health check** (Codex rows get the 🟢/🔴 tint),
    **Switch with fallback** / `autoFallbackOnApply`, **Switch & reload window**, `switchAction`.
  - **Hotkeys** `Ctrl+Shift+Alt+1…0` per profile, **cycle** with `Ctrl+Shift+Alt+]` / `[`
    (macOS `Cmd+Shift+Alt+…`); **duplicate** and **move up / down**.
  - **Custom providers:** a *Codex Base URL* column; rows with it appear in the Codex *Add* menu
    (extension and terminal app).
- **Codex switcher, stage 3.**
  - **Token statistics** for Codex profiles (today / 7 days / 30 days, in / out / cached, per
    model) in the tooltip, read from Codex's own session logs
    (`~/.codex/sessions/…/rollout-*.jsonl`). Each log records the provider it ran on, so usage
    is attributed exactly; gated by `showTokenStats`, cleared by *Reset usage statistics*.
  - **Pin to this workspace** for Codex profiles (📌 in the Codex view, honours
    `applyPinnedOnOpen`).
  - **Import / Export Codex providers** — a separate `codex-providers.json` (keys only on request),
    so older versions never misread Codex entries; the Claude importer skips them.
  - README (EN / RU / ZH): a Codex section, the new settings and the `codex` subcommands.
- **Codex catalog: DeepSeek and MiniMax.** They publish first-party Codex guides (Responses API,
  `wire_api = "responses"`), so both belong in the Codex catalog with their recommended model and
  reasoning effort. (Anthropic-compatible endpoints from the Claude catalog still don't — Codex
  only speaks Responses.)
- **Codex catalog: Z.ai (GLM).** Z.ai's `devpack/latest-model` documents an OpenAI Responses
  endpoint at `https://api.z.ai/api/v1` for Codex (with `reasoning_effort`). Verified:
  `POST /api/v1/responses` returns 200 with a key requirement error, so the route is live.
- **Codex catalog: Vercel AI Gateway.** Vercel documents a separate Codex-compatibility endpoint
  at `https://ai-gateway.vercel.sh/codex/v1` (`wire_api = "responses"`, models in
  `provider/model` form, `env_key = "AI_GATEWAY_API_KEY"`). Verified: `GET /codex/v1/models`
  returns 200, `POST /codex/v1/responses` requires auth — so the route is live.
- **Codex catalog: Kimi (Moonshot).** Moonshot publishes a Codex integration at
  `https://api.moonshot.ai/v1/responses` (model `kimi-k3`, key in `KIMI_API_KEY`). Verified:
  `POST /v1/responses` returns 401 without a key (route is live).
- **Codex model names in the picker.** While a third-party Codex profile is active, Codex's
  `/model` picker shows its model by name instead of *Custom model*: the switcher points
  `model_catalog_json` at `~/.codex/model-catalogs/cps-custom.json`. The catalog replaces Codex's
  own model list, so it is set only for third-party providers and removed again on the built-in
  one or *Codex default*; the file is checked with the local `codex` CLI before it is used (no
  CLI or a rejected file → no catalog, nothing breaks). A `model_catalog_json` of your own is
  left alone.
- **Reuse a key across Claude and Codex.** Adding a Codex profile, or changing its key, offers the
  keys your Claude profiles already have for the same host (e.g. `api.minimax.io/anthropic` ↔
  `api.minimax.io/v1`) — and the other way round in the Claude profile's token field. The key is
  shown masked; *Enter a key manually…* is always there.

## 0.9.1

- **Updated provider presets** to the current model generations (applies to profiles created from
  the *Add provider* menu; existing profiles are not changed):
  - **Xiaomi MiMo:** `mimo-v2.6-pro` (Opus, Sonnet) / `mimo-v2.6-flash` (Haiku), was
    `mimo-v2.5-pro` / `mimo-v2-pro` / `mimo-v2-flash`. **Heads-up:** `mimo-v2.5-pro` and `mimo-v2.5`
    are deprecated on **21 October 2026** — update existing MiMo profiles before then.
  - **DeepSeek:** Sonnet and Haiku → `deepseek-flash` (V4.1 Flash); `deepseek-v4-flash` is only a
    temporary alias now. Opus stays `deepseek-v4-pro`.
  - **Kimi (Moonshot):** all tiers → `kimi-k3` (was `kimi-k2.5`).
  - **Z.ai / Zhipu:** Opus and Sonnet → `glm-5.3`, Haiku → `glm-5.3-flash` (was `glm-5.2` /
    `glm-4.7` / `glm-4.5-air`).
  - **MiniMax (both):** Sonnet and Haiku → `MiniMax-M3` (was `MiniMax-M2.7`).
  - **Qwen (Alibaba):** `qwen3.8-max` / `qwen3.7-plus` / `qwen3.7-flash` (was `qwen3-max` /
    `qwen3-coder-plus` / `qwen3.5-flash`).

## 0.9.0

- **Terminal app `claude-providers`:** manage the switcher without VS Code — a full-screen menu driven
  by the arrow keys (no numbered items). Switch the `claude` CLI (`~/.claude/settings.json`), the VS
  Code extension, or both; add / edit / duplicate / reorder / delete providers (built-in and custom
  presets, model list fetched from the endpoint, extra env vars); set API keys; test connections;
  check health; change the extension's settings. Also scriptable: `list`, `current`,
  `use <name|#n> [--vscode]`. Works on the same profiles: VS Code's `settings.json` is edited in place
  with comments and formatting preserved. Install with `npm i -g github:lobacom/claude-provider-switcher`
  or run `bin/claude-providers.js` from the installed extension.
- **New setting `shareKeysWithTerminal`** (off by default): mirrors API keys from SecretStorage to
  `~/.claude-provider-switcher/keys.json` (owner-only) for the terminal app, and imports keys entered
  there — so both sides use the same keys.

## 0.8.3

- **Model auto-fetch for split-catalog gateways:** the model picker now finds the catalog on
  providers that route the Anthropic API and the model list on different paths. **Z.ai** and
  **Zhipu** serve the list on their OpenAI-compatible `…/api/paas/v4/models`, **DashScope** on
  `…/compatible-mode/v1/models`, and **Novita** on `…/v3/openai/models` — none of which the old
  host-root probe reached. These previously failed with a misleading "couldn't list models (no
  list)"; they now fetch the catalog, or report a clear "needs token" when it's gated behind auth.

- **Updated provider presets:** Z.ai and Zhipu now default the Opus tier to **GLM-5.2** (was
  `glm-5.1`); both MiniMax profiles map the Sonnet and Haiku tiers to **MiniMax-M2.7** (Opus stays
  `MiniMax-M3`).

## 0.8.2

- **Token statistics — 30-day window:** the 🔢 tooltip line now shows usage over **the last 30 days**
  alongside today and the last 7 days. The input / output / cache breakdown keeps its 7-day line and
  adds a 30-day line below it (the 7-day line is hidden when there was no activity in the last week).
  The per-model lines (Opus/Sonnet/Haiku and the native-subscription model list) carry the 30-day
  figure too. No data migration — the existing per-day buckets already cover it.

## 0.8.1

- **Docs:** refreshed the Marketplace screenshot to avoid exposing the LiteLLM endpoint URL.

## 0.8.0

- **Fable tier support:** Claude Code added a Fable model tier (`ANTHROPIC_DEFAULT_FABLE_MODEL`).
  Third-party profiles that map an Opus model now default the Fable tier to the same model on apply —
  so after switching to e.g. DeepSeek, the model picker's Fable entry no longer points at
  `claude-fable-5` (which the provider doesn't serve). A new *Fable model* editor field overrides the
  default; the tooltip shows the mapping (`fable → … (= opus)` when defaulted). The variable is also
  managed in the CLI mirror.

- **Usage statistics:** every provider now tracks how many times you've switched to it and how long
  it has been the active one. The counts show up in the sidebar and status-bar tooltips (📊 line).
  Tracking is local (VS Code `globalState`, never `settings.json`) and active time only accrues while
  the editor is open. New *Reset usage statistics* command clears it; the `showUsageStats` setting
  (default on) hides the tooltip line.
- **Token statistics:** the tooltip also shows per-provider token usage for **today and the last 7
  days** (🔢 line: input+output headline plus an input / output / cache breakdown), read from Claude
  Code's session transcripts under `~/.claude/projects` and attributed to whichever provider was active
  when each session started (the env is frozen at session start, so one session = one provider). Usage
  is bucketed by day; scanning is incremental (only changed transcripts are re-read) and gated by the
  new `showTokenStats` setting — turn it off to disable transcript reading entirely. Sessions that
  predate the extension's switch history aren't attributed (they don't show under any provider). Each
  mapped model line (Opus/Sonnet/Haiku) also shows its own today/7-day token usage in parentheses,
  matched by the transcript's `model` field — case-insensitively, and tolerating gateway aliases
  (a mapping like `flash` matches the echoed `deepseek-v4-flash` when unambiguous). Profiles that map
  no models (native subscription) instead list the models actually used, busiest first.

## 0.7.7

- **Project:** open-sourced — the repository is now public on GitHub at
  [lobacom/claude-provider-switcher](https://github.com/lobacom/claude-provider-switcher). Added the
  `repository`, `homepage` and `bugs` links to the Marketplace listing.

## 0.7.6

- **Internal:** split the ~1900-line `extension.js` monolith into 17 focused modules under `src/`
  (profiles, providers, http, switching, editor, crud, transfer, pinning, health, badges, statusbar,
  tree, customProviders, keybindings, constants, i18n, and a thin `extension` entry point). No
  behaviour change — done for readability. Also removed a dead `readKeybindingsFile` helper.

## 0.7.5

- **Docs:** scenario 4 clarified (EN/RU/ZH) — parallel providers work in Claude Code *tabs of the same
  VS Code window*, not only across separate windows.
- **Marketplace:** added the `AI` category and expanded keywords to match the current catalog
  (DeepSeek, Kimi, MiniMax, Qwen, GLM/Zhipu, Xiaomi MiMo, OpenRouter, Ollama, LM Studio, llama.cpp,
  vLLM, …).

## 0.7.4

- **Provider:** added **Xiaomi MiMo** to the built-in catalog (api.xiaomimimo.com/anthropic,
  mimo-v2.5-pro / mimo-v2-pro / mimo-v2-flash defaults).
- **Docs:** rewrote README from scratch — restructured around the status bar (main switching surface)
  and four core scenarios, removed the *How it compares* section, added missing settings to the table,
  aligned RU/ZH sections with EN, switched to an English screenshot.

## 0.7.3

- **Docs:** removed the stale `row ▶ (inline)` from the *Switch to* row of the provider-management table
  in all three languages — clicking a row has switched the provider since 0.4.2; the inline ▶ button is
  gone. The other inline actions (Test/Edit/Delete) are kept, so they're left as-is.

## 0.7.2

- **Docs:** added a *How it compares* section (EN/RU/ZH) — a category-based comparison (other in-editor
  switchers, desktop switcher apps, proxy/router gateways) explaining where this extension fits and when a
  proxy router is the better choice. No code changes.

## 0.7.1

- **Docs:** corrected the "restart the session after switching" note (EN/RU/ZH). A *resumed* chat — and a
  window reload, which restores the conversation — keeps the model and settings from its saved transcript,
  so a reload alone may not pick up a model change; a **new chat** is the reliable way to apply a
  provider/model switch. The note now also points to the `switchAction` setting / *Switch & reload*
  command for automatic reload.

## 0.7.0

- **Mirror to the Claude Code CLI config.** A new `claudeProviderSwitcher.writeClaudeSettings` setting
  (off by default) also writes the active provider into `~/.claude/settings.json` (under its `env` key),
  so `claude` run in a plain terminal — not just the VS Code extension — uses the same provider. Only the
  keys this extension manages (`ANTHROPIC_BASE_URL`, `ANTHROPIC_AUTH_TOKEN`, the model/timeout vars) are
  touched; everything else in that file is preserved, and a file that doesn't parse as JSON is left
  untouched. Turning the setting on syncs the current provider immediately.
- **Switch action setting.** A new `claudeProviderSwitcher.switchAction` setting (default `switch`, or
  `switchAndReload`) controls what happens on every switch (sidebar click, hotkey, cycle, menu). When set
  to `switchAndReload`, the window reloads right after the switch so a new Claude Code session picks up
  the provider immediately — no extra click needed.
- **Switch & reload command.** A new *Switch provider & reload window* command (right-click a provider, or
  the command palette) switches and then reloads the window in one step, regardless of the setting.
- **Restart reminder in the status bar.** After switching, the status bar item gets a warning tint, a
  reminder that the Claude Code session must restart, and a **clickable Reload Window button**. Toggle
  with `claudeProviderSwitcher.showRestartHint` (on by default). The tint and reminder clear on reload.
- **Gateway tip in the tooltip.** Profiles that look like an LLM gateway (non-Anthropic, non-local
  `BASE_URL`) now show a short note in the tooltip: the active model comes from the
  `ANTHROPIC_DEFAULT_*_MODEL` mapping (it appears in `/model` as Custom Opus/Sonnet/Haiku), and after
  switching you should start a new chat — a resumed chat keeps its previous model. The other profiles are
  unchanged.
- **Extra environment variables per profile.** The profile editor has a new *Extra environment variables*
  field — a small add/edit/clear list for any other variable Claude Code reads (e.g.
  `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY`, `ANTHROPIC_CUSTOM_HEADERS`) without hand-editing
  `settings.json`. They're written alongside the dedicated vars (and mirrored to `~/.claude/settings.json`
  when that's enabled). Names that have their own field (Base URL, models, timeout) are rejected to avoid
  collisions.
  effect; it clears on reload. Toggle with `claudeProviderSwitcher.showRestartHint` (on by default).

## 0.6.0

- **UI language switch.** A new `claudeProviderSwitcher.language` setting (`auto` / `en` / `ru` / `zh`,
  default `auto`) localizes the extension's own UI — menus, notifications, the sidebar, the status bar and
  the custom-providers table — into **English, Russian and Chinese**. It switches live, independent of
  VS Code's display language; `auto` follows VS Code and falls back to English.
- **Localized command titles** (and therefore the sidebar button tooltips — *Test connection*, *Edit*,
  *Delete*, …) via VS Code NLS files (`package.nls.{ru,zh-cn}.json`). These follow VS Code's **display
  language** (Command Palette → *Configure Display Language*), not the `language` setting above — VS Code
  resolves static command titles at load time, so an extension can't rebind them to a custom setting.

## 0.5.1

- **Docs:** the README now explains how to use custom providers — a *Manage custom providers…* table
  row in the sidebar reference, plus an "Adding a provider that isn't in the list" section (with the
  table columns) in all three languages.

## 0.5.0

- **Built-in provider catalog moved to `providers.json`.** The list of bundled providers shown in the
  *Add provider* menu now lives in a separate, packaged `providers.json` instead of being hard-coded,
  so it can be extended without changing the extension code.
- **Add your own providers.** A new `claudeProviderSwitcher.customProviders` setting holds providers
  that aren't in the built-in list (name, Base URL, optional logo and per-tier models, and a *local*
  flag). Edit them in a **table editor** — run *Manage custom providers…* (the *Add provider* menu, the
  view title-bar `…` overflow, or the command palette) — which maps one-to-one onto the setting's JSON.
  Custom providers show up in the *Add provider* menu (tagged `(custom)`) alongside the bundled ones,
  and their endpoints are matched for logos and health checks just like the built-ins. API keys are
  still entered per-profile and kept in SecretStorage.

## 0.4.2

- **Click a provider to switch to it.** Clicking a row in the sidebar now activates that provider
  directly (with fallback when `autoFallbackOnApply` is on), like a radio list. The redundant inline ▶
  *Switch* button is gone; the filled circle still marks the active provider, and *Switch to this
  provider* remains in the right-click menu. Edit/test/delete are still available on hover and don't
  change the active provider.
- **Fix: health indicators no longer flash all-red on startup.** In `periodic` mode the first probe
  ran before the token cache finished loading, so authed providers got no API key, returned 401, and
  showed 🔴 until you pressed the ❤ button. The periodic timer is now armed only after the token cache
  is primed.

## 0.4.1

- **Fix: model list failed (HTTP 404) for providers whose Base URL has a path**, e.g. DeepSeek and
  MiniMax (`…/anthropic`). The model catalog lives off the host root, not under the `/anthropic`
  messages path, so picking a model now tries several candidate URLs (`<base>/v1/models`,
  `<base>/models`, and the same off the host root) and uses the first that returns a list. The health
  check uses the same probe, so it's more accurate too. When a provider genuinely has no model-list
  endpoint, the picker explains why and falls back to manual entry.
- **Fix:** the `profiles` setting description no longer claims a 1–10 limit (there is none; hotkeys
  just cover the first 10 slots).

## 0.4.0

- **Health indicator** — each provider shows a 🟢 (reachable) / 🔴 (unreachable) tint on its tree icon
  and in the active item's tooltip. Refresh it on demand with *Check provider health* (the ❤ button in
  the view title bar, or the command palette), or set `claudeProviderSwitcher.healthCheck` to `periodic`
  for an automatic timer (`healthCheckIntervalMinutes`, default 5). The check uses `GET /v1/models`,
  which runs **no inference and costs no tokens** — so the periodic mode is safe to leave on. Default is
  `manual` (nothing runs until you press the button).
- **Auto-fallback** — a profile can name a **fallback provider** (Edit → *Fallback provider*). Run
  *Switch with fallback* (right-click a provider, or the command palette) to probe the target and, if
  it's unreachable, automatically switch to its fallback — following the chain until a healthy provider
  answers (a native-subscription profile always counts as reachable, so it makes a good final
  fallback). Turn on `claudeProviderSwitcher.autoFallbackOnApply` to make **every** switch do this
  automatically. "Healthy" means the endpoint answers HTTP 200/400 (URL + key work).
- **Pin a provider to a workspace** — right-click a provider → *Pin to this workspace* (or
  `Claude Provider: Pin provider to this workspace`) to bind it to the current folder. When that
  workspace is reopened the extension auto-switches to the pinned provider. The pinned row is marked
  with 📌. The binding is stored per-workspace (never in `settings.json` or the repo). Auto-applying on
  open can be turned off with the `claudeProviderSwitcher.applyPinnedOnOpen` setting.
- **Pick models from a list** — when you edit a profile's Opus/Sonnet/Haiku model, the editor now
  queries the provider's endpoint (`GET /v1/models`) and offers the returned model ids in a dropdown,
  so you no longer have to know and type the exact id. *Enter manually…* and *Clear* remain available,
  and the native-subscription / unreachable-endpoint cases fall back to a plain input box.

## 0.3.0

- **API keys now live in VS Code SecretStorage**, not in `settings.json`. On first run any existing
  `ANTHROPIC_AUTH_TOKEN` is migrated out of `claudeProviderSwitcher.profiles` automatically — so the
  profiles list is safe to sync or share. The active provider's key is still written to
  `claudeCode.environmentVariables` when applied (Claude Code reads it there), but only that one key.
  In the editor the token field is masked and entered through a password box.
- **Test connection** — a new ⚡ action on each profile (and `Claude Provider: Test connection`) fires
  a small request at the endpoint and tells you whether it's reachable and the API key is accepted.
- **Cycle providers** — `Ctrl+Alt+]` / `Ctrl+Alt+[` (`Cmd+Alt+…` on macOS) switch to the next /
  previous provider, wrapping around.
- **Import / Export** — `Export providers…` / `Import providers…` (sidebar title bar and command
  palette) round-trip profiles as JSON. Export excludes API keys by default (opt in to include them);
  import assigns fresh badges/hotkeys and avoids name clashes.
- **Fix:** editing the active provider now re-applies its env, so the active marker and status bar
  stay in sync (previously they reverted to the bare old URL until you re-selected the profile).

## 0.2.0

- **Add provider** now opens a template menu (with provider logos) instead of only asking for a
  name. Pick **Custom** (blank, manual), **Claude Subscription**, **Claude API**, or one of 14
  built-in **Anthropic-compatible providers**: DeepInfra, DeepSeek, Fireworks AI, Kimi (Moonshot),
  MiniMax, MiniMax (China), ModelScope, Novita, OpenRouter, Poe, Qwen (Alibaba), SiliconFlow, Vercel AI Gateway,
  Z.ai (GLM), Zhipu GLM (China). The Base URL — and, where the provider uses fixed model names, the
  model mapping — are pre-filled. You still add your own API key, and every field stays editable
  afterwards.
- Also lists **local servers** with a native Anthropic-compatible endpoint and a known default
  port: llama.cpp, LM Studio, Ollama, vLLM (Base URL pre-filled; set your loaded model id after).
- Picking the same provider twice auto-numbers the name (`DeepSeek`, `DeepSeek2`, …).
- New profiles get the next free **badge** auto-assigned (a colored shape, like the hotkey); the
  palette is expanded with squares and diamonds (circles → squares → diamonds) for more distinct
  colors. Provider **logos** appear in the **Add provider** menu and in the **hover tooltip** of each
  profile (sidebar and status bar), matched by endpoint.
- Marketplace screenshots in `media/screenshots/` (re-render with `media/screenshots/render.ps1`).
- Bumps the minimum VS Code to 1.83 (needed for per-item icons in the picker).

## 0.1.1

- Added a Chinese (Simplified) README section alongside English and Russian.

## 0.1.0

- Initial release.
- **Sidebar UI** ("Claude Providers" in the Activity Bar): add / edit / delete / duplicate / reorder /
  switch providers — no manual `settings.json` editing.
- **Per-profile hotkeys** (`Ctrl+Alt+1`…`Ctrl+Alt+9`, `Ctrl+Alt+0`), auto-assigned on add and synced to
  your `keybindings.json`. No fixed limit on the number of profiles.
- **Color/badge** and **hotkey** chosen from dropdowns (no codes to remember).
- Provider menu (`Claude Provider: Select provider…`) and status bar indicator.
- Deleting the active provider switches to the first remaining one; deleting the last resets to the
  native subscription and hides the indicator.
- Applies a profile by writing `claudeCode.environmentVariables`.

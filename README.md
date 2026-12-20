# Claude Provider Switcher

Switches the official [**Claude Code**](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code) extension between model providers in one click — your **native Claude subscription**, **direct provider endpoints** (DeepSeek, MiniMax, …), a **self-hosted gateway** (LiteLLM, etc.) or a **local server** (LM Studio, Ollama). The active provider lives in the **status bar**: click it and pick another one from the menu — no panels to open. **Per-profile hotkeys** are even faster, and a **sidebar** view is where you add and edit connections (and can switch too).

Pick a provider from the **built-in catalog**: the endpoint is pre-filled and the **model list is fetched from the provider itself**, so the only thing you usually type is your **API key** — while every connection parameter stays hand-editable when you need it.

It also switches **OpenAI Codex** — the `codex` CLI and the Codex extension — between OpenAI (your ChatGPT sign-in) and any **OpenAI Responses API** endpoint (OpenAI API, OpenRouter, LM Studio, Ollama, vLLM, …), from a second status-bar item and its own **Codex** view. · Также переключает **OpenAI Codex** (CLI `codex` и расширение Codex). · 同样可以切换 **OpenAI Codex**（`codex` CLI 与 Codex 扩展）。

**Languages:** [English](#english) · [Русский](#русский) · [中文](#zh)

> **No accounts, no keys bundled.** This extension ships zero credentials. Your profiles — including any API keys — live only in *your* settings and are never sent anywhere. · **Никаких аккаунтов и ключей в пакете.** Профили (включая ключи) хранятся только в *твоих* настройках и никуда не отправляются. · **不含任何账号或密钥。** 本扩展不附带任何凭据；你的配置（包括 API 密钥）仅保存在*你自己的*设置中，绝不外发。

![Claude Provider Switcher](https://raw.githubusercontent.com/lobacom/claude-provider-switcher/main/media/screenshot.png)

---

<a id="english"></a>

## English

### What it's for

1. **Switch providers quickly, inside VS Code** — a switch writes the profile's environment variables into Claude Code's `claudeCode.environmentVariables` setting (read when a session starts). Your `~/.claude/settings.json` is **not** touched.
2. **…or keep the CLI in sync** — flip on `writeClaudeSettings` and the active provider is also mirrored into `~/.claude/settings.json`, so `claude` in a plain terminal switches with you.
3. **Switch & reload to keep working right away** — the *Switch provider & reload window* command (or `switchAction` = `switchAndReload`) switches and reloads in one step, so the next session starts on the new provider immediately. Pair it with **auto-fallback**: if the target is unreachable, the switch reroutes to its backup provider automatically.
4. **Or run providers side by side** — with auto-reload off, running sessions keep the provider they started with: switch, open a new Claude Code tab, and work against two providers at once — right in the same VS Code window (or across windows).

### Quick start

1. Install this extension and the [Claude Code](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code) extension.
2. Open the **Providers** panel from the Activity Bar (the dotted icon) — its **Claude** view — and click **+ Add provider**. Pick a **template** — *Custom* (blank), *Claude Subscription*, *Claude API*, a built-in **Anthropic-compatible provider** (DeepSeek, Kimi, MiniMax, Qwen, Xiaomi MiMo, Z.ai, …), or a **local server** (Ollama, LM Studio, llama.cpp, vLLM): the Base URL (and model mapping, where fixed) is pre-filled. Then just add your API key. Every field stays editable (see [Profile fields](#profile-fields)); an empty Base URL = native subscription.
3. Switch by clicking the **status bar indicator**, with the profile's **hotkey**, or via the row in the sidebar.
4. **Start a new Claude Code session** (new chat / Reload Window) so it picks up the change — Claude Code reads the environment when a session starts, not live.

### Features

**The interface**

- 🔌 **Status bar** — the active provider is always visible at the bottom of the window; one click opens the switch menu, no panels needed. After a switch it tints and reminds you to restart the session (toggle with `showRestartHint`).
- ⌨️ **Per-profile hotkeys** — each profile can own a shortcut (`Ctrl+Alt+1`…`Ctrl+Alt+9`, `Ctrl+Alt+0`); new profiles get the next free slot automatically and the binding is written to your `keybindings.json` for you. Plus **cycle**: `Ctrl+Alt+]` / `Ctrl+Alt+[` (macOS `Cmd+Alt+…`).
- 🎛️ **Menu** — `Claude Provider: Select provider…` from the palette, or via the status bar item.
- 🗂️ **Sidebar** — a *Providers* panel in the Activity Bar (a *Claude* view, plus *Codex*) to **add / edit / delete / duplicate / reorder / switch** providers. Field-by-field editor with dropdowns — no hand-editing `settings.json`, no codes to remember.
- 🌐 **UI in English / Русский / 中文** — the `language` setting; `auto` follows VS Code.

**Setting up providers**

- 📇 **Built-in catalog** — *Claude Subscription*, *Claude API*, Anthropic-compatible providers (DeepSeek, Kimi, MiniMax, Qwen, Xiaomi MiMo, Z.ai, …) and local servers (Ollama, LM Studio, llama.cpp, vLLM), with Base URLs and fixed model mappings pre-filled.
- 🧩 **Pick models from a list** — the Opus/Sonnet/Haiku fields fetch the provider's model catalog (`GET /v1/models`) so you choose from a dropdown instead of typing the id.
- ➕ **Add your own providers** — a **table editor** (*Manage custom providers…*) covers anything not in the catalog; your entries appear in the *Add provider* menu tagged `(custom)`. Backed by the `customProviders` setting.
- 🔐 **Secure keys** — API keys are stored in VS Code **SecretStorage** and never in the profile lists in `settings.json`; the editor shows them masked. Only the **active** profile's key is written where the client has to read it: Claude Code reads it from `claudeCode.environmentVariables` (in `settings.json`), Codex from `~/.claude-provider-switcher/codex-keys/<id>.key` (owner-only `0600`; on Windows the mode is ignored and the file inherits the folder's ACL).
- ⚡ **Test connection** — check that an endpoint is reachable and your API key is accepted, right from the row.
- 🟢 **Health indicator** — a 🟢/🔴 tint shows each provider's reachability. Refresh on demand (❤ button) or set `healthCheck` to `periodic`. The check uses `GET /v1/models` — **no inference, zero tokens**.
- 📊 **Usage statistics** — each provider's tooltip shows how many times you switched to it, how long it has been active, and its token usage **today, over the last 7 days and the last 30 days** (input / output / cache), including a per-model breakdown next to each mapped Opus/Sonnet/Haiku line. Tokens are read from Claude Code's session transcripts and attributed to whichever provider was active when each session started. Tracked locally (in globalState, not `settings.json`); clear it with *Reset usage statistics*, or hide it with `showUsageStats` / `showTokenStats` (the latter also stops transcript reading).
- 🧪 **Extra environment variables** — set any other variable Claude Code reads (e.g. `ANTHROPIC_CUSTOM_HEADERS`, `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY`) per profile, without hand-editing `settings.json`.
- 📤 **Import / Export** — share or back up your profiles as JSON (keys excluded by default).

**Switching, day to day**

- ⚙️ **Switch action** — a setting controls every switch: just switch (`switch`, the default), or switch and immediately reload the window (`switchAndReload`). A dedicated *Switch provider & reload window* command always does both in one step, regardless of the setting.
- 🔀 **Auto-fallback** — give a profile a *fallback provider*; *Switch with fallback* probes the target and, if it's down, switches to the fallback (following the chain). Flip on `autoFallbackOnApply` to apply this to every switch.
- 📌 **Pin to workspace** — bind a provider to a folder; opening that workspace auto-switches to it (stored per-workspace, not in `settings.json`). Right-click → *Pin to this workspace*.
- 🖥️ **Mirror to the CLI** — `writeClaudeSettings` also writes the active provider into `~/.claude/settings.json`, so `claude` in a plain terminal uses it too. Only the keys this extension manages are touched; the rest of the file is preserved.
- 📝 **Gateway tip** — profiles whose `Base URL` looks like a third-party LLM gateway get a short tooltip note about Claude Code's `/model` and `ANTHROPIC_DEFAULT_*_MODEL` behaviour for gateways.
- ∞ **Unlimited profiles** (hotkeys cover the first 10 slots; the rest are switched via the sidebar/menu).

### Managing providers (sidebar)

| Action | Where |
| --- | --- |
| **Add** | view title-bar `+` → pick a template (Custom / Claude Subscription / Claude API / a built-in provider), then add your key; auto-assigns the next free hotkey |
| **Switch to** | click the row (the filled circle marks the active one) |
| **Test connection** | row ⚡ (inline) or right-click → *Test connection* |
| **Edit** | row ✎ (inline) or right-click → *Edit* |
| **Delete** | row 🗑 (inline) or right-click → *Delete* (deleting the active one switches to the first remaining; deleting the last resets to the subscription) |
| **Duplicate / Move up / Move down** | right-click menu |
| **Pin to this workspace** | right-click → *Pin to this workspace* (the active folder auto-switches to it on open; pick *Don’t auto-switch* to unpin) |
| **Switch with fallback** | right-click → *Switch with fallback* (probes the provider; if it's down, switches to its fallback) |
| **Switch & reload window** | right-click → *Switch provider & reload window* (switches, then reloads so a new session picks it up) |
| **Check health** | view title-bar ❤ (refreshes the 🟢/🔴 reachability of every provider; token-free) |
| **Manage custom providers** | view title-bar overflow (`…`) → *Manage custom providers…*, or the bottom entry of the *Add provider* menu (opens a table editor for providers not in the built-in list) |
| **Import / Export** | view title-bar overflow (`…`) menu |

The active provider is marked with a filled dot. Editing is field-by-field: pick a field, set its value, repeat, then *Done*. **Color** and **Hotkey** are chosen from a dropdown — no codes to remember.

### Adding a provider that isn't in the list

The **Add provider** menu ships a built-in catalog (loaded from a bundled `providers.json`), but you can add your own. Run **Manage custom providers…** — from the *Add provider* menu (bottom entry), the view title-bar `…` overflow, or the command palette — to open a small **table editor**:

| Column | Meaning |
| --- | --- |
| **Name** | Label shown in the *Add provider* menu. |
| **Base URL** | `ANTHROPIC_BASE_URL` of the provider's Anthropic-compatible endpoint. Leave empty for a subscription-style entry. |
| **Local** | Lists it under *Local servers* instead of *Anthropic-compatible providers*. |
| **Icon** | Optional: a logo file under `media/providers/`, or a VS Code codicon id (e.g. `server`). |
| **Opus / Sonnet / Haiku model** | Optional tier→model defaults, pre-filled into new profiles. |

Click **+ Add provider**, fill the row, then **Save**. Your providers then show up in the *Add provider* menu tagged `(custom)`, and their endpoints are matched for logos and health checks just like the built-ins. The table maps one-to-one onto the `claudeProviderSwitcher.customProviders` setting, so you can edit that JSON directly too. **API keys aren't entered here** — you add them per profile (kept in SecretStorage) after picking the provider.

### Hotkeys

- Assigned per profile. Defaults to the next free `Ctrl+Alt+<n>` on **Add**; change it anytime via **Edit → Hotkey** (or set *None*).
- The extension keeps your **User `keybindings.json`** in sync automatically (it only manages its own `claudeProviderSwitcher.switchToIndex` entries and never touches your other shortcuts).

### Profile fields

| Field | Meaning |
| --- | --- |
| **Name** | Shown in the menu, sidebar, and status bar. |
| **Badge** | A color shape (🟢🔵🟣🟡🟠🟩🟦🔷…) picked from a list; auto-assigned on Add. (The provider **logo** shows in the Add menu and the hover tooltip.) |
| **Hotkey** | Optional `Ctrl+Alt+<n>` shortcut, auto-assigned on Add. |
| **Fallback provider** | (optional) Another profile to switch to when this one is unreachable — used by *Switch with fallback* and `autoFallbackOnApply`. |
| `ANTHROPIC_BASE_URL` | Anthropic-compatible endpoint. **Empty = native subscription.** |
| `ANTHROPIC_AUTH_TOKEN` | API key for third-party endpoints. **Stored in SecretStorage**, not in the profile list; while the profile is active it is applied to `claudeCode.environmentVariables` in `settings.json`. The editor shows it masked. |
| `ANTHROPIC_DEFAULT_FABLE_MODEL` / `…_OPUS_MODEL` / `…_SONNET_MODEL` / `…_HAIKU_MODEL` | Models the Fable/Opus/Sonnet/Haiku tiers map to. Picking the field fetches the endpoint's model list (`GET /v1/models`) so you choose from a dropdown; *Enter manually…* is always available. The Fable tier defaults to the Opus model when left empty (third-party providers don't serve `claude-fable-5`). |
| `API_TIMEOUT_MS` | (optional) Request timeout in ms. |
| **Extra environment variables** | (optional) Any other env var Claude Code reads — e.g. `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY`, `ANTHROPIC_CUSTOM_HEADERS`. Add/edit/clear them in a small list; keys that have their own field above are rejected. |

> Inside Claude Code you can still switch tiers with `/model`.

#### When do you need extra environment variables?

Most setups never need these — the dedicated fields cover the common case. The *Extra environment variables* field is an escape hatch for third-party endpoints and gateways that need a per-provider tweak Claude Code reads from the environment. Common ones:

| Variable | When you need it | Why per-provider |
| --- | --- | --- |
| `MAX_THINKING_TOKENS` = `0` | A gateway/model rejects requests because of thinking/reasoning params (e.g. `400 thinking options type cannot be disabled when reasoning_effort is set`). Setting it to `0` turns thinking off. | Depends on the specific gateway/model |
| `CLAUDE_CODE_DISABLE_ADAPTIVE_THINKING` = `1` | Same idea on older models (Opus 4.6 / Sonnet 4.6) — reverts to a fixed thinking budget. | Model-specific |
| `ANTHROPIC_CUSTOM_HEADERS` | The endpoint needs extra HTTP headers (a second auth token, a tenant id, routing hints). Format: `Header-Name: value` (newline-separated for several). | Each gateway has its own |
| `DISABLE_PROMPT_CACHING` = `1` | The endpoint doesn't understand `cache_control` and errors out on cached requests. | A property of that provider |
| `ANTHROPIC_CUSTOM_MODEL_OPTION` (+ `…_NAME`, `…_DESCRIPTION`) | Add a single model id to the `/model` picker that discovery wouldn't list (e.g. a non-`claude`-named gateway model). | Specific to the gateway's model ids |
| `ANTHROPIC_DEFAULT_OPUS_MODEL_NAME` / `…_DESCRIPTION` | Give a pinned gateway model a friendly label in the `/model` picker. | Cosmetic, per gateway |
| `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY` = `1` | List the gateway's *other* models in `/model` from its `/v1/models`. Your three tier pins already appear in the picker as Custom Opus/Sonnet/Haiku — this is only for the rest of the catalog, and **only adds ids starting with `claude`/`anthropic`** (so it does nothing for DeepSeek/MiniMax/GLM-style names; use `ANTHROPIC_DEFAULT_*_MODEL` for those). Rarely needed. | Gateway-specific, opt-in |

> These take effect on the **next** Claude Code session (start a new chat or reload the window). They don't fix a *resumed* session, which keeps the model and settings from its saved transcript.

### Example provider configs

You normally add these via the sidebar, but here are the values to enter (replace `YOUR_*_KEY`):

**Native Claude subscription** — leave every field empty (Base URL empty).

**DeepSeek** (direct, Anthropic-compatible):

| Field | Value |
| --- | --- |
| Base URL | `https://api.deepseek.com/anthropic` |
| Auth token | `YOUR_DEEPSEEK_API_KEY` |
| Opus / Sonnet / Haiku | `deepseek-v4-pro` / `deepseek-flash` / `deepseek-flash` |

**MiniMax** (direct; models must be explicit):

| Field | Value |
| --- | --- |
| Base URL | `https://api.minimax.io/anthropic` |
| Auth token | `YOUR_MINIMAX_API_KEY` |
| Opus / Sonnet / Haiku | `MiniMax-M3` / `MiniMax-M3` / `MiniMax-M3` |

**Qwen / Alibaba Model Studio:** choose the catalog template for your billing plan. Each plan has its own API key and Anthropic-compatible Base URL; keys and URLs are not interchangeable. Token Plan and Coding Plan require a dedicated key starting with `sk-sp-`. The existing **Qwen (Alibaba)** template keeps its original name, models and pay-as-you-go Singapore endpoint (`https://dashscope-intl.aliyuncs.com/apps/anthropic`), which remains supported with a general Model Studio key. The separate Token Plan and Coding Plan templates do not migrate existing profiles. For Token Plan, the presets map Opus/Sonnet/Haiku to `qwen3.8-max` / `qwen3.8-flash` / `qwen3.6-flash`; you can set Fable to `glm-5.3`. Coding Plan has a different model list and its preset maps all tiers to `qwen3.7-plus`. See [Alibaba's Claude Code setup](https://docs.modelstudio.console.alibabacloud.com/en/model-studio/claude-code).

**Local LM Studio** (offline) — enable the server (*Developer → Start Server*, port `1234`); use the exact model **id** from `http://localhost:1234/v1/models`; token = any non-empty string:

| Field | Value |
| --- | --- |
| Base URL | `http://localhost:1234` |
| Auth token | `lmstudio` |
| Opus / Sonnet / Haiku | `your-loaded-model-id` |

**Self-hosted gateway** (LiteLLM / OpenAI-compatible proxy) — one endpoint, switch models with `/model`:

| Field | Value |
| --- | --- |
| Base URL | `https://your-gateway.example` |
| Auth token | `YOUR_GATEWAY_KEY` |
| Opus / Sonnet / Haiku | your gateway's model aliases |

<details>
<summary>Prefer editing JSON directly? Example <code>settings.json</code></summary>

```jsonc
"claudeProviderSwitcher.profiles": [
  { "name": "Subscription", "color": "🟢", "hotkey": "Ctrl+Alt+1", "env": {} },
  {
    "name": "DeepSeek", "color": "🟣", "hotkey": "Ctrl+Alt+2",
    "env": {
      "ANTHROPIC_BASE_URL": "https://api.deepseek.com/anthropic",
      "ANTHROPIC_AUTH_TOKEN": "YOUR_DEEPSEEK_API_KEY",
      "ANTHROPIC_DEFAULT_OPUS_MODEL": "deepseek-v4-pro",
      "ANTHROPIC_DEFAULT_SONNET_MODEL": "deepseek-flash",
      "ANTHROPIC_DEFAULT_HAIKU_MODEL": "deepseek-flash"
    }
  },
  {
    "name": "MiniMax", "color": "🟡", "hotkey": "Ctrl+Alt+3",
    "env": {
      "ANTHROPIC_BASE_URL": "https://api.minimax.io/anthropic",
      "ANTHROPIC_AUTH_TOKEN": "YOUR_MINIMAX_API_KEY",
      "ANTHROPIC_DEFAULT_OPUS_MODEL": "MiniMax-M3",
      "ANTHROPIC_DEFAULT_SONNET_MODEL": "MiniMax-M3",
      "ANTHROPIC_DEFAULT_HAIKU_MODEL": "MiniMax-M3"
    }
  },
  {
    "name": "LM Studio", "color": "🟠", "hotkey": "Ctrl+Alt+4",
    "env": {
      "ANTHROPIC_BASE_URL": "http://localhost:1234",
      "ANTHROPIC_AUTH_TOKEN": "lmstudio",
      "ANTHROPIC_DEFAULT_OPUS_MODEL": "your-loaded-model-id",
      "ANTHROPIC_DEFAULT_SONNET_MODEL": "your-loaded-model-id",
      "ANTHROPIC_DEFAULT_HAIKU_MODEL": "your-loaded-model-id"
    }
  }
]
```
</details>

### Codex

**Request compatibility:** edit a Codex provider → **Request compatibility** →
**All provider models** or a model id. For each of `tool_choice` and
`parallel_tool_calls`, choose **As sent by Codex** or **Do not send**. Models also
offer **Inherit from provider**; an explicit model rule overrides the provider rule.
For Alibaba Token Plan `auto`, set both fields to **Do not send** for that model.
The same controls are available in the terminal profile editor and survive JSON export/import.

`tool_choice` controls whether a model may choose a tool, must use one, must avoid
tools, or must call a specific function. `parallel_tool_calls` controls multiple
tool calls in a single response. **Do not send** removes the field entirely,
including `false` or `"auto"`; it keeps the `tools` list and uses the upstream's
default behavior. Omitting `parallel_tool_calls` does not enforce sequential calls.

Codex does not expose request-field omission in its configuration, so profiles
with omission rules use a loopback adapter bound to `127.0.0.1`. It only changes
the selected top-level fields in `POST /responses`, applies rules to each request's
actual `model`, and forwards streaming responses unchanged. Other profiles use
their original URL. Requires Node.js 18+ on PATH or the standalone app's private
runtime. The adapter is stored in `~/.claude-provider-switcher/codex-adapters`;
`auth.command` starts it automatically, including after reboot, with no open editor
required. Adapted profiles use private upstream key files even when **Codex API key
storage** is set to **Inside config.toml**. No prompts or keys are logged. Disabling
the omission rules restores the original URL on sync and stops the profile's adapter.

Example inside a profile's `codex` object (all other models retain their original fields):

```json
"request_compatibility": {
  "models": {
    "auto": {
      "tool_choice": "omit",
      "parallel_tool_calls": "omit"
    }
  }
}
```

**Alibaba Token Plan:** the Codex catalog includes **Qwen (Alibaba Token Plan)** with Base URL `https://token-plan.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1`, model `qwen3.8-max` and reasoning effort `medium`. Use your Token Plan key (`sk-sp-`); the key picker can reuse the Claude profile's key on the same host. You can change the model to another Responses-compatible plan model, including `glm-5.3`. Coding Plan is not included in the Codex catalog because it only supports Chat Completions, which current Codex does not support. See [Alibaba's Codex setup](https://docs.modelstudio.console.alibabacloud.com/en/model-studio/codex).

To see the subscription quota beside a Codex chat, install the separate local [Qwen Token Plan panel](plugins/qwen-token-plan/README.md). It uses Alibaba's Bailian CLI and console login; the model API key alone cannot read quota usage.

Token Plan image attachments are enabled for Qwen 3.8 Max/Flash, Qwen 3.7 Plus, Qwen 3.6 Flash and DeepSeek V4.1 Flash. The switcher refreshes existing managed model catalogs on sync. After updating, reload VS Code, reselect the Qwen profile, then restart Codex desktop and select a visual model such as `qwen3.8-max`. The `auto` model is advertised as text-only. See [Alibaba's model capabilities](https://www.alibabacloud.com/help/en/model-studio/token-plan-personal-overview).

The same switcher works for **OpenAI Codex**. Codex reads one file — `~/.codex/config.toml` (or `$CODEX_HOME/config.toml`) — for both the `codex` CLI and the Codex VS Code extension, so one switch covers both.

- **Several models per provider:** select multiple models when adding a third-party Codex profile, or use **Edit → Available models** later. Choose from the endpoint's list or enter ids separated by commas. **Default model** selects the starting model; all saved models appear in Codex's model picker while that provider is active. Existing single-model profiles continue to work. In the terminal profile editor, **Available models** accepts comma-separated ids.
- **Where:** a **Codex** view under the same Activity Bar icon (shown once Codex is installed or you have Codex profiles) and a second status-bar item, `Codex: <name>` — click it for the menu. **Codex default** gives Codex back your own `config.toml` settings.
- **Add:** *OpenAI (built-in, `codex login`)* — your ChatGPT sign-in or OpenAI API key, as Codex normally works; *OpenAI API*, *OpenRouter*; local *LM Studio*, *Ollama*, *vLLM*; *Custom* for any other endpoint. Codex only speaks the OpenAI **Responses API** (`POST <base_url>/responses`; Chat Completions support was removed), so an endpoint must serve it — Anthropic-compatible URLs from the Claude catalog don't work. A row in the custom-providers table with a **Codex Base URL** also appears here.
- **What a switch writes:** the top-level `model_provider`, `model` and `model_reasoning_effort` in `config.toml`, plus a marked block with one `[model_providers.cps-…]` table per profile. Everything else in the file stays byte for byte; your previous values are remembered in the block and restored by *Codex default*. A one-time `config.toml.cps-backup` is kept before the first write. A hand edit of `model_provider` hands control back to you.
- **API keys never go into `config.toml`** (by default): each key is kept in SecretStorage and in its own owner-only key file `~/.claude-provider-switcher/codex-keys/<id>.key` (on Windows `0600` is ignored — the file inherits the folder's ACL); Codex reads it through `auth = { command = "cat", … }` (`cmd /c type` on Windows). Set `codexKeyStorage` to `config` to write the active key as `experimental_bearer_token` instead.
- **Parallel runs:** every profile also gets `~/.codex/<key>.config.toml`, so `codex --profile cps-deepseek` uses that provider in one terminal while another runs on the active one. Your own profile files are never touched.
- **Everything the Claude side has:** field editor (Base URL, API key, model from the endpoint's `/v1/models`, reasoning effort, HTTP headers, query parameters, badge, hotkey, fallback), *Test connection* (a tiny `POST /responses`), the 🟢/🔴 health check, *Switch with fallback* and `autoFallbackOnApply`, *Switch & reload window* and `switchAction`, hotkeys **`Ctrl+Shift+Alt+1…0`** and cycling with **`Ctrl+Shift+Alt+]` / `[`** (macOS `Cmd+Shift+Alt+…`), duplicate / reorder, *Pin to this workspace*, and *Import / Export Codex providers* (its own `codex-providers.json`, keys excluded unless you ask).
- **Token statistics** in the tooltip — today / 7 days / 30 days, per model — read from Codex's own session logs (`~/.codex/sessions/…/rollout-*.jsonl`). Each log names the provider it ran on, so usage is attributed exactly.
- Codex reads its config when a session starts: after switching, start a new Codex session — in the Codex extension a new chat is enough, no window reload needed.
- **An open chat keeps its provider.** A Codex chat stays on the provider it was started with; after a switch the extension only picks up the new *model* name for it. So continuing an old ChatGPT-signed-in chat after switching to, say, MiniMax sends `MiniMax-M3` to OpenAI and fails with *The 'MiniMax-M3' model is not supported when using Codex with a ChatGPT account*. Start a new chat for the new provider (or switch back to keep using the old chat).

### Terminal app (`claude-providers`)

`claude-providers` is an independent full-screen terminal application with arrow-key menus. **VS Code is optional; Claude Code and Codex are independent, optional clients.** It switches `~/.claude/settings.json` and/or `~/.codex/config.toml`, and lets you add, edit, duplicate, reorder and delete providers, manage API keys and models, test connections and check health. With an editor settings file it can also switch the Claude Code VS Code extension.

Download and unpack the standalone CLI ZIP from [Releases](https://github.com/lobacom/claude-provider-switcher/releases) (included from version 1.1.0), or use a copy of this repository. The installer reuses **Node.js 18+** if present; otherwise it automatically downloads a private **Node 24 LTS** runtime from nodejs.org and verifies SHA-256 before starting it. No system Node installation, npm packages or administrator access are needed:

```powershell
# Windows: run install.cmd, or:
.\install.ps1
# Open a new terminal after installation:
claude-providers
```

```bash
# Linux / macOS
sh install.sh
~/.local/bin/claude-providers
```

Windows adds its command directory to the user's PATH. On Linux/macOS, add `~/.local/bin` to PATH if necessary. The installer copies the runtime outside the checkout, so the downloaded source can be removed afterward. Re-run the installer from a newer checkout to update; profiles and keys are retained. Custom locations: `install.ps1 -Prefix <dir> -BinDir <dir> -NoPath` or `sh install.sh --prefix <dir> --bin-dir <dir>`. To uninstall, remove the installed runtime and launcher (paths printed by the installer), and the Windows PATH entry; retain `~/.claude-provider-switcher` to keep your profiles and keys.

Bootstrap controls: `install.ps1 -PrivateNode` / `sh install.sh --private-node` forces a private runtime; `-NoNodeDownload` / `--no-node-download` disables downloads for offline installations. The private runtime stays in the CLI installation folder and is never installed by a VS Code extension update.

Alternatively, install with npm:

```bash
npm install -g github:lobacom/claude-provider-switcher   # installs the `claude-providers` command
claude-providers                                        # interactive menu
```

No install needed if the extension is already there: `node ~/.vscode/extensions/alekseilobanov.claude-provider-switcher-*/bin/claude-providers.js`.

- **Keys:** `↑`/`↓` move, `Enter` switches (the terminal, or terminal + VS Code — set in *Settings*), `→` opens the provider's actions, `Esc` goes back / quits.
- **Scripting:** `claude-providers list`, `claude-providers current`, `claude-providers use <name|#n> [--vscode]`; for Codex: `claude-providers codex list | current | use <name|#n> | default`.
- **Import from the extension:** choose *Import profiles from JSON…* in the main menu, enter or drag in `claude-providers.json` / `codex-providers.json`, review the preview and choose Import. The exact extension export formats are supported, with or without keys, including Codex model lists, headers and query parameters. Existing profiles are retained; duplicates receive unique names and new ids. Import does not activate providers or create client configuration files. Without exported keys, enter them later through the profile menu. For scripts: `claude-providers import <file.json>` (auto-detects both types), `claude-providers claude import <file>` or `claude-providers codex import <file>`.
- **Extension updates:** the CLI is optional. Updating the VSIX keeps the existing editor profiles and SecretStorage; it does not download Node.js, install or launch the CLI. The extension uses the Node runtime built into VS Code.
- **Available clients:** sections appear independently when the `claude` / `codex` command, its configuration file or saved profiles are found. In *Settings → Claude Code section / Codex section*, choose Auto, Show or Hide. If neither client is installed, enable the desired section to configure it in advance. The absent client's files are not created by installation or by switching the other client.
- **Profile storage:** without an editor settings file, profiles live in `~/.claude-provider-switcher/profiles.json`; CLI preferences in `cli.json` next to it. `--standalone` forces this mode even with VS Code installed. `--config <path>` (or `CLAUDE_PROVIDERS_CONFIG`) selects another standalone profile file. An existing standalone file stays selected on subsequent starts.
- **VS Code integration:** if there is no standalone file yet, the app auto-detects an existing user `settings.json` for VS Code, Insiders, VSCodium, Cursor or Windsurf, preferring one with saved Claude or Codex profiles. `--settings <path>` / `CLAUDE_PROVIDERS_VSCODE_SETTINGS` explicitly selects editor profiles. These modes use separate profile lists; no automatic merging occurs. Comments and formatting are preserved. Standalone mode hides editor actions and never creates editor settings. Codex uses the same `config.toml` for its CLI and apps in either mode.
- **API keys:** VS Code keeps keys in its encrypted SecretStorage, which other programs can't read. Turn on **`shareKeysWithTerminal`** and the extension mirrors them to `~/.claude-provider-switcher/keys.json` (owner-only permissions) and picks up keys you enter in the terminal. Without it the app asks for a key the first time you switch to a provider (and can reuse the one already in an applied env).

### Settings

| Setting | Default | Description |
| --- | --- | --- |
| `claudeProviderSwitcher.profiles` | `[]` | Provider profiles `{ name, color?, hotkey?, env }`. Managed via the sidebar. |
| `claudeProviderSwitcher.customProviders` | `[]` | Extra providers added to the **Add provider** menu `{ name, baseUrl?, codexBaseUrl?, local?, icon?, opusModel?, sonnetModel?, haikuModel? }`. Use this to add a provider that isn't built in; edit it as a table in the Settings UI. |
| `claudeProviderSwitcher.language` | `auto` | UI language for the extension's own menus, notifications, sidebar, status bar and custom-providers table: `auto` / `en` / `ru` / `zh`. `auto` follows VS Code, falling back to English. Switches live. |
| `claudeProviderSwitcher.showStatusBarItem` | `true` | Show the active-provider indicator in the status bar. |
| `claudeProviderSwitcher.showUsageStats` | `true` | Show per-provider usage statistics (switch count + active time) in the tooltips. |
| `claudeProviderSwitcher.showTokenStats` | `true` | Show per-provider token usage (today / last 7 days / last 30 days) in the tooltips, read from Claude Code's transcripts. Off disables transcript reading entirely. |
| `claudeProviderSwitcher.switchAction` | `switch` | What happens on every switch (sidebar click, hotkey, cycle, menu): `switch` — switch the provider, then remind to restart the session; `switchAndReload` — switch and immediately reload the window so the next session picks up the new provider. |
| `claudeProviderSwitcher.writeClaudeSettings` | `false` | Also mirror the active provider into the Claude Code **CLI** config at `~/.claude/settings.json` (under `env`), so `claude` in a plain terminal uses the same provider. Only the keys this extension manages are touched; the rest of the file is preserved. Writes the active API key there in plain text. |
| `claudeProviderSwitcher.shareKeysWithTerminal` | `false` | Share API keys with the `claude-providers` terminal app via `~/.claude-provider-switcher/keys.json` (owner-only permissions, plain text), both ways. |
| `claudeProviderSwitcher.codexProfiles` | `[]` | Codex provider profiles `{ name, color?, hotkey?, fallbackId?, codex: { base_url?, model?, reasoning_effort?, http_headers?, query_params? } }`. Managed via the Codex view. |
| `claudeProviderSwitcher.showCodexStatusBarItem` | `true` | Show the active Codex provider in the status bar (once you have Codex profiles). |
| `claudeProviderSwitcher.codexKeyStorage` | `file` | Where Codex API keys go: `file` — owner-only key files read via `auth = { command }`, nothing secret in `config.toml`; `config` — the active key as `experimental_bearer_token` in `config.toml` (plain text). |
| `claudeProviderSwitcher.showRestartHint` | `true` | After switching, tint the status bar item and remind you the Claude Code session must restart (new chat / Reload Window) to take effect. Clears on reload. |
| `claudeProviderSwitcher.applyPinnedOnOpen` | `true` | When a workspace has a pinned provider, automatically switch to it on open. |
| `claudeProviderSwitcher.autoFallbackOnApply` | `false` | Probe the target on every switch and, if it's unreachable, fall back to its configured fallback provider. When off, use *Switch with fallback* for on-demand failover. |
| `claudeProviderSwitcher.healthCheck` | `manual` | How the 🟢/🔴 indicator refreshes: `manual` (the ❤ button / command) or `periodic` (on a timer). Token-free (`GET /v1/models`). |
| `claudeProviderSwitcher.healthCheckIntervalMinutes` | `5` | Refresh interval in minutes when `healthCheck` is `periodic`. |

### Notes

- **Start a new session after switching.** Claude Code reads `claudeCode.environmentVariables` when a session starts, not live — so after switching, **open a new chat**. A *resumed* chat (and a window reload, which restores the conversation) keeps the model and settings from its saved transcript, so a reload alone may not pick up a model change. Set `claudeProviderSwitcher.switchAction` to `switchAndReload`, or use the *Switch provider & reload window* command, to reload automatically — but a fresh chat is the reliable way to apply a provider/model change.
- **Running sessions keep their provider.** A switch only affects sessions started afterwards — which is exactly what lets you run different providers in parallel Claude Code tabs, in the same VS Code window or across windows (keep `switchAction` at `switch` for that).
- Prefer **`ANTHROPIC_AUTH_TOKEN`** over `ANTHROPIC_API_KEY` for third-party endpoints (Bearer header).
- **Local servers** (Ollama, LM Studio, llama.cpp, vLLM): the preset fills the Base URL and a throwaway token — set the **model** to your loaded model id. For **llama.cpp**, start `llama-server` with **`--jinja`**, otherwise tool calls won't work and Claude Code stops acting like an agent.
- Reasoning models may return an empty final message when `max_tokens` is too low (tokens go into reasoning) — provider behavior, not the switcher.

---

<a id="русский"></a>

## Русский

Переключает официальное расширение [**Claude Code**](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code) между провайдерами моделей в один клик: **нативная подписка Claude**, **прямые эндпоинты** (DeepSeek, MiniMax, …), **свой шлюз** (LiteLLM и т.п.) или **локальный сервер** (LM Studio, Ollama). Активный провайдер всегда виден в **статус-баре**: клик по индикатору — и выбираешь другого из меню, никакие панели открывать не нужно. Ещё быстрее — **хоткеи на профиль**; а подключения заводятся и редактируются в **сайдбаре** (переключаться оттуда тоже можно).

Провайдер выбирается из **встроенного каталога**: эндпоинт уже подставлен, а **список моделей подтягивается с самого провайдера** — так что обычно вводить нужно только **API-ключ**. При этом каждый параметр подключения остаётся доступным для ручного редактирования.

### Основные сценарии

1. **Быстро переключать провайдеров внутри VS Code** — при переключении переменные профиля пишутся в настройку `claudeCode.environmentVariables` расширения Claude Code (читается при старте сессии). Твой `~/.claude/settings.json` **не затрагивается**.
2. **…или синхронно с CLI** — включи `writeClaudeSettings`, и активный провайдер дополнительно зеркалится в `~/.claude/settings.json`, так что `claude` в обычном терминале переключается вместе с тобой.
3. **Переключиться и сразу продолжить работу** — команда *Переключиться и перезагрузить окно* (или `switchAction` = `switchAndReload`) делает оба шага сразу, и новая сессия стартует на новом провайдере без лишних действий. В паре с **авто-фолбэком** недоступный провайдер автоматически заменяется резервным — переключение остаётся устойчивым.
4. **Или работать с разными провайдерами параллельно** — без авто-перезагрузки запущенные сессии сохраняют своего провайдера: переключись, открой новую вкладку Claude Code — и работай с двумя провайдерами одновременно прямо в одном окне VS Code (или в соседних окнах).

### Быстрый старт

1. Установи это расширение и [Claude Code](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code).
2. Открой панель **Провайдеры** в Activity Bar (иконка из точек), представление **Claude** → **+ Add provider**. Выбери **шаблон** — *Custom* (пусто), *Claude Subscription*, *Claude API*, встроенный **Anthropic-совместимый провайдер** (DeepSeek, Kimi, MiniMax, Qwen, Z.ai, …) или **локальный сервер** (Ollama, LM Studio, llama.cpp, vLLM): Base URL (и маппинг моделей, где он фиксирован) подставится сам. Останется только вписать свой API-ключ. Все поля остаются редактируемыми (см. [Поля профиля](#поля-профиля)); пустой Base URL = нативная подписка.
3. Переключайся кликом по **индикатору в статус-баре**, **хоткеем** профиля или по строке в сайдбаре.
4. **Запусти новую сессию Claude Code** (новый чат / Reload Window) — переменные читаются при старте сессии, не на лету.

### Возможности

**Интерфейс**

- 🔌 **Статус-бар** — активный провайдер всегда виден внизу окна; один клик открывает меню переключения, никакие панели не нужны. После переключения индикатор подсвечивается и напоминает перезапустить сессию (отключается настройкой `showRestartHint`).
- ⌨️ **Хоткей на профиль** — у каждого профиля своя комбинация (`Ctrl+Alt+1`…`Ctrl+Alt+9`, `Ctrl+Alt+0`); новому профилю автоматически выдаётся ближайший свободный слот, биндинг сам прописывается в твой `keybindings.json`. Плюс **цикл**: `Ctrl+Alt+]` / `Ctrl+Alt+[` (на macOS `Cmd+Alt+…`).
- 🎛️ **Меню** — `Claude Provider: Select provider…` из палитры или через индикатор в статус-баре.
- 🗂️ **Сайдбар** — панель *Провайдеры* в Activity Bar (представление *Claude*, плюс *Codex*): **добавить / изменить / удалить / дублировать / переместить / переключить** провайдера. Редактирование по полям с выпадающими списками — без правки `settings.json` руками и без кодов, которые надо помнить.
- 🌐 **Интерфейс на English / Русский / 中文** — настройка `language`; `auto` следует языку VS Code.

**Настройка провайдеров**

- 📇 **Встроенный каталог** — *Claude Subscription*, *Claude API*, Anthropic-совместимые провайдеры (DeepSeek, Kimi, MiniMax, Qwen, Xiaomi MiMo, Z.ai, …) и локальные серверы (Ollama, LM Studio, llama.cpp, vLLM); Base URL и фиксированные маппинги моделей подставляются сами.
- 🧩 **Выбор модели из списка** — поля Opus/Sonnet/Haiku подтягивают каталог моделей провайдера (`GET /v1/models`), и ты выбираешь из выпадающего списка, а не вводишь id вручную.
- ➕ **Свои провайдеры** — **табличный редактор** (*Manage custom providers…*) для всего, чего нет в каталоге; твои записи появляются в меню *Add provider* с пометкой `(custom)`. Хранится в настройке `customProviders`.
- 🔐 **Безопасные ключи** — API-ключи хранятся в **SecretStorage** VS Code и не попадают в списки профилей в `settings.json`; в редакторе показываются замаскированными. Туда, откуда ключ обязан читать клиент, пишется только ключ **активного** профиля: Claude Code читает его из `claudeCode.environmentVariables` (в `settings.json`), Codex — из `~/.claude-provider-switcher/codex-keys/<id>.key` (права только владельца `0600`; в Windows режим игнорируется, и файл наследует ACL папки).
- ⚡ **Проверка соединения** — прямо из строки профиля проверить, что эндпоинт доступен и ключ принят.
- 🟢 **Индикатор здоровья** — цвет 🟢/🔴 показывает доступность каждого провайдера. Обновляй по кнопке (❤) или включи `healthCheck` = `periodic`. Проверка идёт через `GET /v1/models` — **без инференса, ноль токенов**.
- 📊 **Статистика использования** — в подсказке каждого провайдера видно, сколько раз ты на него переключался, сколько времени он был активен и сколько токенов израсходовано **за сегодня, за 7 дней и за 30 дней** (вход / выход / кэш), с разбивкой по моделям рядом с каждой замапленной строкой Opus/Sonnet/Haiku. Токены читаются из транскриптов сессий Claude Code и относятся к тому провайдеру, который был активен на старте сессии. Считается локально (в globalState, не в `settings.json`); сбросить — командой *Сбросить статистику использования*, скрыть — настройками `showUsageStats` / `showTokenStats` (вторая также отключает чтение транскриптов).
- 🧪 **Доп. переменные окружения** — задай любую другую переменную, которую читает Claude Code (напр. `ANTHROPIC_CUSTOM_HEADERS`, `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY`), на уровне профиля и без ручной правки `settings.json`.
- 📤 **Импорт / экспорт** — поделиться профилями или сделать бэкап в JSON (ключи по умолчанию исключаются).

**Переключение в работе**

- ⚙️ **Действие при переключении** — настройка определяет, что происходит при каждом переключении: просто переключить (`switch`, по умолчанию) или переключить и сразу перезагрузить окно (`switchAndReload`). Отдельная команда *Переключиться и перезагрузить окно* всегда делает оба шага, независимо от настройки.
- 🔀 **Авто-фолбэк** — задай профилю *резервный провайдер*; *Switch with fallback* проверит его и, если он недоступен, переключится на резервный (по цепочке). Включи `autoFallbackOnApply`, чтобы так работало при каждом переключении.
- 📌 **Привязка к workspace** — закрепи провайдера за папкой; при открытии этого workspace расширение автоматически переключится на него (хранится по workspace, не в `settings.json`). ПКМ → *Pin to this workspace*.
- 🖥️ **Зеркалирование в CLI** — `writeClaudeSettings` дополнительно пишет активного провайдера в `~/.claude/settings.json`, чтобы `claude` в обычном терминале использовал его же. Трогаются только ключи, которыми управляет расширение; остальное в файле сохраняется.
- 📝 **Подсказка про шлюз** — у профилей с `Base URL`, похожим на сторонний LLM-шлюз, в тултипе появляется короткая заметка о поведении Claude Code для шлюзов (`/model` и `ANTHROPIC_DEFAULT_*_MODEL`).
- ∞ **Без лимита на число профилей** (хоткеи покрывают первые 10 слотов; остальные — через сайдбар/меню).

### Управление провайдерами (сайдбар)

| Действие | Где |
| --- | --- |
| **Add** | кнопка `+` в шапке → выбор шаблона (Custom / Claude Subscription / Claude API / встроенный провайдер), затем впиши ключ; сразу выдаёт ближайший свободный хоткей |
| **Switch to** | клик по строке (закрашенный кружок — активный) |
| **Test connection** | ⚡ в строке или ПКМ → *Test connection* |
| **Edit** | ✎ в строке или ПКМ → *Edit* |
| **Delete** | 🗑 в строке или ПКМ → *Delete* (удаление активного → переключение на первого оставшегося; удаление последнего → сброс на подписку) |
| **Duplicate / Move up / Move down** | контекстное меню (ПКМ) |
| **Pin to this workspace** | ПКМ → *Pin to this workspace* (при открытии этой папки провайдер включается автоматически; пункт *Don’t auto-switch* снимает привязку) |
| **Switch with fallback** | ПКМ → *Switch with fallback* (проверяет провайдера; если недоступен — переключает на резервного) |
| **Switch & reload window** | ПКМ → *Переключиться и перезагрузить окно* (переключает и перезагружает окно, чтобы новая сессия подхватила провайдера) |
| **Check health** | ❤ в шапке панели (обновляет 🟢/🔴 доступность всех провайдеров; без токенов) |
| **Manage custom providers** | меню «…» в шапке → *Manage custom providers…*, либо нижний пункт меню *Add provider* (табличный редактор для провайдеров не из встроенного списка) |
| **Import / Export** | меню «…» в шапке панели |

Активный провайдер помечен закрашенной точкой. Редактирование — по полям: выбрал поле, задал значение, повторил, потом *Done*. **Color** и **Hotkey** выбираются из списка — никаких кодов запоминать не надо.

### Добавление провайдера, которого нет в списке

Меню **Add provider** содержит встроенный каталог (грузится из вшитого `providers.json`), но можно добавить и своего. Запусти **Manage custom providers…** — из меню *Add provider* (нижний пункт), из меню «…» в шапке панели или из палитры команд — откроется **табличный редактор**:

| Колонка | Смысл |
| --- | --- |
| **Name** | Имя в меню *Add provider*. |
| **Base URL** | `ANTHROPIC_BASE_URL` Anthropic-совместимого эндпоинта. Пусто — вариант «как подписка». |
| **Local** | Помещает провайдера в раздел *Local servers*, а не *Anthropic-compatible providers*. |
| **Icon** | Необязательно: файл логотипа из `media/providers/` или id codicon (напр. `server`). |
| **Opus / Sonnet / Haiku model** | Необязательные модели по уровням, подставляются в новый профиль. |

Нажми **+ Add provider**, заполни строку, затем **Save**. Провайдеры появятся в меню *Add provider* с пометкой `(custom)`, а их эндпоинты так же сопоставляются с логотипами и health-check, как встроенные. Таблица один-в-один соответствует настройке `claudeProviderSwitcher.customProviders` — этот JSON можно править и напрямую. **Ключи здесь не вводятся** — их добавляешь в профиль (хранятся в SecretStorage) уже после выбора провайдера.

### Хоткеи

- Назначаются на профиль. При **Add** ставится ближайший свободный `Ctrl+Alt+<n>`; сменить можно в любой момент через **Edit → Hotkey** (или *None*).
- Расширение само поддерживает твой **User `keybindings.json`** в актуальном виде (трогает только свои записи `claudeProviderSwitcher.switchToIndex`, чужие шорткаты не задевает).

### Поля профиля

| Поле | Смысл |
| --- | --- |
| **Name** | Имя в меню, сайдбаре и статус-баре. |
| **Badge** | Цветная фигурка (🟢🔵🟣🟡🟠🟩🟦🔷…) из списка; авто-назначается при Add. (**Логотип** провайдера показывается в меню Add и во всплывающей подсказке.) |
| **Hotkey** | Необязательный `Ctrl+Alt+<n>`, авто-назначается при Add. |
| **Fallback provider** | (необязательно) другой профиль, на который переключаться, если этот недоступен — используется *Switch with fallback* и `autoFallbackOnApply`. |
| `ANTHROPIC_BASE_URL` | Anthropic-совместимый эндпоинт. **Пусто = нативная подписка.** |
| `ANTHROPIC_AUTH_TOKEN` | Ключ для сторонних эндпоинтов. **Хранится в SecretStorage**, а не в списке профилей; пока профиль активен, записывается в `claudeCode.environmentVariables` в `settings.json`. В редакторе показывается замаскированным. |
| `ANTHROPIC_DEFAULT_FABLE_MODEL` / `…_OPUS_MODEL` / `…_SONNET_MODEL` / `…_HAIKU_MODEL` | На какие модели мапятся уровни Fable/Opus/Sonnet/Haiku. При выборе поля редактор подтягивает список моделей эндпоинта (`GET /v1/models`) — выбираешь из списка; ручной ввод всегда доступен. Уровень Fable при пустом поле берёт модель Opus (сторонние провайдеры не отдают `claude-fable-5`). |
| `API_TIMEOUT_MS` | (необязательно) таймаут запроса в мс. |
| **Доп. переменные окружения** | (необязательно) любая другая переменная, которую читает Claude Code — напр. `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY`, `ANTHROPIC_CUSTOM_HEADERS`. Добавляются/меняются/удаляются в списке; ключи, у которых есть своё поле выше, отклоняются. |

> Внутри Claude Code уровни можно менять командой `/model`.

#### Когда реально нужны доп. переменные окружения?

Большинству они не нужны — штатных полей хватает для обычных случаев. Поле *Доп. переменные окружения* — это «отвёртка» для сторонних эндпоинтов и шлюзов, которым нужна донастройка на уровне провайдера, читаемая Claude Code из окружения. Частые:

| Переменная | Когда нужна | Почему per-provider |
| --- | --- | --- |
| `MAX_THINKING_TOKENS` = `0` | Шлюз/модель отвергает запрос из-за thinking/reasoning-параметров (напр. `400 thinking options type cannot be disabled when reasoning_effort is set`). `0` отключает thinking. | Зависит от конкретного шлюза/модели |
| `CLAUDE_CODE_DISABLE_ADAPTIVE_THINKING` = `1` | То же на старых моделях (Opus 4.6 / Sonnet 4.6) — возврат к фиксированному бюджету thinking. | Зависит от модели |
| `ANTHROPIC_CUSTOM_HEADERS` | Эндпоинту нужны доп. HTTP-заголовки (второй токен, tenant-id, маршрутизация). Формат: `Header-Name: value` (несколько — через перенос строки). | У каждого шлюза свои |
| `DISABLE_PROMPT_CACHING` = `1` | Эндпоинт не понимает `cache_control` и падает на кэшируемых запросах. | Свойство этого провайдера |
| `ANTHROPIC_CUSTOM_MODEL_OPTION` (+ `…_NAME`, `…_DESCRIPTION`) | Добавить в picker `/model` id модели, которую discovery не покажет (напр. модель шлюза не на `claude`). | Зависит от id моделей шлюза |
| `ANTHROPIC_DEFAULT_OPUS_MODEL_NAME` / `…_DESCRIPTION` | Дать прикреплённой модели шлюза понятное имя в picker `/model`. | Косметика, по шлюзу |
| `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY` = `1` | Показать в `/model` *остальные* модели шлюза из его `/v1/models`. Твои три tier-модели уже в picker'е как Custom Opus/Sonnet/Haiku — это только для остального каталога, и **добавляет лишь id на `claude`/`anthropic`** (для имён вроде DeepSeek/MiniMax/GLM ничего не даёт — используй `ANTHROPIC_DEFAULT_*_MODEL`). Нужна редко. | Per-gateway, по желанию |

> Применяются в **следующей** сессии Claude Code (новый чат или перезагрузка окна). Возобновлённую сессию они не меняют — она тянет модель и настройки из сохранённого transcript.

### Примеры провайдеров

Обычно их добавляют через сайдбар, но вот значения для ввода (вместо `YOUR_*_KEY` — свои ключи):

- **Нативная подписка** — все поля пустые (пустой Base URL).
- **DeepSeek:** Base URL `https://api.deepseek.com/anthropic`, токен `YOUR_DEEPSEEK_API_KEY`, Opus/Sonnet/Haiku = `deepseek-v4-pro` / `deepseek-flash` / `deepseek-flash`.
- **MiniMax:** Base URL `https://api.minimax.io/anthropic`, токен `YOUR_MINIMAX_API_KEY`, Opus/Sonnet/Haiku = `MiniMax-M3` / `MiniMax-M3` / `MiniMax-M3`.
- **Qwen / Alibaba Model Studio:** выбирай шаблон своего тарифа. Существующий **Qwen (Alibaba)** сохраняет имя, модели и адрес обычного тарифа Singapore (`https://dashscope-intl.aliyuncs.com/apps/anthropic`); этот адрес продолжает работать с обычным ключом Model Studio. Отдельные шаблоны Token Plan и Coding Plan не меняют существующие профили. Они требуют выделенные ключи с префиксом `sk-sp-` и разные Base URL. Шаблон Token Plan задаёт Opus/Sonnet/Haiku = `qwen3.8-max` / `qwen3.8-flash` / `qwen3.6-flash`; Fable можно настроить на `glm-5.3`. Coding Plan поддерживает другой набор моделей; его шаблон использует `qwen3.7-plus`. [Инструкция Alibaba для Claude Code](https://docs.modelstudio.console.alibabacloud.com/en/model-studio/claude-code).
- **LM Studio:** Base URL `http://localhost:1234`, токен `lmstudio`, модель = точный `id` из `http://localhost:1234/v1/models` (включи сервер: *Developer → Start Server*).
- **Свой шлюз:** Base URL `https://your-gateway.example`, токен `YOUR_GATEWAY_KEY`, модели — алиасы твоего шлюза.

Полный пример `settings.json` см. в свёрнутом блоке английской секции выше.

### Codex

Тот же переключатель работает для **OpenAI Codex**. Codex читает один файл — `~/.codex/config.toml` (или `$CODEX_HOME/config.toml`) — и для CLI `codex`, и для расширения Codex в VS Code, так что одно переключение действует на оба.

**Alibaba Token Plan:** в каталоге Codex есть **Qwen (Alibaba Token Plan)** с адресом `https://token-plan.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1`, моделью `qwen3.8-max` и reasoning effort `medium`. Нужен ключ Token Plan (`sk-sp-`); при вводе ключа можно выбрать уже сохранённый ключ Claude для того же хоста. Модель можно заменить на другую модель тарифа с поддержкой Responses, в том числе `glm-5.3`. Coding Plan в каталог Codex не добавлен: он поддерживает только Chat Completions, которого нет в текущем Codex. [Инструкция Alibaba для Codex](https://docs.modelstudio.console.alibabacloud.com/en/model-studio/codex).

Вложения с изображениями включены для Qwen 3.8 Max/Flash, Qwen 3.7 Plus, Qwen 3.6 Flash и DeepSeek V4.1 Flash. Старый управляемый каталог обновляется при синхронизации. После обновления перезагрузи окно VS Code, повторно выбери профиль Qwen, затем перезапусти Codex desktop и выбери визуальную модель, например `qwen3.8-max`. Модель `auto` отмечена как текстовая. [Возможности моделей Alibaba](https://www.alibabacloud.com/help/en/model-studio/token-plan-personal-overview).

- **Несколько моделей в профиле:** при добавлении стороннего провайдера Codex можно отметить несколько моделей; в существующем профиле — **Редактировать → Доступные модели**. Выбирайте из списка провайдера или вводите ID через запятую. Поле **Модель по умолчанию** задаёт начальную модель; все сохранённые модели попадают в меню моделей Codex, пока этот провайдер активен. Старые профили с одной моделью продолжают работать. В терминальном редакторе поле **Доступные модели** принимает ID через запятую.
- **Где:** представление **Codex** под той же иконкой Activity Bar (появляется, если Codex установлен или есть профили Codex), и второй элемент статус-бара `Codex: <имя>` — клик открывает меню. **Codex по умолчанию** возвращает Codex ваши собственные настройки `config.toml`.
- **Добавление:** *OpenAI (встроенный, `codex login`)* — вход через ChatGPT или ключ OpenAI API, как Codex работает обычно; *OpenAI API*, *OpenRouter*; локальные *LM Studio*, *Ollama*, *vLLM*; *Свой* — любой другой эндпоинт. Codex говорит только по **OpenAI Responses API** (`POST <base_url>/responses`; поддержку Chat Completions убрали), поэтому эндпоинт должен его поддерживать — Anthropic-совместимые адреса из каталога Claude не подойдут. Строка таблицы своих провайдеров с **Codex Base URL** тоже появляется здесь.
- **Что пишет переключение:** верхнеуровневые `model_provider`, `model` и `model_reasoning_effort` в `config.toml` и помеченный блок с таблицей `[model_providers.cps-…]` на каждый профиль. Остальной файл не меняется; ваши прежние значения запоминаются в блоке и возвращаются командой *Codex по умолчанию*. Перед первой записью сохраняется `config.toml.cps-backup`. Ручная правка `model_provider` возвращает управление вам.
- **API-ключи не попадают в `config.toml`** (по умолчанию): ключ хранится в SecretStorage и в отдельном файле `~/.claude-provider-switcher/codex-keys/<id>.key` с правами только владельца (в Windows `0600` игнорируется — файл наследует ACL папки); Codex читает его через `auth = { command = "cat", … }` (`cmd /c type` на Windows). `codexKeyStorage` = `config` — писать активный ключ как `experimental_bearer_token`.
- **Параллельный запуск:** у каждого профиля есть ещё `~/.codex/<key>.config.toml`, так что `codex --profile cps-deepseek` в одном терминале работает с этим провайдером, пока в другом — активный. Ваши собственные файлы профилей не трогаются.
- **Всё, что есть у Claude:** редактор полей (Base URL, API-ключ, модель из `/v1/models`, reasoning effort, HTTP-заголовки, query-параметры, бейдж, хоткей, резерв), *Проверить соединение* (маленький `POST /responses`), индикатор 🟢/🔴, *Переключить с резервом* и `autoFallbackOnApply`, *Переключить и перезагрузить окно* и `switchAction`, хоткеи **`Ctrl+Shift+Alt+1…0`** и перебор **`Ctrl+Shift+Alt+]` / `[`** (macOS `Cmd+Shift+Alt+…`), дублирование и порядок, *Закрепить за папкой*, *Импорт / экспорт провайдеров Codex* (свой файл `codex-providers.json`, ключи — только по запросу).
- **Статистика токенов** в подсказке — сегодня / 7 / 30 дней, по моделям — из журналов сессий самого Codex (`~/.codex/sessions/…/rollout-*.jsonl`). В каждом журнале записан провайдер, поэтому учёт точный.
- Codex читает конфиг при старте сессии: после переключения начните новую сессию Codex — в расширении Codex достаточно нового чата, перезагружать окно не нужно.
- **Открытый чат сохраняет своего провайдера.** Чат Codex остаётся на провайдере, с которым был начат; после переключения расширение подхватывает для него только новое *имя модели*. Поэтому если продолжить старый чат (начатый со входом через ChatGPT) после переключения, например, на MiniMax, `MiniMax-M3` уйдёт в OpenAI и вернётся ошибка *The 'MiniMax-M3' model is not supported when using Codex with a ChatGPT account*. Для нового провайдера начните новый чат (или переключитесь обратно, чтобы продолжить старый).

### Терминальное приложение (`claude-providers`)

`claude-providers` — самостоятельное полноэкранное приложение с меню на стрелках. **VS Code не обязателен; Claude Code и Codex тоже не зависят друг от друга.** Приложение переключает `~/.claude/settings.json` и/или `~/.codex/config.toml`, позволяет добавлять, редактировать, дублировать, переставлять и удалять провайдеров, управлять ключами и моделями, проверять соединение и доступность. При подключении настроек редактора можно также переключать расширение Claude Code в VS Code.

Скачайте и распакуйте отдельный ZIP с CLI из [Releases](https://github.com/lobacom/claude-provider-switcher/releases) (появляется с версии 1.1.0) или используйте копию репозитория. Установщик использует имеющийся **Node.js 18+**, а если его нет — автоматически скачивает отдельный **Node 24 LTS** с nodejs.org и проверяет SHA-256 перед запуском. Устанавливать Node в систему вручную, ставить npm-пакеты и получать права администратора не нужно:

```powershell
# Windows: запустите install.cmd или:
.\install.ps1
# После установки откройте новый терминал:
claude-providers
```

```bash
# Linux / macOS
sh install.sh
~/.local/bin/claude-providers
```

Windows-инсталлятор добавляет команду в пользовательский PATH. В Linux/macOS при необходимости добавьте `~/.local/bin` в PATH. Приложение копируется отдельно от репозитория: исходную скачанную папку после установки можно удалить. Для обновления повторите установку из новой версии — профили и ключи сохранятся. Свои пути: `install.ps1 -Prefix <каталог> -BinDir <каталог> -NoPath` или `sh install.sh --prefix <каталог> --bin-dir <каталог>`. Для удаления уберите установленное приложение и файл запуска по путям, напечатанным инсталлятором, а в Windows — также запись PATH; каталог `~/.claude-provider-switcher` оставьте, если хотите сохранить профили и ключи.

Параметры загрузки: `install.ps1 -PrivateNode` / `sh install.sh --private-node` принудительно выбирает отдельный runtime; `-NoNodeDownload` / `--no-node-download` запрещает скачивание для автономной установки без сети. Отдельный Node хранится в папке CLI и никогда не устанавливается при обновлении расширения VS Code.

Альтернативная установка через npm:

```bash
npm install -g github:lobacom/claude-provider-switcher   # ставит команду `claude-providers`
claude-providers                                        # интерактивное меню
```

Если расширение уже установлено, ставить ничего не нужно: `node ~/.vscode/extensions/alekseilobanov.claude-provider-switcher-*/bin/claude-providers.js`.

- **Клавиши:** `↑`/`↓` — выбор, `Enter` — переключить (терминал или терминал + VS Code — задаётся в *Настройках*), `→` — действия с провайдером, `Esc` — назад / выход.
- **Для скриптов:** `claude-providers list`, `claude-providers current`, `claude-providers use <имя|#n> [--vscode]`; для Codex: `claude-providers codex list | current | use <имя|#n> | default`.
- **Импорт из расширения:** выберите *Импорт профилей из JSON…* в главном меню, укажите или перетащите `claude-providers.json` / `codex-providers.json`, просмотрите список и подтвердите импорт. Поддерживаются существующие форматы экспорта с ключами и без них, включая список моделей Codex, заголовки и параметры запроса. Старые профили сохраняются; совпадающим именам добавляется суффикс, локальные id создаются заново. Импорт не активирует провайдеров и не создаёт конфиги клиентов. Если ключи не экспортировались, задайте их позже в меню профиля. Для скриптов: `claude-providers import <файл.json>` (оба типа определяются автоматически), `claude-providers claude import <файл>` или `claude-providers codex import <файл>`.
- **Обновления расширения:** CLI необязателен. Обновление VSIX сохраняет профили редактора и SecretStorage, не скачивает Node.js, не устанавливает и не запускает CLI. Расширение использует runtime, встроенный в VS Code.
- **Доступные клиенты:** разделы появляются независимо — по команде `claude` / `codex`, файлу конфигурации или сохранённым профилям. В *Настройках → Раздел Claude Code / Раздел Codex* доступны Авто, Показывать и Скрыть. Если клиентов ещё нет, включите нужный раздел, чтобы настроить заранее. Установка и переключение одного клиента не создают файлы другого.
- **Хранение профилей:** без настроек редактора используется `~/.claude-provider-switcher/profiles.json`, настройки самого меню — соседний `cli.json`. Флаг `--standalone` принудительно включает этот режим даже при установленном VS Code. `--config <путь>` или `CLAUDE_PROVIDERS_CONFIG` задаёт другой файл автономных профилей. Созданное автономное хранилище остаётся выбранным при последующих запусках.
- **Интеграция с VS Code:** пока автономного файла нет, приложение ищет существующий пользовательский `settings.json` VS Code, Insiders, VSCodium, Cursor или Windsurf, предпочитая файл с профилями Claude или Codex. `--settings <путь>` / `CLAUDE_PROVIDERS_VSCODE_SETTINGS` явно выбирает профили редактора. У режимов отдельные списки профилей, автоматического объединения нет. Комментарии и форматирование сохраняются. В автономном режиме действия редактора скрыты, его настройки не создаются. Codex в обоих режимах использует один `config.toml` для CLI и приложений.
- **API-ключи:** VS Code хранит ключи в зашифрованном SecretStorage, недоступном другим программам. Включите **`shareKeysWithTerminal`** — расширение продублирует их в `~/.claude-provider-switcher/keys.json` (права только владельцу) и будет подхватывать ключи, введённые в терминале. Без этого приложение спросит ключ при первом переключении на провайдера (или возьмёт его из уже применённого env).

### Настройки

| Настройка | По умолчанию | Описание |
| --- | --- | --- |
| `claudeProviderSwitcher.profiles` | `[]` | Профили `{ name, color?, hotkey?, env }`. Управляются через сайдбар. |
| `claudeProviderSwitcher.customProviders` | `[]` | Свои провайдеры для меню **Add provider** `{ name, baseUrl?, codexBaseUrl?, local?, icon?, opusModel?, sonnetModel?, haikuModel? }`. Добавляйте недостающего провайдера; редактируется таблицей в UI настроек. |
| `claudeProviderSwitcher.language` | `auto` | Язык интерфейса расширения (меню, уведомления, сайдбар, статус-бар, таблица провайдеров): `auto` / `en` / `ru` / `zh`. `auto` следует языку VS Code с откатом на английский. Переключается на лету. |
| `claudeProviderSwitcher.showStatusBarItem` | `true` | Показывать индикатор активного провайдера в статус-баре. |
| `claudeProviderSwitcher.showUsageStats` | `true` | Показывать статистику использования по провайдеру (число переключений + время активности) в подсказках. |
| `claudeProviderSwitcher.showTokenStats` | `true` | Показывать токены по провайдеру (за сегодня / 7 дней / 30 дней) в подсказках, читая транскрипты Claude Code. Выкл. полностью отключает чтение транскриптов. |
| `claudeProviderSwitcher.switchAction` | `switch` | Что делать при каждом переключении (клик в сайдбаре, хоткей, цикл, меню): `switch` — переключить и напомнить о перезапуске сессии; `switchAndReload` — переключить и сразу перезагрузить окно, чтобы новая сессия стартовала на новом провайдере. |
| `claudeProviderSwitcher.writeClaudeSettings` | `false` | Дублировать активного провайдера в **CLI**-конфиг Claude Code `~/.claude/settings.json` (в ключ `env`), чтобы `claude` в обычном терминале использовал того же провайдера. Трогаются только управляемые расширением ключи; остальное в файле сохраняется. Активный API-ключ пишется туда открытым текстом. |
| `claudeProviderSwitcher.shareKeysWithTerminal` | `false` | Делиться API-ключами с терминальным приложением `claude-providers` через `~/.claude-provider-switcher/keys.json` (права только владельцу, открытый текст), в обе стороны. |
| `claudeProviderSwitcher.codexProfiles` | `[]` | Профили Codex `{ name, color?, hotkey?, fallbackId?, codex: { base_url?, model?, reasoning_effort?, http_headers?, query_params? } }`. Управляются из представления Codex. |
| `claudeProviderSwitcher.showCodexStatusBarItem` | `true` | Показывать активного провайдера Codex в статус-баре (когда есть профили Codex). |
| `claudeProviderSwitcher.codexKeyStorage` | `file` | Куда класть API-ключи Codex: `file` — файлы-ключи с правами владельца, читаются через `auth = { command }`, в `config.toml` секретов нет; `config` — активный ключ как `experimental_bearer_token` в `config.toml` (открытым текстом). |
| `claudeProviderSwitcher.showRestartHint` | `true` | После переключения подсвечивать индикатор в статус-баре и напоминать, что сессию Claude Code нужно перезапустить (новый чат / Reload Window). Сбрасывается при перезагрузке окна. |
| `claudeProviderSwitcher.applyPinnedOnOpen` | `true` | Если у workspace есть закреплённый провайдер — автоматически переключаться на него при открытии. |
| `claudeProviderSwitcher.autoFallbackOnApply` | `false` | При каждом переключении проверять провайдера и, если он недоступен, переключаться на его резервного. Если выключено — failover по запросу командой *Switch with fallback*. |
| `claudeProviderSwitcher.healthCheck` | `manual` | Как обновляется индикатор 🟢/🔴: `manual` (кнопка ❤ / команда) или `periodic` (по таймеру). Без токенов (`GET /v1/models`). |
| `claudeProviderSwitcher.healthCheckIntervalMinutes` | `5` | Интервал обновления (в минутах) при `healthCheck` = `periodic`. |

### Заметки

- **После переключения начни новую сессию.** Claude Code читает `claudeCode.environmentVariables` при старте сессии, а не на лету — поэтому после переключения **открой новый чат**. *Возобновлённый* чат (и перезагрузка окна, которая восстанавливает беседу) держит модель и настройки из сохранённого transcript, так что один лишь reload может не подхватить смену модели. Можно включить `claudeProviderSwitcher.switchAction` = `switchAndReload` или использовать команду *Переключиться и перезагрузить окно* для авто-reload — но надёжно применяет смену провайдера/модели именно новый чат.
- **Запущенные сессии сохраняют своего провайдера.** Переключение влияет только на сессии, начатые после него — именно это позволяет работать с разными провайдерами в параллельных вкладках Claude Code, в одном окне VS Code или в соседних (для этого держи `switchAction` = `switch`).
- Для сторонних эндпоинтов используй **`ANTHROPIC_AUTH_TOKEN`**, не `ANTHROPIC_API_KEY` (заголовок Bearer).
- **Локальные серверы** (Ollama, LM Studio, llama.cpp, vLLM): пресет подставляет Base URL и токен-заглушку — задай **модель** = id своей загруженной модели. Для **llama.cpp** запускай `llama-server` с флагом **`--jinja`**, иначе не работают вызовы инструментов и Claude Code перестаёт вести себя как агент.
- Reasoning-модели при малом `max_tokens` могут вернуть пустой финальный ответ — это поведение провайдера, не переключателя.

---

<a id="zh"></a>

## 中文

让官方 [**Claude Code**](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code) 扩展在不同模型服务商之间一键切换 —— **原生 Claude 订阅**、**服务商直连端点**（DeepSeek、MiniMax 等）、 **自建网关**（LiteLLM 等）或**本地服务**（LM Studio、Ollama）。当前服务商始终显示在**状态栏**：点击 指示器即可从菜单中选择另一个，无需打开任何面板。**每个配置的快捷键**更快一步；**侧边栏**则用于添加和 编辑连接（也能在那里切换）。

从**内置目录**中选择服务商：端点已预填，**模型列表直接从服务商拉取**，通常只需输入你的 **API 密钥** —— 同时所有连接参数仍可随时手动编辑。

### 主要场景

1. **在 VS Code 内快速切换服务商** —— 切换时把配置的环境变量写入 Claude Code 扩展的 `claudeCode.environmentVariables` 设置（会话启动时读取），**不会触碰**你的 `~/.claude/settings.json`。
2. **……或与 CLI 保持同步** —— 开启 `writeClaudeSettings`，当前服务商会同时镜像到 `~/.claude/settings.json`，让终端里的 `claude` 跟着一起切换。
3. **切换并立即继续工作** —— *切换服务商并重新加载窗口* 命令（或 `switchAction` = `switchAndReload`） 一步完成切换与重载，新会话直接运行在新服务商上。配合**自动回退**：目标不可达时自动改用其备用服务商， 切换始终稳定可靠。
4. **或并行使用多个服务商** —— 不开自动重载时，已运行的会话保持各自的服务商：切换后新开一个 Claude Code 标签页，即可在同一个 VS Code 窗口里同时使用两个服务商（跨窗口也可以）。

### 快速开始

1. 安装本扩展和 [Claude Code](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code) 扩展。
2. 从活动栏打开 **服务商** 面板（圆点图标）中的 **Claude** 视图，点击 **+ Add provider**，选择一个**模板** —— *Custom*（空白）、*Claude Subscription*、*Claude API*、内置的 **Anthropic 兼容服务商**（DeepSeek、Kimi、MiniMax、Qwen、Xiaomi MiMo、Z.ai 等）或**本地服务**（Ollama、LM Studio、llama.cpp、vLLM）：Base URL（以及 固定的模型映射）会自动填好，你只需填入自己的 API 密钥。所有字段仍可编辑（见下方 [配置字段](#配置字段)）；Base URL 留空 = 原生订阅。
3. 点击**状态栏指示器**、用配置的**快捷键**，或点击侧边栏中的行来切换。
4. **启动新的 Claude Code 会话**（新对话 / 重载窗口）使其生效 —— Claude Code 在会话启动时读取环境变量， 不会实时刷新。

### 功能特性

**界面**

- 🔌 **状态栏** —— 当前服务商始终显示在窗口底部；一次点击即打开切换菜单，无需任何面板。切换后会高亮 并提醒你重启会话（可用 `showRestartHint` 关闭）。
- ⌨️ **每个配置独立快捷键**（`Ctrl+Alt+1`…`Ctrl+Alt+9`、`Ctrl+Alt+0`）；新配置自动分配下一个空闲槽位， 快捷键自动写入你的 `keybindings.json`。另有**循环切换**：`Ctrl+Alt+]` / `Ctrl+Alt+[`（macOS 为 `Cmd+Alt+…`）。
- 🎛️ **菜单** —— 命令面板中的 `Claude Provider: Select provider…`，或通过状态栏项。
- 🗂️ **侧边栏** —— 活动栏中的 *服务商* 面板（*Claude* 视图，另有 *Codex*），可**添加 / 编辑 / 删除 / 复制 / 重排 / 切换** 服务商。逐字段编辑、下拉选择 —— 无需手动改 `settings.json`，无需记任何代码。
- 🌐 **界面支持 English / Русский / 中文** —— `language` 设置；`auto` 跟随 VS Code。

**配置服务商**

- 📇 **内置目录** —— *Claude Subscription*、*Claude API*、Anthropic 兼容服务商（DeepSeek、Kimi、MiniMax、Qwen、Xiaomi MiMo、Z.ai 等）和本地服务（Ollama、LM Studio、llama.cpp、vLLM）；Base URL 与固定的模型映射 自动预填。
- 🧩 **从列表选择模型** —— Opus/Sonnet/Haiku 字段会从服务商拉取模型目录（`GET /v1/models`）， 让你从下拉列表中选择，而无需手动输入 id。
- ➕ **添加自定义服务商** —— **表格编辑器**（*Manage custom providers…*）可添加目录中没有的任意服务商； 自定义项以 `(custom)` 标记出现在 *Add provider* 菜单中。由 `customProviders` 设置存储。
- 🔐 **密钥安全** —— API 密钥存储在 VS Code **SecretStorage** 中，不会写入 `settings.json` 的配置列表；编辑器中以掩码显示。只有**当前**配置的密钥会写入客户端必须读取的位置：Claude Code 从 `claudeCode.environmentVariables`（`settings.json`）读取，Codex 从 `~/.claude-provider-switcher/codex-keys/<id>.key` 读取（仅所有者可读写 `0600`；在 Windows 上该模式被忽略，文件继承文件夹 ACL）。
- ⚡ **测试连接** —— 直接在行内检查端点是否可达、API 密钥是否被接受。
- 🟢 **健康指示器** —— 用 🟢/🔴 颜色显示每个服务商的可达性。可按需刷新（❤ 按钮），或将 `healthCheck` 设为 `periodic`。检测使用 `GET /v1/models` —— **不触发推理、零 token 消耗**。
- 📊 **使用统计** —— 每个服务商的悬浮提示会显示你切换到它的次数、它处于活跃状态的时长，以及**今天、最近 7 天和最近 30 天**的 token 用量（输入 / 输出 / 缓存），并在每个映射的 Opus/Sonnet/Haiku 行旁显示该模型的细分用量。token 数据读取自 Claude Code 的会话记录，并归属到会话开始时处于活跃状态的服务商。统计在本地进行（存于 globalState，而非 `settings.json`）；可用 *重置使用统计* 命令清除，或用 `showUsageStats` / `showTokenStats` 隐藏（后者还会停止读取会话记录）。
- 🧪 **额外环境变量** —— 按配置设置 Claude Code 读取的任意其他变量（如 `ANTHROPIC_CUSTOM_HEADERS`、 `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY`），无需手动编辑 `settings.json`。
- 📤 **导入 / 导出** —— 以 JSON 形式分享或备份配置（默认不含密钥）。

**日常切换**

- ⚙️ **切换行为设置** —— 控制每次切换时执行的操作：仅切换（`switch`，默认），或切换并立即重新加载窗口 （`switchAndReload`）。专用的 *切换服务商并重新加载窗口* 命令始终一步完成两者，不受设置影响。
- 🔀 **自动回退** —— 为配置指定一个*回退服务商*；*Switch with fallback* 会先探测目标，若不可达则切换到 回退服务商（沿链依次尝试）。开启 `autoFallbackOnApply` 可让每次切换都执行此操作。
- 📌 **绑定到工作区** —— 将服务商绑定到某个文件夹；打开该工作区时自动切换到它（按工作区存储， 不写入 `settings.json`）。右键 → *Pin to this workspace*。
- 🖥️ **同步到 CLI** —— `writeClaudeSettings` 会把活动服务商同时写入 `~/.claude/settings.json`，让普通 终端中的 `claude` 也使用它。仅修改本扩展管理的键，文件其余内容保持不变。
- 📝 **网关提示** —— `Base URL` 看起来像第三方 LLM 网关的服务商，其悬停提示会附上关于 Claude Code 在 网关上对 `/model` 和 `ANTHROPIC_DEFAULT_*_MODEL` 行为的简短说明。
- ∞ **配置数量不限**（快捷键覆盖前 10 个槽位，其余通过侧边栏/菜单切换）。

### 管理服务商（侧边栏）

| 操作 | 位置 |
| --- | --- |
| **添加** | 视图标题栏的 `+` → 选择模板（Custom / Claude Subscription / Claude API / 内置服务商），再填入密钥；自动分配下一个空闲快捷键 |
| **切换到** | 点击该行（实心圆点标记当前服务商） |
| **测试连接** | 行内 ⚡ 或右键 → *Test connection* |
| **编辑** | 行内 ✎ 或右键 → *Edit* |
| **删除** | 行内 🗑 或右键 → *Delete*（删除当前项会切到第一个剩余项；删除最后一个会重置为订阅） |
| **复制 / 上移 / 下移** | 右键菜单 |
| **绑定到工作区** | 右键 → *Pin to this workspace*（打开该文件夹时自动切换到此服务商；选 *Don’t auto-switch* 取消绑定） |
| **带回退切换** | 右键 → *Switch with fallback*（先探测该服务商；不可达则切换到其回退项） |
| **切换并重载窗口** | 右键 → *切换服务商并重新加载窗口*（切换后重载，让新会话生效） |
| **健康检测** | 视图标题栏 ❤（刷新所有服务商的 🟢/🔴 可达性；零 token） |
| **管理自定义服务商** | 视图标题栏「…」菜单 → *Manage custom providers…*，或 *Add provider* 菜单底部项（为不在内置列表中的服务商打开表格编辑器） |
| **导入 / 导出** | 视图标题栏的「…」菜单 |

当前服务商以实心圆点标记。编辑是逐字段进行的：选择字段、填值、重复，最后 *Done*。**颜色**与**快捷键** 都从下拉列表选择 —— 无需记任何代码。

### 添加内置列表中没有的服务商

**Add provider** 菜单自带一份内置目录（从打包的 `providers.json` 加载），但你也可以添加自己的。运行 **Manage custom providers…** —— 从 *Add provider* 菜单（底部项）、视图标题栏「…」菜单或命令面板 —— 打开一个**表格编辑器**：

| 列 | 含义 |
| --- | --- |
| **Name** | 在 *Add provider* 菜单中显示的名称。 |
| **Base URL** | 服务商 Anthropic 兼容端点的 `ANTHROPIC_BASE_URL`。留空表示「订阅式」条目。 |
| **Local** | 将其列在 *Local servers* 而非 *Anthropic-compatible providers* 下。 |
| **Icon** | 可选：`media/providers/` 下的标志文件，或 VS Code codicon id（如 `server`）。 |
| **Opus / Sonnet / Haiku model** | 可选的档位→模型默认值，会预填到新配置中。 |

点击 **+ Add provider**，填好一行，然后 **Save**。你的服务商会以 `(custom)` 标记出现在 *Add provider* 菜单中，其端点也会像内置项一样用于标志匹配和健康检测。该表格与 `claudeProviderSwitcher.customProviders` 设置一一对应，你也可以直接编辑该 JSON。**这里不填密钥** —— 选择服务商后在每个配置中单独添加（保存在 SecretStorage 中）。

### 快捷键

- 按配置分配。**添加**时默认取下一个空闲的 `Ctrl+Alt+<n>`；随时可在 **Edit → Hotkey** 修改（或设为 *None*）。
- 扩展会自动同步你的**用户 `keybindings.json`**（只管理自己的 `claudeProviderSwitcher.switchToIndex` 条目，绝不触碰你的其他快捷键）。

### 配置字段

| 字段 | 含义 |
| --- | --- |
| **Name** | 显示在菜单、侧边栏和状态栏。 |
| **Badge** | 彩色图形（🟢🔵🟣🟡🟠🟩🟦🔷…），从列表选择；添加时自动分配。（服务商**标志**显示在 Add 菜单和悬停提示中。） |
| **Hotkey** | 可选的 `Ctrl+Alt+<n>` 快捷键，添加时自动分配。 |
| **Fallback provider** | （可选）当此服务商不可达时切换到的另一个配置 —— 由 *Switch with fallback* 和 `autoFallbackOnApply` 使用。 |
| `ANTHROPIC_BASE_URL` | Anthropic 兼容端点。**留空 = 原生订阅。** |
| `ANTHROPIC_AUTH_TOKEN` | 第三方端点的 API 密钥。**存储在 SecretStorage** 中，而非配置列表；该配置处于启用状态时会写入 `settings.json` 的 `claudeCode.environmentVariables`。编辑器中以掩码显示。 |
| `ANTHROPIC_DEFAULT_FABLE_MODEL` / `…_OPUS_MODEL` / `…_SONNET_MODEL` / `…_HAIKU_MODEL` | Fable/Opus/Sonnet/Haiku 档位映射到的模型。选择该字段时编辑器会拉取端点的模型列表（`GET /v1/models`）供下拉选择；也始终可手动输入。Fable 档位留空时默认使用 Opus 模型（第三方服务商不提供 `claude-fable-5`）。 |
| `API_TIMEOUT_MS` | （可选）请求超时（毫秒）。 |
| **额外环境变量** | （可选）Claude Code 读取的任意其他变量 —— 如 `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY`、`ANTHROPIC_CUSTOM_HEADERS`。在小列表中添加/编辑/删除；上方已有专门字段的键会被拒绝。 |

> 在 Claude Code 内部仍可用 `/model` 切换档位。

#### 什么时候真的需要额外环境变量？

大多数场景都用不到 —— 专用字段已覆盖常见需求。*额外环境变量*字段是为第三方端点和网关准备的「应急口」， 用于设置 Claude Code 从环境读取的、针对单个服务商的调整。常见的有：

| 变量 | 何时需要 | 为何按服务商设置 |
| --- | --- | --- |
| `MAX_THINKING_TOKENS` = `0` | 网关/模型因 thinking/reasoning 参数拒绝请求（如 `400 thinking options type cannot be disabled when reasoning_effort is set`）。设为 `0` 关闭 thinking。 | 取决于具体网关/模型 |
| `CLAUDE_CODE_DISABLE_ADAPTIVE_THINKING` = `1` | 旧模型（Opus 4.6 / Sonnet 4.6）上同理 —— 恢复固定 thinking 预算。 | 取决于模型 |
| `ANTHROPIC_CUSTOM_HEADERS` | 端点需要额外 HTTP 头（第二个令牌、tenant id、路由提示）。格式：`Header-Name: value`（多个用换行分隔）。 | 各网关各不相同 |
| `DISABLE_PROMPT_CACHING` = `1` | 端点不理解 `cache_control`，对缓存请求报错。 | 该服务商的特性 |
| `ANTHROPIC_CUSTOM_MODEL_OPTION`（+ `…_NAME`、`…_DESCRIPTION`） | 向 `/model` picker 添加 discovery 不会列出的模型 id（如非 `claude` 命名的网关模型）。 | 取决于网关的模型 id |
| `ANTHROPIC_DEFAULT_OPUS_MODEL_NAME` / `…_DESCRIPTION` | 给固定的网关模型在 `/model` picker 里一个友好名称。 | 外观，按网关 |
| `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY` = `1` | 在 `/model` 中列出网关 `/v1/models` 里的*其他*模型。你的三个档位模型已作为 Custom Opus/Sonnet/Haiku 出现在 picker 中 —— 这只用于其余目录，且**只添加 id 以 `claude`/`anthropic` 开头的模型**（对 DeepSeek/MiniMax/GLM 之类的名称无效，请用 `ANTHROPIC_DEFAULT_*_MODEL`）。很少需要。 | 按网关，可选 |

> 这些在**下一个** Claude Code 会话生效（新建对话或重新加载窗口）。它们不会改变*恢复的*会话 —— 后者沿用其已保存 transcript 中的模型与设置。

### 服务商示例（用自己的密钥替换 `YOUR_*_KEY`）

- **原生 Claude 订阅** —— 所有字段留空（Base URL 为空）。
- **DeepSeek：** Base URL `https://api.deepseek.com/anthropic`，令牌 `YOUR_DEEPSEEK_API_KEY`， Opus/Sonnet/Haiku = `deepseek-v4-pro` / `deepseek-flash` / `deepseek-flash`。
- **MiniMax：** Base URL `https://api.minimax.io/anthropic`，令牌 `YOUR_MINIMAX_API_KEY`， Opus/Sonnet/Haiku = `MiniMax-M3` / `MiniMax-M3` / `MiniMax-M3`。
- **Qwen / Alibaba Model Studio：** 选择与你的计费套餐对应的模板。各套餐的 API 密钥与 Anthropic 兼容 Base URL 互不通用；Token Plan 与 Coding Plan 需要以 `sk-sp-` 开头的专用密钥。现有 **Qwen (Alibaba)** 模板保持原有名称、模型与新加坡按量付费端点（`https://dashscope-intl.aliyuncs.com/apps/anthropic`），可继续使用普通 Model Studio 密钥。Token Plan 与 Coding Plan 为独立模板，不会迁移已有配置。Token Plan 预设将 Opus/Sonnet/Haiku 映射为 `qwen3.8-max` / `qwen3.8-flash` / `qwen3.6-flash`，Fable 可设为 `glm-5.3`；Coding Plan 的模型列表不同，其预设将全部档位映射为 `qwen3.7-plus`。参见 [Alibaba 的 Claude Code 配置说明](https://docs.modelstudio.console.alibabacloud.com/en/model-studio/claude-code)。
- **本地 LM Studio：** Base URL `http://localhost:1234`，令牌 `lmstudio`，模型 = `http://localhost:1234/v1/models` 返回的精确 `id`（启动服务：*Developer → Start Server*）。
- **自建网关：** Base URL `https://your-gateway.example`，令牌 `YOUR_GATEWAY_KEY`，模型 = 你网关的模型别名。

### Codex

同一个切换器也适用于 **OpenAI Codex**。`codex` CLI 和 Codex VS Code 扩展都只读取一个文件 —— `~/.codex/config.toml`（或 `$CODEX_HOME/config.toml`），所以一次切换同时作用于两者。

**Alibaba Token Plan：** Codex 目录包含 **Qwen (Alibaba Token Plan)**：Base URL `https://token-plan.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1`，模型 `qwen3.8-max`，推理强度 `medium`。需使用 Token Plan 专用密钥（`sk-sp-` 开头）；输入密钥时可复用同一主机上 Claude 配置已保存的密钥。模型可换为该套餐中其他支持 Responses 的模型，包括 `glm-5.3`。Coding Plan 未加入 Codex 目录：它只支持 Chat Completions，而当前 Codex 已不支持该接口。参见 [Alibaba 的 Codex 配置说明](https://docs.modelstudio.console.alibabacloud.com/en/model-studio/codex)。

- **每个服务商配置支持多个模型：** 添加第三方 Codex 配置时可多选模型，之后可通过 **编辑 → 可用模型** 修改。可从服务商列表选择，也可输入以逗号分隔的 ID。**默认模型** 决定起始模型；该服务商启用时，保存的所有模型都会出现在 Codex 模型选择器中。现有单模型配置仍可继续使用。终端编辑器的 **可用模型** 同样支持以逗号分隔的 ID。
- **位置：** 同一 Activity Bar 图标下的 **Codex** 视图（安装了 Codex 或已有 Codex 配置时显示），以及第二个状态栏项 `Codex: <名称>` —— 点击打开菜单。**Codex 默认** 会恢复你自己的 `config.toml` 设置。
- **添加：** *OpenAI（内置，`codex login`）* —— 即 Codex 平常的 ChatGPT 登录或 OpenAI API 密钥；*OpenAI API*、*OpenRouter*；本地 *LM Studio*、*Ollama*、*vLLM*；*自定义* 任意其他端点。Codex 只使用 **OpenAI Responses API**（`POST <base_url>/responses`；Chat Completions 支持已移除），端点必须支持它 —— Claude 目录中的 Anthropic 兼容地址不可用。自定义服务商表中填写了 **Codex Base URL** 的行也会出现在这里。
- **切换写入的内容：** `config.toml` 顶层的 `model_provider`、`model` 和 `model_reasoning_effort`，以及一个带标记的区块，每个配置一张 `[model_providers.cps-…]` 表。文件其余部分保持不变；你原来的值记录在区块中，*Codex 默认* 时恢复。首次写入前会保留一份 `config.toml.cps-backup`。手动修改 `model_provider` 即把控制权交还给你。
- **API 密钥默认不写入 `config.toml`：** 密钥保存在 SecretStorage 和仅所有者可读的独立文件 `~/.claude-provider-switcher/codex-keys/<id>.key` 中（在 Windows 上 `0600` 被忽略，文件继承文件夹 ACL）；Codex 通过 `auth = { command = "cat", … }`（Windows 上为 `cmd /c type`）读取。将 `codexKeyStorage` 设为 `config` 则把当前密钥写成 `experimental_bearer_token`。
- **并行运行：** 每个配置还会生成 `~/.codex/<key>.config.toml`，因此在一个终端用 `codex --profile cps-deepseek` 使用该服务商，另一个终端仍用当前服务商。你自己的配置文件不会被改动。
- **与 Claude 一侧功能一致：** 字段编辑器（Base URL、API 密钥、来自 `/v1/models` 的模型、推理强度、HTTP 头、查询参数、徽标、快捷键、回退）、*测试连接*（一个很小的 `POST /responses`）、🟢/🔴 健康检查、*带回退切换* 与 `autoFallbackOnApply`、*切换并重新加载窗口* 与 `switchAction`、快捷键 **`Ctrl+Shift+Alt+1…0`** 与 **`Ctrl+Shift+Alt+]` / `[`** 循环切换（macOS 为 `Cmd+Shift+Alt+…`）、复制与排序、*固定到此工作区*，以及 *导入 / 导出 Codex 服务商*（独立的 `codex-providers.json`，默认不含密钥）。
- **Token 统计** 显示在提示中 —— 今天 / 7 天 / 30 天，按模型 —— 读取自 Codex 自己的会话日志（`~/.codex/sessions/…/rollout-*.jsonl`）。每个日志都记录了所用服务商，因此统计是精确的。
- Codex 在会话开始时读取配置：切换后请开始新的 Codex 会话 —— 在 Codex 扩展中新建一个聊天即可，无需重新加载窗口。
- **已打开的聊天保留原服务商。** Codex 聊天始终使用其开始时的服务商；切换后扩展只会为它更新*模型名*。因此，在切换到例如 MiniMax 后继续一个用 ChatGPT 登录开始的旧聊天，会把 `MiniMax-M3` 发给 OpenAI，并报错 *The 'MiniMax-M3' model is not supported when using Codex with a ChatGPT account*。请为新服务商新建聊天（或切换回去以继续旧聊天）。

### 终端应用（`claude-providers`）

`claude-providers` 是独立的全屏终端应用，通过方向键操作。**VS Code 可选，Claude Code 和 Codex 也无需同时安装。** 应用修改各自的配置文件，并支持添加、编辑、复制、排序、删除服务商，管理密钥和模型，以及测试连接。可选的编辑器集成也能切换 VS Code 的 Claude Code 扩展。

从 [Releases](https://github.com/lobacom/claude-provider-switcher/releases) 下载独立 CLI ZIP（从 1.1.0 开始提供）或使用本仓库源码。Windows 运行 `install.cmd` 或 `./install.ps1`；Linux/macOS 运行 `sh install.sh`。若没有可用的 **Node.js 18+**，安装器会从 nodejs.org 自动下载私有 **Node 24 LTS** 并验证 SHA-256，无需系统安装、npm 依赖或管理员权限。Windows 自动添加用户 PATH；Linux/macOS 启动器位于 `~/.local/bin/claude-providers`。重新运行安装器可更新并保留配置。`-PrivateNode` / `--private-node` 强制私有运行时；`-NoNodeDownload` / `--no-node-download` 禁止下载。也可通过 npm 安装：

```bash
npm install -g github:lobacom/claude-provider-switcher   # 安装 `claude-providers` 命令
claude-providers                                        # 交互式菜单
```

如果已安装扩展，也可以直接运行：`node ~/.vscode/extensions/alekseilobanov.claude-provider-switcher-*/bin/claude-providers.js`。

- **按键：** `↑`/`↓` 移动，`Enter` 切换（终端，或终端 + VS Code —— 在*设置*中选择），`→` 打开服务商操作，`Esc` 返回 / 退出。
- **脚本：** `claude-providers list`、`claude-providers current`、`claude-providers use <名称|#n> [--vscode]`。
- **导入：** 主菜单选择 *从 JSON 导入配置…*，输入或拖入扩展导出的 `claude-providers.json` / `codex-providers.json`，预览并确认。支持可选密钥、Codex 模型列表、请求头和查询参数。保留现有配置，为重复名称生成唯一名称和新 id；导入不激活服务商或创建客户端配置。命令：`claude-providers import <file.json>`，或 `claude-providers claude import <file>` / `claude-providers codex import <file>`。
- **扩展更新：** CLI 为可选功能。更新 VSIX 保留编辑器配置和 SecretStorage，不下载 Node、不安装或运行 CLI；扩展使用 VS Code 自带的运行时。
- **客户端：** 根据 `claude` / `codex` 命令、配置文件或已保存配置独立显示区域。在设置中可选择自动、显示或隐藏，尚未安装客户端时也可提前配置。安装或切换另一客户端不会创建缺失客户端的配置文件。Codex 命令：`claude-providers codex list | current | use <名称|#n> | default`。
- **独立存储：** 没有编辑器设置时使用 `~/.claude-provider-switcher/profiles.json`，菜单设置位于相邻的 `cli.json`。`--standalone` 强制独立模式；`--config <路径>` / `CLAUDE_PROVIDERS_CONFIG` 指定独立配置文件。已有独立配置会保持选中。
- **编辑器集成：** 尚无独立配置时自动查找已有的 VS Code、Insiders、VSCodium、Cursor、Windsurf 用户 `settings.json`，优先使用包含 Claude 或 Codex 配置的文件。`--settings <路径>` / `CLAUDE_PROVIDERS_VSCODE_SETTINGS` 显式选择编辑器配置。两种模式的列表不自动合并。注释和格式保留，独立模式隐藏编辑器操作且不创建编辑器设置。Codex 在两种模式下均使用同一个 `config.toml`。
- **API 密钥：** VS Code 将密钥保存在加密的 SecretStorage 中，其他程序无法读取。开启 **`shareKeysWithTerminal`** 后，扩展会把密钥同步到 `~/.claude-provider-switcher/keys.json`（仅所有者可读），并读取在终端中输入的密钥。未开启时，首次切换到某服务商时应用会询问密钥（或复用已应用环境变量中的密钥）。

### 设置项

| 设置 | 默认 | 说明 |
| --- | --- | --- |
| `claudeProviderSwitcher.profiles` | `[]` | 服务商配置 `{ name, color?, hotkey?, env }`，通过侧边栏管理。 |
| `claudeProviderSwitcher.customProviders` | `[]` | 添加到 **Add provider** 菜单的自定义服务商 `{ name, baseUrl?, codexBaseUrl?, local?, icon?, opusModel?, sonnetModel?, haikuModel? }`，用于添加内置列表中没有的服务商；可在设置界面以表格形式编辑。 |
| `claudeProviderSwitcher.language` | `auto` | 扩展自身界面（菜单、通知、侧边栏、状态栏、自定义服务商表格）的语言：`auto` / `en` / `ru` / `zh`。`auto` 跟随 VS Code，回退到英语。实时切换。 |
| `claudeProviderSwitcher.showStatusBarItem` | `true` | 在状态栏显示当前服务商指示器。 |
| `claudeProviderSwitcher.showUsageStats` | `true` | 在悬浮提示中显示每个服务商的使用统计（切换次数 + 活跃时长）。 |
| `claudeProviderSwitcher.showTokenStats` | `true` | 在悬浮提示中显示每个服务商的 token 用量（今天 / 最近 7 天 / 最近 30 天），读取自 Claude Code 的会话记录。关闭后将完全停止读取会话记录。 |
| `claudeProviderSwitcher.switchAction` | `switch` | 每次切换（侧边栏点击、快捷键、循环、菜单）时执行的操作：`switch` —— 切换后提醒重启会话；`switchAndReload` —— 切换后立即重新加载窗口，使新会话使用新服务商。 |
| `claudeProviderSwitcher.writeClaudeSettings` | `false` | 同时将活动服务商写入 Claude Code **CLI** 配置 `~/.claude/settings.json`（`env` 键），让普通终端中的 `claude` 使用同一服务商。仅修改本扩展管理的键，文件其余内容保持不变。活动 API 密钥会以明文写入该文件。 |
| `claudeProviderSwitcher.shareKeysWithTerminal` | `false` | 通过 `~/.claude-provider-switcher/keys.json`（仅所有者可读，明文）与终端应用 `claude-providers` 双向共享 API 密钥。 |
| `claudeProviderSwitcher.codexProfiles` | `[]` | Codex 服务商配置 `{ name, color?, hotkey?, fallbackId?, codex: { base_url?, model?, reasoning_effort?, http_headers?, query_params? } }`。通过 Codex 视图管理。 |
| `claudeProviderSwitcher.showCodexStatusBarItem` | `true` | 在状态栏显示当前 Codex 服务商（有 Codex 配置时）。 |
| `claudeProviderSwitcher.codexKeyStorage` | `file` | Codex API 密钥的存放方式：`file` —— 仅所有者可读的密钥文件，经 `auth = { command }` 读取，`config.toml` 中不含密钥；`config` —— 当前密钥以 `experimental_bearer_token` 明文写入 `config.toml`。 |
| `claudeProviderSwitcher.showRestartHint` | `true` | 切换后高亮状态栏项并提醒 Claude Code 会话需要重启（新建对话 / 重新加载窗口）才能生效。重载窗口后清除。 |
| `claudeProviderSwitcher.applyPinnedOnOpen` | `true` | 工作区有绑定的服务商时，打开即自动切换到它。 |
| `claudeProviderSwitcher.autoFallbackOnApply` | `false` | 每次切换前先探测目标，不可达则自动切到其回退服务商；关闭时可用 *Switch with fallback* 按需回退。 |
| `claudeProviderSwitcher.healthCheck` | `manual` | 🟢/🔴 指示器的刷新方式：`manual`（❤ 按钮 / 命令）或 `periodic`（定时）。零 token（`GET /v1/models`）。 |
| `claudeProviderSwitcher.healthCheckIntervalMinutes` | `5` | `healthCheck` 为 `periodic` 时的刷新间隔（分钟）。 |

### 说明

- **切换后请开始新会话。** Claude Code 在会话启动时读取 `claudeCode.environmentVariables`，而非实时刷新 —— 因此切换后请**新建对话**。*恢复的*对话（以及会恢复对话的窗口重载）会沿用其已保存 transcript 中的 模型与设置，所以仅重载窗口可能无法应用模型变更。可将 `claudeProviderSwitcher.switchAction` 设为 `switchAndReload`，或使用 *切换服务商并重新加载窗口* 命令来自动重载 —— 但可靠地应用服务商/模型变更的方式 是新建对话。
- **已运行的会话保持原服务商。** 切换只影响之后启动的会话 —— 正因如此，你可以在并行的 Claude Code 标签页中使用不同的服务商，同一个 VS Code 窗口内或跨窗口均可（此时请保持 `switchAction` 为 `switch`）。
- 第三方端点优先用 **`ANTHROPIC_AUTH_TOKEN`** 而非 `ANTHROPIC_API_KEY`（Bearer 头）。
- **本地服务**（Ollama、LM Studio、llama.cpp、vLLM）：预设会填好 Base URL 和一个占位令牌 —— 请把**模型** 设为你已加载模型的 id。对于 **llama.cpp**，启动 `llama-server` 时要加 **`--jinja`**，否则工具调用无法 工作，Claude Code 会不再像智能体一样运行。
- 推理类模型在 `max_tokens` 过小时可能返回空的最终消息（token 都用于推理）—— 这是服务商行为，与本扩展无关。

---

## Privacy / Конфиденциальность / 隐私

This extension stores nothing remotely and bundles no credentials. It reads `claudeProviderSwitcher.profiles`, keeps API keys in VS Code **SecretStorage** (not `settings.json`), writes `claudeCode.environmentVariables` (including the active provider's key, which Claude Code reads there), and manages its own entries in your `keybindings.json`. *Test connection* sends one request to the endpoint you configured — nowhere else. · Расширение ничего не хранит удалённо и не содержит ключей. Оно читает `claudeProviderSwitcher.profiles`, хранит API-ключи в **SecretStorage** VS Code (а не в `settings.json`), пишет `claudeCode.environmentVariables` (включая ключ активного провайдера, откуда его читает Claude Code) и ведёт свои записи в `keybindings.json`. *Проверка соединения* отправляет один запрос только на указанный тобой эндпоинт. · 本扩展不在远端存储任何内容，也不附带凭据。它读取 `claudeProviderSwitcher.profiles`，将 API 密钥保存在 VS Code **SecretStorage**（而非 `settings.json`）， 写入 `claudeCode.environmentVariables`（含当前服务商的密钥，Claude Code 在此读取），并维护 `keybindings.json` 中属于自己的条目。*测试连接* 仅向你配置的端点发送一个请求。

## Trademarks / Товарные знаки / 商标

Provider names and logos (DeepSeek, MiniMax, Qwen, Z.ai, Vercel, Poe, …) are trademarks of their respective owners and are used here **for identification only**. This extension is **independent and not affiliated with, endorsed by, or sponsored by** any of these providers. · Названия и логотипы провайдеров (DeepSeek, MiniMax, Qwen, Z.ai, Vercel, Poe и др.) — товарные знаки их владельцев и используются **только для идентификации**. Расширение **независимо и не аффилировано** ни с одним из провайдеров, не одобрено и не спонсируется ими. · 各服务商名称与标志（DeepSeek、MiniMax、Qwen、Z.ai、Vercel、Poe 等）为其各自所有者的商标，此处**仅用于 标识**。本扩展**独立运作，与上述任何服务商无隶属、背书或赞助关系**。

## License

MIT

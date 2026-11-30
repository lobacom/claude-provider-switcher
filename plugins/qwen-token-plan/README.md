# Qwen Token Plan panel for Codex

A local MCP App that adds a **Qwen Token Plan** tab beside a Codex chat. It reads
the active provider from `~/.codex/config.toml` and requests the current quota
only when that provider uses the Alibaba Token Plan endpoint. The tab updates
every 90 seconds while open and also has a manual refresh button.

The usage source is Alibaba's official Bailian CLI:

```text
bl usage token-plan --console-region ap-southeast-1 --console-site international --output json --quiet
```

The CLI needs an Alibaba **console login** for this command. A Token Plan API
key alone does not authorize quota reads. Complete `bl auth login --console
--console-site international` in your browser. The plugin never reads the API
key from the switcher or sends credentials to the MCP App UI.

## Build and install locally

Run `npm install` and `npm run build` in this directory. Register this repo's
local marketplace with `codex plugin marketplace add <repo-root>`, then install
`qwen-token-plan-panel@claude-provider-switcher-local` in Codex. Restart the
desktop app if the newly installed plugin is not listed, then **start a new
Codex chat**. Existing chats retain their original plugin set. In the new
chat, click the square **+** button at the top right (next to the view options)
and select **Qwen Token Plan** to open its content tab. The project options
popover (sliders icon) is a different menu and does not list this tab.

The panel opens manually. Codex does not expose a provider-switch event that
would automatically open or close a conversation tab. Once the tab is open,
its content follows the provider in `config.toml` on each refresh.

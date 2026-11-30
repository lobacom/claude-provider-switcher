// Model pickers for the terminal app — the CLI counterpart of src/codexModels.js.
// The endpoint's list (GET /v1/models) is fetched behind a busy spinner and
// merged with the profile's saved models, so saved ids stay usable when
// discovery fails. The default model is picked with a single-select menu, the
// available-models list with a checkbox multi-select.

const tui = require('./tui');
const { t } = require('./strings');
const codex = require('../src/agents/codex');
const { probeModelsList } = require('../src/http');

const { style } = tui;

function reasonOf(r) {
  return !r.reachable ? t('reason_unreachable')
    : r.auth ? t('reason_auth')
      : r.serverError ? t('reason_serverError') : t('reason_noList');
}

// Saved models plus whatever the endpoint serves; `failed` carries the probe
// result when the list could not be fetched.
async function availableModels(p, token) {
  const url = codex.baseUrl(p);
  let remote = [];
  let failed = null;
  if (url) {
    const r = await tui.busy(p.name, t('fetchingModels', { name: p.name }), probeModelsList(url, token, codex.requestExtra(p)));
    if (r.ok) remote = r.models;
    else failed = r;
  }
  return { models: [...new Set([...codex.modelIds(p), ...remote])], failed };
}

// Pick a model from the endpoint's list, or type it. '' = Codex's default;
// null = cancelled.
async function pickCodexModel(p, token) {
  const cur = (p.codex && p.codex.model) || '';
  const title = `${p.name} — ${t('act_model')}`;
  const manual = async (header) => {
    const v = await tui.prompt({
      title,
      header,
      label: t('codexModelPrompt', { name: p.name }),
      value: cur,
      footer: t('footer_input'),
    });
    return v === null ? null : v.trim();
  };
  if (!codex.baseUrl(p)) return manual();
  const { models, failed } = await availableModels(p, token);
  if (!models.length) return manual([style.yellow(t('couldntListModels', { reason: reasonOf(failed) }))]);
  const items = [
    { label: t('enterManually'), value: { manual: true } },
    { label: t('codexNoModel'), value: { v: '' } },
    { separator: true, label: t('modelsCount', { n: models.length }) },
    ...models.map((id) => ({ label: id, hint: id === cur ? t('current') : '', value: { v: id } })),
  ];
  const idx = cur ? items.findIndex((x) => x.value && x.value.v === cur) : -1;
  const res = await tui.select({ title, items, index: idx >= 0 ? idx : 0, footer: t('footer_menu') });
  if (!res) return null;
  return res.item.value.manual ? manual() : res.item.value.v;
}

// Repeated multi-select allows mixing discovered and manually entered model ids.
// Cancelling leaves the profile unchanged; an empty selection clears the list.
async function pickCodexModels(p, token) {
  let selected = codex.modelIds(p);
  let { models, failed } = await availableModels(p, token);
  const warning = () => [style.yellow(t('couldntListModels', { reason: reasonOf(failed) }))];
  for (;;) {
    if (models.length) {
      const picks = await tui.multiSelect({
        title: `${p.name} — ${t('field_codexModels')}`,
        header: failed ? warning() : [],
        items: [
          ...models.map((id) => ({ label: id, value: id, checked: selected.includes(id) })),
          { label: t('enterManually'), value: { manual: true } },
        ],
        footer: t('footer_multi'),
      });
      if (picks === null) return null;
      selected = picks.filter((x) => !x.value.manual).map((x) => x.value);
      if (!picks.some((x) => x.value.manual)) return selected;
    }
    const value = await tui.prompt({
      title: p.name,
      header: failed && !models.length ? warning() : [],
      label: t('codexModelsPrompt', { name: p.name }),
      value: selected.join(', '),
      footer: t('footer_input'),
    });
    if (value === null) return null;
    selected = [...new Set(value.split(/[,;\n]+/).map((id) => id.trim()).filter(Boolean))];
    if (!models.length) return selected;
    models = [...new Set([...models, ...selected])];
  }
}

module.exports = { pickCodexModel, pickCodexModels };

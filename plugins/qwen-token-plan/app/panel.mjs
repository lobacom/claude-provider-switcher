import { App, applyDocumentTheme, applyHostStyleVariables } from '@modelcontextprotocol/ext-apps';

const app = new App({ name: 'Qwen Token Plan', version: '0.1.2' });
const content = document.getElementById('content');
const model = document.getElementById('model');
const updated = document.getElementById('updated');
const refreshButton = document.getElementById('refresh');
let busy = false;

function paragraph(text) {
  const p = document.createElement('p');
  p.className = 'message muted';
  p.textContent = text;
  content.append(p);
}

function titleFor(period) {
  const names = { Hour: 'час', Day: 'день', Week: 'неделя', Month: 'месяц' };
  const [count, unit] = period.split(' ');
  return count === '1' && names[unit] ? names[unit] : `${count} ${unit}`;
}

function render(data) {
  content.replaceChildren();
  model.textContent = data?.model ? `Модель: ${data.model}` : '';
  updated.textContent = data?.updatedAt ? `Проверено: ${new Date(data.updatedAt).toLocaleString('ru-RU')}` : '';
  if (data?.state === 'inactive') {
    paragraph('Выберите Qwen Token Plan в Codex, чтобы увидеть квоту.');
    return;
  }
  if (data?.state === 'error') {
    paragraph(data.message || 'Не удалось получить квоту.');
    return;
  }
  if (data?.state === 'no_data') {
    paragraph('Alibaba пока не вернула данные о квоте. Проверьте подписку в Model Studio.');
    return;
  }
  for (const window of data?.windows || []) {
    const section = document.createElement('section');
    section.className = 'window';
    const row = document.createElement('div');
    row.className = 'row';
    const label = document.createElement('span');
    label.textContent = `Лимит: ${titleFor(window.period)}`;
    const value = document.createElement('span');
    value.className = 'value';
    value.textContent = `Осталось ${window.remainingPercent.toLocaleString('ru-RU', { maximumFractionDigits: 1 })}%`;
    row.append(label, value);
    const bar = document.createElement('div');
    bar.className = 'bar';
    const fill = document.createElement('div');
    fill.className = 'fill';
    fill.style.width = `${window.remainingPercent}%`;
    bar.append(fill);
    section.append(row, bar);
    if (window.resetAt) {
      const reset = document.createElement('div');
      reset.className = 'reset muted';
      reset.textContent = `Сброс: ${new Date(window.resetAt).toLocaleString('ru-RU')}`;
      section.append(reset);
    }
    content.append(section);
  }
}

async function refresh() {
  if (busy) return;
  busy = true;
  refreshButton.disabled = true;
  try {
    const result = await app.callServerTool({ name: 'qwen_token_plan.status', arguments: {} });
    const data = result.structuredContent || JSON.parse(result.content.find((x) => x.type === 'text')?.text || '{}');
    render(data);
  } catch {
    render({ state: 'error', message: 'Не удалось обновить панель Qwen.' });
  } finally {
    busy = false;
    refreshButton.disabled = false;
  }
}

app.ontoolresult = (result) => {
  if (result.structuredContent) render(result.structuredContent);
};
app.addEventListener('hostcontextchanged', (context) => {
  if (context?.theme) applyDocumentTheme(context.theme);
  if (context?.styles?.variables) applyHostStyleVariables(context.styles.variables);
});
refreshButton.addEventListener('click', refresh);
app.connect().then(() => {
  const context = app.getHostContext();
  if (context?.theme) applyDocumentTheme(context.theme);
  if (context?.styles?.variables) applyHostStyleVariables(context.styles.variables);
  setInterval(refresh, 90_000);
}).catch(() => {
  render({ state: 'error', message: 'Не удалось подключить панель к Codex.' });
});

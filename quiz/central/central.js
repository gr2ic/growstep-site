// Central do administrador. A tela só mostra: quem confere a permissão é o banco, em cada pedido.
// Todo texto vindo do servidor entra por textContent, nunca como HTML.
import { url, key } from './config.js';

const $ = (id) => document.getElementById(id);
const KEEP = 'quiz.central';
// A entrada vale só para esta aba: ao fechar, é preciso entrar de novo.
let session = JSON.parse(sessionStorage.getItem(KEEP) ?? 'null');
let players = 0;

class Failure extends Error {}

async function send(path, body, token) {
  let answer;
  try {
    answer = await fetch(`${url}/${path}`, {
      method: 'POST',
      headers: { apikey: key, 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Failure('Sem conexão com o servidor. Tente de novo.');
  }
  const data = await answer.json().catch(() => null);
  if (answer.ok) return data;
  const code = data?.error_code ?? data?.message;
  if (code === 'invalid_credentials') throw new Failure('E-mail ou senha não conferem.');
  if (code === 'sem_permissao') { leave(); throw new Failure('Esta conta não é a do administrador.'); }
  if (answer.status === 401 || code === 'refresh_token_not_found') { leave(); throw new Failure('Sua entrada venceu. Entre de novo.'); }
  if (answer.status === 429) throw new Failure('Muitas tentativas. Espere alguns minutos.');
  throw new Failure('Não deu certo agora. Tente de novo em instantes.');
}

function keep(s) {
  session = { token: s.access_token, renew: s.refresh_token, ends: Date.now() + (s.expires_in - 60) * 1000 };
  sessionStorage.setItem(KEEP, JSON.stringify(session));
}
function leave() {
  session = null;
  sessionStorage.removeItem(KEEP);
  $('new-link').hidden = true;
  $('link').value = $('invite').value = '';
  for (const id of ['reviewers', 'players', 'reports', 'summary', 'meetings', 'next-meetings']) $(id).replaceChildren();
  $('panel').hidden = true;
  $('login').hidden = false;
}

let renewing = null;
async function call(fn, args = {}) {
  if (Date.now() > session.ends) {
    renewing ??= send('auth/v1/token?grant_type=refresh_token', { refresh_token: session.renew }).then(keep).finally(() => { renewing = null; });
    await renewing;
  }
  return send(`rest/v1/rpc/${fn}`, args, session.token);
}

let hide;
function say(text) {
  $('message').textContent = text;
  $('message').hidden = false;
  clearTimeout(hide);
  hide = setTimeout(() => { $('message').hidden = true; }, 6000);
}
/// Executa com o botão travado, para um toque duplo não repetir a ação.
async function run(button, action) {
  $('message').hidden = true;
  if (button) button.disabled = true;
  try { await action(); } catch (e) {
    if (!(e instanceof Failure)) console.error(e);
    say(e instanceof Failure ? e.message : 'Não deu certo agora. Tente de novo.');
  }
  if (button) button.disabled = false;
}

const day = (t) => t && new Date(t).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
function el(tag, text, className) {
  const e = document.createElement(tag);
  if (text != null) e.textContent = text;
  if (className) e.className = className;
  return e;
}
function button(label, action, className) {
  const b = el('button', label, className);
  b.type = 'button';
  b.onclick = () => run(b, action);
  return b;
}
function item(title, lines, buttons = []) {
  const li = el('li');
  li.append(el('strong', title), ...lines.filter(Boolean).map((l) => el('span', l)));
  if (buttons.length) {
    const box = el('div', null, 'actions');
    box.append(...buttons);
    li.append(box);
  }
  return li;
}
const fill = (id, items, empty) => $(id).replaceChildren(...(items.length ? items : [el('li', empty)]));

const numbers = (id, rows) => $(id).replaceChildren(...rows.map(([label, n]) => {
  const d = el('div');
  d.append(el('dt', label), el('dd', n));
  return d;
}));

async function showSummary() {
  const s = await call('quiz_admin_summary');
  numbers('summary', [
    ['Jogadores', s.players], ['Novos em 7 dias', s.new_7_days], ['Ativos em 7 dias', s.active_7_days], ['Erros a revisar', s.open_reports],
  ]);
}

/// Quantas pessoas podem estar jogando perto do mesmo horário, na pior hipótese.
const HOUR = 36e5;
async function showMeetings() {
  const m = await call('quiz_admin_meetings');
  numbers('meetings', [
    ['Feitas em 30 dias', m.held_30], ['Participantes em 30 dias', m.people_30], ['Maior reunião', m.biggest], ['Quem organiza', m.organizers],
    ['Abertas agora', m.open_now], ['Pessoas em salas agora', `${m.live_people} de ${m.live_limit}`],
  ]);
  const next = m.next.map((x) => ({ at: new Date(x.starts_at).getTime(), ...x }));
  fill('next-meetings', next.map((x) => {
    const together = next.filter((y) => Math.abs(y.at - x.at) < HOUR).reduce((sum, y) => sum + y.size, 0);
    return item(day(x.starts_at), [`Até ${x.size} pessoas`,
      together > m.live_limit && `Atenção: perto desse horário há reserva para até ${together} pessoas, e o limite é ${m.live_limit}.`]);
  }), 'Nenhuma reunião com data marcada.');
}

function showLink(name, code) {
  $('new-link-title').textContent = `Link de ${name}`;
  $('link').value = new URL(`../avaliador/#${code}`, location.href).href;
  $('invite').value = `Oi, ${name}! Quero te convidar para avaliar o GrowStep Quiz antes do lançamento.

Este link é só seu e vale em um aparelho, então abra no celular que você vai usar:
${$('link').value}

Jogue à vontade. Se achar alguma pergunta errada, use o botão de reportar erro. Depois me conte o que gostou e o que mudaria. Obrigado!`;
  $('new-link').hidden = false;
  $('new-link').scrollIntoView({ block: 'center' });
}

async function showReviewers() {
  const list = await call('quiz_admin_reviewers');
  const change = async (r, action) => {
    const { code } = await call('quiz_admin_change_reviewer', { reviewer: r.id, action });
    if (code) showLink(r.name, code);
    await showReviewers();
  };
  fill('reviewers', list.map((r) => {
    const li = item(r.name, [
      r.revoked_at ? `Cancelado em ${day(r.revoked_at)}` : r.in_use ? `Em uso. Último acesso: ${day(r.last_seen)}` : r.first_open ? 'Aparelho liberado. Esperando abrir de novo' : 'Ainda não abriu',
      `Criado em ${day(r.created_at)}`,
    ], [
      ...(r.in_use && !r.revoked_at ? [button('Liberar outro aparelho', async () => {
        if (!confirm(`O próximo aparelho que abrir o link de ${r.name} ficará com o acesso, e o atual perde. Liberar?`)) return;
        await change(r, 'liberar_aparelho');
        say('Pronto. O mesmo link já pode ser aberto no aparelho novo.');
      })] : []),
      button('Gerar outro link', async () => {
        if (!r.revoked_at && !confirm(`O link atual de ${r.name} deixará de funcionar. Gerar outro?`)) return;
        await change(r, 'novo_link');
      }),
      ...(r.revoked_at ? [] : [button('Cancelar acesso', async () => {
        if (!confirm(`${r.name} perderá o acesso completo. Cancelar?`)) return;
        await change(r, 'cancelar');
        say(`Acesso de ${r.name} cancelado.`);
      }, 'danger')]),
    ]);
    if (r.revoked_at) li.className = 'ended';
    return li;
  }), 'Nenhum avaliador ainda. Crie o primeiro link acima.');
}

async function showReports() {
  const list = await call('quiz_admin_reports');
  fill('reports', list.map((r) => item(r.question, [
    `Resposta no jogo: ${r.answer}`,
    `${r.reason}. ${r.times === 1 ? '1 aviso' : `${r.times} avisos`}, o último em ${day(r.last_at)}`,
    r.given && `Responderam: ${r.given.join(', ')}`,
  ], [button('Marcar como resolvida', async () => {
    await call('quiz_admin_solve_report', { question: r.question, reason: r.reason });
    await Promise.all([showReports(), showSummary()]);
  })])), 'Nenhuma pergunta com erro para revisar.');
}

const roles = { admin: 'Administrador', cadastro: 'Cadastro, tudo liberado', teste: 'Em teste', gratis: 'Grátis', assinante_quiz: 'Assinante do Quiz', assinante_total: 'Assinante do Acesso total', assinante_reunioes: 'Assinante do Só Reuniões', assinante_completo: 'Assinante do Completo' };
async function showPlayers(more = false) {
  const skip = more ? players : 0;
  const list = await call('quiz_admin_players', { search: $('search').value.trim(), skip });
  const items = list.map((p) => item(p.name, [p.email, `${roles[p.role] ?? p.role}${p.xp == null ? '' : `, ${p.xp} XP`}`, `Último acesso: ${day(p.last_seen)}`]));
  if (more) $('players').append(...items);
  else fill('players', items, $('search').value ? 'Ninguém com esse nome ou e-mail.' : 'Nenhum jogador cadastrado ainda.');
  players = skip + list.length;
  $('more').hidden = list.length < 50;
}

async function open() {
  await showSummary();
  $('login').hidden = true;
  $('panel').hidden = false;
  await Promise.all([showMeetings(), showReviewers(), showReports(), showPlayers()]);
}

const onSubmit = (id, action) => $(id).addEventListener('submit', (e) => {
  e.preventDefault();
  run(e.submitter ?? e.target.querySelector('button'), action);
});
onSubmit('login-form', async () => {
  const body = { email: $('email').value.trim(), password: $('password').value };
  keep(await send('auth/v1/token?grant_type=password', body));
  $('password').value = '';
  await open();
});
onSubmit('add-form', async () => {
  const { name, code } = await call('quiz_admin_add_reviewer', { reviewer_name: $('reviewer-name').value });
  $('reviewer-name').value = '';
  showLink(name, code);
  await showReviewers();
});
onSubmit('search-form', () => showPlayers());
$('more').onclick = () => run($('more'), () => showPlayers(true));
const copyFrom = (id, button, done) => { $(button).onclick = () => run($(button), async () => {
  $(id).select();
  // O jeito antigo cobre navegadores que negam a área de transferência.
  const copied = await navigator.clipboard.writeText($(id).value).then(() => true, () => document.execCommand('copy'));
  say(copied ? done : 'O texto está selecionado. Copie com Ctrl + C.');
}); };
copyFrom('link', 'copy', 'Link copiado.');
copyFrom('invite', 'copy-invite', 'Mensagem copiada.');
$('logout').onclick = () => run($('logout'), async () => {
  const token = session.token;
  leave();
  await send('auth/v1/logout?scope=local', {}, token).catch(() => {});
});

if (session) run(null, open).then(() => { if ($('panel').hidden) $('login').hidden = false; });
else $('login').hidden = false;

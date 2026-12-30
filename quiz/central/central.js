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
  $('link').value = $('invite').value = $('typed').value = '';
  for (const id of ['reviewers', 'players', 'reports', 'summary', 'meetings', 'next-meetings', 'use', 'days', 'areas', 'themes', 'top', 'funnel']) $(id).replaceChildren();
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

// Painel de uso ---------------------------------------------------------------------------------------------------

const areaNames = { inicio: 'Início e menus', desafio: 'Desafio do dia', relampago: 'Relâmpago', meu_quiz: 'Meu quiz', grupo: 'Jogo em grupo', cruzadas: 'Palavras cruzadas', caca_palavras: 'Caça-palavras', sala: 'Sala ao vivo', reunioes: 'Reuniões' };
const themeNames = { brasil: 'Brasil', geografia: 'Geografia', historia: 'História', ciencias: 'Ciências', animais: 'Animais', esportes: 'Esportes', cultura: 'Cultura', mundo: 'Mundo', tecnologia: 'Tecnologia', curiosidades: 'Curiosidades', calculo: 'Cálculo' };
const count = (n, one, many) => `${Number(n).toLocaleString('pt-BR')} ${n === 1 ? one : many}`;
const games = (n) => count(n, 'partida', 'partidas');
function time(seconds) {
  const min = Math.round(seconds / 60);
  if (seconds && !min) return 'menos de 1 min';
  if (min < 60) return `${min} min`;
  return `${Math.floor(min / 60).toLocaleString('pt-BR')}h${String(min % 60).padStart(2, '0')}`;
}
const shortDay = (d) => d.split('-').reverse().slice(0, 2).join('/');

/// Lista com barra: o texto diz tudo, a barra só ajuda a comparar.
const bars = (id, rows, empty) => fill(id, barItems(rows), empty);
function barItems(rows) {
  const top = Math.max(1, ...rows.map((r) => r.value));
  return rows.map((r) => {
    const li = el('li'), line = el('div', null, 'line'), track = el('div', null, 'track'), bar = el('div');
    line.append(el('strong', r.label), el('span', r.main));
    bar.style.width = `${(100 * r.value) / top}%`;
    track.append(bar);
    li.append(line, track);
    if (r.more) li.append(el('small', r.more));
    return li;
  });
}

function change(now, before, days) {
  if (!before) return `sem uso nos ${days} dias antes`;
  const p = Math.round((100 * (now - before)) / before);
  return p === 0 ? `igual aos ${days} dias antes` : `${p > 0 ? '+' : '−'}${Math.abs(p)}% que nos ${days} dias antes`;
}

/// Colunas por dia, com os números ao tocar e em tabela. [people] só existe no painel geral.
function drawDays(box, list) {
  const NS = 'http://www.w3.org/2000/svg', H = 180, W = 720, base = H - 24, gap = list.length > 40 ? 1 : 3;
  const make = (tag, attrs, text) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (text != null) e.textContent = text;
    return e;
  };
  const max = Math.max(60, ...list.map((d) => d.seconds)), step = W / list.length;
  const best = list.reduce((a, b) => (b.seconds > a.seconds ? b : a));
  const svg = make('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': best.seconds ? `Tempo de uso por dia. O maior foi ${time(best.seconds)}, em ${shortDay(best.day)}.` : 'Ainda sem uso no período.' });
  svg.append(make('line', { x1: 0, x2: W, y1: base + 0.5, y2: base + 0.5, class: 'axis' }));
  const tip = el('p', null, 'tip');
  const tell = (d) => { tip.textContent = d ? `${shortDay(d.day)}: ${time(d.seconds)}, ${games(d.games)}${d.people == null ? '' : `, ${count(d.people, 'pessoa', 'pessoas')} com conta ou convite`}` : 'Passe o dedo ou o mouse em um dia para ver os números.'; };
  const every = Math.ceil(list.length / 7);
  list.forEach((d, i) => {
    const h = d.seconds ? Math.max(3, (d.seconds / max) * (base - 24)) : 0;
    const bar = make('rect', { x: i * step + gap / 2, y: base - h, width: Math.min(step - gap, 44), height: h, rx: Math.min(4, step / 4), class: 'bar' });
    const area = make('rect', { x: i * step, y: 0, width: step, height: base, class: 'hit' });
    for (const type of ['pointerenter', 'pointerdown']) area.addEventListener(type, () => { svg.querySelector('.on')?.classList.remove('on'); bar.classList.add('on'); tell(d); });
    svg.append(bar, area);
    if (i % every === 0) svg.append(make('text', { x: i * step + gap / 2, y: H - 6 }, shortDay(d.day)));
    if (d === best && d.seconds) {
      const right = i > list.length * 0.7;
      svg.append(make('text', { x: right ? (i + 1) * step : i * step, y: base - h - 6, class: 'peak', 'text-anchor': right ? 'end' : 'start' }, time(d.seconds)));
    }
  });
  tell(null);
  const row = (tag, cells) => { const tr = el('tr'); tr.append(...cells.map((c) => el(tag, c))); return tr; };
  const table = el('table'), scroll = el('div', null, 'scroll'), more = el('details'), all = list[0].people != null;
  table.append(row('th', ['Dia', 'Tempo', 'Partidas', ...(all ? ['Pessoas'] : [])]), ...[...list].reverse().map((d) => row('td', [shortDay(d.day), time(d.seconds), d.games, ...(all ? [d.people] : [])])));
  scroll.append(table);
  more.append(el('summary', 'Ver em tabela'), scroll);
  box.replaceChildren(svg, tip, more);
}

const themeRows = (list) => list.map((t) => ({ label: themeNames[t.item] ?? t.item, main: count(t.answers, 'resposta', 'respostas'), value: t.answers, more: `${Math.round((100 * t.hits) / t.answers)}% de acerto` }));

/// Abre, embaixo do nome, o uso daquele avaliador no período escolhido no alto da página.
async function showPerson(li, r) {
  const open = li.querySelector('.usage');
  if (open) return open.remove();
  const u = await call('quiz_admin_reviewer_use', { reviewer: r.id, days: period });
  li.querySelector('.usage')?.remove();
  const box = el('div', null, 'usage'), days = el('div', null, 'days'), grid = el('div', null, 'grid');
  const sum = u.by_day.reduce((s, d) => s + d.seconds, 0), used = u.by_day.filter((d) => d.seconds || d.games).length;
  const played = u.by_day.reduce((s, d) => s + d.games, 0);
  box.append(el('h4', `Uso de ${r.name} em ${u.days} dias`));
  if (used) {
    box.append(el('p', `${time(sum)}, ${games(played)}, jogou em ${count(used, 'dia', 'dias')}.`), days, grid);
    drawDays(days, u.by_day);
    for (const [title, rows] of [
      ['Onde passou o tempo', u.areas.map((a) => ({ label: areaNames[a.item] ?? a.item, main: time(a.seconds), value: a.seconds, more: a.item === 'inicio' ? null : games(a.games) }))],
      ['Temas respondidos', themeRows(u.themes)],
    ]) {
      const part = el('div'), list = el('ol', null, 'bars');
      list.append(...(rows.length ? barItems(rows) : [el('li', 'Nada ainda.')]));
      part.append(el('h4', title), list);
      grid.append(part);
    }
  } else box.append(el('p', 'Sem uso medido neste período.'));
  li.append(box);
}

let period = 30;
async function showUse(days = period) {
  period = days;
  for (const b of document.querySelectorAll('[data-days]')) b.setAttribute('aria-pressed', String(Number(b.dataset.days) === days));
  const d = await call('quiz_admin_dashboard', { days });
  if (days !== period) return; // Já escolheram outro período.
  const { now, before } = d;
  $('use-note').textContent = d.measured_since
    ? `Medido desde ${d.measured_since.split('-').reverse().join('/')}. O seu próprio uso não entra. *Só dá para contar pessoas com conta ou convite.`
    : 'A medição começou agora: os números aparecem conforme as pessoas jogam. O seu próprio uso não entra.';
  $('use').replaceChildren(...[
    ['Tempo de uso', time(now.seconds), change(now.seconds, before.seconds, days)],
    ['Partidas começadas', now.games.toLocaleString('pt-BR'), change(now.games, before.games, days)],
    ['Pessoas que jogaram*', now.people, change(now.people, before.people, days)],
    ['Tempo por partida', now.games ? time((now.seconds - (d.areas.find((a) => a.item === 'inicio')?.seconds ?? 0)) / now.games) : 'sem dados', 'sem contar os menus'],
    ['Acertos', now.answers ? `${Math.round((100 * now.hits) / now.answers)}%` : 'sem dados', count(now.answers, 'resposta', 'respostas')],
    ['Cadastros novos', d.signups, `em ${days} dias`],
  ].map(([label, value, more]) => {
    const box = el('div');
    box.append(el('dt', label), el('dd', value), el('dd', more, 'more'));
    return box;
  }));
  $('chart-title').textContent = `Tempo de uso por dia, últimos ${days} dias`;
  drawDays($('days'), d.by_day);
  const played = d.areas.filter((a) => a.item !== 'inicio');
  bars('areas', played.map((a) => ({ label: areaNames[a.item] ?? a.item, main: games(a.games), value: a.games, more: `${time(a.seconds)} no total` })), 'Ninguém jogou neste período.');
  bars('themes', themeRows(d.themes), 'Nenhuma pergunta respondida neste período.');
  bars('top', d.top.map((p) => ({ label: p.name, main: time(p.seconds), value: p.seconds, more: `${p.reviewer ? 'Avaliador, ' : ''}${games(p.games)} em ${count(p.days, 'dia', 'dias')}` })), 'Ninguém com conta ou convite jogou neste período.');
  const r = d.reviewers;
  bars('funnel', r.invited ? [['Convidados', r.invited], ['Usaram o convite', r.opened], ['Criaram conta', r.registered], ['Ativos nos últimos 7 dias', r.active_7]].map(([label, value]) => ({ label, main: String(value), value })) : [], 'Nenhum convite criado ainda.');
}
for (const b of document.querySelectorAll('[data-days]')) b.onclick = () => run(b, () => showUse(Number(b.dataset.days)));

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

function showLink(name, code, typed) {
  $('new-link-title').textContent = code ? `Convite de ${name}` : `Código de ${name}`;
  $('typed').value = `${typed.slice(0, 4)}-${typed.slice(4)}`;
  $('link-box').hidden = !code;
  if (!code) {
    $('link').value = '';
    $('invite').value = `Oi, ${name}! Seu código de avaliador do GrowStep Quiz é ${$('typed').value}.

Abra ${new URL('../', location.href).href}, toque em Criar conta e digite o código no cadastro. Ele vale para uma conta só e libera o jogo completo.`;
    $('new-link').hidden = false;
    $('new-link').scrollIntoView({ block: 'center' });
    return;
  }
  $('link').value = new URL(`../avaliador/#${code}`, location.href).href;
  $('invite').value = `Oi, ${name}! Quero te convidar para avaliar o GrowStep Quiz antes do lançamento.

Este link é só seu e vale em um aparelho, então abra no celular que você vai usar:
${$('link').value}

Se for criar uma conta, digite este código no cadastro: ${$('typed').value}

Jogue à vontade. Se achar alguma pergunta errada, use o botão de reportar erro. Depois me conte o que gostou e o que mudaria. Obrigado!`;
  $('new-link').hidden = false;
  $('new-link').scrollIntoView({ block: 'center' });
}

async function showReviewers() {
  const list = await call('quiz_admin_reviewers');
  const change = async (r, action) => {
    const { code, typed } = await call('quiz_admin_change_reviewer', { reviewer: r.id, action });
    if (typed) showLink(r.name, code, typed);
    await showReviewers();
  };
  const link = async (r, email) => {
    const { status } = await call('quiz_admin_link_reviewer', { reviewer: r.id, account_email: email });
    say({ ok: email ? `Pronto. ${r.name} agora aparece com a conta ${email}.` : 'Ligação desfeita.', sem_cadastro: 'Não achei cadastro com esse e-mail.', ja_ligado: 'Essa conta já está ligada a outro convite.', administrador: 'A conta do administrador não pode ser avaliadora.' }[status]);
    if (status === 'ok') await Promise.all([showReviewers(), showPlayers(), showUse()]);
  };
  fill('reviewers', list.map((r) => {
    const li = item(r.name, [
      r.account_email ? `Conta: ${r.account_name}, ${r.account_email}` : 'Sem cadastro ligado',
      useLine(r.use),
      r.revoked_at ? `Cancelado em ${day(r.revoked_at)}` : r.in_use || r.account_email ? `Em uso. Último acesso: ${day(r.last_seen)}` : r.first_open ? 'Aparelho liberado. Esperando abrir de novo' : 'Ainda não abriu',
      `Criado em ${day(r.created_at)}`,
    ], [
      button('Ver uso', () => showPerson(li, r)),
      ...(r.in_use && !r.revoked_at ? [button('Liberar outro aparelho', async () => {
        if (!confirm(`O próximo aparelho que abrir o link de ${r.name} ficará com o acesso, e o atual perde. Liberar?`)) return;
        await change(r, 'liberar_aparelho');
        say('Pronto. O mesmo link já pode ser aberto no aparelho novo.');
      })] : []),
      ...(r.revoked_at || r.account_email ? [] : [button('Ligar a um cadastro', async () => {
        const email = prompt(`E-mail da conta de ${r.name}:`, r.suggestion ?? '')?.trim();
        if (email) await link(r, email);
      }), button('Gerar código', async () => change(r, 'novo_codigo'))]),
      ...(r.account_email ? [button('Desligar da conta', async () => {
        if (confirm(`${r.account_email} deixará de aparecer como avaliador. Desligar?`)) await link(r, '');
      })] : []),
      button('Gerar outro link', async () => {
        if (!r.revoked_at && !confirm(`O link e o código atuais de ${r.name} deixarão de funcionar. Gerar outros?`)) return;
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

function useLine(u) {
  if (!u.seconds && !u.games) return 'Sem uso medido nos últimos 30 dias';
  return [`Em 30 dias: ${time(u.seconds)}, ${games(u.games)}`, u.favorite && `mais jogado: ${areaNames[u.favorite] ?? u.favorite}`, u.theme && `tema: ${themeNames[u.theme] ?? u.theme}`].filter(Boolean).join('; ');
}

const roles = { admin: 'Administrador', avaliador: 'Avaliador, tudo liberado', cadastro: 'Cadastro, tudo liberado', teste: 'Em teste', gratis: 'Grátis', assinante_quiz: 'Assinante do Quiz', assinante_total: 'Assinante do Acesso total', assinante_reunioes: 'Assinante do Só Reuniões', assinante_completo: 'Assinante do Completo' };
async function showPlayers(more = false) {
  const skip = more ? players : 0;
  const list = await call('quiz_admin_players', { search: $('search').value.trim(), skip });
  const items = list.map((p) => item(p.name, [p.email, `${roles[p.role] ?? p.role}${p.xp == null ? '' : `, ${p.xp} XP`}`, p.role !== 'admin' && useLine(p.use), `Cadastro: ${day(p.created_at)}. Último acesso: ${day(p.last_seen)}`]));
  if (more) $('players').append(...items);
  else fill('players', items, $('search').value ? 'Ninguém com esse nome ou e-mail.' : 'Nenhum jogador cadastrado ainda.');
  players = skip + list.length;
  $('more').hidden = list.length < 50;
}

async function open() {
  await showSummary();
  $('login').hidden = true;
  $('panel').hidden = false;
  await Promise.all([showUse(), showMeetings(), showReviewers(), showReports(), showPlayers()]);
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
  const { name, code, typed } = await call('quiz_admin_add_reviewer', { reviewer_name: $('reviewer-name').value });
  $('reviewer-name').value = '';
  showLink(name, code, typed);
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
copyFrom('typed', 'copy-typed', 'Código copiado.');
copyFrom('invite', 'copy-invite', 'Mensagem copiada.');
$('logout').onclick = () => run($('logout'), async () => {
  const token = session.token;
  leave();
  await send('auth/v1/logout?scope=local', {}, token).catch(() => {});
});

if (session) run(null, open).then(() => { if ($('panel').hidden) $('login').hidden = false; });
else $('login').hidden = false;

// Guarda o código onde o jogo procura e abre o jogo, que confere no servidor.
const code = decodeURIComponent(location.hash.slice(1));
if (/^[a-z0-9-]{12,80}$/.test(code)) {
  try { localStorage.setItem('quiz.reviewer_code', JSON.stringify(code)); } catch (_) {}
}
location.replace('../');

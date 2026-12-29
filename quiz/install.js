// Convite para instalar o jogo no celular. No Android, abre a instalação do navegador; no iPhone, a Apple só
// permite pelo menu Compartilhar, então o convite mostra o caminho.
(() => {
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  const installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  // Navegador de dentro do Instagram ou do Facebook não instala.
  const embedded = /Instagram|FBAN|FBAV/.test(ua);
  const KEY = 'quiz.install_later', WAIT = 7 * 24 * 60 * 60 * 1000;

  let later = 0;
  try { later = Number(localStorage.getItem(KEY)) || 0; } catch (_) {}
  // Quem veio por um convite de sala tem gente esperando: instalar fica para depois.
  const search = new URLSearchParams(location.search), invited = search.has('sala') || search.has('telao');
  if (!(ios || android) || installed || invited || Date.now() - later < WAIT) return;

  let prompt = null, ready = false, sheet = null;

  function close(remember) {
    sheet?.remove();
    sheet = null;
    if (remember) try { localStorage.setItem(KEY, String(Date.now())); } catch (_) {}
  }

  function show() {
    if (sheet || !ready) return;
    const share = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
    const steps = embedded
      ? ['Toque no menu <b>⋯</b> no alto da tela', 'Escolha <b>Abrir no navegador</b>']
      : ios
        ? [`Toque em <b>Compartilhar</b> ${share}`, 'Escolha <b>Adicionar à Tela de Início</b>']
        : ['Toque no menu do navegador', 'Escolha <b>Instalar</b> ou <b>Adicionar à tela inicial</b>'];
    // No Chrome, sem o aviso dele o jogo já está instalado ou não dá para instalar: não insiste.
    if (android && !embedded && !prompt && 'onbeforeinstallprompt' in window) return;

    sheet = document.createElement('div');
    sheet.id = 'install';
    sheet.innerHTML = `
      <section role="dialog" aria-modal="true" aria-labelledby="install-title">
        <header><img src="icons/Icon-192.png" alt="">
          <div><h2 id="install-title">${ios && !embedded ? 'Coloque o jogo na tela de início' : 'Instale o GrowStep Quiz'}</h2>
          <p>Abre em tela cheia, com um toque. É grátis.</p></div></header>
        ${prompt ? '<button class="go" type="button">Instalar</button>' : `<ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol>`}
        <button class="later" type="button">${prompt ? 'Agora não' : 'Continuar no navegador'}</button>
      </section>`;
    sheet.querySelector('.later').onclick = () => close(true);
    const go = sheet.querySelector('.go');
    if (go) go.onclick = async () => {
      const event = prompt;
      prompt = null;
      event.prompt();
      const { outcome } = await event.userChoice;
      close(outcome !== 'accepted');
    };
    // O toque no convite não pode chegar ao jogo que está atrás.
    for (const type of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'keydown']) {
      sheet.addEventListener(type, (e) => e.stopPropagation());
    }
    document.body.append(sheet);
    (go ?? sheet.querySelector('.later')).focus({ preventScroll: true });
  }

  addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    prompt = event;
    show();
  });
  addEventListener('appinstalled', () => close(false));
  addEventListener('flutter-first-frame', () => { ready = true; show(); }, { once: true });
})();

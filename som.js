// Música e sons do GrowStep Quiz no site, com os mesmos controles do jogo:
// volume da música, volume dos sons e "Silenciar tudo". Os sons vêm ligados e a música desligada;
// nada é baixado nem toca antes do primeiro toque da pessoa.
window.Som = (function () {
  var CHAVE = "growstep-som", EFEITOS = ["hit", "miss", "combo", "level", "tick"];
  // a música tem 32 batidas a 118 por minuto; o arquivo tem uma sobra no fim, que fica fora da repetição
  var VOLTA = 32 * 60 / 118;
  var v = { musica: 0, sons: 100, mudo: false };
  try { Object.assign(v, JSON.parse(localStorage.getItem(CHAVE)) || {}); } catch (e) {}

  var botao = document.getElementById("som-botao"), painel = document.getElementById("som-painel");
  var musica = document.getElementById("som-musica"), sons = document.getElementById("som-sons"),
      mudo = document.getElementById("som-mudo");
  var Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) { botao.hidden = true; return { tocar: function () {} }; }

  var ctx = null, ganho = null, faixa = null, dados = {}, amostra = 0;

  // o ouvido percebe volume em curva: assim o meio do controle soa como metade (igual ao jogo)
  function forca(n) { return Math.pow(n / 100, 1.7); }

  function baixar(nome, arquivo) {
    if (!dados[nome]) {
      dados[nome] = fetch("/som/" + arquivo)
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
        .then(function (b) { return new Promise(function (ok, erro) { ctx.decodeAudioData(b, ok, erro); }); })
        .catch(function () { delete dados[nome]; return null; });
    }
    return dados[nome];
  }

  // Chamado sempre depois de um toque ou tecla: os navegadores só liberam o áudio assim.
  function ligar() {
    if (v.mudo || (!v.musica && !v.sons)) { if (ctx) ctx.suspend(); return; }
    if (!ctx) {
      ctx = new Ctx();
      ganho = ctx.createGain();
      ganho.connect(ctx.destination);
    }
    if (!document.hidden) ctx.resume();
    ganho.gain.value = forca(v.musica);
    if (v.sons) EFEITOS.forEach(function (n) { baixar(n, n + ".wav"); });
    if (v.musica && !faixa) {
      var minha = faixa = {};
      baixar("waiting", "waiting.m4a").then(function (audio) {
        if (faixa !== minha) return;
        if (!audio) { faixa = null; return; }
        var f = ctx.createBufferSource();
        f.buffer = audio; f.loop = true; f.loopEnd = Math.min(VOLTA, audio.duration);
        f.connect(ganho); f.start();
      });
    }
  }

  function tocar(nome) {
    if (v.mudo || !v.sons || !ctx || document.hidden) return;
    baixar(nome, nome + ".wav").then(function (audio) {
      if (!audio) return;
      var f = ctx.createBufferSource(), g = ctx.createGain();
      f.buffer = audio; g.gain.value = forca(v.sons);
      f.connect(g); g.connect(ctx.destination); f.start();
    });
  }

  function desenhar() {
    musica.value = v.musica; sons.value = v.sons; mudo.checked = v.mudo;
    document.getElementById("som-musica-valor").textContent = v.musica ? v.musica + "%" : "Desligado";
    document.getElementById("som-sons-valor").textContent = v.sons ? v.sons + "%" : "Desligado";
    painel.classList.toggle("mudo", v.mudo);
    var desligado = v.mudo || (!v.musica && !v.sons);
    botao.dataset.estado = desligado ? "desligado" : !v.musica ? "sem-musica" : "ligado";
    botao.setAttribute("aria-label", "Som: música e sons, " + (desligado ? "desligado" : "ligado"));
  }
  function guardar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(v)); } catch (e) {}
    desenhar(); ligar();
  }

  function abrir(sim) {
    painel.hidden = !sim;
    botao.setAttribute("aria-expanded", String(sim));
  }
  botao.addEventListener("click", function () { abrir(painel.hidden); });
  document.addEventListener("click", function (e) {
    if (!painel.hidden && !painel.contains(e.target) && !botao.contains(e.target)) abrir(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !painel.hidden) { abrir(false); botao.focus(); }
  });

  // mexer num volume tira o "Silenciar tudo", como no jogo
  musica.addEventListener("input", function () { v.musica = +musica.value; v.mudo = false; guardar(); });
  sons.addEventListener("input", function () {
    v.sons = +sons.value; v.mudo = false; guardar();
    // amostra enquanto arrasta, espaçada para uma não atropelar a outra
    if (Date.now() - amostra > 220) { amostra = Date.now(); tocar("hit"); }
  });
  mudo.addEventListener("change", function () { v.mudo = mudo.checked; guardar(); });

  // Todo toque ou tecla garante o áudio liberado. Precisa ser no "click": em celular o "pointerdown" não basta.
  document.addEventListener("click", ligar, true);
  document.addEventListener("keydown", ligar, true);
  document.addEventListener("visibilitychange", function () {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else ligar();
  });

  desenhar();
  return { tocar: tocar };
})();

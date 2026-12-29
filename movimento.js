// Movimentos do site. Tudo para quando sai da tela e recomeça quando volta.
document.getElementById("ano").textContent = new Date().getFullYear();
(function () {
  var parado = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Altura do topo (o aviso quebra em mais linhas no celular), para o botão de som não cobrir nada.
  var topo = document.querySelector(".topo");
  function medirTopo() { document.documentElement.style.setProperty("--topo", topo.offsetHeight + "px"); }
  medirTopo(); addEventListener("resize", medirTopo); addEventListener("load", medirTopo);

  // Chama entrar() quando o bloco está (quase) inteiro na tela e sair() quando some.
  // "parte" baixa essa exigência.
  function observar(el, entrar, sair, parte) {
    if (!window.IntersectionObserver) { entrar(); return; }
    var dentro = false;
    var pede = Math.min(parte || 0.85, (innerHeight * 0.8) / Math.max(1, el.offsetHeight));
    new IntersectionObserver(function (l) {
      var r = l[l.length - 1].intersectionRatio;
      if (!dentro && r >= pede) { dentro = true; entrar(); }
      else if (dentro && r === 0) { dentro = false; if (sair) sair(); }
    }, { threshold: [0, pede] }).observe(el);
  }

  document.querySelectorAll(".surge").forEach(function (el) {
    observar(el, function () { el.classList.add("visivel"); }, function () { el.classList.remove("visivel"); });
  });

  // Passos 1, 2 e 3 acendem em sequência.
  var passos = document.querySelector(".passos");
  observar(passos, function () { passos.classList.add("ativo"); }, function () { passos.classList.remove("ativo"); });

  // Telas montadas em pedaços.
  var telas = document.querySelector(".telas");
  telas.querySelectorAll(".fone").forEach(function (fone) {
    var img = fone.querySelector("img"), c = fone.dataset.cortes.split(",").map(Number);
    for (var i = 0; i < c.length - 1; i++) {
      var p = img.cloneNode();
      p.alt = ""; p.className = "peca";
      // meio ponto de sobra evita risco entre os pedaços
      p.style.clipPath = "inset(" + c[i] + "% 0 " + Math.max(0, 100 - c[i + 1] - 0.2) + "% 0)";
      p.style.setProperty("--i", i);
      p.style.setProperty("--lado", i % 2 ? 1 : -1);
      fone.appendChild(p);
    }
    fone.classList.add("montavel");
  });
  observar(telas, function () { telas.classList.add("montado"); }, function () { telas.classList.remove("montado"); });

  // ---------- Pergunta jogável ----------
  // Perguntas do próprio banco do GrowStep Quiz. A primeira alternativa de cada linha é a certa.
  var perguntas = [
    ["Quantos corações tem um polvo?", ["3", "1", "2", "4"], "Dois bombeiam sangue para as brânquias e um para o resto do corpo."],
    ["Qual é o planeta mais quente do Sistema Solar?", ["Vênus", "Mercúrio", "Marte", "Júpiter"], "A atmosfera densa prende o calor."],
    ["Qual é o animal mais alto do mundo?", ["Girafa", "Elefante", "Avestruz", "Camelo"], "Ela tem sete vértebras no pescoço, como nós."],
    ["Qual peça do xadrez anda em L?", ["Cavalo", "Bispo", "Torre", "Rei"], "É a única que pula outras peças."],
    ["Qual destes planetas flutuaria na água, se houvesse um oceano gigante?", ["Saturno", "Marte", "Terra", "Mercúrio"], "Ele é menos denso que a água."]
  ];
  var jogo = document.getElementById("jogo");
  var enunciado = jogo.querySelector(".enunciado"), caixa = jogo.querySelector(".alternativas"),
      retorno = jogo.querySelector(".retorno"), marcas = jogo.querySelector(".jogo-marcas"),
      relogio = jogo.querySelector(".relogio"), arco = relogio.querySelector(".arco"), numero = relogio.querySelector("b");
  var TEMPO = 20, atual = 0, acertos = 0, resta = TEMPO, tique = null, aberta = true, mexeu = false, naTela = false, certo;
  var voltas = [], seguidas = 0, ultimoTique = 0, semToque = false;
  var som = function (nome) { if (window.Som) window.Som.tocar(nome); };
  if (parado) relogio.style.display = "none";

  function pintaRelogio() {
    numero.textContent = Math.ceil(resta);
    arco.style.strokeDashoffset = 119.4 * (1 - resta / TEMPO);
  }
  function parar() { clearInterval(tique); tique = null; }
  function correr() {
    if (parado || tique || !aberta || !naTela || document.hidden) return;
    tique = setInterval(function () {
      resta = Math.max(0, resta - 0.1); pintaRelogio();
      // tique nos últimos 5 segundos, como no jogo (quem não joga ouve só na primeira contagem)
      var seg = Math.ceil(resta);
      if ((mexeu || !semToque) && seg <= 5 && seg > 0 && seg !== ultimoTique) { ultimoTique = seg; som("tick"); }
      if (resta > 0) return;
      parar();
      // quem ainda nem tocou no jogo só vê o relógio recomeçar
      if (mexeu) responder(null); else { semToque = true; resta = TEMPO; correr(); }
    }, 100);
  }
  function mistura(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function desenhaMarcas() {
    marcas.innerHTML = perguntas.map(function (_, i) {
      return '<i class="' + (voltas[i] || (i === atual ? "agora" : "")) + '"></i>';
    }).join("");
  }
  function mostrar() {
    var q = perguntas[atual];
    aberta = true; resta = TEMPO; certo = q[1][0]; ultimoTique = 0;
    enunciado.textContent = q[0];
    retorno.innerHTML = ""; caixa.innerHTML = "";
    mistura(q[1].slice()).forEach(function (texto, i) {
      var b = document.createElement("button");
      b.type = "button"; b.style.setProperty("--i", i);
      b.innerHTML = "<b>" + "ABCD"[i] + "</b><span></span>";
      b.lastChild.textContent = texto;
      b.addEventListener("click", function () { mexeu = true; responder(b); });
      caixa.appendChild(b);
    });
    jogo.classList.remove("entrando"); void jogo.offsetWidth; jogo.classList.add("entrando");
    desenhaMarcas(); pintaRelogio(); correr();
  }
  function responder(botao) {
    if (!aberta) return;
    aberta = false; parar();
    var acertou = !!botao && botao.lastChild.textContent === certo;
    if (acertou) acertos++;
    seguidas = acertou ? seguidas + 1 : 0;
    som(!acertou ? "miss" : seguidas === 3 || seguidas === 5 ? "combo" : "hit");
    if (atual === perguntas.length - 1) setTimeout(function () { som("level"); }, 700);
    voltas[atual] = acertou ? "bom" : "ruim";
    caixa.querySelectorAll("button").forEach(function (b) {
      b.disabled = true;
      if (b.lastChild.textContent === certo) b.classList.add("certa");
      else if (b === botao) b.classList.add("errada");
    });
    var ultima = atual === perguntas.length - 1;
    retorno.innerHTML = "<p><strong>" + (acertou ? "Acertou!" : botao ? "Não foi dessa vez." : "Tempo esgotado.") + "</strong> " +
      perguntas[atual][2] + "</p>" +
      (ultima ? "<p>Você acertou " + acertos + " de " + perguntas.length + ".</p><a class='botao escuro' href='/quiz/'>Jogar mais no Quiz</a> <button type='button' class='seguir leve'>Recomeçar</button>"
              : "<button type='button' class='seguir'>Próxima pergunta</button>");
    retorno.querySelector(".seguir").addEventListener("click", function () {
      if (ultima) { atual = 0; acertos = 0; seguidas = 0; voltas = []; } else atual++;
      mostrar();
    });
    desenhaMarcas();
  }
  mostrar();
  observar(jogo, function () { naTela = true; if (aberta) { resta = TEMPO; pintaRelogio(); } correr(); }, function () { naTela = false; parar(); }, 0.5);
  document.addEventListener("visibilitychange", function () { if (document.hidden) parar(); else correr(); });

  // ---------- Reunião simulada ----------
  var telao = document.getElementById("telao"), pausa = document.getElementById("pausa");
  var cenas = telao.querySelectorAll(".cena"), conta = telao.querySelector(".conta");
  var passo = 0, espera = null, contadores = [], visivel = false, pausado = false;
  var roteiro = [
    { cena: 0, dura: 4200, faz: function () { contar(conta, 12, 2400); } },
    { cena: 1, dura: 3200, faz: function () { telao.querySelectorAll(".cena-pergunta b[data-v]").forEach(function (b) { contar(b, +b.dataset.v, 1800); }); } },
    { cena: 1, dura: 2400, faz: function () { telao.classList.add("revela"); } },
    { cena: 2, dura: 4600, faz: function () {} }
  ];
  function contar(el, ate, ms) {
    var n = 0; el.textContent = 0;
    if (!ate) return;
    var t = setInterval(function () { el.textContent = ++n; if (n >= ate) clearInterval(t); }, ms / ate);
    contadores.push(t);
  }
  function limpar() { clearTimeout(espera); espera = null; contadores.forEach(clearInterval); contadores = []; }
  function tocar() {
    limpar();
    var r = roteiro[passo];
    if (r.cena !== 1) telao.classList.remove("revela");
    cenas.forEach(function (c, i) { c.classList.toggle("on", i === r.cena); });
    r.faz();
    espera = setTimeout(function () { passo = (passo + 1) % roteiro.length; tocar(); }, r.dura);
  }
  function parada() {
    // sem movimento: mostra a pergunta já respondida
    cenas[1].classList.add("on"); telao.classList.add("revela", "parado");
    telao.querySelectorAll(".cena-pergunta b[data-v]").forEach(function (b) { b.textContent = b.dataset.v; });
    pausa.hidden = true;
  }
  if (parado) parada();
  else {
    observar(telao, function () { visivel = true; passo = 0; telao.classList.remove("revela"); cenas.forEach(function (c) { c.classList.remove("on"); }); void telao.offsetWidth; if (!pausado) tocar(); else cenas[0].classList.add("on"); },
                    function () { visivel = false; limpar(); });
    pausa.addEventListener("click", function () {
      pausado = !pausado;
      pausa.textContent = pausado ? "Continuar" : "Pausar";
      telao.classList.toggle("pausado", pausado);
      if (pausado) limpar(); else if (visivel) tocar();
    });
  }
})();

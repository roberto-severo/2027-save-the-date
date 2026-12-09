/* Monta a página a partir de js/evento.js. Normalmente não é preciso editar este arquivo. */
(function () {
  var E = window.EVENTO;
  var T = E.textos;
  var calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Idioma: ?lang=en ou ?lang=pt no endereço, depois a última escolha, depois o idioma do navegador.
  var pedido = new URLSearchParams(location.search).get("lang");
  var idioma = pedido || localStorage.getItem("idioma") || (navigator.language || "pt").slice(0, 2);
  if (idioma !== "en") idioma = "pt";

  function aplicarTextos() {
    document.documentElement.lang = idioma === "pt" ? "pt-BR" : "en";
    document.title = T.titulo_pagina[idioma];
    document.querySelectorAll("[data-t]").forEach(function (el) {
      var t = T[el.getAttribute("data-t")];
      if (!t) return;
      if (el.hasAttribute("data-html")) el.innerHTML = t[idioma];
      else el.textContent = t[idioma];
    });
    document.getElementById("trocar-idioma").textContent = idioma === "pt" ? "EN" : "PT";
    var aviso = document.getElementById("form-aviso");
    if (aviso.dataset.chave) aviso.textContent = T[aviso.dataset.chave][idioma];
    linkGoogle();
    linkContato();
    montarCalendario();
    contar(false);
  }

  document.getElementById("trocar-idioma").addEventListener("click", function () {
    idioma = idioma === "pt" ? "en" : "pt";
    localStorage.setItem("idioma", idioma);
    aplicarTextos();
  });

  // Logo (se houver)
  if (E.logo) {
    var marca = document.getElementById("marca");
    marca.innerHTML = '<img src="' + E.logo + '" alt="The Open Group">';
    marca.classList.add("com-logo");
  }

  // Calendário do mês do evento, com os dias circulados
  function montarCalendario() {
    var ini = new Date(E.inicio + "T12:00:00");
    var fim = new Date(E.fim + "T12:00:00");
    var ano = ini.getFullYear(), mes = ini.getMonth();
    var local = idioma === "pt" ? "pt-BR" : "en-US";
    var nomeMes = new Intl.DateTimeFormat(local, { month: "long" }).format(ini);
    var semana = idioma === "pt" ? ["D", "S", "T", "Q", "Q", "S", "S"] : ["S", "M", "T", "W", "T", "F", "S"];
    var primeiro = new Date(ano, mes, 1).getDay();
    var total = new Date(ano, mes + 1, 0).getDate();
    var circulo = '<svg class="circulo" viewBox="0 0 100 100"><path d="M58 8C83 10 96 30 92 54 88 79 66 94 42 91 18 88 4 66 9 42 14 20 34 7 63 13 70 15 76 18 80 22"/></svg>';

    var h = '<div class="cal-argolas"><i></i><i></i></div>';
    h += '<div class="cal-topo"><span>' + nomeMes + '</span><span>' + ano + '</span></div>';
    h += '<div class="cal-grade">';
    semana.forEach(function (d) { h += '<span class="cal-sem">' + d + '</span>'; });
    for (var v = 0; v < primeiro; v++) h += '<span></span>';
    var ordem = 0;
    for (var d = 1; d <= total; d++) {
      var dia = new Date(ano, mes, d, 12);
      var marcado = dia >= ini && dia <= fim;
      h += '<span class="cal-dia' + (marcado ? ' marcado' : '') + '"' +
        (marcado ? ' style="--atraso:' + (0.5 + 0.45 * ordem++) + 's"' : '') + '>' + d + (marcado ? circulo : '') + '</span>';
    }
    h += '</div><p class="cal-nota">' + T.cal_nota[idioma] + '</p>';
    document.getElementById("calendario").innerHTML = h;
  }

  // Contagem regressiva (em dias), com números que rolam
  var ultimo = null;
  function contar(animar) {
    var falta = new Date(E.inicioHora) - new Date();
    var dias = Math.max(0, Math.ceil(falta / 86400000));
    document.getElementById("dias-leitor").textContent = dias;
    if (falta <= 0) { document.getElementById("contagem").hidden = true; return; }
    if (dias === ultimo && animar !== true) return;
    ultimo = dias;
    var caixa = document.getElementById("digitos");
    var txt = String(dias);
    var h = "";
    for (var i = 0; i < txt.length; i++) {
      h += '<span class="dig"><span class="rolo">';
      for (var n = 0; n <= 9; n++) h += '<span>' + n + '</span>';
      h += '</span></span>';
    }
    caixa.innerHTML = h;
    var rolos = caixa.querySelectorAll(".rolo");
    function posicionar() {
      rolos.forEach(function (r, i) { r.style.transform = "translateY(-" + txt[i] + "0%)"; });
    }
    if (calmo || animar === false) { caixa.classList.add("sem-animacao"); posicionar(); }
    else { caixa.classList.remove("sem-animacao"); requestAnimationFrame(function () { requestAnimationFrame(posicionar); }); }
  }

  // Link para o Google Agenda (dia inteiro, do início ao fim)
  function linkGoogle() {
    var ini = E.inicio.replace(/-/g, "");
    var fimD = new Date(E.fim + "T12:00:00");
    fimD.setDate(fimD.getDate() + 1);
    var fim = fimD.toISOString().slice(0, 10).replace(/-/g, "");
    var p = new URLSearchParams({
      action: "TEMPLATE",
      text: "The Open Group Brazil Conference 2027",
      dates: ini + "/" + fim,
      details: T.resumo[idioma] + " " + location.origin + location.pathname,
      location: "São Paulo, Brasil"
    });
    document.getElementById("link-google").href = "https://calendar.google.com/calendar/render?" + p.toString();
  }

  // Contato de patrocínio (abre o e-mail da pessoa, já com assunto e texto)
  function linkContato() {
    var contato = document.getElementById("link-contato");
    if (!E.email) { contato.hidden = true; return; }
    contato.href = "mailto:" + E.email + "?subject=" + encodeURIComponent(T.email_assunto[idioma]) +
      "&body=" + encodeURIComponent(T.email_corpo[idioma]);
  }

  // Formulário -> Google Forms
  var form = document.getElementById("form-pre");
  var aviso = document.getElementById("form-aviso");
  function mostrar(chave, classe) {
    aviso.dataset.chave = chave;
    aviso.textContent = T[chave][idioma];
    aviso.className = "aviso " + (classe || "");
  }
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("conferir");
      var primeiro = form.querySelector(":invalid");
      if (primeiro) primeiro.focus();
      return;
    }
    var cfg = E.formulario;
    if (!cfg.acao) { mostrar("form_teste", "teste"); return; }
    var dados = new FormData();
    Object.keys(cfg.campos).forEach(function (campo) {
      var entrada = cfg.campos[campo];
      if (!entrada) return;
      form.querySelectorAll('[name="' + campo + '"]').forEach(function (el) {
        if ((el.type === "checkbox") && !el.checked) return;
        dados.append(entrada, el.value);
      });
    });
    var botao = form.querySelector("button");
    botao.disabled = true;
    mostrar("form_enviando");
    // O Google Forms não responde para outros sites; o envio funciona mesmo assim.
    fetch(cfg.acao, { method: "POST", mode: "no-cors", body: dados })
      .then(function () { form.reset(); form.classList.remove("conferir"); mostrar("form_ok", "ok"); })
      .catch(function () { mostrar("form_erro", "teste"); })
      .finally(function () { botao.disabled = false; });
  });

  // Blocos aparecem suavemente ao rolar a página
  var blocos = document.querySelectorAll(".revelar");
  if (!calmo && "IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (itens) {
      itens.forEach(function (it) { if (it.isIntersecting) { it.target.classList.add("visivel"); obs.unobserve(it.target); } });
    }, { threshold: 0.15 });
    blocos.forEach(function (b) { b.classList.add("esconder"); obs.observe(b); });
  }

  aplicarTextos();
  contar(true);
  setInterval(function () { contar(); }, 60000);
})();

/* Protótipo A — comum + catálogo (tela inicial) */
(function () {
  const L = window.LOVEEK;

  const WHATS_ICON =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  window.WHATS_ICON = WHATS_ICON;

  const TODAS = L.variantes();
  function curto(produto) {
    return produto.nome;
  }
  function numero(v) {
    return String(TODAS.findIndex(function (x) { return x.id === v.id; }) + 1).padStart(3, "0");
  }

  // Revelar ao rolar
  const observador = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add("revela--visto");
          observador.unobserve(e.target);
        });
      }, { rootMargin: "0px 0px -6% 0px" })
    : null;
  function revelar(escopo) {
    escopo.querySelectorAll(".revela").forEach(function (el) {
      if (el.classList.contains("revela--visto")) return;
      if (observador) observador.observe(el); else el.classList.add("revela--visto");
    });
  }

  const TAMANHO_CARD = "(min-width: 641px) 30vw, 50vw";
  const SETA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';

  // Card com mais de uma foto é um carrossel: a trilho traz uma cópia da última foto antes e da primeira depois,
  // para poder rodar sem fim. A foto abre o produto; a seta (no computador) e o arrasto trocam a foto.
  function cardHTML(v, i) {
    const esgotado = !L.temEstoque(v);
    const tamanhos = L.TAMANHOS.map(function (t) {
      return '<li class="' + (v.estoque[t] ? "" : "out") + '">' + t + "</li>";
    }).join("");
    const varias = v.vistas.length > 1;
    const link = "produto.html?p=" + v.id;
    const slide = function (vista, copia) {
      return '<div class="card__slide"' + (copia ? ' aria-hidden="true"' : "") + ">" +
        L.fotoHTML(v, vista, { classe: "card__foto", sizes: TAMANHO_CARD }) + "</div>";
    };
    return (
      '<article class="card revela' + (esgotado ? " card--out" : "") + '"' + (varias ? ' data-fotos="' + v.vistas.length + '"' : "") + ' style="--i:' + (i % 8) + '">' +
        '<div class="card__tile">' +
          '<div class="card__trilho"' + (varias ? ' style="--pos:1;--n:' + (v.vistas.length + 2) + '"' : "") + ">" +
            (varias ? slide(v.vistas[v.vistas.length - 1], true) : "") +
            v.vistas.map(function (vista) { return slide(vista, false); }).join("") +
            (varias ? slide(v.vistas[0], true) : "") +
          "</div>" +
          '<a class="card__link" href="' + link + '" aria-label="' + v.produto.nome + " " + v.cor.nome + '"></a>' +
          '<span class="card__num" aria-hidden="true">' + numero(v) + "</span>" +
          (varias ?
            '<button type="button" class="card__seta card__seta--ant" data-dir="-1" aria-label="Foto anterior">' + SETA + "</button>" +
            '<button type="button" class="card__seta card__seta--prox" data-dir="1" aria-label="Próxima foto">' + SETA + "</button>" : "") +
          (varias ? '<div class="card__bolinhas" aria-hidden="true"><i class="card__bolinha--ativa"></i>' + v.vistas.slice(1).map(function () { return "<i></i>"; }).join("") + "</div>" : "") +
          (esgotado ? '<span class="card__selo">Esgotado</span>' : "") +
        "</div>" +
        '<div class="card__info"><h3 class="card__nome"><a href="' + link + '">' + curto(v.produto) + "<span>" + v.cor.nome + "</span></a></h3>" +
          '<span class="preco">' + L.brl(v.produto.preco) + "</span></div>" +
        '<ul class="card__tamanhos" aria-label="Tamanhos disponíveis">' + tamanhos + "</ul>" +
      "</article>"
    );
  }

  // Tema de onde a pessoa veio: as páginas entram com ele e fazem fade até o próprio tema.
  const CHAVE_TEMA = "loveekTema";
  let temaAnterior = null;
  try { temaAnterior = sessionStorage.getItem(CHAVE_TEMA); } catch (e) {}
  function gravarTema(claro) {
    try { sessionStorage.setItem(CHAVE_TEMA, claro ? "claro" : "escuro"); } catch (e) {}
  }
  function aposPrimeiroPintura(fn) {
    requestAnimationFrame(function () { setTimeout(fn, 90); });
  }

  window.LOVEEK_UI = { curto: curto, numero: numero, cardHTML: cardHTML, revelar: revelar, temaAnterior: temaAnterior, gravarTema: gravarTema, aposPrimeiroPintura: aposPrimeiroPintura };

  // Carrossel do card. Arrastar a foto (ou apertar a seta) vira para a próxima sem fim: ao chegar numa cópia,
  // a trilho pula para a foto de verdade sem animação — como as duas são iguais, o salto é invisível.
  const ARRASTO_MIN = 40;
  function prepararCard(card) {
    if (card._trilho) return;
    card._trilho = card.querySelector(".card__trilho");
    card._bolinhas = card.querySelectorAll(".card__bolinhas i");
    card._n = +card.getAttribute("data-fotos");
    card._pos = 1;
  }
  function por(card, pos, salto) {
    card._pos = pos;
    if (salto) card._trilho.classList.add("card__trilho--salto");
    card._trilho.style.setProperty("--pos", pos);
    if (salto) { void card._trilho.offsetWidth; card._trilho.classList.remove("card__trilho--salto"); }
  }
  function virar(card, dir) {
    prepararCard(card);
    if (card._animando) por(card, card._pos, true);
    if (card._pos === card._n + 1) por(card, 1, true);
    else if (card._pos === 0) por(card, card._n, true);
    card._animando = true;
    por(card, card._pos + dir, false);
    const ativa = (card._pos - 1 + card._n) % card._n;
    card._bolinhas.forEach(function (b, k) { b.classList.toggle("card__bolinha--ativa", k === ativa); });
  }
  const cardDo = function (e) { return e.target.closest ? e.target.closest(".card[data-fotos]") : null; };
  document.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const card = cardDo(e);
    if (!card || e.target.closest(".card__seta")) return;
    prepararCard(card);
    if (card._animando) { por(card, card._pos, true); card._animando = false; }
    card._arrastando = true;
    card._x0 = e.clientX;
    card._dx = 0;
    card._moveu = false;
    try { e.target.setPointerCapture(e.pointerId); } catch (err) {}
  });
  document.addEventListener("pointermove", function (e) {
    const card = cardDo(e);
    if (!card || !card._arrastando) return;
    card._dx = e.clientX - card._x0;
    if (!card._moveu) {
      if (Math.abs(card._dx) < 6) return;
      card._moveu = true;
      card.classList.add("card--arrastando", "card--vendo");
    }
    card._trilho.style.setProperty("--dx", card._dx.toFixed(1) + "px");
  });
  function soltar(e, cancelado) {
    const card = cardDo(e);
    if (!card || !card._arrastando) return;
    card._arrastando = false;
    card.classList.remove("card--arrastando");
    card._trilho.style.removeProperty("--dx");
    if (!card._moveu || cancelado || Math.abs(card._dx) < Math.max(ARRASTO_MIN, card.offsetWidth * 0.12)) return;
    virar(card, card._dx < 0 ? 1 : -1);
  }
  document.addEventListener("pointerup", function (e) { soltar(e, false); });
  document.addEventListener("pointercancel", function (e) { soltar(e, true); });
  document.addEventListener("transitionend", function (e) {
    const card = cardDo(e);
    if (!card || e.target !== card._trilho || e.propertyName !== "transform") return;
    card._animando = false;
    if (card._pos === card._n + 1) por(card, 1, true);
    else if (card._pos === 0) por(card, card._n, true);
  });
  // Depois de um arrasto o clique não pode abrir o produto; e a seta vira a foto em vez de navegar.
  document.addEventListener("click", function (e) {
    const card = cardDo(e);
    if (card && card._moveu) { e.preventDefault(); e.stopPropagation(); card._moveu = false; }
  }, true);
  document.addEventListener("click", function (e) {
    const seta = e.target.closest(".card__seta");
    if (seta) virar(seta.closest(".card"), +seta.getAttribute("data-dir"));
  });
  document.addEventListener("dragstart", function (e) {
    if (e.target.closest(".card__tile")) e.preventDefault();
  });

  // Marca, WhatsApp e elementos compartilhados
  const porId = function (id) { return document.getElementById(id); };
  const logoTopo = porId("logo-topo");
  if (logoTopo) logoTopo.innerHTML = logo("wordmark");
  const coracaoHero = porId("coracao-hero");
  if (coracaoHero) coracaoHero.innerHTML = logo("coracao");
  const coracaoRodape = porId("coracao-rodape");
  if (coracaoRodape) coracaoRodape.innerHTML = logo("coracao");
  const wordmarkRodape = porId("wordmark-rodape");
  if (wordmarkRodape) wordmarkRodape.innerHTML = logo("wordmark");
  const coracaoVazio = porId("coracao-vazio");
  if (coracaoVazio) coracaoVazio.innerHTML = logo("coracao");
  const fala = L.linkWhatsApp("Olá, LoveeK!");
  const whatsRodape = porId("whats-rodape");
  if (whatsRodape) whatsRodape.href = fala;
  const whatsFlutuante = porId("whats-flutuante");
  if (whatsFlutuante) { whatsFlutuante.href = fala; whatsFlutuante.innerHTML = WHATS_ICON; }
  revelar(document);

  // Herói: o coração chega aberto e fecha
  const hero = document.querySelector(".hero");
  if (hero) {
    requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.remove("hero--aberto"); }); });
    // ...e vai se abrindo conforme a página rola (é o que dá movimento no celular, onde não há hover)
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let pedido = false;
      const atualizar = function () {
        pedido = false;
        const altura = hero.offsetHeight || 1;
        const p = Math.min(1, Math.max(0, window.scrollY / (altura * 0.7)));
        hero.style.setProperty("--rolagem", (1 - Math.pow(1 - p, 2)).toFixed(3));
        hero.classList.toggle("hero--rolou", p > 0.01);
      };
      const aoRolar = function () {
        if (pedido) return;
        pedido = true;
        requestAnimationFrame(atualizar);
      };
      window.addEventListener("scroll", aoRolar, { passive: true });
      window.addEventListener("resize", aoRolar);
      atualizar();
    }
  }

  // Rolagem até o catálogo com duração definida (a animação padrão do navegador é rápida demais).
  // Vale para o coração e para os atalhos "Ver catálogo", "Catálogo" e "Voltar ao topo".
  const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function rolarAte(alvo, duracao) {
    const inicioY = window.scrollY;
    const folga = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--topo")) + 16;
    const destinoY = Math.max(0, alvo.getBoundingClientRect().top + inicioY - folga);
    const distancia = destinoY - inicioY;
    const inicio = performance.now();
    const passo = function (agora) {
      const t = Math.min(1, (agora - inicio) / duracao);
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      window.scrollTo({ top: inicioY + distancia * e, left: 0, behavior: "instant" });
      if (t < 1) requestAnimationFrame(passo);
      else alvo.focus({ preventScroll: true });
    };
    requestAnimationFrame(passo);
  }
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    if (a.classList.contains("pular")) return;
    a.addEventListener("click", function (e) {
      const alvo = document.getElementById(a.getAttribute("href").slice(1));
      if (!alvo) return;
      e.preventDefault();
      if (movimentoReduzido) { alvo.scrollIntoView(); alvo.focus({ preventScroll: true }); return; }
      rolarAte(alvo, a.getAttribute("href") === "#inicio" ? 1200 : 1500);
    });
  });

  // Faixa de marca: um trecho é mais estreito que a tela, então ele é repetido até cobrir o dobro da
  // largura e o ciclo desliza exatamente um trecho — assim não sobra vão no fim em nenhuma tela.
  const faixa = porId("faixa");
  if (faixa) {
    const itens = ["Loveek®", "Drop 001", "Oversized", "Urban Culture", "Originalidade", "Seja."];
    const coracao = '<svg viewBox="13.5 29.5 436.5 394" aria-hidden="true" focusable="false"><use href="#lk-coracao"/></svg>';
    const grupo = '<div class="faixa__grupo">' + itens.map(function (t) {
      return '<span class="faixa__item">' + t + coracao + "</span>";
    }).join("") + "</div>";
    const montar = function () {
      faixa.innerHTML = grupo;
      const largura = Math.max(faixa.firstElementChild.getBoundingClientRect().width, 1);
      const copias = Math.max(2, Math.ceil((window.innerWidth * 2) / largura));
      faixa.innerHTML = grupo.repeat(copias);
      faixa.style.setProperty("--copias", copias);
      faixa.style.animationDuration = (largura / 42).toFixed(2) + "s";
    };
    montar();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(montar);
    let alarme;
    window.addEventListener("resize", function () { clearTimeout(alarme); alarme = setTimeout(montar, 200); });
  }

  const grade = porId("grade");
  if (!grade) return;

  // Catálogo é sempre preto: se a pessoa veio de uma página clara, entra claro e faz o fade para o preto.
  gravarTema(false);
  if (temaAnterior === "claro") {
    aposPrimeiroPintura(function () { document.documentElement.classList.remove("tema-claro"); });
  }

  const contagem = porId("contagem");
  const vazio = porId("vazio");
  const busca = porId("busca");
  const tamanhos = porId("tamanhos");
  const ordem = porId("ordem");
  const estado = { busca: "", tamanho: null, ordem: "destaque" };

  L.TAMANHOS.forEach(function (t) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = t;
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function () {
      estado.tamanho = estado.tamanho === t ? null : t;
      tamanhos.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      if (estado.tamanho) b.setAttribute("aria-pressed", "true");
      render();
    });
    tamanhos.appendChild(b);
  });

  busca.addEventListener("input", function () { estado.busca = busca.value.trim().toLowerCase(); render(); });
  ordem.addEventListener("change", function () { estado.ordem = ordem.value; render(); });
  porId("limpar").addEventListener("click", function () {
    estado.busca = ""; estado.tamanho = null; estado.ordem = "destaque";
    busca.value = ""; ordem.value = "destaque";
    tamanhos.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
    render();
  });

  function render() {
    let lista = TODAS.filter(function (v) {
      const alvo = (v.produto.nome + " " + v.cor.nome).toLowerCase();
      if (estado.busca && !alvo.includes(estado.busca)) return false;
      if (estado.tamanho && !v.estoque[estado.tamanho]) return false;
      return true;
    });
    if (estado.ordem === "menor-preco") lista = lista.slice().sort(function (a, b) { return a.produto.preco - b.produto.preco; });
    if (estado.ordem === "maior-preco") lista = lista.slice().sort(function (a, b) { return b.produto.preco - a.produto.preco; });
    grade.innerHTML = lista.map(cardHTML).join("");
    vazio.hidden = lista.length > 0;
    contagem.textContent = lista.length + (lista.length === 1 ? " peça" : " peças");
    revelar(grade);
  }

  render();
})();

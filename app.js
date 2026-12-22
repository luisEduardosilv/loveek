/* Protótipo A — comum + catálogo (tela inicial) */
(function () {
  const L = window.LOVEEK;

  // Detalhes de identidade dos stories ainda em aprovação, junto com identidade.css: no protótipo são visíveis;
  // ferramentas/preparar_site.py publica com false até cada ideia ser aprovada.
  const IDENTIDADE = false;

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
  // Carrossel que chega perto da tela carrega todas as fotos: as que estão fora do quadro não contam como visíveis para o
  // carregamento preguiçoso e abririam um quadro vazio no primeiro arrasto.
  const proximidade = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.querySelectorAll("img[loading]").forEach(function (img) { img.loading = "eager"; });
          proximidade.unobserve(e.target);
        });
      }, { rootMargin: "300px" })
    : null;
  function revelar(escopo) {
    escopo.querySelectorAll(".revela").forEach(function (el) {
      if (el.classList.contains("revela--visto")) return;
      if (observador) observador.observe(el); else el.classList.add("revela--visto");
    });
    if (proximidade) escopo.querySelectorAll("[data-fotos]").forEach(function (caixa) {
      if (caixa._previsto) return;
      caixa._previsto = true;
      proximidade.observe(caixa);
    });
  }

  const TAMANHO_CARD = "(min-width: 641px) 30vw, 50vw";
  const SETA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';

  // Card com mais de uma foto é um carrossel sem fim: a trilho traz uma cópia da última foto antes e da primeira depois.
  // A foto abre o produto; as setas (no computador) e o arrasto trocam a foto.
  function cardHTML(v, i) {
    const esgotado = !L.temEstoque(v);
    const tamanhos = L.TAMANHOS.map(function (t) {
      return '<li class="' + (v.estoque[t] ? "" : "out") + '">' + t + "</li>";
    }).join("");
    const varias = v.vistas.length > 1;
    const link = L.pagina(v);
    const slide = function (vista, copia) {
      return '<div class="carrossel__slide"' + (copia ? ' aria-hidden="true"' : "") + ">" +
        L.fotoHTML(v, vista, { sizes: TAMANHO_CARD }) + "</div>";
    };
    return (
      '<article class="card carrossel revela' + (esgotado ? " card--out" : "") + '"' + (varias ? ' data-fotos="' + v.vistas.length + '" data-loop' : "") + ' style="--i:' + (i % 8) + '">' +
        '<div class="card__tile">' +
          '<div class="carrossel__trilho"' + (varias ? ' data-trilho style="--pos:1;--n:' + (v.vistas.length + 2) + '"' : "") + ">" +
            (varias ? slide(v.vistas[v.vistas.length - 1], true) : "") +
            v.vistas.map(function (vista) { return slide(vista, false); }).join("") +
            (varias ? slide(v.vistas[0], true) : "") +
          "</div>" +
          '<a class="card__link" href="' + link + '" aria-label="' + v.produto.nome + " " + v.cor.nome + '"></a>' +
          '<span class="card__num" aria-hidden="true">' + numero(v) + "</span>" +
          (varias ?
            '<button type="button" class="carrossel__seta carrossel__seta--ant" data-dir="-1" aria-label="Foto anterior">' + SETA + "</button>" +
            '<button type="button" class="carrossel__seta carrossel__seta--prox" data-dir="1" aria-label="Próxima foto">' + SETA + "</button>" : "") +
          (varias ? '<div class="carrossel__bolinhas" data-bolinhas aria-hidden="true"><i class="carrossel__bolinha--ativa"></i>' + v.vistas.slice(1).map(function () { return "<i></i>"; }).join("") + "</div>" : "") +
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

  window.LOVEEK_UI = { curto: curto, numero: numero, cardHTML: cardHTML, revelar: revelar, temaAnterior: temaAnterior, gravarTema: gravarTema, aposPrimeiroPintura: aposPrimeiroPintura, mostrarFoto: mostrarFoto, SETA: SETA };

  // Carrossel dos cards e da galeria do produto. Um elemento [data-fotos] guarda a trilho [data-trilho], as setas
  // [data-dir] e, quando tem, as bolinhas [data-bolinhas]. Arrastar ou apertar a seta troca de foto. Com data-loop não tem
  // fim: ao chegar numa cópia, a trilho pula para a foto de verdade sem animação — como as duas são iguais, o salto é
  // invisível. Sem data-loop, para nas pontas e a seta de cada ponta some.
  const ARRASTO_MIN = 40;
  function preparar(caixa) {
    if (caixa._trilho) return;
    caixa._trilho = caixa.querySelector("[data-trilho]");
    caixa._bolinhas = caixa.querySelectorAll("[data-bolinhas] i");
    caixa._setas = { "-1": caixa.querySelector('[data-dir="-1"]'), "1": caixa.querySelector('[data-dir="1"]') };
    caixa._n = +caixa.getAttribute("data-fotos");
    caixa._loop = caixa.hasAttribute("data-loop");
    caixa._pos = caixa._loop ? 1 : +(caixa._trilho.style.getPropertyValue("--pos") || 0);
  }
  function por(caixa, pos, salto) {
    caixa._pos = pos;
    if (salto) caixa._trilho.classList.add("carrossel__trilho--salto");
    caixa._trilho.style.setProperty("--pos", pos);
    if (salto) { void caixa._trilho.offsetWidth; caixa._trilho.classList.remove("carrossel__trilho--salto"); }
  }
  function concluir(caixa) {
    if (!caixa._animando) return;
    por(caixa, caixa._pos, true);
    caixa._animando = false;
  }
  // Número da foto que está na frente (de 0 a n-1), mesmo quando a trilho está numa cópia
  function atual(caixa) {
    return caixa._loop ? (caixa._pos - 1 + caixa._n) % caixa._n : caixa._pos;
  }
  // Avisa qual é a foto atual: marca a bolinha, esconde a seta de cada ponta (sem giro) e avisa a página (evento "foto").
  function bolinha(caixa, k) {
    caixa._bolinhas.forEach(function (b, i) { b.classList.toggle("carrossel__bolinha--ativa", i === k); });
  }
  function pintar(caixa) {
    const k = atual(caixa);
    bolinha(caixa, k);
    if (!caixa._loop && caixa._setas[1]) {
      caixa._setas[-1].hidden = k === 0;
      caixa._setas[1].hidden = k === caixa._n - 1;
    }
    caixa.dispatchEvent(new CustomEvent("foto", { bubbles: true, detail: { pos: k } }));
  }
  // Hover do card: a próxima foto vem por cima da atual com um fade, sem mexer na trilho.
  function espiar(caixa, ligar) {
    const sobreposta = caixa._trilho.querySelector(".carrossel__slide--sobreposta");
    if (ligar) {
      if (sobreposta || caixa._animando) return;
      const proxima = caixa._trilho.querySelectorAll(".carrossel__slide")[caixa._pos + 1];
      if (!proxima) return;
      proxima.classList.add("carrossel__slide--sobreposta");
      void proxima.offsetWidth;
      proxima.classList.add("carrossel__slide--visivel");
      bolinha(caixa, (atual(caixa) + 1) % caixa._n);
    } else if (sobreposta) {
      sobreposta.classList.remove("carrossel__slide--visivel");
      bolinha(caixa, atual(caixa));
    }
  }
  // Quando a pessoa usa seta ou arrasto com a foto do hover na tela, essa foto vira a atual na hora (as duas são iguais,
  // então não aparece salto) e o carrossel segue deslizando dali.
  function assumirEspiada(caixa) {
    if (!caixa._trilho.querySelector(".carrossel__slide--sobreposta")) return;
    caixa._trilho.querySelector(".carrossel__slide--sobreposta").classList.remove("carrossel__slide--sobreposta", "carrossel__slide--visivel");
    por(caixa, caixa._pos + 1, true);
    bolinha(caixa, atual(caixa));
  }
  // Uma foto para o lado; sem giro, não passa das pontas.
  function virar(caixa, dir) {
    preparar(caixa);
    if (!caixa._loop && (caixa._pos + dir < 0 || caixa._pos + dir >= caixa._n)) return;
    concluir(caixa);
    assumirEspiada(caixa);
    if (caixa._loop) {
      if (caixa._pos === caixa._n + 1) por(caixa, 1, true);
      else if (caixa._pos === 0) por(caixa, caixa._n, true);
    }
    caixa._animando = true;
    por(caixa, caixa._pos + dir, false);
    pintar(caixa);
  }
  // Leva até uma foto específica — a página do produto usa quando a pessoa toca numa miniatura.
  function mostrarFoto(caixa, indice, animar) {
    preparar(caixa);
    indice = Math.min(Math.max(indice, 0), caixa._n - 1);
    concluir(caixa);
    caixa._animando = !!animar;
    por(caixa, caixa._loop ? indice + 1 : indice, !animar);
    pintar(caixa);
  }
  const caixaDo = function (e) { return e.target.closest ? e.target.closest("[data-fotos]") : null; };
  document.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const caixa = caixaDo(e);
    if (!caixa || e.target.closest("[data-dir]")) return;
    preparar(caixa);
    concluir(caixa);
    assumirEspiada(caixa);
    caixa._arrastando = true;
    caixa._x0 = e.clientX;
    caixa._dx = 0;
    caixa._moveu = false;
    try { e.target.setPointerCapture(e.pointerId); } catch (err) {}
  });
  document.addEventListener("pointermove", function (e) {
    const caixa = caixaDo(e);
    if (!caixa || !caixa._arrastando) return;
    caixa._dx = e.clientX - caixa._x0;
    if (!caixa._moveu) {
      if (Math.abs(caixa._dx) < 6) return;
      caixa._moveu = true;
      caixa.classList.add("carrossel--arrastando", "carrossel--vendo");
    }
    caixa._trilho.style.setProperty("--dx", caixa._dx.toFixed(1) + "px");
  });
  function soltar(e, cancelado) {
    const caixa = caixaDo(e);
    if (!caixa || !caixa._arrastando) return;
    caixa._arrastando = false;
    caixa.classList.remove("carrossel--arrastando");
    caixa._trilho.style.removeProperty("--dx");
    if (!caixa._moveu || cancelado || Math.abs(caixa._dx) < Math.max(ARRASTO_MIN, caixa.offsetWidth * 0.12)) return;
    virar(caixa, caixa._dx < 0 ? 1 : -1);
  }
  document.addEventListener("pointerup", function (e) { soltar(e, false); });
  document.addEventListener("pointercancel", function (e) { soltar(e, true); });
  document.addEventListener("transitionend", function (e) {
    // Terminou o fade da foto do hover: ela volta ao lugar na trilho.
    if (e.propertyName === "opacity" && e.target.classList.contains("carrossel__slide--sobreposta") && !e.target.classList.contains("carrossel__slide--visivel")) {
      e.target.classList.remove("carrossel__slide--sobreposta");
      return;
    }
    const caixa = caixaDo(e);
    if (!caixa || e.target !== caixa._trilho || e.propertyName !== "transform") return;
    caixa._animando = false;
    if (caixa._loop && caixa._pos === caixa._n + 1) por(caixa, 1, true);
    else if (caixa._loop && caixa._pos === 0) por(caixa, caixa._n, true);
  });
  // Depois de um arrasto o clique não pode virar navegação; e a seta troca a foto em vez de navegar.
  document.addEventListener("click", function (e) {
    const caixa = caixaDo(e);
    if (caixa && caixa._moveu) { e.preventDefault(); e.stopPropagation(); caixa._moveu = false; }
  }, true);
  document.addEventListener("click", function (e) {
    const seta = e.target.closest("[data-dir]");
    if (seta) virar(seta.closest("[data-fotos]"), +seta.getAttribute("data-dir"));
  });
  document.addEventListener("dragstart", function (e) {
    if (e.target.closest("[data-fotos]")) e.preventDefault();
  });
  // No computador, passar o mouse sobre um card mostra a próxima foto (as costas) por cima da atual, com um fade —
  // como era antes do carrossel; a trilho não desliza. Ao sair, a foto some.
  function deMouseNoCard(e) {
    if (e.pointerType === "touch") return null;
    const caixa = caixaDo(e);
    if (!caixa || (e.relatedTarget && caixa.contains(e.relatedTarget))) return null;
    preparar(caixa);
    return caixa._loop ? caixa : null;
  }
  document.addEventListener("pointerover", function (e) {
    const caixa = deMouseNoCard(e);
    if (caixa && atual(caixa) === 0) espiar(caixa, true);
  });
  document.addEventListener("pointerout", function (e) {
    const caixa = deMouseNoCard(e);
    if (caixa) espiar(caixa, false);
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
  const coracaoPerdido = porId("coracao-perdido");
  if (coracaoPerdido) coracaoPerdido.innerHTML = logo("coracao");

  // Identidade dos stories (só com IDENTIDADE): o wordmark repetido em contorno atrás do rodapé, como o fundo dos cards.
  const rodape = document.querySelector(".rodape");
  if (IDENTIDADE && rodape) {
    rodape.insertAdjacentHTML("afterbegin",
      '<svg class="identidade-padrao" aria-hidden="true" focusable="false">' +
        '<defs><pattern id="lk-padrao" width="660" height="150" patternUnits="userSpaceOnUse">' +
          '<use href="#lk-wordmark" x="18" y="14" width="294" height="43.3" fill="none" stroke="currentColor" stroke-width="5"/>' +
          '<use href="#lk-wordmark" x="348" y="89" width="294" height="43.3" fill="none" stroke="currentColor" stroke-width="5"/>' +
        "</pattern></defs>" +
        '<rect width="100%" height="100%" fill="url(#lk-padrao)"/>' +
      "</svg>");
  }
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
    const coracao = '<svg viewBox="7.5 23.5 448.5 406" aria-hidden="true" focusable="false"><use href="#lk-coracao"/></svg>';
    // Identidade dos stories (só com IDENTIDADE): palavras alternadas sobre um bloco vermelho inclinado, como na fita dos cards.
    const grupo = '<div class="faixa__grupo">' + itens.map(function (t, k) {
      if (!IDENTIDADE) return '<span class="faixa__item">' + t + coracao + "</span>";
      return '<span class="faixa__item' + (k % 2 ? " faixa__item--vermelho" : "") + '"><b>' + t + "</b>" + coracao + "</span>";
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

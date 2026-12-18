/* Protótipo A — página do produto */
(function () {
  const L = window.LOVEEK;
  const UI = window.LOVEEK_UI;
  const main = document.getElementById("produto");
  const barra = document.getElementById("barra-mobile");
  const VISTAS = [["costas", "Costas"], ["frente", "Frente"], ["detalhe", "Estampa"]];
  const CORACAO = '<svg viewBox="13.5 29.5 436.5 394" aria-hidden="true" focusable="false" fill="currentColor"><use href="#lk-coracao"/></svg>';

  const params = new URLSearchParams(location.search);
  let variante = L.variantePorId(params.get("p")) || L.variantes()[0];
  let tamanho = null;
  let vista = "costas";
  let primeiraRenderizacao = true;

  function svg(v, vistaAtual, extra) {
    return teeSVG(Object.assign({
      cor: v.cor.hex, tinta: v.cor.tinta, estampa: v.produto.estampa, vista: vistaAtual,
      label: v.produto.nome + " " + v.cor.nome,
    }, extra || {}));
  }

  function tamButtons(v) {
    return L.TAMANHOS.map(function (t) {
      const out = !v.estoque[t];
      return '<button type="button" data-tam="' + t + '"' + (out ? " disabled" : "") + ' aria-pressed="' + (tamanho === t) + '"' +
        (out ? ' title="Esgotado"' : "") + "><span>" + t + "</span></button>";
    }).join("");
  }

  function ctaHTML() {
    if (!tamanho) return '<a class="cta" aria-disabled="true">Escolha o tamanho</a>';
    return '<a class="cta" href="' + L.linkWhatsApp(L.mensagem(variante, tamanho)) + '" target="_blank" rel="noopener">' + window.WHATS_ICON + "Pedir pelo WhatsApp</a>";
  }

  function medidasHTML() {
    const linhas = L.TAMANHOS.map(function (t) {
      const m = L.MEDIDAS[t];
      return "<tr><th>" + t + "</th><td>" + m[0] + " cm</td><td>" + m[1] + " cm</td><td>" + m[2] + " cm</td></tr>";
    }).join("");
    return '<table class="medidas"><thead><tr><th>Tamanho</th><th>Largura</th><th>Comprimento</th><th>Manga</th></tr></thead><tbody>' + linhas + "</tbody></table>";
  }

  function render() {
    const v = variante;
    const p = v.produto;
    const mesma = L.variantes().filter(function (x) { return x.produto === p; });
    const outras = L.variantes().filter(function (x) { return x.produto !== p; }).slice(0, 4);
    document.title = p.nome + " — LOVEEK®";
    // A página assume a camiseta: cor clara → tema claro, escura → tema preto.
    // Na primeira renderização a página entra com o tema de onde a pessoa veio (catálogo preto,
    // ou claro se vinha de outro produto) e faz o fade até o tema da camiseta.
    const claro = !!v.cor.claro;
    const raiz = document.documentElement;
    if (primeiraRenderizacao) {
      primeiraRenderizacao = false;
      UI.aposPrimeiroPintura(function () {
        raiz.classList.toggle("tema-claro", claro);
        UI.gravarTema(claro);
      });
    } else {
      raiz.classList.toggle("tema-claro", claro);
      UI.gravarTema(claro);
    }
    const metaTema = document.getElementById("cor-tema");
    if (metaTema) metaTema.setAttribute("content", claro ? "#d2cfc8" : "#0b0b0c");
    if (params.get("p") !== v.id) {
      params.set("p", v.id);
      history.replaceState(null, "", "produto.html?" + params.toString());
    }

    main.className = "";
    main.innerHTML =
      '<div class="produto">' +
        '<div class="galeria">' +
          '<div class="galeria__principal">' +
            '<span class="galeria__num" aria-hidden="true">nº ' + UI.numero(v) + "</span>" +
            '<span id="principal">' + svg(v, vista) + "</span>" +
          "</div>" +
          '<div class="galeria__miniaturas" role="tablist" aria-label="Fotos">' +
            VISTAS.map(function (x) {
              return '<button type="button" role="tab" data-vista="' + x[0] + '" aria-selected="' + (vista === x[0]) + '" title="' + x[1] + '">' + svg(v, x[0]) + "</button>";
            }).join("") +
          "</div>" +
        "</div>" +
        '<div class="compra">' +
          '<p class="migalha mono"><a href="index.html#catalogo">Catálogo</a><span aria-hidden="true">/</span><a href="index.html#catalogo">Drop 001</a><span aria-hidden="true">/</span><span>nº ' + UI.numero(v) + "</span></p>" +
          "<h1>" + UI.curto(p) + "</h1>" +
          '<p class="preco">' + L.brl(p.preco) + "</p>" +
          '<span class="rotulo">Cor <b>' + v.cor.nome + "</b></span>" +
          '<div class="cores" role="group" aria-label="Cor">' +
            mesma.map(function (x) {
              return '<button type="button" data-cor="' + x.id + '" style="--c:' + x.cor.hex + '" aria-pressed="' + (x.id === v.id) + '" title="' + x.cor.nome + '" aria-label="' + x.cor.nome + '"></button>';
            }).join("") +
          "</div>" +
          '<span class="rotulo rotulo--tam">Tamanho <b>' + (tamanho || "Escolha") + "</b></span>" +
          '<div class="tam" role="group" aria-label="Tamanho">' + tamButtons(v) + "</div>" +
          '<p class="caimento">' + CORACAO + "<span>Oversized. Se você usa M, o M continua sendo o M.</span></p>" +
          ctaHTML() +
          '<div class="acordeoes">' +
            '<details open><summary>Descrição</summary><div class="corpo"><p>' + p.desc + "</p><p>" + L.MATERIAL + "</p></div></details>" +
            '<details><summary>Medidas</summary><div class="corpo">' + medidasHTML() + "</div></details>" +
          "</div>" +
        "</div>" +
      "</div>" +
      (outras.length ? '<section class="tambem" aria-label="Também no drop"><div class="tambem__cab revela"><h2>Também no drop</h2><a class="mono" href="index.html#catalogo">Ver tudo</a></div><div class="grade">' + outras.map(UI.cardHTML).join("") + "</div></section>" : "");

    barra.innerHTML =
      '<span class="preco">' + L.brl(p.preco) + "</span>" +
      '<div class="tam" role="group" aria-label="Tamanho">' + tamButtons(v) + "</div>" +
      ctaHTML();
    barra.hidden = false;

    main.addEventListener("click", aoClicar);
    barra.addEventListener("click", aoClicar);
    UI.revelar(main);
  }

  function aoClicar(e) {
    const cor = e.target.closest("[data-cor]");
    const tam = e.target.closest("[data-tam]");
    const vis = e.target.closest("[data-vista]");
    if (cor) {
      variante = L.variantePorId(cor.getAttribute("data-cor"));
      if (tamanho && !variante.estoque[tamanho]) tamanho = null;
      render();
    } else if (tam && !tam.disabled) {
      tamanho = tam.getAttribute("data-tam") === tamanho ? null : tam.getAttribute("data-tam");
      render();
    } else if (vis) {
      vista = vis.getAttribute("data-vista");
      render();
    }
  }

  render();
})();

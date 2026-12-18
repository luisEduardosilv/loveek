/* Protótipo B — página do produto */
(function () {
  const L = window.LOVEEK;
  const UI = window.LOVEEK_UI;
  const main = document.getElementById("produto");
  const barra = document.getElementById("barra-mobile");

  const params = new URLSearchParams(location.search);
  let variante = L.variantePorId(params.get("p")) || L.variantes()[0];
  let tamanho = null;

  function svg(v, vista, extra) {
    return teeSVG(Object.assign({
      cor: v.cor.hex, tinta: v.cor.tinta, estampa: v.produto.estampa, vista: vista,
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
    return '<a class="cta" href="' + L.linkWhatsApp(L.mensagem(variante, tamanho)) + '" target="_blank" rel="noopener">' + window.WHATS_ICON + "Pedir no WhatsApp</a>";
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
    if (params.get("p") !== v.id) {
      params.set("p", v.id);
      history.replaceState(null, "", "produto.html?" + params.toString());
    }

    main.innerHTML =
      '<div class="produto">' +
        '<div class="fotos">' +
          "<figure>" + svg(v, "costas") + "</figure>" +
          "<figure>" + svg(v, "frente") + "</figure>" +
          "<figure>" + svg(v, "detalhe") + "</figure>" +
        "</div>" +
        '<div class="compra">' +
          '<p class="migalha"><a href="index.html#catalogo">Catálogo</a><span>/</span><span>Drop 001</span></p>' +
          "<h1>" + UI.curto(p) + "<br>" + v.cor.nome + "</h1>" +
          '<p class="preco">' + L.brl(p.preco) + "</p>" +
          '<span class="rotulo">Cor <b>' + v.cor.nome + "</b></span>" +
          '<div class="cores" role="group" aria-label="Cor">' +
            mesma.map(function (x) {
              return '<button type="button" data-cor="' + x.id + '" style="--c:' + x.cor.hex + '" aria-pressed="' + (x === v) + '" aria-label="' + x.cor.nome + '"></button>';
            }).join("") +
          "</div>" +
          '<span class="rotulo rotulo--tam">Tamanho <b>' + (tamanho || "Escolha") + "</b></span>" +
          '<div class="tam" role="group" aria-label="Tamanho">' + tamButtons(v) + "</div>" +
          '<p class="caimento">Oversized. Se você usa M, o M continua sendo o M.</p>' +
          ctaHTML() +
          '<div class="acordeoes">' +
            '<details open><summary>Descrição</summary><div class="corpo"><p>' + p.desc + "</p><p>" + L.MATERIAL + "</p></div></details>" +
            '<details><summary>Medidas</summary><div class="corpo">' + medidasHTML() + "</div></details>" +
          "</div>" +
        "</div>" +
      "</div>" +
      (outras.length ? '<section class="tambem"><h2>Também no drop</h2><div class="grade">' + outras.map(UI.cardHTML).join("") + "</div></section>" : "");

    barra.innerHTML =
      '<span class="preco">' + L.brl(p.preco) + "</span>" +
      '<div class="tam" role="group" aria-label="Tamanho">' + tamButtons(v) + "</div>" +
      ctaHTML();
    barra.hidden = false;

    main.querySelector(".compra").addEventListener("click", aoClicar);
    const relacionados = main.querySelector(".tambem .grade");
    if (relacionados) relacionados.addEventListener("click", UI.pedidoRapido);
  }

  function aoClicar(e) {
    const cor = e.target.closest("[data-cor]");
    const tam = e.target.closest("[data-tam]");
    if (cor) {
      variante = L.variantePorId(cor.getAttribute("data-cor"));
      if (tamanho && !variante.estoque[tamanho]) tamanho = null;
      render();
    } else if (tam && !tam.disabled) {
      tamanho = tam.getAttribute("data-tam") === tamanho ? null : tam.getAttribute("data-tam");
      render();
    }
  }
  barra.addEventListener("click", aoClicar);

  render();
})();

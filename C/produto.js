/* Protótipo C — ficha do produto */
(function () {
  const L = window.LOVEEK;
  const UI = window.LOVEEK_UI;
  const main = document.getElementById("produto");
  const barra = document.getElementById("barra-mobile");
  const VISTAS = [["costas", "Costas"], ["frente", "Frente"], ["detalhe", "Estampa"]];

  const params = new URLSearchParams(location.search);
  let variante = L.variantePorId(params.get("p")) || L.variantes()[0];
  let tamanho = null;
  let vista = "costas";

  function svg(v, vistaAtual) {
    return teeSVG({ cor: v.cor.hex, tinta: v.cor.tinta, estampa: v.produto.estampa, vista: vistaAtual, label: v.produto.nome + " " + v.cor.nome });
  }

  function tamButtons(v) {
    return L.TAMANHOS.map(function (t) {
      const out = !v.estoque[t];
      return '<button type="button" data-tam="' + t + '"' + (out ? " disabled" : "") + ' aria-pressed="' + (tamanho === t) + '"' + (out ? ' title="Esgotado"' : "") + "><span>" + t + "</span></button>";
    }).join("");
  }

  function ctaHTML() {
    if (!tamanho) return '<a class="cta mono" aria-disabled="true"><span>Pedir pelo WhatsApp</span><span>escolha o tamanho</span></a>';
    return '<a class="cta mono" href="' + L.linkWhatsApp(L.mensagem(variante, tamanho)) + '" target="_blank" rel="noopener"><span>Pedir pelo WhatsApp · ' + tamanho + "</span><span>→</span></a>";
  }

  function medidasHTML() {
    const linhas = L.TAMANHOS.map(function (t) {
      const m = L.MEDIDAS[t];
      return "<tr><th>" + t + "</th><td>" + m[0] + "</td><td>" + m[1] + "</td><td>" + m[2] + "</td></tr>";
    }).join("");
    return '<table class="medidas"><thead><tr><th>tam</th><th>largura</th><th>comprimento</th><th>manga</th></tr></thead><tbody>' + linhas + "</tbody></table>";
  }

  function render() {
    const v = variante;
    const p = v.produto;
    const mesma = L.variantes().filter(function (x) { return x.produto === p; });
    document.title = p.nome + " — LOVEEK®";
    if (params.get("p") !== v.id) {
      params.set("p", v.id);
      history.replaceState(null, "", "produto.html?" + params.toString());
    }

    main.className = "";
    main.innerHTML =
      '<div class="ficha">' +
        '<section class="ficha__foto">' +
          '<div class="ficha__vistas" role="group" aria-label="Vista">' +
            VISTAS.map(function (x) { return '<button type="button" data-vista="' + x[0] + '" aria-pressed="' + (vista === x[0]) + '">' + x[1] + "</button>"; }).join("") +
          "</div>" +
          "<figure>" + svg(v, vista) + "</figure>" +
        "</section>" +
        '<section class="ficha__info">' +
          '<p class="migalha mono">Catálogo 001 · nº ' + UI.numero(v) + "</p>" +
          "<h1>" + UI.curto(p) + "</h1>" +
          '<dl class="specs mono">' +
            "<div><dt>Modelo</dt><dd>" + p.nome + "</dd></div>" +
            "<div><dt>Cor</dt><dd>" + v.cor.nome + "</dd></div>" +
            '<div class="preco-escondivel"><dt>Preço</dt><dd>' + L.brl(p.preco) + "</dd></div>" +
            "<div><dt>Caimento</dt><dd>Oversized — o M continua sendo o M</dd></div>" +
            "<div><dt>Tecido</dt><dd>100% algodão · 220 g/m²</dd></div>" +
          "</dl>" +
          '<div class="bloco"><h2 class="mono">01 · Cor</h2><div class="cores" role="group" aria-label="Cor">' +
            mesma.map(function (x) {
              return '<button type="button" data-cor="' + x.id + '" style="--c:' + x.cor.hex + '" aria-pressed="' + (x === v) + '"><i></i>' + x.cor.nome + "</button>";
            }).join("") +
          "</div></div>" +
          '<div class="bloco bloco--tam"><h2 class="mono">02 · Tamanho</h2>' +
            '<div class="tam" role="group" aria-label="Tamanho">' + tamButtons(v) + "</div>" +
            '<p class="nota mono">riscado = esgotado</p>' +
          "</div>" +
          '<div class="bloco"><h2 class="mono">03 · Pedido</h2>' + ctaHTML() + "</div>" +
          '<div class="bloco"><h2 class="mono">Medidas (cm)</h2>' + medidasHTML() + "</div>" +
        "</section>" +
      "</div>";

    barra.innerHTML =
      '<span class="preco mono">' + L.brl(p.preco) + "</span>" +
      '<div class="tam" role="group" aria-label="Tamanho">' + tamButtons(v) + "</div>" +
      ctaHTML();
    barra.hidden = false;
    main.querySelector(".ficha__info").addEventListener("click", aoClicar);
    main.querySelector(".ficha__foto").addEventListener("click", aoClicar);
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
  barra.addEventListener("click", aoClicar);

  render();
})();

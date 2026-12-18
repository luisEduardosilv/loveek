/* Protótipo C — índice do catálogo (home) */
(function () {
  const L = window.LOVEEK;

  const WHATS_ICON =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  window.WHATS_ICON = WHATS_ICON;

  const logoTopo = document.getElementById("logo-topo");
  if (logoTopo) logoTopo.innerHTML = logo("wordmark");
  const dadoModelos = document.getElementById("dado-modelos");
  const dadoVariantes = document.getElementById("dado-variantes");
  if (dadoModelos) dadoModelos.textContent = L.PRODUTOS.length + (L.PRODUTOS.length === 1 ? " modelo" : " modelos");
  if (dadoVariantes) dadoVariantes.textContent = L.variantes().length + (L.variantes().length === 1 ? " variação" : " variações");

  function curto(produto) {
    return produto.nome.replace(/^Camiseta /, "");
  }
  function pad(n) {
    return String(n).padStart(2, "0");
  }

  const TODAS = L.variantes();
  const escolhas = {};   // variação -> tamanho escolhido na linha
  const vistas = {};     // variação -> vista no painel

  function numero(v) {
    return pad(TODAS.findIndex(function (x) { return x.id === v.id; }) + 1);
  }

  function tamButtons(v) {
    return L.TAMANHOS.map(function (t) {
      const out = !v.estoque[t];
      return '<button type="button" data-tam="' + t + '"' + (out ? " disabled" : "") + ' aria-pressed="' + (escolhas[v.id] === t) + '"' + (out ? ' title="Esgotado"' : "") + "><span>" + t + "</span></button>";
    }).join("");
  }

  function pedirHTML(v) {
    const t = escolhas[v.id];
    if (!t) return '<a class="linha__pedir mono" aria-disabled="true">Pedir</a>';
    return '<a class="linha__pedir mono" href="' + L.linkWhatsApp(L.mensagem(v, t)) + '" target="_blank" rel="noopener">Pedir ' + t + " →</a>";
  }

  function linhaHTML(v) {
    const out = !L.temEstoque(v);
    return (
      '<li class="linha' + (out ? " linha--out" : "") + '" data-id="' + v.id + '" aria-selected="' + (selecionada && selecionada.id === v.id) + '">' +
        '<button type="button" class="linha__sel" data-sel="' + v.id + '">' +
          '<span class="num mono">' + numero(v) + "</span>" +
          '<span class="linha__nome">' + curto(v.produto) + "</span>" +
          '<span class="linha__cor">' + v.cor.nome + "</span>" +
        "</button>" +
        '<div class="linha__tam" role="group" aria-label="Tamanho">' + tamButtons(v) + "</div>" +
        '<span class="linha__preco mono">' + L.brl(v.produto.preco) + "</span>" +
        pedirHTML(v) +
      "</li>"
    );
  }

  let selecionada = TODAS[0];
  const previsao = document.getElementById("previsao");

  function renderPrevisao() {
    if (!previsao || !selecionada) return;
    const v = selecionada;
    const vista = vistas[v.id] || "costas";
    previsao.innerHTML =
      '<div class="previsao__topo">' +
        '<div class="previsao__vistas" role="group" aria-label="Vista">' +
          '<button type="button" data-vista="costas" aria-pressed="' + (vista === "costas") + '">Costas</button>' +
          '<button type="button" data-vista="frente" aria-pressed="' + (vista === "frente") + '">Frente</button>' +
        "</div>" +
        '<span class="mono">nº ' + numero(v) + "</span>" +
      "</div>" +
      "<figure>" + teeSVG({ cor: v.cor.hex, tinta: v.cor.tinta, estampa: v.produto.estampa, vista: vista, label: v.produto.nome + " " + v.cor.nome }) + "</figure>" +
      '<div class="previsao__pe"><h2>' + curto(v.produto) + '</h2><a href="produto.html?p=' + v.id + '">Abrir ficha →</a></div>';
  }

  function atualizarLinha(li) {
    const v = L.variantePorId(li.getAttribute("data-id"));
    li.querySelector(".linha__tam").innerHTML = tamButtons(v);
    li.querySelector(".linha__pedir").outerHTML = pedirHTML(v);
  }

  window.LOVEEK_UI = {
    curto: curto,
    numero: numero,
    selecionar: function (v) { selecionada = v; renderPrevisao(); },
  };

  const fala = L.linkWhatsApp("Olá, LoveeK!");
  ["whats-topo", "whats-rodape"].forEach(function (id) {
    const a = document.getElementById(id);
    if (a) a.href = fala;
  });

  const linhas = document.getElementById("linhas");
  if (!linhas) return;

  const contagem = document.getElementById("contagem");
  const vazio = document.getElementById("vazio");
  const busca = document.getElementById("busca");
  const tamanho = document.getElementById("tamanho");
  const ordem = document.getElementById("ordem");
  const estado = { busca: "", tamanho: "", ordem: "destaque" };

  L.TAMANHOS.forEach(function (t) {
    tamanho.insertAdjacentHTML("beforeend", '<option value="' + t + '">' + t + "</option>");
  });

  busca.addEventListener("input", function () { estado.busca = busca.value.trim().toLowerCase(); render(); });
  tamanho.addEventListener("change", function () { estado.tamanho = tamanho.value; render(); });
  ordem.addEventListener("change", function () { estado.ordem = ordem.value; render(); });

  // Seleção da linha (atualiza o painel) e escolha de tamanho (habilita o pedido)
  linhas.addEventListener("click", function (e) {
    const sel = e.target.closest("[data-sel]");
    const tam = e.target.closest("[data-tam]");
    if (sel) {
      selecionada = L.variantePorId(sel.getAttribute("data-sel"));
      linhas.querySelectorAll(".linha").forEach(function (li) { li.setAttribute("aria-selected", String(li.getAttribute("data-id") === selecionada.id)); });
      renderPrevisao();
    } else if (tam && !tam.disabled) {
      const li = tam.closest(".linha");
      const v = L.variantePorId(li.getAttribute("data-id"));
      const t = tam.getAttribute("data-tam");
      escolhas[v.id] = escolhas[v.id] === t ? null : t;
      atualizarLinha(li);
    }
  });
  if (previsao) {
    previsao.addEventListener("click", function (e) {
      const b = e.target.closest("[data-vista]");
      if (!b || !selecionada) return;
      vistas[selecionada.id] = b.getAttribute("data-vista");
      renderPrevisao();
    });
  }

  function render() {
    let lista = TODAS.filter(function (v) {
      const alvo = (v.produto.nome + " " + v.cor.nome).toLowerCase();
      if (estado.busca && !alvo.includes(estado.busca)) return false;
      if (estado.tamanho && !v.estoque[estado.tamanho]) return false;
      return true;
    });
    if (estado.ordem === "menor-preco") lista = lista.slice().sort(function (a, b) { return a.produto.preco - b.produto.preco; });
    if (estado.ordem === "maior-preco") lista = lista.slice().sort(function (a, b) { return b.produto.preco - a.produto.preco; });
    linhas.innerHTML = lista.map(linhaHTML).join("");
    vazio.hidden = lista.length > 0;
    contagem.textContent = lista.length + (lista.length === 1 ? " variação" : " variações");
    if (lista.length && !lista.some(function (v) { return v.id === selecionada.id; })) {
      selecionada = lista[0];
      renderPrevisao();
    }
  }

  render();
  renderPrevisao();
})();

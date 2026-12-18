/* Protótipo B — catálogo (home) */
(function () {
  const L = window.LOVEEK;

  const WHATS_ICON =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  window.WHATS_ICON = WHATS_ICON;

  const logoTopo = document.getElementById("logo-topo");
  if (logoTopo) logoTopo.innerHTML = logo("wordmark");

  function curto(produto) {
    return produto.nome.replace(/^Camiseta /, "");
  }

  // Tamanho escolhido direto no card (pedido rápido), por variação.
  const escolhas = {};

  function tamButtons(v) {
    return L.TAMANHOS.map(function (t) {
      const out = !v.estoque[t];
      return '<button type="button" data-tam="' + t + '"' + (out ? " disabled" : "") + ' aria-pressed="' + (escolhas[v.id] === t) + '"' +
        (out ? ' title="Esgotado"' : "") + "><span>" + t + "</span></button>";
    }).join("");
  }

  function ctaHTML(v) {
    const t = escolhas[v.id];
    if (!t) return "";
    return '<a class="card__cta" href="' + L.linkWhatsApp(L.mensagem(v, t)) + '" target="_blank" rel="noopener">' + WHATS_ICON + "Pedir no WhatsApp · " + t + "</a>";
  }

  function cardHTML(v) {
    const esgotado = !L.temEstoque(v);
    const svg = { cor: v.cor.hex, tinta: v.cor.tinta, estampa: v.produto.estampa, label: v.produto.nome + " " + v.cor.nome };
    return (
      '<article class="card' + (esgotado ? " card--out" : "") + '" data-id="' + v.id + '">' +
        '<a class="card__foto" href="produto.html?p=' + v.id + '" aria-label="' + v.produto.nome + " " + v.cor.nome + '">' +
          teeSVG(Object.assign({ vista: "costas", className: "costas" }, svg)) +
          teeSVG(Object.assign({ vista: "frente", className: "frente" }, svg)) +
          (esgotado ? '<span class="card__selo">Esgotado</span>' : "") +
        "</a>" +
        "<h3><a href=\"produto.html?p=" + v.id + '">' + curto(v.produto) + "<span>" + v.cor.nome + "</span></a></h3>" +
        '<p class="preco">' + L.brl(v.produto.preco) + "</p>" +
        '<div class="card__tam" role="group" aria-label="Tamanho">' + tamButtons(v) + "</div>" +
        ctaHTML(v) +
      "</article>"
    );
  }

  const UI = window.LOVEEK_UI = { curto: curto, cardHTML: cardHTML, escolhas: escolhas };

  const whatsRodape = document.getElementById("whats-rodape");
  const whatsFlutuante = document.getElementById("whats-flutuante");
  const fala = L.linkWhatsApp("Olá, LoveeK!");
  if (whatsRodape) whatsRodape.href = fala;
  if (whatsFlutuante) { whatsFlutuante.href = fala; whatsFlutuante.innerHTML = WHATS_ICON; }

  const grade = document.getElementById("grade");
  if (!grade) return;

  const contagem = document.getElementById("contagem");
  const vazio = document.getElementById("vazio");
  const busca = document.getElementById("busca");
  const ordem = document.getElementById("ordem");
  const estado = { busca: "", tamanhos: [], cores: [], ordem: "destaque" };

  // Filtros em painel (tamanho e cor)
  document.querySelectorAll(".filtro").forEach(function (filtro) {
    const tipo = filtro.getAttribute("data-filtro");
    const botao = filtro.querySelector("button");
    const painel = filtro.querySelector(".painel");
    const opcoes = tipo === "tamanho" ? L.TAMANHOS : Object.keys(L.CORES).map(function (c) { return [c, L.CORES[c].nome]; });
    opcoes.forEach(function (op) {
      const valor = tipo === "tamanho" ? op : op[0];
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = tipo === "tamanho" ? op : op[1];
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        const lista = estado[tipo === "tamanho" ? "tamanhos" : "cores"];
        const i = lista.indexOf(valor);
        if (i >= 0) lista.splice(i, 1); else lista.push(valor);
        b.setAttribute("aria-pressed", i >= 0 ? "false" : "true");
        render();
      });
      painel.appendChild(b);
    });
    botao.addEventListener("click", function (e) {
      e.stopPropagation();
      const aberto = filtro.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", String(aberto));
      document.querySelectorAll(".filtro").forEach(function (f) { if (f !== filtro) { f.classList.remove("aberto"); f.querySelector("button").setAttribute("aria-expanded", "false"); } });
    });
    painel.addEventListener("click", function (e) { e.stopPropagation(); });
  });
  document.addEventListener("click", function () {
    document.querySelectorAll(".filtro").forEach(function (f) { f.classList.remove("aberto"); f.querySelector("button").setAttribute("aria-expanded", "false"); });
  });

  busca.addEventListener("input", function () { estado.busca = busca.value.trim().toLowerCase(); render(); });
  ordem.addEventListener("change", function () { estado.ordem = ordem.value; render(); });

  // Pedido rápido: escolher tamanho no card
  function pedidoRapido(e) {
    const b = e.target.closest("[data-tam]");
    if (!b || b.disabled) return false;
    const card = b.closest(".card");
    const v = L.variantePorId(card.getAttribute("data-id"));
    const t = b.getAttribute("data-tam");
    escolhas[v.id] = escolhas[v.id] === t ? null : t;
    card.querySelector(".card__tam").innerHTML = tamButtons(v);
    const antigo = card.querySelector(".card__cta");
    if (antigo) antigo.remove();
    card.insertAdjacentHTML("beforeend", ctaHTML(v));
    return true;
  }
  UI.pedidoRapido = pedidoRapido;
  grade.addEventListener("click", pedidoRapido);

  function render() {
    let lista = L.variantes().filter(function (v) {
      const alvo = (v.produto.nome + " " + v.cor.nome).toLowerCase();
      if (estado.busca && !alvo.includes(estado.busca)) return false;
      if (estado.tamanhos.length && !estado.tamanhos.some(function (t) { return v.estoque[t]; })) return false;
      if (estado.cores.length && estado.cores.indexOf(v.corId) < 0) return false;
      return true;
    });
    if (estado.ordem === "menor-preco") lista = lista.slice().sort(function (a, b) { return a.produto.preco - b.produto.preco; });
    if (estado.ordem === "maior-preco") lista = lista.slice().sort(function (a, b) { return b.produto.preco - a.produto.preco; });
    grade.innerHTML = lista.map(cardHTML).join("");
    vazio.hidden = lista.length > 0;
    contagem.textContent = lista.length + (lista.length === 1 ? " item" : " itens");
    document.querySelectorAll(".filtro").forEach(function (f) {
      const tipo = f.getAttribute("data-filtro");
      const ativo = tipo === "tamanho" ? estado.tamanhos.length > 0 : estado.cores.length > 0;
      f.classList.toggle("ativo", ativo);
    });
  }

  render();
})();

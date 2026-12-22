// Catálogo da LoveeK — Drop 001.
// WHATSAPP: número da loja no formato DDI + DDD + número, só dígitos.
// Fotos: _base/fotos/<camiseta>-<cor>-<vista>-<600|1200>.jpg, geradas por ferramentas/gerar_fotos.py
// a partir do que está em material/camisetas/.
window.LOVEEK = (function () {
  const WHATSAPP = "5549988450666";
  const INSTAGRAM = "https://www.instagram.com/loveek.streetwear";
  const DROP = "DROP 001";
  const FOTOS = "_base/fotos/";

  const TAMANHOS = ["P", "M", "G", "GG"];

  // Medidas em cm, com a peça estendida: [largura, comprimento, manga]
  const MEDIDAS = {
    P: [52, 71, 24],
    M: [55, 73, 25],
    G: [58, 75, 26],
    GG: [61, 77, 27],
  };
  const NOTA_MEDIDAS = "Medidas em cm, com a peça estendida.";

  // claro: true → a página do produto troca para o tema claro (fundo cinza claro) com fade.
  const CORES = {
    branco: { nome: "Branco", hex: "#f1f0ec", claro: true },
    preto: { nome: "Preto", hex: "#17171a" },
  };

  const cheio = function () { return { P: 1, M: 1, G: 1, GG: 1 }; };

  // vistas: as fotos que existem da camiseta.
  const PRODUTOS = [
    {
      id: "flame",
      nome: "Loveek Flame",
      preco: 79.9,
      vistas: ["frente", "costas"],
      desc: "Coração partido no peito e Loveek em chamas nas costas.",
      cores: { branco: cheio(), preto: cheio() },
    },
    {
      id: "katana",
      nome: "Loveek Skull Katana",
      preco: 79.9,
      vistas: ["frente", "costas"],
      desc: "Loveek derretendo no peito e caveira com katana nas costas.",
      cores: { branco: cheio(), preto: cheio() },
    },
    {
      id: "basic",
      nome: "Loveek Basic",
      preco: 54.9,
      vistas: ["frente"],
      desc: "Só o wordmark Loveek® no peito.",
      cores: { branco: cheio(), preto: cheio() },
    },
  ];

  const MATERIAL = "100% algodão · gola canelada · modelagem oversized · pode encolher até 5%";

  function brl(v) {
    return "R$ " + v.toFixed(2).replace(".", ",");
  }

  function produtoPorId(id) {
    return PRODUTOS.find(function (p) { return p.id === id; }) || null;
  }

  // Todas as variações (camiseta + cor) em lista plana: primeiro as claras, depois as escuras.
  function variantes() {
    const lista = [];
    Object.keys(CORES).forEach(function (corId) {
      PRODUTOS.forEach(function (p) {
        if (!p.cores[corId]) return;
        lista.push({ id: p.id + "-" + corId, produto: p, corId: corId, cor: CORES[corId], estoque: p.cores[corId], vistas: p.vistas });
      });
    });
    return lista;
  }

  function variantePorId(id) {
    return variantes().find(function (v) { return v.id === id; }) || null;
  }

  function temEstoque(variante) {
    return TAMANHOS.some(function (t) { return variante.estoque[t]; });
  }

  function fotoSrc(v, vista, largura) {
    return FOTOS + v.id + "-" + vista + "-" + largura + ".jpg";
  }

  // <img> da camiseta: carrega a versão de 600 ou 1200 px conforme a tela.
  // opcoes: { classe, sizes, eager } — eager para a foto principal da página do produto.
  function fotoHTML(v, vista, opcoes) {
    const o = opcoes || {};
    const alt = v.produto.nome + " " + v.cor.nome + " — " + (vista === "costas" ? "costas" : "frente");
    return '<img class="foto' + (o.classe ? " " + o.classe : "") + '" src="' + fotoSrc(v, vista, 600) + '"' +
      ' srcset="' + fotoSrc(v, vista, 600) + " 600w, " + fotoSrc(v, vista, 1200) + ' 1200w"' +
      ' sizes="' + (o.sizes || "50vw") + '" alt="' + alt + '"' +
      (o.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async"></img>';
  }

  function mensagem(variante, tamanho) {
    return [
      "Olá, LoveeK! Quero pedir:",
      variante.produto.nome + " — " + variante.cor.nome,
      "Tamanho: " + tamanho,
      brl(variante.produto.preco),
    ].join("\n");
  }

  // Endereço da página de uma camiseta. No site publicado cada uma tem a própria página (preparar_site.py as gera).
  function pagina(v) {
    return v.id + ".html";
  }

  function linkWhatsApp(texto) {
    return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto);
  }

  return {
    WHATSAPP: WHATSAPP,
    INSTAGRAM: INSTAGRAM,
    DROP: DROP,
    FOTOS: FOTOS,
    TAMANHOS: TAMANHOS,
    MEDIDAS: MEDIDAS,
    NOTA_MEDIDAS: NOTA_MEDIDAS,
    CORES: CORES,
    PRODUTOS: PRODUTOS,
    MATERIAL: MATERIAL,
    brl: brl,
    produtoPorId: produtoPorId,
    variantes: variantes,
    variantePorId: variantePorId,
    temEstoque: temEstoque,
    fotoSrc: fotoSrc,
    fotoHTML: fotoHTML,
    pagina: pagina,
    mensagem: mensagem,
    linkWhatsApp: linkWhatsApp,
  };
})();

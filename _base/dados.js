// Dados de exemplo do catálogo da LoveeK.
// WHATSAPP: número da loja no formato DDI + DDD + número, só dígitos (ex.: 5511999999999).
window.LOVEEK = (function () {
  const WHATSAPP = "5511999999999";
  const INSTAGRAM = "https://www.instagram.com/loveek.streetwear";
  const DROP = "DROP 001";
  const TAMANHOS = ["P", "M", "G", "GG", "XG"];

  // Medidas em cm: [largura, comprimento, manga]
  const MEDIDAS = {
    P: [58, 72, 23],
    M: [60, 74, 24],
    G: [62, 76, 25],
    GG: [64, 78, 26],
    XG: [66, 80, 27],
  };

  // claro: true → a página do produto troca para o tema claro (fundo cinza claro) com fade.
  const CORES = {
    preto: { nome: "Preto", hex: "#17171A", tinta: "#EFECE4" },
    off: { nome: "Off-white", hex: "#F1EEE7", tinta: "#17171A", claro: true },
    chumbo: { nome: "Chumbo", hex: "#4C5058", tinta: "#EFECE4" },
  };

  // Estoque por cor: 1 disponível, 0 esgotado.
  const PRODUTOS = [
    {
      id: "coracao",
      nome: "Camiseta CORAÇÃO",
      preco: 139.9,
      estampa: "heart",
      desc: "Coração partido grande nas costas e pequeno no peito. Silk à base d'água.",
      cores: {
        preto: { P: 1, M: 1, G: 1, GG: 1, XG: 0 },
        off: { P: 1, M: 1, G: 0, GG: 1, XG: 1 },
      },
    },
    {
      id: "seja",
      nome: "Camiseta SEJA.",
      preco: 139.9,
      estampa: "seja",
      desc: "Wordmark SEJA. nas costas e no peito. Silk à base d'água.",
      cores: {
        preto: { P: 1, M: 1, G: 1, GG: 0, XG: 1 },
        off: { P: 1, M: 1, G: 1, GG: 1, XG: 0 },
      },
    },
    {
      id: "wordmark",
      nome: "Camiseta LOVEEK®",
      preco: 139.9,
      estampa: "wordmark",
      desc: "Wordmark Loveek® nas costas e no peito. Silk à base d'água.",
      cores: {
        preto: { P: 1, M: 0, G: 1, GG: 1, XG: 1 },
        chumbo: { P: 1, M: 1, G: 1, GG: 0, XG: 0 },
      },
    },
    {
      id: "urbana",
      nome: "Camiseta URBAN CULTURE",
      preco: 129.9,
      estampa: "urbana",
      desc: "URBAN / CULTURE empilhados nas costas. Silk à base d'água.",
      cores: {
        off: { P: 1, M: 1, G: 1, GG: 1, XG: 1 },
        preto: { P: 0, M: 1, G: 1, GG: 1, XG: 0 },
      },
    },
    {
      id: "original",
      nome: "Camiseta ORIGINALIDADE 001",
      preco: 149.9,
      estampa: "original",
      desc: "ORIGINALIDADE em itálico e o número do drop. Silk à base d'água.",
      cores: {
        preto: { P: 1, M: 1, G: 0, GG: 1, XG: 1 },
        off: { P: 1, M: 1, G: 1, GG: 0, XG: 1 },
      },
    },
  ];

  const MATERIAL = "100% algodão · 220 g/m² · gola canelada · modelagem oversized";

  function brl(v) {
    return "R$ " + v.toFixed(2).replace(".", ",");
  }

  function produtoPorId(id) {
    return PRODUTOS.find(function (p) { return p.id === id; }) || null;
  }

  // Todas as variações (camiseta + cor) em lista plana, na ordem do catálogo.
  function variantes() {
    const lista = [];
    PRODUTOS.forEach(function (p) {
      Object.keys(p.cores).forEach(function (corId) {
        lista.push({ id: p.id + "-" + corId, produto: p, corId: corId, cor: CORES[corId], estoque: p.cores[corId] });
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

  function mensagem(variante, tamanho) {
    return [
      "Olá, LoveeK! Quero pedir:",
      variante.produto.nome + " — " + variante.cor.nome,
      "Tamanho: " + tamanho,
      brl(variante.produto.preco),
    ].join("\n");
  }

  function linkWhatsApp(texto) {
    return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto);
  }

  return {
    WHATSAPP: WHATSAPP,
    INSTAGRAM: INSTAGRAM,
    DROP: DROP,
    TAMANHOS: TAMANHOS,
    MEDIDAS: MEDIDAS,
    CORES: CORES,
    PRODUTOS: PRODUTOS,
    MATERIAL: MATERIAL,
    brl: brl,
    produtoPorId: produtoPorId,
    variantes: variantes,
    variantePorId: variantePorId,
    temEstoque: temEstoque,
    mensagem: mensagem,
    linkWhatsApp: linkWhatsApp,
  };
})();

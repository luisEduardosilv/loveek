/* Protótipo A — página do produto */
(function () {
  const L = window.LOVEEK;
  const UI = window.LOVEEK_UI;
  const main = document.getElementById("produto");
  const barra = document.getElementById("barra-mobile");
  const CORACAO = '<svg viewBox="7.5 23.5 448.5 406" aria-hidden="true" focusable="false" fill="currentColor"><use href="#lk-coracao"/></svg>';

  const params = new URLSearchParams(location.search);
  // A camiseta vem do endereço (produto.html?p=…) ou, no site publicado, da própria página (data-produto no body).
  let variante = L.variantePorId(params.get("p")) || L.variantePorId(document.body.getAttribute("data-produto")) || L.variantes()[0];
  let tamanho = null;
  let vista = 0;                       // posição da foto na galeria
  let primeiraRenderizacao = true;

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
    return '<p class="nota">' + L.NOTA_MEDIDAS + '</p><table class="medidas"><thead><tr><th>Tamanho</th><th>Largura</th><th>Comprimento</th><th>Manga</th></tr></thead><tbody>' + linhas + "</tbody></table>";
  }

  // Galeria: carrossel sem giro com as fotos da camiseta e, embaixo, uma miniatura por foto.
  function galeriaHTML(v) {
    const varias = v.vistas.length > 1;
    return '<div class="galeria__principal identidade-cortes' + (varias ? " carrossel" : "") + '"' + (varias ? ' data-fotos="' + v.vistas.length + '"' : "") + ">" +
        '<span class="galeria__num" aria-hidden="true">nº ' + UI.numero(v) + "</span>" +
        '<div class="carrossel__trilho"' + (varias ? " data-trilho" : "") + ' style="--pos:' + vista + ";--n:" + v.vistas.length + '">' +
          v.vistas.map(function (x) {
            return '<div class="carrossel__slide">' + L.fotoHTML(v, x, { eager: true, sizes: "(min-width: 861px) 50vw, 100vw" }) + "</div>";
          }).join("") +
        "</div>" +
        '<span class="galeria__lente" aria-hidden="true"></span>' +
        (varias ?
          '<button type="button" class="carrossel__seta carrossel__seta--ant" data-dir="-1" aria-label="Foto anterior">' + UI.SETA + "</button>" +
          '<button type="button" class="carrossel__seta carrossel__seta--prox" data-dir="1" aria-label="Próxima foto">' + UI.SETA + "</button>" : "") +
      "</div>" +
      (varias ?
        '<div class="galeria__miniaturas' + (v.vistas.length > 3 ? " galeria__miniaturas--muitas" : "") + '" role="tablist" aria-label="Fotos">' +
          v.vistas.map(function (x, k) {
            return '<button type="button" role="tab" data-indice="' + k + '" data-vista="' + x + '" aria-selected="' + (vista === k) + '">' +
              L.fotoHTML(v, x, { sizes: "(min-width: 861px) 17vw, 30vw" }) + "</button>";
          }).join("") +
        "</div>" : "");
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
    // Trocou de camiseta: o endereço acompanha.
    if (params.get("p") !== v.id && document.body.getAttribute("data-produto") !== v.id) {
      params.set("p", v.id);
      history.replaceState(null, "", L.pagina(v));
    }
    vista = Math.min(vista, v.vistas.length - 1);

    main.className = "";
    main.innerHTML =
      '<div class="produto">' +
        '<div class="galeria">' + galeriaHTML(v) + "</div>" +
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

    // Põe a galeria na foto atual: seta de cada ponta e miniatura marcada.
    const galeria = main.querySelector(".galeria__principal[data-fotos]");
    if (galeria) UI.mostrarFoto(galeria, vista, false);
    ligarLupa(main.querySelector(".galeria__principal"));
    UI.revelar(main);
  }

  function aoClicar(e) {
    if (e.target.closest(".galeria__principal .carrossel__slide")) return abrirLuz();
    const cor = e.target.closest("[data-cor]");
    const tam = e.target.closest("[data-tam]");
    const miniatura = e.target.closest("[data-indice]");
    if (cor) {
      variante = L.variantePorId(cor.getAttribute("data-cor"));
      if (tamanho && !variante.estoque[tamanho]) tamanho = null;
      if (variante.vistas.length <= vista) vista = 0;
      render();
    } else if (tam && !tam.disabled) {
      tamanho = tam.getAttribute("data-tam") === tamanho ? null : tam.getAttribute("data-tam");
      render();
    } else if (miniatura) {
      UI.mostrarFoto(miniatura.closest(".galeria").querySelector(".galeria__principal[data-fotos]"), +miniatura.getAttribute("data-indice"), true);
    }
  }

  // Seta, arrasto ou miniatura: toda troca de foto da galeria passa por aqui, que marca a miniatura correspondente.
  function aoTrocarFoto(e) {
    if (!e.target.matches(".galeria__principal[data-fotos]")) return;
    vista = e.detail.pos;
    main.querySelectorAll(".galeria__miniaturas button").forEach(function (b, k) { b.setAttribute("aria-selected", String(k === vista)); });
    if (lupaAberta()) ampliar();
  }

  // Lupa no computador, como nos produtos da Amazon: com o mouse sobre a foto, um retângulo marca a região e uma janela ao
  // lado mostra a mesma região ampliada. No celular não existe.
  const temHover = window.matchMedia("(hover: hover)").matches;
  const AMPLIACAO = 2;
  const PROPORCAO = 0.9;                                               // a janela tem 90% do tamanho da foto
  const lupa = document.createElement("div");
  lupa.className = "galeria__zoom";
  lupa.setAttribute("aria-hidden", "true");
  document.body.appendChild(lupa);
  let mouse = { clientX: 0, clientY: 0 };
  function lupaAberta() {
    return lupa.classList.contains("galeria__zoom--aberta");
  }
  function ampliar() {
    const principal = main.querySelector(".galeria__principal");
    if (!principal) return;
    const r = principal.getBoundingClientRect();
    const FOLGA = 24;                                                  // da foto até a janela e da janela até a borda da tela
    const inicioDaJanela = r.right + FOLGA;
    // Largura: 80% da foto, ou menos se a janela do navegador for estreita (sem encostar na borda)
    const largura = Math.min(r.width * PROPORCAO, window.innerWidth - inicioDaJanela - FOLGA);
    if (largura < 280) return fecharLupa();
    const altura = r.height * PROPORCAO;                              // 80% da altura, com o topo alinhado ao da foto
    const x = Math.min(Math.max((mouse.clientX - r.left) / r.width, 0), 1);
    const y = Math.min(Math.max((mouse.clientY - r.top) / r.height, 0), 1);
    const regiaoW = largura / AMPLIACAO, regiaoH = altura / AMPLIACAO;   // pedaço da foto que a janela mostra
    const esquerda = Math.min(Math.max(x * r.width - regiaoW / 2, 0), r.width - regiaoW);
    const topo = Math.min(Math.max(y * r.height - regiaoH / 2, 0), r.height - regiaoH);
    principal.querySelector(".galeria__lente").style.cssText = "left:" + esquerda + "px;top:" + topo + "px;width:" + regiaoW + "px;height:" + regiaoH + "px";
    const foto = principal.querySelectorAll(".carrossel__slide")[principal._pos || 0].querySelector("img");
    lupa.style.cssText = "left:" + inicioDaJanela + "px;top:" + r.top + "px;width:" + largura + "px;height:" + altura + "px;background-image:url('" +
      (foto.currentSrc || foto.src).replace(/-600\.jpg$/, "-1200.jpg") + "');background-size:" + r.width * AMPLIACAO + "px " + r.height * AMPLIACAO +
      "px;background-position:" + (-esquerda * AMPLIACAO) + "px " + (-topo * AMPLIACAO) + "px";
    principal.classList.add("galeria__principal--lupa");
    lupa.classList.add("galeria__zoom--aberta");
  }
  function fecharLupa() {
    const principal = main.querySelector(".galeria__principal");
    if (principal) principal.classList.remove("galeria__principal--lupa");
    lupa.classList.remove("galeria__zoom--aberta");
  }
  function ligarLupa(principal) {
    if (!temHover || !principal) return;
    principal.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      mouse = { clientX: e.clientX, clientY: e.clientY };
      if (principal._arrastando) return fecharLupa();                 // durante um arrasto a foto está em movimento
      ampliar();
    });
    principal.addEventListener("pointerleave", fecharLupa);
  }
  window.addEventListener("scroll", fecharLupa, { passive: true });

  // Foto grande: clicar na foto da galeria abre uma tela por cima do site com a foto ampliada, setas, contagem e fechar.
  const FECHAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
  const luz = document.createElement("div");
  luz.className = "luz";
  luz.hidden = true;
  luz.setAttribute("role", "dialog");
  luz.setAttribute("aria-modal", "true");
  luz.setAttribute("aria-label", "Foto do produto");
  document.body.appendChild(luz);
  let origemDoFoco = null;
  let abriuComMouse = false;
  document.addEventListener("pointerdown", function (e) { abriuComMouse = e.pointerType === "mouse"; });
  function abrirLuz() {
    fecharLupa();
    const v = variante;
    const varias = v.vistas.length > 1;
    luz.innerHTML =
      '<button type="button" class="luz__fechar" aria-label="Fechar">' + FECHAR + "</button>" +
      (varias ? '<p class="luz__contagem mono"></p>' : "") +
      '<div class="luz__palco' + (varias ? " carrossel" : "") + '"' + (varias ? ' data-fotos="' + v.vistas.length + '"' : "") + ">" +
        '<div class="carrossel__trilho"' + (varias ? " data-trilho" : "") + ' style="--pos:' + vista + ";--n:" + v.vistas.length + '">' +
          v.vistas.map(function (x) { return '<div class="carrossel__slide">' + L.fotoHTML(v, x, { eager: true, sizes: "92vw" }) + "</div>"; }).join("") +
        "</div>" +
        (varias ?
          '<button type="button" class="carrossel__seta carrossel__seta--ant" data-dir="-1" aria-label="Foto anterior">' + UI.SETA + "</button>" +
          '<button type="button" class="carrossel__seta carrossel__seta--prox" data-dir="1" aria-label="Próxima foto">' + UI.SETA + "</button>" : "") +
      "</div>";
    origemDoFoco = document.activeElement;
    luz.classList.toggle("luz--sem-aro", abriuComMouse);         // aberta com o mouse: o fechar não aparece com o aro do teclado
    luz.hidden = false;
    document.body.classList.add("luz-aberta");
    const palco = luz.querySelector(".luz__palco");
    if (varias) {
      palco.addEventListener("foto", aoTrocarFotoDaLuz);
      UI.mostrarFoto(palco, vista, false);
    }
    luz.querySelector(".luz__fechar").focus({ preventScroll: true });
  }
  function fecharLuz() {
    if (luz.hidden) return;
    luz.hidden = true;
    document.body.classList.remove("luz-aberta");
    if (origemDoFoco && origemDoFoco.focus) origemDoFoco.focus({ preventScroll: true });
  }
  // Trocar de foto na tela grande leva a galeria junto, para ela fechar mostrando a mesma foto.
  function aoTrocarFotoDaLuz(e) {
    vista = e.detail.pos;
    luz.querySelector(".luz__contagem").textContent = (vista + 1) + " / " + variante.vistas.length;
    const galeria = main.querySelector(".galeria__principal[data-fotos]");
    if (galeria) UI.mostrarFoto(galeria, vista, false);
  }
  luz.addEventListener("click", function (e) {
    if (e.target === luz || e.target.closest(".luz__fechar")) fecharLuz();
  });
  document.addEventListener("keydown", function (e) {
    if (luz.hidden) return;
    if (e.key === "Escape") return fecharLuz();
    const seta = luz.querySelector(e.key === "ArrowLeft" ? '[data-dir="-1"]' : e.key === "ArrowRight" ? '[data-dir="1"]' : "");
    if (seta && !seta.hidden) { e.preventDefault(); seta.click(); }
    if (e.key === "Tab") {                                            // mantém o foco dentro da tela grande
      const focos = Array.from(luz.querySelectorAll("button")).filter(function (b) { return !b.hidden; });
      if (e.shiftKey && document.activeElement === focos[0]) { e.preventDefault(); focos[focos.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === focos[focos.length - 1]) { e.preventDefault(); focos[0].focus(); }
    }
  });

  main.addEventListener("click", aoClicar);
  barra.addEventListener("click", aoClicar);
  main.addEventListener("foto", aoTrocarFoto);
  render();
})();

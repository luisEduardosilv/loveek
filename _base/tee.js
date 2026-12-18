// Camisete oversized desenhada em SVG — placeholder até existirem as fotos reais.
// Estampas usam a marca vetorizada (símbolos #lk-coracao e #lk-wordmark de marca.js).
(function () {
  // Traço único: gola → ombro caído → manga → axila → laterais → barra.
  const CORPO =
    "M160,46 C178,40 222,40 240,46 L298,60 C326,86 348,118 360,152 L284,174 " +
    "C290,160 298,146 304,130 L306,292 C236,300 164,300 94,292 L96,130 " +
    "C102,146 110,160 116,174 L40,152 C52,118 74,86 102,60 Z";

  const GOLA = {
    frente: {
      rib: "M160,46 C180,37 220,37 240,46 C237,72 220,88 200,88 C180,88 163,72 160,46 Z",
      furo: "M172,47 C184,43 216,43 228,47 C225,66 213,76 200,76 C187,76 175,66 172,47 Z",
    },
    costas: {
      rib: "M160,46 C180,37 220,37 240,46 C232,56 216,60 200,60 C184,60 168,56 160,46 Z",
      furo: "M173,47 C185,44 215,44 227,47 C221,53 210,55 200,55 C190,55 179,53 173,47 Z",
    },
  };

  function mix(hex, alfa) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.round(((n >> 16) & 255) * (1 - alfa));
    const g = Math.round(((n >> 8) & 255) * (1 - alfa));
    const b = Math.round((n & 255) * (1 - alfa));
    return "#" + [r, g, b].map(function (v) { return v.toString(16).padStart(2, "0"); }).join("");
  }

  const A = 'font-family="Archivo, Arial, sans-serif"';
  const AN = 'font-family="Anton, Impact, sans-serif"';
  const BC = 'font-family="Barlow Condensed, Arial Narrow, sans-serif" font-style="italic" font-weight="700"';
  const TL = 'lengthAdjust="spacingAndGlyphs"';

  function marca(id, x, y, w, h, t) {
    return '<use href="#' + id + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + t + '"/>';
  }

  window.ESTAMPAS = {
    heart: {
      costas: function (t) { return marca("lk-coracao", 126, 76, 148, 133.5, t); },
      frente: function (t) { return marca("lk-coracao", 138, 97, 36, 32.5, t); },
    },
    wordmark: {
      costas: function (t) {
        return marca("lk-wordmark", 104, 116, 192, 28.3, t) +
          '<text x="200" y="166" text-anchor="middle" ' + A + ' font-weight="600" font-size="9" letter-spacing="4" textLength="86" ' + TL + ' fill="' + t + '">STREETWEAR</text>';
      },
      frente: function (t) { return marca("lk-wordmark", 134, 97, 76, 11.2, t); },
    },
    seja: {
      costas: function (t) {
        return '<text x="200" y="156" text-anchor="middle" ' + AN + ' font-size="86" textLength="190" ' + TL + ' fill="none" stroke="' + t + '" stroke-width="1.8">SEJA.</text>' +
          marca("lk-coracao", 186, 168, 28, 25.3, t);
      },
      frente: function (t) {
        return '<text x="200" y="112" text-anchor="middle" ' + AN + ' font-size="17" letter-spacing=".5" fill="' + t + '">SEJA.</text>';
      },
    },
    urbana: {
      costas: function (t) {
        return (
          '<text x="200" y="146" text-anchor="middle" ' + AN + ' font-size="50" textLength="172" ' + TL + ' fill="' + t + '">URBAN</text>' +
          '<text x="200" y="196" text-anchor="middle" ' + AN + ' font-size="50" textLength="172" ' + TL + ' fill="' + t + '">CULTURE</text>'
        );
      },
      frente: function (t) {
        return (
          '<text x="200" y="106" text-anchor="middle" ' + A + ' font-weight="700" font-size="10" letter-spacing="2.4" fill="' + t + '">URBAN</text>' +
          '<text x="200" y="118" text-anchor="middle" ' + A + ' font-weight="700" font-size="10" letter-spacing="2.4" fill="' + t + '">CULTURE</text>'
        );
      },
    },
    original: {
      costas: function (t) {
        return (
          '<text x="200" y="140" text-anchor="middle" ' + BC + ' font-size="36" textLength="172" ' + TL + ' fill="' + t + '">ORIGINALIDADE</text>' +
          '<text x="200" y="212" text-anchor="middle" ' + AN + ' font-size="78" textLength="140" ' + TL + ' fill="' + t + '">001</text>'
        );
      },
      frente: function (t) {
        return '<text x="200" y="112" text-anchor="middle" ' + AN + ' font-size="16" fill="' + t + '">001</text>';
      },
    },
  };

  let sequencia = 0;

  // opts: { cor, tinta, estampa, vista: "frente" | "costas" | "detalhe", className, label, zoom }
  window.teeSVG = function (opts) {
    const cor = opts.cor;
    const vista = opts.vista || "frente";
    const escuro = mix(cor, 0.07);
    const sombra = mix(cor, 0.05);
    const contorno = opts.contorno === false ? "none" : mix(cor, 0.22);
    const tinta = opts.tinta;
    const estampa = window.ESTAMPAS[opts.estampa];
    const gola = GOLA[vista === "costas" ? "costas" : "frente"];
    const detalhe = vista === "detalhe";
    const vb = detalhe ? (opts.zoom || "60 66 280 150") : "0 0 400 340";
    const clip = "tee-clip-" + (++sequencia);
    const print = estampa[vista === "frente" ? "frente" : "costas"](tinta);

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" class="' + (opts.className || "") + '" role="img" aria-label="' + (opts.label || "Camiseta") + '">' +
        '<defs><clipPath id="' + clip + '"><path d="' + CORPO + '"/></clipPath></defs>' +
        '<path d="' + CORPO + '" fill="' + cor + '" stroke="' + contorno + '" stroke-width="1"/>' +
        '<g clip-path="url(#' + clip + ')">' +
          '<path d="M94,292 C164,300 236,300 306,292 L305,283 C236,290 164,290 95,283 Z" fill="' + escuro + '"/>' +
          '<path d="M40,152 L116,174 L119,164 L44,142 Z" fill="' + escuro + '"/>' +
          '<path d="M360,152 L284,174 L281,164 L356,142 Z" fill="' + escuro + '"/>' +
          '<g>' + print + '</g>' +
        '</g>' +
        '<path d="M160,46 L102,60 M240,46 L298,60" stroke="' + escuro + '" stroke-width="1.3" fill="none"/>' +
        '<path d="' + gola.rib + '" fill="' + cor + '" stroke="' + escuro + '" stroke-width="1"/>' +
        '<path d="' + gola.furo + '" fill="' + sombra + '"/>' +
      '</svg>'
    );
  };
})();

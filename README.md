# LoveeK® — catálogo

Vitrine das camisetas oversized da LoveeK: a pessoa busca a peça, escolhe cor e tamanho e o pedido abre já escrito no WhatsApp.

- `/` — índice dos protótipos
- `/A/` — Preto editorial (direção principal)
- `/B/` — Branco limpo, com pedido rápido no card
- `/C/` — Índice / brutalista, em lista

Site estático (HTML, CSS e JS puros), sem build.

## Editar

- Produtos, cores, estoque, preços e medidas: `_base/dados.js` (a variável `WHATSAPP` guarda o número da loja).
- Marca vetorizada (coração e wordmark): `_base/marca/`.
- As camisetas ainda são desenhos em SVG (`_base/tee.js`) no lugar das fotos.

## Publicar

`python3 -I ferramentas/preparar_site.py` regera esta pasta e `ferramentas/publicar_github.py` envia ao GitHub e liga o GitHub Pages.

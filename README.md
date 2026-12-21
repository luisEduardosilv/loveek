# LoveeK® — site oficial

Vitrine das camisetas oversized da LoveeK: a pessoa busca a peça, escolhe cor e tamanho e o pedido abre já escrito no WhatsApp.

Site estático (HTML, CSS e JS puros), publicado no GitHub Pages em https://luiseduardosilv.github.io/loveek/

- `/` — catálogo (tela inicial)
- `/produto.html?p=<camiseta>-<cor>` — detalhes do item (por exemplo `flame-preto`)
- `/A/` — endereço antigo do catálogo; redireciona para a raiz

## Editar

- Produtos, cores, estoque, preços e medidas: `_base/dados.js` (a variável `WHATSAPP` guarda o número da loja).
- Marca vetorizada (coração e wordmark): `_base/marca/`.
- Fotos das camisetas: `_base/fotos/`, em dois tamanhos (600 e 1200 px).
- Vermelho da marca: variável `--verm` no `estilo.css`.

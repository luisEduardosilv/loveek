# LoveeK® — site oficial

Vitrine das camisetas oversized da LoveeK: a pessoa busca a peça, escolhe cor e tamanho e o pedido abre já escrito no WhatsApp.

Site estático (HTML, CSS e JS puros), publicado no GitHub Pages em https://luiseduardosilv.github.io/loveek/

- `/` — catálogo (tela inicial)
- `/<camiseta>-<cor>.html` — detalhes do item, uma página por camiseta (por exemplo `flame-preto.html`), com título, descrição e foto de compartilhamento próprios
- `/produto.html?p=<camiseta>-<cor>` — endereço antigo do item; continua abrindo
- `/404.html` — endereço que não existe
- `/A/` — endereço antigo do catálogo; redireciona para a raiz

## Editar

- Produtos, cores, estoque, preços e medidas: `_base/dados.js` (a variável `WHATSAPP` guarda o número da loja).
- Marca vetorizada (coração e wordmark): `_base/marca/`.
- Fotos das camisetas: `_base/fotos/`, em dois tamanhos (600 e 1200 px).
- Vermelho da marca: variável `--verm` no `estilo.css`.

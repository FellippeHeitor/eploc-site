# Copy: story dos 2.000 usuários

Story do Instagram (15 s) comemorando os 2.000 usuários e a nota 5,0 na Chrome Web Store.
O vídeo tem uma vaga vazia, com um halo rosa, logo abaixo de "Ainda não usa? Instale grátis:"
e das setas. É onde vai o sticker de link.

## Ao publicar

1. Suba o MP4 como story.
2. Adicione o sticker **Link** com a URL https://eploc.com.br.
3. Texto do sticker: **Instalar o eploc**.
4. Posicione o sticker sobre o halo, logo abaixo das setas. Para ver o retângulo exato, abra
   `reel.html?guia` no navegador.

## Gerar

```bash
node reels/render.mjs 2000-usuarios story-2000-usuarios.mp4
```

Para outro marco, troque o 2000 em `texto()` (contagem) e o texto inicial de `#num` em
`reel.html`, e confira a nota e o número de avaliações em `_data/webstore.json`.

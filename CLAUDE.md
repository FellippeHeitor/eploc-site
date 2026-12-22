# eploc-site

Site institucional da extensão eploc, publicado em https://eploc.com.br (domínio próprio via `CNAME`;
o endereço antigo `fellippeheitor.github.io/eploc-site/` redireciona para ele). Estático: `index.html`,
`styles.css`, `script.js`. URLs absolutas (`og:image`, `og:url`, `canonical`) usam o domínio.

O GitHub Pages publica com Jekyll (build "legacy" do branch `main`). O menu (`<nav>` + menu
mobile) e o rodapé ficam em `_includes/nav.html` e `_includes/footer.html`, compartilhados pelas
páginas via `{% include ... %}` (por isso as páginas começam com front matter `---` vazio). Links
para seções do index usam `{{ home }}#secao`, que fica vazio no próprio index e vira `/`
nas demais páginas. Links internos e URLs canônicas não usam `.html` (`termos`, não `termos.html`;
o Pages serve o arquivo do mesmo jeito) — assim o Google não indexa a mesma página em dois
endereços. Diretórios levam barra final (`manual/`). Abrir o `.html` direto no navegador mostra o `{% include %}` cru; para ver o
resultado local, use `bundle install` (uma vez) e `bundle exec jekyll serve` — o `Gemfile` fixa as versões do GitHub Pages. Páginas novas devem ter o front matter e os dois includes.
O menu e o rodapé usam `assets/eploc-logo-128.png`, e as animações do manual, `assets/eploc-logo-master-450.png`
(copiada por `manual-src/scripts/copiar-reels.mjs`): versões reduzidas dos arquivos `-1000.png`, que ficam só
como originais e para os reels. Se a logo mudar, gere as duas de novo.
A política de privacidade fica em `privacidade.html`, publicada em https://eploc.com.br/privacidade
(o Pages serve `.html` sem extensão; é a URL informada na Chrome Web Store e na tela de
consentimento OAuth do Google, por isso não mude o nome do arquivo nem tire o trecho "Uso
limitado dos dados do Google"). Os termos de uso (independência, propriedade intelectual) ficam em
`termos.html`, que só resume a privacidade e aponta para a política; o index só tem uma linha
de aviso no rodapé. Links antigos para `index.html#terms`
são redirecionados para `termos.html` por `script.js`.
A migração PJe → eproc tem página própria, `migracao-pje.html` (https://eploc.com.br/migracao-pje,
pensada para quem busca o assunto no Google); a seção `#migracao` do index é um resumo que aponta
para ela, e o rodapé linka a página. Item novo de processo migrado entra nos dois lugares. A página
reaproveita os botões "Ver vídeo" (`data-video`) — por isso inclui o `#video-modal`.
O `index.html` traz dados estruturados `SoftwareApplication` (JSON-LD no `<head>`); se mudar a
descrição, o preço ou os navegadores suportados, atualize também esse bloco.

Ordem do index (pensada para convencer antes de detalhar): hero (texto + animação do produto,
`assets/screenshots/painel-lateral.*` numa moldura de navegador, tocada só quando visível e sem
movimento com `prefers-reduced-motion`) → faixa de confiança →
`#demo` (3 vídeos) → `#recursos` (6 cards de benefício) → `#depoimentos` → `#migracao` (PJe → eproc) →
`#detalhes` (lista completa em acordeões) → `#tutoriais` → `#privacidade` →
`#sobre` → `#docs` → `#faq` → CTA final.
Público: servidores, juízes e advogados de qualquer tribunal com eproc (a lista de hosts está no `_hostsEproc` do
manifest da extensão). Recursos exclusivos do TJMG levam `<span class="court-tag">TJMG</span>`
logo após o `<strong>` do item, em vez de "(TJMG)" no texto.
O tempo de casa no TJMG nunca é escrito à mão: `<span data-anos-desde="2008">{{ site.time | date: "%Y" | minus: 2008 }}</span>`
(o Jekyll grava o valor do build e `script.js` recalcula pelo ano atual).
A faixa de confiança traz a credencial e números ("Mais de 1.000 usuários"). O número não é escrito
à mão: vem de `{{ site.data.webstore.usuarios }}` (`_data/webstore.json`), que
`scripts/fetch-users.mjs` lê da página da Web Store (não há API pública) e arredonda para baixo
(centenas abaixo de 10.000, milhares acima). Roda todo dia no GitHub Actions
(`.github/workflows/users.yml`), que commita quando o valor muda — dê `git pull` antes de commitar. Quando o número de
avaliações aumenta, o workflow abre uma issue com o rótulo `depoimentos` (ou comenta na que estiver aberta);
os depoimentos em si são escolhidos e copiados à mão. `#depoimentos` só traz
depoimentos reais, com autorização (nome e sobrenome, cidade, sem cargo) — nunca invente. Avaliações
públicas da Chrome Web Store também entram, copiadas literalmente, com o nome exibido lá (só quem tem
nome e sobrenome) e a legenda "Avaliação na Chrome Web Store", no lugar da cidade. No desktop ficam em alvenaria
(3 colunas CSS) com só os 6 mais fortes à vista; os demais levam `class="testimonial is-extra"` e aparecem pelo
botão "Ver mais N depoimentos" que `script.js` cria. No celular, viram um trilho com rolagem lateral, todos à vista.
Depoimento novo entra na posição que merece; o que cair para depois do 6º ganha `is-extra`. O título da seção
não repete o número de usuários (já está na faixa de confiança). A nota média e o número de avaliações (`nota`, `nota_valor`, `avaliacoes` em
`_data/webstore.json`) vêm do mesmo `fetch-users.mjs` e aparecem na faixa de confiança, no link abaixo
dos depoimentos e no `aggregateRating` do JSON-LD. O título de `#detalhes` diz "Mais de
85 melhorias": recontar os `<li>` (acordeões + `#migracao`) ao mudar a lista.
Não há mais seção de galeria: animações e capturas de `assets/screenshots/` ficam junto do
recurso que demonstram, via `data-clip="<arquivo> [<arquivo>...]"` num card ou `<li>` —
`script.js` acrescenta um botão "Ver animação" (`.webm`/`.mp4`) ou "Ver imagem" que abre o
`#img-modal`.
`sitemap.xml` (template Liquid na raiz, no lugar do que o `jekyll-sitemap` geraria) é o sitemap
único do domínio: lista as páginas do site com front matter e as páginas publicadas do manual
(`manual/**/*.html`, menos `demos/` e `404.html`), todas sem `.html` e com barra final nos
diretórios. `robots.txt` aponta só para ele. Páginas `noindex` ficam fora via `defaults`
(`sitemap: false`) em `_config.yml` — inclua ali qualquer página nova que não deva ser indexada.
Páginas do site declaram `permalink: /<nome>` no front matter, para a URL bater com o `canonical`.
Arquivos do repo que não são do site (este `CLAUDE.md`, `scripts/`, `manual-src/`, `reels/`, `carrosseis/`, `Gemfile`) ficam no `exclude` de
`_config.yml` — o Pages processa Liquid até em `.md` sem front matter, e um `{% ... %}` solto
nele quebra o build.

## Reels (`reels/`)

Fonte dos vídeos curtos verticais (Shorts/Reels) de cada recurso, fora do Jekyll pelo `exclude`.
Cada reel é uma pasta `reels/<nome>/` com `reel.html`, que reproduz a interface real da extensão
(copie cores e textos do script no repo da extensão) com dados fictícios, e `capa.html`. A base
comum fica em `reels/base/`: `reel.css` (fontes, cores, legendas, moldura do eproc, cursor, cartão
final, zona segura) e `reel.js` (`iniciarReel({ duracao, legendas, cursor, final, desenhar })`,
que monta legendas, cursor e cartão final e expõe `renderFrame(t)`, determinístico; aberto no
navegador, o reel toca em loop). O reel só escreve a própria cena em `desenhar(t)`.
`node reels/render.mjs <nome> saida.mp4` grava o MP4 1080x1920 com Playwright + ffmpeg
(`--quadros 3,9.5` salva só PNGs desses instantes; `--zonas` desenha a zona segura; `--capa` gera o
PNG da capa). Todo texto visível fica em x 33–444, y 144–624 da página (65–888 × 288–1248 no
vídeo), a zona segura mais conservadora entre Reels, Shorts e TikTok — inclusive linhas de exemplo
e animações de entrada. Por isso a janela do eproc ocupa x 28–448, y 296–624 e entra com zoom a
partir do topo, e cursores não descem abaixo dela. Confira com `node reels/verificar.mjs <nome>`,
que varre a linha do tempo e lista o texto fora da zona. A capa fica centrada no recorte 4:5 do
perfil do Instagram. O texto das publicações (Instagram, YouTube Shorts, TikTok) fica em `copy.md`, na
pasta do reel. O MP4 e os PNGs não são versionados. Depois de publicar o
vídeo, preencha a URL em `videos.json`.
Uma página pode declarar outra zona segura em `window.ZONA = { l, t, r, b }`, que o `verificar.mjs`
usa no lugar da zona dos reels. É o caso de `reels/live-amanha/`, um story do Instagram que anuncia
uma live com a cena 3D da tela de espera (`live/em-instantes.html`). Stories têm outra zona, x 32–508
e y 128–784, porque o Instagram cobre o topo e o campo de resposta. Esse story deixa uma vaga
vazia para o sticker de link do grupo do WhatsApp (abra com `?guia` para vê-la). Ele usa three.js
e simula a física em passos fixos, com sorteio de semente fixa, para que `renderFrame(t)` seja
determinístico. Por isso `render.mjs` e `verificar.mjs` abrem o Chromium com WebGL por software
(`--enable-unsafe-swiftshader`), caso não haja GPU. Aceita `--params "dia=hoje"` ("Hoje," no lugar de
"Amanhã,"), `formato=quadrado` (540x540, para o grupo do WhatsApp) e `convite` (no quadrado, convida a
entrar no grupo de suporte pelo link da mensagem, para divulgar em outros grupos; a página declara o tamanho em
`window.TAMANHO`, que o `render.mjs` usa como viewport). Com `--gif`, o `render.mjs` grava o trecho
`window.LOOP = { ini, dur, fade }` como GIF em loop: os primeiros quadros se dissolvem nos últimos,
contados em quadros inteiros, para o loop não ter emenda. Os comandos estão no `copy.md` da pasta.
`reels/2000-usuarios/` usa a mesma cena num story que comemora os 2.000 usuários: o número conta de 0
a 2.000 no ritmo do primeiro sopro, e a vaga é para o sticker de link de instalação.
Se a pasta tiver `audio.wav` (narração, não versionada), `render.mjs` a usa como trilha e completa com
silêncio até o cartão final; sem ela, a trilha é silenciosa. `reels/eventos-migrados/` é o primeiro
narrado, com um trecho da live: as legendas acompanham a fala palavra a palavra (`FALA`, com o
instante de cada uma) e a cena bate junto (`BATIDAS`), no lugar das legendas da base. Trocou o corte
do áudio, refaça os tempos. Quando já há um reel mudo mais completo da mesma funcionalidade, o
narrado fica em pasta própria, sem a `<meta name="eploc-script">` (ex.: `reels/link-evento-narrado/`),
para o manual continuar com o mudo. O three.js dele desenha fora da tela e copia para um canvas 2D.
O manual também mostra o reel, como animação HTML (não o MP4), na página da funcionalidade: o
`reel.html` declara `<meta name="eploc-script" content="<id do script>">` e o marcador
`<!-- DEMO: <id> -->` da página `manual-src/funcionalidades/<id>.md` vira um `<iframe>` do reel. Reel
novo precisa dessa `<meta>`; se ele pedir outro arquivo de `assets/`, inclua-o em
`manual-src/scripts/copiar-reels.mjs`.

## Carrosséis (`carrosseis/`)

Carrosséis do Instagram, fora do Jekyll pelo `exclude`. Cada um é uma pasta `carrosseis/<nome>/`
com `carrossel.html`, em que cada `<section class="slide">` (540x675, formato 4:5) vira um PNG de
1080x1350. Usa as fontes e cores de `reels/base/reel.css` mais `carrosseis/base/carrossel.css`
(número, onde aparece, título, miniatura, texto, rodapé; capa e slide final). As miniaturas copiam
cores, textos e ícones (Material Symbols, os mesmos de `src/lib/icones.ts` da extensão) do script, com
dados fictícios. `node carrosseis/render.mjs <nome> [pasta]` gera os PNGs (padrão: `<nome>/png/`,
não versionada) e avisa quando um texto passa da margem de 32px — o perfil mostra a capa recortada em 3:4.

## Manual (`/manual`)

O manual oficial fica em https://eploc.com.br/manual. Fonte em Markdown (VitePress) em
`manual-src/` — fora do Jekyll pelo `exclude` — e saída gerada em `manual/` pelo workflow
`.github/workflows/manual.yml` a cada push no `main` que altera `manual-src/` (o workflow commita o
resultado; dê `git pull` antes do próximo commit e não edite `manual/` à mão). Cada funcionalidade
tem uma página `manual-src/funcionalidades/<id do script>.md`; a ajuda contextual da extensão linka
para esse caminho, então não renomeie os arquivos. Detalhes (molde das páginas, front matter, comandos) em `manual-src/README.md`.

## Tela de espera da live (`live/em-instantes.html`)

Página "Em instantes..." para a abertura das lives, publicada em
https://eploc.com.br/live/em-instantes.html (use como Fonte de Navegador no OBS, 1920x1080). É HTML
autônomo, sem front matter nem includes: o Jekyll a copia sem processar Liquid e ela fica fora do
`sitemap.xml`; a `<meta name="robots" content="noindex">` a mantém fora do Google. A cena é
three.js (ES module do jsDelivr, versão fixa). O cursor clica no centro do aro e recua na diagonal
enquanto a bola de chiclete enche (perfil em gota com bico apertado, não um tubo de balão). A ponta
recua na mesma medida em que a bola cresce, então a bola enche parada no centro do aro. Na primeira
vez, o anel azul se desenha. A bola estoura e o cursor volta ao centro para soprar a próxima. O "e" não é fonte: é um contorno vetorial (`CONTORNO_E`) extraído de
`assets/eploc-logo-sem-texto-1000.png` e desenhado com curvas quadráticas. Se a logo mudar,
refaça a extração em vez de trocar por uma fonte parecida.
Parâmetros: `?inicio=19:30` (contagem regressiva; ao zerar dispara o final), `?fundo=transparente`
(sobreposição no OBS), `?dicas=0` (sem as dicas "Você sabia?", que vêm da descrição da Web Store) e
`?t=20` (pula para um ponto da animação, para testes). Teclas: Enter dispara o final (o título vira
"Começando!" e a bola estoura com mais força, mas o ciclo segue e uma nova bola é soprada) e P estoura
a bola na hora.

## Recursos consumidos pela extensão

- `video.html` — casca https para embeds do YouTube. A extensão eploc (repo irmão) embute o
  player nela em vez de apontar direto para youtube.com, porque páginas `chrome-extension://`
  não enviam o header `Referer` que o YouTube exige (senão dá "Erro 153"). Recebe `?v=<id do
  vídeo>` (e opcionalmente `&t=<segundos>`) via query string. Não depende de nada do site em
  si — pode ser aberta isolada.
- `videos.json` — mapa `{ "<id do script>": "<URL do vídeo>" }`, servido estaticamente pelo
  GitHub Pages (CORS liberado por padrão). É o catálogo de vídeos demonstrativos por
  funcionalidade, compartilhado entre a página de configurações da extensão (mostra o vídeo ao
  passar o mouse sobre o card do script) e este site. `id do script` é o `id` do descriptor em
  `ScriptRegistry.register(...)` no repo da extensão (ex.: `eproc-alertas-inline`). Editar este
  arquivo e dar push já atualiza o vídeo exibido nos dois lugares, sem precisar de nova versão
  da extensão.
- `videos-meta.json` — só do site (a extensão não lê): `{ "<id do script>": { "name", "group" } }`
  com título e tema de cada script, usados para rotular a galeria `#tutoriais` de `index.html`.
  A galeria é montada em `script.js` a partir de `videos.json`: aparece um card para cada id com
  URL preenchida (YouTube, incl. Shorts; outras URLs abrem em nova aba), na ordem deste arquivo
  de metadados; ids com o mesmo vídeo dividem um card só, com os títulos juntos. A galeria é um
  trilho de uma linha só, com rolagem lateral (botões ‹ › no desktop, arraste no celular), sem
  filtros: a altura não cresce com o número de vídeos. Shorts viram cards verticais (9:16, o corte
  da thumbnail mostra só o quadro do Short); vídeos horizontais ocupam duas colunas. O `group` aparece
  como legenda do card. Sem nenhum vídeo, a
  seção e seus links de navegação ficam ocultos. Ao publicar um
  vídeo basta preencher a URL em `videos.json`. Ao criar um script novo na extensão, adicione
  também a entrada aqui (sem ela o card usa o id como título e o tema "Outros").
- `assets/thumbs/<id do YouTube>.jpg` — thumbnails da galeria, servidas localmente para não
  fazer requisições ao Google no carregamento da página. São geradas por
  `scripts/fetch-thumbnails.mjs` (baixa as que faltam e apaga as órfãs), que roda sozinho no
  GitHub Actions (`.github/workflows/thumbnails.yml`) a cada push que altera `videos.json` e
  commita o resultado — por isso, depois de um push em `videos.json`, dê `git pull` antes do
  próximo commit. Enquanto a thumbnail não existe, o card mostra o fundo em gradiente. Para gerar
  localmente: `node scripts/fetch-thumbnails.mjs`.

## Workflow: atualizar o site a partir do changelog/descrição da extensão

Quando o usuário pedir para "atualizar o site com base no changelog/webstore do eploc" — ou disser
"release time", "let's release" ou equivalente (atalho para este fluxo: a extensão vai ganhar versão
nova; não pergunte o que fazer):

1. Leia as fontes no projeto da extensão (repo irmão):
   - `/Users/fellippeheitor/git/eploc/src/CHANGELOG.md` — entrada(s) mais recente(s) no topo.
   - `/Users/fellippeheitor/git/eploc/WEBSTORE.md` (raiz do repo, não `src/`) — descrição completa e atual, útil para conferir wording já consolidado.
2. Em `index.html`, há três seções que recebem essas novidades:
   - `#recursos` → `.features` — 6 cards ("os que você usa no primeiro dia"), com título de
     **benefício** (o ganho, não o nome da tela). Mantenha em 6: um recurso novo grande o
     suficiente para entrar aqui substitui um card mais fraco, que desce para `#detalhes`.
   - `#detalhes` → `.detail-list` — lista completa, uma frase curta por
     `<li><span><strong>Resultado.</strong> Como funciona.</span></li>`: começa pelo ganho em
     negrito e depois diz o como, no mesmo tom direto dos itens existentes.
   - `#migracao` — itens específicos de processos migrados do PJe (TJMG) entram aqui, não em
     `#detalhes`, e também em `migracao-pje.html`.
3. Critério prático: novidades "novas funcionalidades" pequenas/específicas do changelog viram itens de `.detail-list`; só recursos realmente grandes e visuais ganham um novo `.feature-card` (com ícone SVG inline simples, no estilo dos existentes). Itens de "Melhorias" e "Corrigido" do changelog normalmente **não** entram no site — são polimento interno, não recurso novo.
4. Não crie uma seção de changelog no site nem liste versão/data — o site fala de recursos, não de releases.
   Única exceção: a faixa "Novo" no topo de `#detalhes` (`.whats-new`, 2-3 links) destaca
   os recursos mais recentes, sem versão nem data. Ao atualizar o site, troque o texto dela pelos
   recursos novos da vez. Cada link aponta para o `id` do próprio `<li>` (ou da seção, como
   `#migracao`); `script.js` abre o acordeão que contém o alvo antes de rolar até ele.
5. Grupos de `#detalhes`: são acordeões (`<details class="detail-group">`) nomeados pela tarefa,
   não pela tela (Encontrar mais rápido, Navegar pelo processo, Copiar e preencher sem redigitar,
   Não deixar nada passar, Minutas e e-mails, O eproc do seu jeito, SEI/RUPE/TJMG, Backup e
   configurações). Cada `<li>` entra no grupo que combina; crie um novo só se nenhum servir. Todos começam
   fechados (sem `open`) e `script.js` mostra no `summary` quantos itens cada um tem. Cards e itens podem declarar `data-video="<id do script>"`:
   quando esse id tem URL em `videos.json`, `script.js` acrescenta sozinho um botão "Ver vídeo".
   Ao adicionar um item/card de um script que tem vídeo (ou terá), preencha o `data-video`.
6. Confira a lista de tribunais contra o `_hostsEproc` de `/Users/fellippeheitor/git/eploc/src/manifest.json`
   e corrija o que faltar: FAQ "Funciona no eproc de outros tribunais?" do `index.html`,
   `manual-src/compatibilidade.md` (tabela de hosts) e `manual-src/inicio-rapido.md` (linha de permissões).
7. Atualize `manual-src/.vitepress/versao.json` para a versão mais recente do CHANGELOG — é a
   versão impressa na capa do PDF do manual e não muda sozinha.
8. Depois de editar, mostre o diff relevante mas não rode build nem commit a menos que pedido.
   Quando o usuário responder "done" depois de revisar, isso significa "commite" (o usuário não commita
   por conta própria). Não dê push a menos que pedido.

Commits anteriores desse tipo usam mensagens como "Adiciona novas funcionalidades ao painel de recursos e melhorias na descrição das funcionalidades" — só crie o commit se o usuário pedir.

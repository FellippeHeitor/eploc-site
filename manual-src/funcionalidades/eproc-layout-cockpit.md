---
title: "Modo app"
id: eproc-layout-cockpit
plataforma: eproc
grupo: "Painel do processo"
plano: free
desde: "1.17.0"
padrao: desligado
---

# Modo app

## O que faz

Reorganiza a página do processo para aproveitar a tela. A capa e os eventos ficam numa coluna, e as
demais seções (lembretes, minutas, partes, assuntos, informações adicionais, ações e preferências)
viram cartões recolhíveis, com um resumo no título. Cada coluna rola por conta própria, sem rolar a
janela.

## Onde aparece

**eproc**, página do processo.

## Passo a passo

1. Ligue **Modo app** nas configurações do eploc (aba **Recursos experimentais**) e abra um
   processo.
2. Na disposição lateral (padrão: coluna à esquerda), os cartões ficam numa coluna ao lado dos
   eventos. Clique no título de um cartão para abri-lo ou recolhê-lo. As ações da seção (Novo,
   Editar, Atualizar...) viram botões de ícone no título do cartão. Os cartões vêm todos abertos
   até você recolher algum; o botão **Recolher todos** / **Expandir todos**, antes deles, muda todos
   de uma vez.
3. Para mudar a largura da coluna lateral, arraste a alça que aparece ao passar o mouse na borda
   dela.
4. Ao rolar os eventos, a capa encolhe para uma faixa com os dados essenciais: classe, competência,
   autuação, situação, órgão julgador, juiz, localizadores e audiências futuras. Clique na faixa
   para voltar ao início.
5. Para conferir algo no layout original do eproc, clique no botão do eploc ao lado do título
   **Eventos** (ícone de painéis). A página volta ao layout de sempre na hora, sem recarregar. O
   mesmo botão, no mesmo lugar, reativa o modo app. A escolha vale para os próximos processos e
   não mexe no ajuste das configurações; ligar o modo app pelo card ou pelas configurações sempre o
   mostra.

**Disposição horizontal.** As seções e a capa vão para uma faixa acima dos eventos, que ocupam toda
a largura. As seções fechadas ficam como botões numa linha, e as abertas lado a lado, logo abaixo.
Quando não cabem, a linha rola para os lados.

**Com outras funcionalidades do eploc:**

- [Mini painel de atalhos](./eproc-mini-painel-atalhos): a navegação com o minimapa fica numa
  coluna estreita ao lado dos eventos. Para escondê-la, clique no botão de ocultar, no título
  "Navegação", e os eventos ganham a largura dela. O botão ao lado do título "Eventos" a traz de
  volta. A escolha vale para os próximos processos.
- [Painel fixo do processo](./eproc-painel-fixo-processo): partes, assuntos e informações
  adicionais ficam só no painel, que ganha as ações de editar partes, retificar assuntos, editar
  informações adicionais e escolher os campos exibidos. Se você fechar o painel, ou se ele se
  ocultar com o menu lateral recolhido, os cartões dessas seções voltam até ele reaparecer.

## Configurações e opções

| Opção                                                                     | Padrão                      | Efeito                                                                                                |
| ------------------------------------------------------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------- |
| Disposição das seções                                                     | Lateral (coluna à esquerda) | Também "Lateral (coluna à direita)" ou "Horizontal (faixa acima dos eventos)".                        |
| Largura da coluna lateral                                                 | 400 pixels                  | De 300 pixels até deixar ao menos 480 para a coluna dos eventos. Também se ajusta arrastando a borda. |
| Encolher a capa ao rolar os eventos, mantendo os dados essenciais no topo | ligada                      | Só na disposição lateral.                                                                             |
| Ocultar o título da página e a barra de comandos do topo                  | desligada                   | Ganha espaço vertical.                                                                                |

## Observações

Este recurso é **experimental**: está em testes e pode mudar. Se notar algo estranho, avise.

- Em janelas estreitas, tudo volta a uma coluna só, com a rolagem normal da página.
- Seções que a classe do processo traz além das conhecidas (por exemplo, "Controle de Prescrição")
  também viram cartões, antes de "Ações".
- Cada disposição lembra quais cartões você abriu ou recolheu.
- O "Imprimir" do eproc continua incluindo a página inteira.

<!-- DEMO: eproc-layout-cockpit -->

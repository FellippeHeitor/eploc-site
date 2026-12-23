---
title: "Ações favoritas do processo"
id: eproc-acoes-favoritas
plataforma: eproc
grupo: "Painel do processo"
plano: free
desde: "1.0.5"
padrao: ligado
---

# Ações favoritas do processo

## O que faz

O painel de ações do eproc (Árvore, Minutar, Intimar e muitos outros botões) costuma ser longo. Este
recurso permite marcar as ações que você mais usa como favoritas, para que fiquem em destaque no
início do painel, e esconder numa pasta as que você nunca usa. Também dá para levar ações para a
barra de eventos, ao lado de "Automatizar", e exibir ícones nos botões.

## Onde aparece

**eproc**, painel de ações da página do processo e de outras telas que tenham painel de ações.

## Passo a passo

1. Passe o mouse sobre um botão de ação. Aparecem dois pequenos selos: um à esquerda, para
   favoritar, e um à direita (olho riscado), para ocultar.
2. Para favoritar, passe o mouse sobre o selo da esquerda e clique ("Marcar como ação favorita"). O
   botão ganha a cor de favorito e, com o agrupamento ligado, vai para o início do painel.
3. Para tirar dos favoritos, clique de novo no selo ("Remover das favoritas").
4. Para ocultar uma ação, clique no selo da direita ("Ocultar esta ação"). Ela vai para a pasta
   **Ocultas**, no fim do painel, que mostra quantas ações estão ali.
5. Para recuperar uma ação oculta, abra a pasta ("Mostrar as ações ocultas") e use "Desocultar esta
   ação", ou favorite-a direto dali (favoritar também desoculta). A pasta fecha ao clicar fora dela.
6. Para ter uma ação também na barra de eventos, clique nela com o botão direito e escolha "Mostrar
   na barra de eventos". Ela aparece depois de "Automatizar", na ordem em que você escolher, e
   continua no painel de ações. Para tirar, clique com o botão direito em qualquer um dos dois botões
   e escolha "Remover da barra de eventos".

Favoritas, ocultas e ações da barra valem para todos os processos.

## Configurações e opções

| Opção | Padrão | Efeito |
|---|---|---|
| Agrupar as ações favoritas | ligada | Reúne as favoritas no início do painel. Desligada, elas só mudam de cor e ficam no lugar original. |
| Ícones nos botões de ação | Em todos os botões de ação | Também pode ser "Nas ações favoritadas" ou "Nenhum ícone". |
| Permitir levar ações para a barra de eventos | ligada | Oferece o item no menu do botão direito. A barra só muda depois que você escolhe uma ação. Desligada, as ações escolhidas saem da barra. |

## Observações

- A ação é reconhecida pelo endereço do botão. Se o eproc mudar o endereço de uma ação, ela deixa de
  ser reconhecida como favorita ou oculta e precisa ser marcada de novo.
- O ícone de cada botão é escolhido automaticamente pelo nome da ação. Ações sem correspondência
  ficam com um ícone genérico.
- A barra de eventos muda tanto no layout normal quanto no "Modo app". Quando falta espaço, as ações
  levadas para lá ficam só com o ícone, e o nome aparece ao passar o mouse.
- Uma ação que não existe no processo aberto não aparece na barra dele.

<!-- DEMO: eproc-acoes-favoritas -->

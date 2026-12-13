---
title: "Resumir documentos nas listas de processos"
id: eproc-resumir-documentos-relatorio
plataforma: eproc
grupo: "Relatórios"
plano: free
desde: "1.17.0"
padrao: ligado
---

# Resumir documentos nas listas de processos

## O que faz

Nas listas de processos, as colunas **Últimos documentos juntados** e **Docs. do último Evento**
mostram um link por documento. Num processo com muitos anexos, a linha fica enorme e empurra os
outros processos para fora da tela. Esta funcionalidade deixa à vista só os primeiros documentos de
cada processo e guarda o resto atrás de um botão **+N**.

<!-- DEMO: eproc-resumir-documentos-relatorio -->

## Onde aparece

**eproc**, nas telas:

- **Relatório Geral de Processos**;
- **Lista de Processos por Localizador**, quando ela mostra essas colunas.

## Passo a passo

1. Abra o relatório. Nos processos com mais documentos que o limite, as duas colunas mostram só os
   primeiros, e um botão como **+11** aparece no fim da célula.
2. Clique em **+N** para ver todos os documentos daquele processo. As duas colunas da mesma linha se
   abrem juntas.
3. Clique em **recolher** para voltar ao resumo.

Na coluna "Últimos documentos juntados", a data/hora e a descrição do evento continuam sempre
visíveis. Ao mudar de página, ordenar ou pesquisar de novo, as linhas voltam resumidas.

## Configurações e opções

- **Documentos visíveis por célula**: quantos documentos ficam à vista antes do botão **+N** (de 1 a
  20; padrão: 3).

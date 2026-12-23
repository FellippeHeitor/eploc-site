---
title: "Atalho para árvore no menu da minuta"
id: eproc-atalho-arvore-minuta
plataforma: eproc
grupo: "Árvore e minuta"
plano: free
desde: "1.4.0"
padrao: ligado
---

# Atalho para árvore no menu da minuta

## O que faz

Na visualização de uma minuta, acrescenta o item **Árvore** ao menu flutuante, que abre a árvore de
documentos do processo numa nova aba. Também transforma as menções a "Evento N", "Evento N,
documento M" e a vários eventos, como "Eventos 10 e 17", no texto da minuta em links que abrem a
árvore já nesse ponto.

## Onde aparece

**eproc**, tela de visualização de minuta, no menu flutuante (junto de "Alterações e Marcações" e
"Lembretes da minuta") e no texto da própria minuta.

## Passo a passo

1. Abra uma minuta para visualização.
2. No menu flutuante, clique em **Árvore**. Na primeira vez, o item mostra "Carregando em segundo
   plano..." enquanto o eploc busca o endereço da árvore. Em seguida a árvore abre numa nova aba.
3. No texto da minuta, clique numa menção como "Evento 4" ou "Evento 4, documento 1". A árvore abre
   rolada até o evento, com ele destacado e, se um documento foi indicado, com esse documento
   aberto.
4. Para ir até o evento na tabela de eventos do processo, em vez de abrir a árvore, clique na menção
   com o botão direito e escolha **Rolar até o evento na página do processo**. No mesmo menu, **Usar
   como padrão** muda o que o clique comum faz.
5. Os cliques seguintes na árvore reaproveitam a mesma aba da árvore, enquanto ela estiver aberta.

## Configurações e opções

| Opção | Padrão | Efeito |
|---|---|---|
| Ao clicar numa menção a evento no texto da minuta | Abrir na árvore | A outra escolha, "Rolar até o evento na página do processo", leva até o evento na página que abriu a minuta. |

A parte que rola e destaca o evento na árvore é feita por
[Focar evento/documento na árvore](./eproc-arvore-focar-eventos), que acompanha este recurso.

## Observações

- O primeiro clique em cada página demora um pouco, porque o endereço da árvore precisa ser obtido
  da página do processo.
- Numa menção a vários eventos, cada número vira um link próprio: em "Eventos 10 e 17", "Eventos
  10" leva ao evento 10 e "17", ao evento 17.
- Rolar até o evento exige que a minuta tenha sido aberta pela página do processo, que ela continue
  aberta no mesmo processo e que
  [Link para referência de evento](./eproc-link-referencia-evento) esteja ligado. Sem isso, o clique
  abre a árvore. Numa menção a um documento, a página rola só até o evento.
- Menções que o eproc já transformou em link continuam com o link original do eproc.

<!-- DEMO: eproc-atalho-arvore-minuta -->

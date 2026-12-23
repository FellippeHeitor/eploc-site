---
title: "Filtro por grupo de eventos"
id: eproc-filtro-grupos-eventos
plataforma: eproc
grupo: "Eventos"
plano: free
desde: "1.18.0"
padrao: ligado
---

# Filtro por grupo de eventos

## O que faz

Mostra na lista de eventos do processo só os eventos de um grupo, de uma vez, com a contagem deles. Um
grupo é uma lista de tipos de evento com nome, que fica salva e vale para qualquer processo. Já vem
pronto o grupo **Despesas processuais (Contadoria)**, com os eventos que geram despesas: citações e
intimações eletrônicas, mandados, cartas, alvarás, remessas etc.

## Onde aparece

**eproc**, página do processo, no menu **Filtros** da lista de eventos, abaixo das opções do eproc. Os
grupos também podem ser editados nas configurações do eploc, no card do recurso.

## Passo a passo

1. Na página do processo, abra o menu **Filtros** e escolha um grupo em **Grupo de eventos**.
2. O eploc carrega todos os eventos do processo e esconde os que não são do grupo. Uma faixa acima da
   lista mostra quantos são.
3. Para voltar a ver tudo, clique em **Limpar** na faixa ou escolha **Nenhum** no menu.

### Criar um grupo

- **A partir de um processo:** no menu **Filtros**, clique em **Montar grupo com eventos daqui**, marque
  os tipos de evento, dê um nome e clique em **Salvar e filtrar**. Para acrescentar tipos a um grupo que
  já existe, escolha-o no campo **Grupo**.
- **Nas configurações:** clique em **Gerenciar grupos** (no menu ou no card), crie o grupo e escreva uma
  descrição de evento por linha.

## Configurações e opções

Em **Gerenciar grupos de eventos**, no card, dá para renomear, editar e apagar grupos, inclusive o da
contadoria. Se ele tiver sido alterado ou apagado, **Restaurar o da contadoria** o traz de volta como
veio.

## Observações

- Entra no grupo o evento cuja descrição **começa** por uma das linhas dele, sem diferenciar maiúsculas,
  acentos nem pontuação. "Remessa Externa", por exemplo, inclui todas as remessas externas.
- Confira o grupo da contadoria com a prática da sua unidade: ele não calcula valores, só localiza os
  eventos.
- O filtro combina com os do eproc: com "Com documentos" ligado, aparecem só os eventos do grupo que têm
  documentos.
- Enquanto há um grupo escolhido, os eventos reunidos por **Agrupar eventos relacionados** aparecem
  separados, para cada um contar.
- O filtro vale até a página ser recarregada. Os grupos ficam salvos e entram no backup.

<!-- DEMO: eproc-filtro-grupos-eventos -->

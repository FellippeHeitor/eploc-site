---
title: "Procuradores habilitados nas listas de processos"
id: eproc-procuradores-na-lista
plataforma: eproc
grupo: "Relatórios"
plano: free
desde: "1.17.0"
padrao: desligado
---

# Procuradores habilitados nas listas de processos

## O que faz

Mostra, na própria lista de processos, quais procuradores estão habilitados na parte representada,
sem abrir cada processo. É útil para quem distribui os processos de uma entidade (uma procuradoria
municipal, por exemplo) e precisa saber se um processo já foi atribuído a alguém da equipe.

## Onde aparece

**eproc**, nas listas de processos: Relatório Geral, localizadores, as listas do Painel do
Procurador (como "Processos com prazo em aberto") e outras telas com uma tabela de processos.

## Passo a passo

1. Ligue a funcionalidade nas configurações do eploc (ela vem desligada).
2. Na lista, clique no botão com o ícone de pessoas, ao lado do número do processo.
3. Enquanto a capa é lida, o botão gira. Os procuradores aparecem logo abaixo do número do
   processo, com nome e OAB, e o botão some. Para buscar de novo (por exemplo, depois de uma
   habilitação), use o botão de atualizar no canto do quadro; o "x" ao lado fecha o quadro.
4. Para ver os de todos os processos da página, use "Ver procuradores de todos os processos da
   página": acima da tabela, ou no menu "eploc" do Relatório Geral e da lista da consulta
   processual. Enquanto a busca anda, o mesmo botão vira "Parar a busca de procuradores"; o que já
   foi lido continua na lista.

## Configurações e opções

Não há opções além de ligar e desligar.

## Observações

Este recurso é **experimental**: está em testes e pode mudar. Se notar algo estranho, avise.

- A parte mostrada é aquela em que você está entre os procuradores. Se você não estiver em nenhuma,
  aparecem todas as partes, agrupadas por polo (fora as do quadro "Unidade Externa", como cartórios).
- Nada é buscado sem clique. O botão de todos busca duas capas por vez.
- O resultado fica guardado enquanto a aba estiver aberta: ao mudar de página ou recarregar a lista,
  os procuradores já buscados voltam a aparecer. Para conferir de novo um processo, use o botão de
  atualizar no canto do quadro.

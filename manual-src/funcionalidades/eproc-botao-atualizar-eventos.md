---
title: "Botão para atualizar a tabela de eventos"
id: eproc-botao-atualizar-eventos
plataforma: eproc
grupo: "Eventos"
plano: free
desde: "1.17.0"
padrao: ligado
---

# Botão para atualizar a tabela de eventos

## O que faz

Põe um botão de atualizar na legenda da tabela de eventos do processo. Ele recarrega só a tabela,
sem recarregar a página inteira.

É útil quando o processo está aberto numa aba e um evento é lançado em outra (por exemplo, ao salvar
uma minuta com agendamento): a tabela da primeira aba não mostra o evento novo até ser atualizada.

## Onde aparece

**eproc**, na página do processo, ao lado do título da tabela de eventos.

## Passo a passo

1. Na página do processo, localize o título da tabela de eventos.
2. Clique no ícone de atualizar ao lado dele.
3. O ícone gira enquanto a tabela recarrega; em seguida, os eventos novos aparecem.

## Configurações e opções

Não há opções além de ligar e desligar.

## Observações

- O eproc devolve só a primeira página de eventos. Se você já tinha carregado as demais páginas, ou
  se "Carregar todos os eventos automaticamente" estiver ligado, o eploc carrega as outras em
  seguida.
- Se outra aba aberta no mesmo processo já mostra eventos mais novos (porque a movimentação foi feita
  nela, ou porque ela abriu o processo depois), o botão ganha um **ponto** de aviso. O eploc não
  consulta o eproc para isso: movimentações feitas sem nenhuma outra aba aberta no processo não
  acendem o ponto, mas o botão continua atualizando a tabela.
- Os ajustes do eploc nas linhas de eventos (destaques, agrupamentos, links) são refeitos depois da
  atualização.

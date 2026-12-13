---
title: "Atualizar painéis da Central de Mandados ao abrir"
id: eproc-atualizar-paineis-mandados
plataforma: eproc
grupo: "Mandados"
plano: free
desde: "1.15.0"
padrao: ligado
---

# Atualizar painéis da Central de Mandados ao abrir

## O que faz

O Painel Gestão de Mandados abre com os números da última consulta, como mostra a linha "Dados
gerados em" de cada painel. Para ver os números atuais, era preciso clicar no ícone de atualizar
de cada painel. Com este recurso, os painéis que você escolher são atualizados sozinhos, um por vez,
assim que a página abre.

## Onde aparece

**eproc**, no perfil da Central de Mandados, no Painel Gestão de Mandados (a página inicial do
perfil).

## Passo a passo

1. Entre no perfil da Central de Mandados ou abra o Painel Gestão de Mandados.
2. Aguarde alguns segundos: os painéis escolhidos (por padrão, Mandados, Mandados com mensagens e
   Mandados aguardando cumprimento por Oficial de Justiça) são atualizados um após o outro.
3. Confira o horário em "Dados gerados em", que passa a ser o do momento em que a página abriu.

## Configurações e opções

Uma caixa por painel, para escolher quais atualizar ao abrir:

| Opção | Padrão |
|---|---|
| Mandados | ligada |
| Mandados com mensagens | ligada |
| Mandados aguardando cumprimento por Oficial de Justiça | ligada |
| Mandados pendentes por Localizador | desligada |
| Mandados - Filtros Personalizados | desligada |

Os dois últimos podem demorar mais. "Filtros Personalizados" não tem botão de atualizar no
cabeçalho: cada linha é atualizada pelo próprio botão, uma de cada vez.

## Observações

Este recurso é **experimental**: está em testes e pode mudar. Se notar algo estranho, avise.

Fora "Filtros Personalizados", só o ícone de atualizar do cabeçalho de cada painel é acionado; os das
linhas (cada tipo de mensagem, cada oficial) continuam manuais. Painéis ocultos (o eproc esconde os
vazios) e os que já estão carregando sozinhos são pulados. A atualização acontece uma vez por
abertura da página.

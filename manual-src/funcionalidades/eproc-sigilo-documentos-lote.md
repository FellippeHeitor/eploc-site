---
title: "Alterar sigilo de vários documentos de uma vez"
id: eproc-sigilo-documentos-lote
plataforma: eproc
grupo: "Eventos"
plano: free
desde: "1.7.0"
padrao: ligado
---

# Alterar sigilo de vários documentos de uma vez

## O que faz

Na alteração de sigilo em bloco, o eproc exige escolher o nível de sigilo documento por documento.
Este recurso acrescenta ao cabeçalho da coluna "Sigilo documento" uma lista que aplica o nível
escolhido a todos os documentos marcados de uma vez.

::: tip O que significa cada nível de sigilo?
**[Veja o guia completo dos níveis de sigilo no eproc](https://eploc.com.br/sigilo-eproc)**: quem vê o
processo em cada nível, o que aparece na consulta pública e quem pode atribuir cada um.
:::

## Onde aparece

**eproc**, tela de alteração de sigilo de documentos, no modo em bloco.

## Passo a passo

1. Abra a alteração de sigilo em bloco dos documentos do processo.
2. Marque, na primeira coluna, os documentos que quer alterar.
3. No cabeçalho da coluna "Sigilo documento", escolha o nível na nova lista. O nível é aplicado a
   todos os documentos marcados.
4. Confira e salve normalmente.

## Configurações e opções

Não há opções além de ligar e desligar.

## Observações

- A lista do cabeçalho só oferece os níveis disponíveis em todas as linhas.
- Só aparece no modo em bloco (a tela que tem o botão "Alteração Individual").
- O eproc não lista na alteração em bloco os documentos com sigilo acima do nível 1, como os de
  nível 3 dos processos migrados do PJe. Esses só podem ser alterados individualmente, documento
  por documento. Em processos migrados, a marca de
  [Apontar documentos com sigilo nível 3](./eproc-sigilo-nivel3-migrados) leva direto a essa
  alteração.

<!-- DEMO: eproc-sigilo-documentos-lote -->

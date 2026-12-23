---
title: "Histórico de localizadores aprimorado"
id: eproc-reativar-localizador-historico
plataforma: eproc
grupo: "Painel do processo"
plano: free
desde: "1.8.0"
padrao: ligado
---

# Histórico de localizadores aprimorado

## O que faz

Acrescenta duas coisas ao histórico de localizadores do processo:

- **Trajetória do localizador:** ao passar o mouse sobre um localizador, uma dica mostra quando ele
  entrou, saiu e voltou, quem fez cada mudança e há quanto tempo está no processo (ou fora dele).
- **Reativação:** os localizadores já excluídos, que aparecem riscados, podem ser selecionados e
  devolvidos ao processo. O editor de localizadores da capa abre com eles já incluídos, para você
  conferir e salvar.

## Onde aparece

**eproc**, "Histórico de Localizadores do Processo", aberto a partir da capa do processo.

## Passo a passo

### Ver a trajetória

Abra o histórico de localizadores e passe o mouse sobre qualquer localizador, ativo ou riscado.

### Reativar localizadores

1. Na capa do processo, abra o histórico de localizadores.
2. Clique nos localizadores excluídos (riscados) que quer devolver. Eles ficam marcados, e uma barra
   aparece com o botão **Reativar**. Você também pode clicar com o botão direito num localizador e
   escolher "Reativar".
3. Clique em **Reativar**. O histórico se fecha e o editor de localizadores da capa abre com os
   selecionados incluídos como localizadores **secundários**.
4. Confira e salve no editor. Nada é gravado antes disso.

Para desfazer a seleção antes de reativar, use o botão "Limpar seleção" da barra.

## Configurações e opções

Não há opções além de ligar e desligar.

## Observações

- Se o localizador já estava no processo na linha mais antiga do histórico, a dica diz "Já estava em"
  e a data dessa linha, porque a inclusão não aparece na tabela.
- Quando o localizador entrou e saiu muitas vezes, a dica mostra o primeiro período e os mais recentes.
- Localizadores excluídos que já estão ativos de novo não são clicáveis. Ao passar o mouse sobre
  eles, o localizador ativo de mesmo nome fica destacado.
- Com "Mostrar localizadores de todos os órgãos" ligado no histórico, a trajetória e a reativação
  não são oferecidas.

<!-- DEMO: eproc-reativar-localizador-historico -->

---
title: "Preenchimento automático de CPHA"
id: rupe-cpha-preenchimento
plataforma: RUPE
grupo: "RUPE"
plano: free
desde: "1.2.0"
padrao: ligado
---

# Preenchimento automático de CPHA

## O que faz

No cadastro de CPHA do RUPE, preenche o formulário a partir de um texto com os dados do advogado
(nome, CPF, OAB, e-mail, NIT, banco, agência, conta e outros), copiado do processo. Um painel mostra
o que foi reconhecido, para você conferir e corrigir. O eploc aprende com as correções para as
próximas vezes.

## Onde aparece

**RUPE** (`rupe.tjmg.jus.br`), formulário de cadastro de CPHA. Os advogados salvos e os rótulos
aprendidos ficam nas configurações do eploc, no card do recurso ("Gerenciar advogados salvos e
rótulos aprendidos").

## Passo a passo

1. No processo, copie de uma vez o trecho com os dados informados pelo advogado.
2. Volte ao cadastro de CPHA e cole (Ctrl+V) em qualquer campo do formulário, ou clique em
   **Preencher com dados copiados**.
3. Os campos reconhecidos são preenchidos, e o painel "Dados detectados" mostra o texto colado com
   cada dado reconhecido destacado como uma etiqueta. Passe o mouse sobre uma etiqueta para ver em
   que campo ela entrou.
4. Para corrigir, clique numa etiqueta ou selecione um trecho do texto e escolha, no menu "Este dado
   é…", o campo certo. Para desfazer o reconhecimento de um trecho, use "Desfazer — volta a ser texto
   simples".
5. Quando você indica o campo de um dado, o eploc aprende o rótulo que vinha antes dele no texto (por
   exemplo, "Nº OAB") e, nas próximas colagens, leva o dado direto para esse campo.
6. Confira o formulário e salve como de costume. O painel fecha sozinho quando o cadastro é fechado.

Os campos de seleção do formulário (banco, juiz etc.) também ganham busca por digitação.

### Reaproveitar os dados de advogados já cadastrados

Ao clicar em **Gravar** numa CPHA, o eploc guarda os dados do advogado: nome, CPF, OAB, e-mail, NIT,
data de nascimento, banco, agência e conta. Se o mesmo advogado (mesmo CPF) for gravado de novo, os
dados mais recentes substituem os anteriores.

Nos próximos cadastros:

1. Comece a digitar o nome, o CPF ou a OAB do advogado. Uma lista abaixo do campo mostra os
   advogados salvos que combinam com o que foi digitado.
2. Escolha um com o mouse, ou com as setas e Enter. Os dados dele são preenchidos de uma vez.
3. Para ver todos, clique em **Advogados salvos**, acima do formulário. A lista tem busca, e o ícone de
   lixeira ao lado de cada advogado o apaga.

### Copiar os dados de uma CPHA já cadastrada

1. Abra para consulta uma CPHA já cadastrada do advogado.
2. Clique em **Copiar dados do advogado**. O eploc copia nome, CPF, OAB, e-mail, NIT, data de
   nascimento, banco, agência e conta, um dado por linha.
3. No cadastro da nova CPHA, cole (Ctrl+V) em qualquer campo ou clique em **Preencher com dados
   copiados**. Os dados do ato (juiz, matéria, datas e valor) ficam de fora: preencha-os como de
   costume.

## Configurações e opções

| Opção | Padrão | Efeito |
|---|---|---|
| Lembrar o último juiz selecionado e pré-selecioná-lo automaticamente | ligada | O juiz escolhido no último cadastro já vem selecionado. |
| Guardar os dados do advogado ao gravar a CPHA e oferecê-los nos próximos cadastros | ligada | Desligada, o eploc não guarda advogados nem mostra as sugestões e o botão **Advogados salvos**. Os já salvos continuam no gerenciador. |

No card, **Gerenciar advogados salvos e rótulos aprendidos** lista os advogados salvos e os rótulos
que o eploc aprendeu, e permite apagá-los.

## Observações

- O reconhecimento depende de como o advogado escreveu os dados. Sempre confira o formulário antes
  de salvar.
- Os advogados salvos ficam neste navegador e entram no backup do eploc (arquivo e Google Drive),
  como as demais bases. Ao compartilhar um backup ou exportar a base "Advogados salvos das CPHAs",
  lembre que ela tem CPF e dados bancários.
- O botão **Preencher com dados copiados** lê a área de transferência. Se o navegador não permitir
  essa leitura, o eploc avisa: nesse caso, cole o texto (Ctrl+V) em qualquer campo do formulário.

<!-- DEMO: rupe-cpha-preenchimento -->

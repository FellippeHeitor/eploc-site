---
title: "Redimensionar colunas das listas"
id: eproc-redimensionar-colunas-listas
plataforma: eproc
grupo: "Relatórios"
plano: free
desde: "1.15.0"
padrao: ligado
---

# Redimensionar colunas das listas

## O que faz

Permite alargar ou estreitar as colunas das listas de processos e de localizadores arrastando a
borda do cabeçalho, como numa planilha: só a coluna arrastada e a vizinha da direita mudam. As
larguras ficam guardadas e voltam na próxima vez que você abrir a tela.

<!-- DEMO: eproc-redimensionar-colunas-listas -->

## Onde aparece

**eproc**, nas telas:

- **Relatório Geral de Processos**;
- **Lista de Processos por Localizador**;
- **Meus Localizadores** e as demais listagens de localizadores.

## Passo a passo

1. Passe o mouse na borda direita do cabeçalho de uma coluna. O cursor vira uma seta dupla e uma
   linha azul aparece na borda.
2. Clique e arraste para a direita para alargar a coluna, ou para a esquerda para estreitá-la. A
   coluna da direita ganha ou perde o mesmo tanto; as outras não mudam. Durante o arraste, a
   largura aparece em pixels junto ao cursor.
3. Solte o botão. O layout da tabela fica guardado.
4. Para voltar ao layout original do eproc, dê um duplo clique em qualquer borda.

## Configurações e opções

Não há opções além de ligar e desligar.

## Observações

- As larguras são guardadas separadamente para cada tela e para cada perfil/unidade do eproc.
- No Relatório Geral, a largura acompanha a coluna mesmo que você mude as "Colunas visíveis". Uma
  coluna nova entra com a largura que o eproc daria a ela.
- A tabela continua ocupando toda a largura da tela. A última coluna não tem borda para arrastar: ela
  muda quando você arrasta a borda da coluna anterior.
- Uma coluna pode ficar mais estreita que o próprio texto: o texto quebra a linha.
- Se a janela mudar de tamanho, as colunas mantêm a proporção entre si.
- Clicar na borda não ordena a tabela; para ordenar, clique no nome da coluna, como antes.

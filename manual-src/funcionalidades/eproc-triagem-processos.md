---
title: "Triagem de processos"
id: eproc-triagem-processos
plataforma: eproc
tribunal: TJMG
grupo: "Relatórios"
plano: free
desde: "1.17.0"
padrao: ligado
---

# Triagem de processos

## O que faz

Confere em segundo plano os processos novos do Relatório Geral, como numa triagem inicial:
possível duplicidade (no eproc e no PJe do TJMG), partes, valor da causa, gratuidade, tutela,
documentos do evento 1, custas, classe e assuntos. Também lê a petição inicial. O resultado aparece
num painel, com a certidão de conferência inicial pronta para copiar.

## Onde aparece

**eproc do TJMG**:

- **Relatório Geral de Processos**: faixa à esquerda das linhas a triar, item **Triar processos** no
  menu do botão **eploc** (no fim da barra acima da tabela) e painel de resultados;
- **lista de processos da consulta processual**: item **Triar processos** no menu do botão
  **eploc**, logo acima da tabela, para os processos marcados;
- **página do processo**: botão **Triar**, ao lado do número.

## Passo a passo

### Triar pelo Relatório Geral

1. Gere o Relatório Geral com as colunas **Situação** e **Localizador** visíveis. As linhas com a
   situação e um dos localizadores configurados ganham uma faixa à esquerda.
2. Clique no botão **eploc**, no fim da barra acima da tabela, e em **Triar processos**. O eploc
   confere em segundo plano os que ainda não foram triados. Para triar só alguns, ou triar de novo,
   marque-os antes.
3. Confira o resultado de cada processo no painel e copie a certidão (veja abaixo).

### Triar pela consulta processual

A lista da consulta não traz as colunas **Situação** e **Localizador**, então não há faixa: marque
os processos que deseja triar, clique no botão **eploc**, logo acima da tabela, e em **Triar
processos**.

### Triar pela página do processo

Clique em **Triar**, ao lado do número, para conferir só aquele processo. Se a certidão de triagem
já estiver nos eventos, fica só o logo do eploc, discreto, para triar de novo.

### O que o painel aponta

Para cada processo, o painel lista o que conferir, com o trecho da petição inicial ligado a cada
achado:

- partes sem CPF/CNPJ e valor da causa ausente;
- gratuidade ou tutela pedidas na inicial e não sinalizadas no cadastro;
- falta de documentos pessoais, comprovante de endereço ou procuração no evento 1. A procuração é
  dispensada quando o autor atua como advogado em causa própria; documentos pessoais e comprovante
  de endereço, quando o autor é empresa ou órgão público;
- intervenção do Ministério Público indicada na inicial sem a vista ao MP cadastrada;
- divergências entre a petição inicial e o cadastro (partes, CPF/CNPJ, valor da causa);
- a assinatura digital de cada procuração em PDF: quem assinou e se ela é válida pela ICP-Brasil ou
  pelo gov.br.

Na **carta precatória**, a triagem lê a própria carta em vez da petição inicial e confere os
documentos mínimos, o valor da causa (R$ 0,00, como orienta o TJMG) e a finalidade: atos que se
cumprem por ato ordinatório ou que vão à conclusão.

### Possível duplicidade

A triagem pesquisa no eproc, e no PJe se a opção estiver ligada, os processos das mesmas partes,
incluindo os baixados:

- o autor e o réu pessoas físicas são pesquisados pelo CPF/CNPJ. Sem réu, como na homologação de
  acordo, cada autor pessoa física é pesquisado, procurando os demais autores;
- também aparecem os outros processos do autor pessoa física e os processos em que ele figura como
  réu;
- o processo de origem não conta como duplicidade e ganha item próprio: o feito da carta
  precatória, a origem do cumprimento de sentença e a execução embargada, nos embargos à execução;
- depois do CPF/CNPJ, o nome das partes também é procurado (no PJe, nos cadastros sem CPF). Os
  processos achados só pelo nome aparecem em "Possível duplicidade pelo nome" e podem ser de
  homônimos.

As pesquisas que não acharam nada ficam juntas em **Pesquisas negativas**, uma linha por parte. Os
botões de cada linha repetem a pesquisa numa nova aba, pelo CPF/CNPJ ou pelo nome, no eproc ou no
PJe. "Partes não pesquisadas" aponta só as partes que não tiveram pesquisa nenhuma.

Os processos achados só entram na certidão quando você os confere e clica em **Mencionar na
certidão** (ou em **Mencionar todos na certidão**, para a lista inteira). Os das mesmas partes vão
no item 7, e os demais no item 11. Os processos em que o autor figura como réu, em regra, não se
mencionam. Se algum guardar relação com o feito (interdição ou curatela, por exemplo), o botão o
põe num item próprio, só informativo.

### Corrigir pelo painel

Alguns achados têm um botão que faz a correção no eproc, sempre depois da sua confirmação:

- **Marcar como Requerida** (gratuidade): abre o processo numa nova aba e altera a edição de partes;
- **Marcar como Requerida** (tutela): grava a tutela nas informações adicionais. Se a inicial só
  menciona urgência, sem pedir tutela, **Não há pedido de tutela** tira o item da certidão;
- **Marcar vista ao MP**: grava "Sim" em "Vista Ministério Público". Com o próprio MP como autor, a
  vista é dispensada;
- um botão por valor da causa achado na inicial, quando ele não confere com o cadastro;
- **Gravar R$ 0,00**, na carta precatória com valor da causa diferente de zero.

O que foi gravado passa ao item 9 da certidão. Depois de corrigir algo direto no eproc, o botão de
atualizar de cada item o relê sem triar o processo de novo.

Sobre a procuração, **Informar na certidão: sem assinatura válida** marca o item 4 da certidão. A
decisão é sua: uma assinatura manuscrita digitalizada pode bastar. Quando a assinatura é válida mas
não é de um autor (de uma plataforma de assinatura eletrônica ou do advogado, por exemplo), **Informar
na certidão: assinatura não nominal** acrescenta uma observação à certidão. **Desfazer** volta atrás
em qualquer uma dessas marcações.

### Certidão de conferência inicial

1. A certidão aparece reduzida, com um selo: itens a retificar, sem retificações ou editada. Clique
   nela para expandi-la.
2. Confira e edite, se precisar. Dá para desfazer e refazer, e restaurar o texto original.
3. Copie a certidão. O mesmo botão abre a minuta para colá-la: a nova minuta em branco ou uma das
   suas preferências de minuta, escolhida na lista ao lado (com busca). A estrela marca a minuta
   **padrão**, que já vem selecionada nos próximos processos.
4. Depois de **Salvar e editar** a minuta aberta assim, o eploc oferece trocar o texto padrão do
   editor pela certidão copiada. Na primeira vez ele pergunta, com a opção de fazer isso
   automaticamente nas próximas. Confira e salve a minuta.

### O painel

- Pode ser arrastado, redimensionado, recolhido pelo título ou aberto numa janela própria (com
  [Lembrar configuração de múltiplos monitores](./eproc-lembrar-multiplos-monitores), na posição
  memorizada para os documentos).
- O botão **Espiar** mostra a automação ao vivo numa janela reduzida, inclusive a pesquisa no PJe.
  Cada processo traz o registro passo a passo do que foi aberto e lido.
- Nomes, CPF/CNPJ, classe, assuntos, valor da causa e números de processo são copiados com um
  clique.

### Resultados guardados

O resultado de cada processo fica guardado neste computador por 30 dias. Um ícone ao lado do
número, no relatório e na capa, mostra quando o processo foi triado e se há itens a retificar, e
reabre o resultado sem triar de novo. Se você fechar o painel sem querer, **Reabrir painel da
triagem**, no menu do botão **eploc** do relatório, traz de volta os processos da página que já
têm resultado.

Para levar as triagens a outro computador, use **Exportar e importar triagens guardadas**, no card
da triagem nas configurações. O arquivo tem dados dos processos: apague-o depois de importar.

## Configurações e opções

| Opção                                                                                      | Padrão                                                         | Efeito                                                                                                                                            |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Situação dos processos a triar                                                             | MOVIMENTO                                                      | Situação que marca a linha como "a triar".                                                                                                        |
| Localizadores dos processos a triar (separados por `;`)                                    | Os de petição inicial e urgência (PETIÇÃO INICIAL, URGENTE...) | Basta um deles na linha.                                                                                                                          |
| Procurar processos das mesmas partes também no PJe do TJMG (é preciso estar logado no PJe) | ligada                                                         | Inclui o PJe na pesquisa de duplicidade.                                                                                                          |
| Comarca da pesquisa no PJe                                                                 | Uma comarca fixa                                               | Também "A do próprio processo" ou "Todas as comarcas". Só com a pesquisa no PJe ligada.                                                           |
| Comarca fixa: os 4 últimos dígitos do número do processo                                   | vazio                                                          | Vazio, usa a comarca do sufixo de [Completar número do processo CNJ automaticamente](./eproc-autocomplete-cnj) e, sem ele, a do próprio processo. |
| Guardar o resultado da última triagem de cada processo neste dispositivo (por 30 dias)     | ligada                                                         | Permite rever o resultado e copiar a certidão sem triar de novo.                                                                                  |
| No eproc, procurar também pelo nome das partes                                             | ligada                                                         | Complementa a pesquisa por CPF/CNPJ. Os processos achados só pelo nome podem ser de homônimos.                                                    |
| No PJe, procurar também pelo nome das partes, em cadastros sem CPF                         | ligada                                                         | O mesmo, no PJe. Só com a pesquisa no PJe ligada.                                                                                                 |
| Trocar o texto padrão do editor pela certidão copiada                                      | Perguntar                                                      | Também "Substituir sempre" ou "Nunca".                                                                                                            |
| Pesquisa salva da lista de minutas                                                         | vazio                                                          | A busca da lista de minutas já abre com ela digitada (ex.: triagem). Também se salva pelo botão no campo de busca da lista.                       |

## Observações

Este recurso é **experimental**: está em testes e pode mudar. Se notar algo estranho, avise.

- A **conferência da certidão é obrigatória** antes de minutar: o resultado é um auxílio e não
  substitui a análise.
- A triagem só lê. O processo só é alterado pelos botões de correção, e só depois de você clicar e
  confirmar.
- A pesquisa no PJe exige estar logado no PJe do TJMG e uma permissão extra do navegador para
  `pje.tjmg.jus.br`, pedida na primeira vez.
- A petição inicial é lida quando está em PDF com texto ou em HTML. PDFs digitalizados (imagem) não
  são lidos; nesse caso, a triagem tenta os documentos seguintes do evento 1 e deixa você escolher
  outro.

<!-- DEMO: eproc-triagem-processos -->

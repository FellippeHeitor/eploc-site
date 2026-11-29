---
title: "Validar assinatura digital de PDFs"
id: eproc-validar-assinatura-digital
plataforma: eproc
grupo: "Eventos"
plano: free
desde: "1.16.0"
padrao: ligado
---

# Validar assinatura digital de PDFs

## O que faz

Mostra, no canto de cada documento em PDF, um selo com as assinaturas digitais embutidas no
arquivo: quem assinou, quando, se o conteúdo assinado continua íntegro e se o certificado é da
ICP-Brasil ou do gov.br. A conferência é feita no seu computador, sem enviar o documento a lugar nenhum. Para
o relatório oficial, o botão "Validar no ITI" abre o Verificador de Conformidade do ITI com o PDF
já anexado.

<!-- DEMO: eproc-validar-assinatura-digital -->

## Onde aparece

**eproc**, nos documentos em PDF: na janela do documento e na pré-visualização da página do
processo. O selo fica no canto inferior direito.

## Passo a passo

1. Abra um documento em PDF do processo.
2. Aguarde alguns segundos: o selo mostra "Conferindo assinaturas…" e depois o resultado, por
   exemplo "Assinado por Fulana de Tal", "2 assinaturas digitais" ou "Sem assinatura digital".
   Pouco depois, o selo recolhe e fica só com a logo do eploc e um ícone de assinatura, na cor do
   resultado. Passe o mouse sobre ele para ver o texto de novo.
3. Clique no selo para ver os detalhes de cada assinatura:
   - nome do signatário, CPF parcialmente oculto (ex.: \*\*\*.456.789-\*\*) ou CNPJ;
   - data da assinatura (a do carimbo do tempo, quando houver, ou o horário do computador de quem
     assinou);
   - se o documento está íntegro desde a assinatura;
   - se o certificado é da ICP-Brasil.
4. Para o relatório oficial, clique em **Validar no ITI**. O site validar.iti.gov.br abre numa
   aba nova, com o PDF já anexado. Lá, aceite os termos de uso e clique em "Validar" (ou deixe o
   eploc fazer isso, com a opção descrita abaixo).

No primeiro uso de "Validar no ITI", o eploc abre as configurações e pede permissão para acessar
validar.iti.gov.br. Depois de permitir, volte ao documento e clique de novo no botão.

## Configurações e opções

- **Mostrar o selo também em PDFs sem assinatura digital embutida** (ligado por padrão): o selo
  aparece em todo PDF, com "Sem assinatura digital" quando não há nenhuma. Ajuda a notar
  documentos que parecem assinados mas não estão, como uma procuração com a imagem de uma
  assinatura ou um "assinado digitalmente" impresso. Com a opção desligada, o selo só aparece
  quando o PDF tem alguma assinatura.
- **Mostrar o botão "Validar no ITI"** (ligado por padrão).
  - **No site do ITI, aceitar os termos de uso e clicar em "Validar" automaticamente** (desligado
    por padrão): o documento já sai validado, sem passos na página do ITI. Ao ligar a opção, você
    concorda com os termos de uso do verificador.

## Observações

Este recurso é **experimental**: está em testes e pode mudar. Se notar algo estranho, avise.

As cores do ícone de assinatura:

- **verde**: assinatura íntegra, com certificado da ICP-Brasil ou do gov.br;
- **amarelo**: a assinatura confere, mas há algo a observar:
  - o arquivo recebeu alterações depois da assinatura (anotações ou carimbos de sistema, por
    exemplo);
  - o certificado não é da ICP-Brasil nem do gov.br (foi emitido por outra autoridade);
  - o certificado é da ICP-Brasil ou do gov.br, mas estava fora da validade na data da
    assinatura;
  - o certificado foi emitido por uma AC da ICP-Brasil ou do gov.br, mas não foi possível montar
    a cadeia até a raiz (por exemplo, uma AC credenciada depois da última atualização do eploc);
- **vermelho**: o conteúdo assinado foi alterado depois da assinatura, ou a assinatura não confere
  com o certificado.

Assinaturas feitas pelo assinador do gov.br aparecem como "Assinatura eletrônica avançada do
gov.br". O certificado é do Governo Federal, fora da ICP-Brasil, e o ITI o reconhece como
assinatura eletrônica **avançada** (Lei 14.063/2020). A assinatura **qualificada** é a feita com
certificado da ICP-Brasil.

A conferência do eploc é **prévia**: ela não verifica se o certificado foi revogado. O relatório
com validade é o do Verificador de Conformidade do ITI.

Documentos assinados no próprio eproc normalmente aparecem como "Sem assinatura digital": a
assinatura eletrônica feita no sistema fica registrada nele, não dentro do arquivo.

"Validar no ITI" envia o documento ao site do ITI. Evite usar em processos sigilosos.

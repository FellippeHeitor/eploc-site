---
title: "Pendências na capa"
id: eproc-indicador-audiencia-futura
plataforma: eproc
grupo: "Eventos"
plano: free
desde: "1.7.0"
padrao: ligado
---

# Pendências na capa

## O que faz

Mostra na capa do processo o que ainda está pendente, com um link para cada evento:

- **Audiências** designadas com data futura, com o local e a data. Também avisa, em tom de alerta,
  sobre audiência com data passada sem registro de realização.
- **Prazos abertos**, agrupados por parte, com o número de dias e a data final. Se a data final já
  passou e o prazo segue aberto, a linha aparece em tom de alerta.
- **Mandados** que aguardam cumprimento, com o número e o destinatário.

## Onde aparece

**eproc**, página do processo, na capa, logo acima da linha "Localizador(es)".

## Passo a passo

1. Abra um processo com alguma dessas pendências.
2. Na capa aparece uma linha para cada uma, como "Evento 12: Audiência de conciliação designada -
   Local ... - 20/11/2026 14:00" ou "Evento 30: prazo aberto para REQUERIDO - FULANO DE TAL (15 dias,
   até 21/01/2027)".
3. Com mais de 3 itens, a faixa fica resumida por tipo, como "3 prazos abertos". Clique num resumo
   para mostrar ou esconder os detalhes.
4. Clique em "Evento 12" para ir até o evento na tabela. Ele fica destacado por alguns instantes, e o
   botão Voltar do navegador retorna ao ponto anterior.

## Configurações e opções

| Opção | Padrão | Efeito |
|---|---|---|
| Mostrar audiências | ligada | Mostra as audiências na faixa. |
| Avisar também sobre audiência com data passada sem registro de realização | ligada | Mostra em tom de alerta as audiências passadas sem evento posterior de realização, cancelamento ou redesignação. |
| Mostrar prazos abertos | ligada | Mostra os prazos abertos, agrupados por parte. |
| Mostrar mandados que aguardam cumprimento | ligada | Mostra os mandados expedidos e ainda não cumpridos. |

## Observações

- Os dados vêm só da tabela de eventos já carregada. Se o evento estiver numa página ainda não
  carregada, a pendência não aparece.
- Se o evento já está à vista, o link só destaca a linha, sem rolar a página.
- O número e o destinatário do mandado aparecem assim que o eproc termina de carregá-los na tabela de
  eventos.
- Audiências de eventos migrados do PJe sem registro de realização não podem ser lançadas nem
  canceladas no eproc. Na linha delas há um botão (sino riscado) para não sinalizá-las mais naquele
  processo. A escolha vale só neste computador.

<!-- DEMO: eproc-indicador-audiencia-futura -->

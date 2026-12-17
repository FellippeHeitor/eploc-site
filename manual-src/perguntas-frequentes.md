---
title: "Perguntas frequentes"
---

# Perguntas frequentes

## Instalação e uso

### Instalei, mas nada mudou no eproc. Por quê?

Depois da instalação, o eploc fica **desativado** até você aceitar os termos de uso na página de
configurações (aba **Sobre**). Veja o [Início rápido](./inicio-rapido#_3-ativar-a-extensao). Se já
aceitou, confira no [popup](./geral/popup) se o interruptor geral está em "Extensão ativa" e se a
funcionalidade está ligada.

### Funciona no Edge?

Sim. Instale pela mesma página da Chrome Web Store. Veja [Compatibilidade](./compatibilidade).

### Funciona no eproc do meu tribunal?

Veja a lista de endereços em [Compatibilidade](./compatibilidade). Se o seu tribunal não estiver lá,
fale com o desenvolvedor.

### Posso desligar o que não uso?

Sim. Cada funcionalidade pode ser ligada e desligada individualmente, pelo [popup](./geral/popup) ou pela
[página de configurações](./geral/configuracoes). A mudança vale na hora.

### Uma funcionalidade parou de funcionar. O que faço?

O eproc, o SEI e o RUPE mudam sem aviso, e uma mudança de tela pode afetar o eploc. Desligue a
funcionalidade pelo popup para voltar ao comportamento normal do sistema e avise pelo
[Contato](./contato), dizendo o tribunal, a tela e o que aconteceu.

### O sistema do tribunal apresentou um erro. Devo abrir um chamado?

Antes de abrir um chamado no suporte do tribunal sobre uma falha no eproc, no SEI ou no RUPE:

1. Desative o eploc pelo interruptor geral do [popup](./geral/popup) ("Extensão desativada").
2. Recarregue a página e tente de novo.
3. Se o problema continuar com o eploc desativado, ele é do sistema: abra o chamado normalmente.
   Se o problema sumir, ele tem relação com o eploc: fale com o desenvolvedor (veja
   [Contato](./contato)), e não com o suporte do tribunal.

O suporte dos tribunais cuida dos sistemas oficiais, não do eploc. Dúvidas e problemas da extensão
são atendidos pelo [formulário do site](https://eploc.com.br/reportar-problema), pelo grupo no
WhatsApp ou por e-mail.

Se precisar enviar capturas de tela ao suporte do tribunal, prefira tirá-las com o eploc desativado.
Assim a tela aparece exatamente como o suporte a conhece, o que facilita o atendimento.

### Como encontro uma configuração?

Abra as configurações e comece a digitar: a busca procura em todas as abas, inclusive nas opções de
cada funcionalidade.

## Segurança e dados

### O Chrome diz que o eploc pode "ler e alterar todos os seus dados em todos os sites". Por quê?

É um texto genérico do navegador. O eploc só atua no eproc, SEI, RUPE e páginas do TJMG. Como cada
tribunal tem um endereço próprio dentro de `jus.br`, o navegador resume a lista nessa frase. Depois de
algumas atualizações, pode ser preciso clicar em "Reativar". Veja
[Privacidade e dados](./privacidade#o-aviso-ler-e-alterar-todos-os-seus-dados).

### O eploc envia dados de processos para algum lugar?

Não para o desenvolvedor. Tudo roda no seu navegador. As exceções estão descritas em
[Privacidade e dados](./privacidade#quando-algum-dado-sai-do-navegador): o backup opcional no seu
Google Drive e a consulta do Atalho PJe Mídias.

### O eploc guarda minha senha do eproc?

Não. O recurso [Permitir credenciais salvas](./funcionalidades/eproc-login-gerenciador-senhas) só
permite que o gerenciador de senhas do próprio navegador funcione na tela de login.

### O eploc é oficial do TJMG ou de algum tribunal?

Não. O eploc é uma ferramenta independente, sem vínculo, endosso ou homologação de tribunais, do CNJ
ou de qualquer órgão. Os atos praticados continuam sendo seus e devem ser conferidos como sempre.

### O tribunal orientou a não usar extensões. E agora?

A recomendação faz sentido como regra geral: uma extensão roda dentro do navegador e, em tese, pode
ver o que aparece na tela. Como o tribunal não tem como auditar cada extensão que existe por aí, o mais
seguro para ele é orientar a não usar nenhuma.

Ela é válida para extensões de origem desconhecida. Vale instalar só o que vier da loja oficial do
navegador, de quem você conhece e confia. E quem preferir seguir à risca a orientação do seu tribunal
também está certo.

O que o eploc faz com os seus dados está em [Privacidade e dados](./privacidade). Algo não funcionou
com o eploc instalado? Antes de abrir chamado na TI do tribunal, veja
[O sistema do tribunal apresentou um erro. Devo abrir um chamado?](#o-sistema-do-tribunal-apresentou-um-erro-devo-abrir-um-chamado).

## Backup

### Como levo minhas configurações para outro computador?

Use o [backup em arquivo](./geral/backup-arquivo) (exportar e importar JSON) ou conecte o
[Google Drive](./geral/backup-google-drive) nos dois computadores.

### Apaguei um modelo de mensagem sem querer. Dá para recuperar?

Se o backup no Google Drive estiver ligado, use **Procurar dados ausentes em backups antigos**. Veja
[Backup no Google Drive](./geral/backup-google-drive#usar).

### Posso passar meus modelos ou contatos para um colega?

Sim. Em **Exportar bases de dados**, exporte só os modelos ou os contatos e envie o arquivo. Veja
[Backup em arquivo](./geral/backup-arquivo#exportar-so-algumas-bases).

## Planos

### Quanto custa?

As funcionalidades descritas neste manual são gratuitas e trazem o selo **Gratuito** na página de cada
uma.

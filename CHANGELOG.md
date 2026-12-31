# Changelog

## Não lançado

- Ícones em SVG de padrão único, no lugar de emojis e símbolos, no painel, nos avisos e no README.
- Banner no painel e na tela inicial do script.
- Textos da interface em tom formal.
- Paginação acessível por teclado: o link de paginação do aplicativo passa a ser um botão, usável pelo teclado e pelo leitor de tela.
- Novo banner e novo README, com versão em inglês.

## 8.1798698258334 (31/12/2026)

- Limites máximos da função Seguir continuamente: 30 por hora e 200 por dia (antes 60 e 500). Limites salvos acima do novo máximo são reduzidos, com aviso.
- Atualização: o script só verifica e avisa. Não executa código baixado nem recarrega a página; a instalação é feita pelo link ou pelo Tampermonkey.
- Sincronização: uma versão nova do projeto original só é publicada depois de aprovada em PR (`upstream/approved.json` e `upstream/approved-bundle.js`). Versão ainda não aprovada gera um aviso por issue.
- Unfollow em lote: botão Parar, limite padrão de 200 em 24 horas, espera de 24 horas após bloqueio, parada com sessão recusada, contas da whitelist fora do lote, e varredura incompleta bloqueia o unfollow.
- Varreduras salvas por versões antigas são ignoradas e precisam ser refeitas uma vez.
- Avisos de bloqueio em português, inglês, espanhol, francês, alemão e italiano param a função Seguir continuamente. Janela não reconhecida também para, sem clicar nela.
- Ocultar anúncios: anúncio identificado pelo link de anúncio ou pelo rótulo de patrocínio no cabeçalho do post; links internos do Instagram não contam como anúncio.
- Marcar todos percorre todas as páginas da lista.
- Painel não some da tela: a posição é ajustada à tela sem ser gravada. Com o app aberto, vira uma barra no rodapé.
- Teclado e foco: anel de foco visível nos botões, na alternância e nos avisos do painel.

# Changelog

## Não lançado

- Ícones em SVG de padrão único, no lugar de emojis e símbolos, no painel, nos avisos e no README.
- Banner no painel e na tela inicial do script.
- Textos da interface em tom formal.
- Paginação acessível por teclado: o link de paginação do aplicativo passa a ser um botão, usável pelo teclado e pelo leitor de tela.
- Novo banner e novo README, com versão em inglês.
- Consulta antes de cada unfollow, no lote e nas solicitações já aceitas: quem segue o usuário é mantido e não conta no limite. Sem confirmação, a conta também é mantida, e 3 falhas seguidas interrompem a fila. O resumo final informa quantas contas foram mantidas e por quê.
- Aplicativo, painel e avisos em português do Brasil, inglês, espanhol e turco. O idioma segue o do navegador e pode ser escolhido em um menu com bandeiras no aplicativo; a escolha vale também para o painel.
- Painel recolhido em uma aba na borda esquerda, no lugar da barra no rodapé. Abre junto à borda e fecha pela seta ou pela tecla Esc.
- Um só botão para Marcar todos, Desmarcar todos e Parar, e o botão Reduzir lista passa a alternar com Aumentar lista.
- Com a função Seguir continuamente ativada, o aplicativo de verificação não é aberto, e um aviso pede que ela seja desativada antes.
- Avisos do aplicativo fecham sozinhos em cerca de 6 segundos, com pausa ao passar o mouse ou focar. A pausa de segurança também aparece no status do painel.
- O aviso de Seguir continuamente ativado (ao clicar em Detectar ou Verificar) e os três avisos de função interrompida (lista não carregada, registro não gravado e botão Seguir não encontrado) passam a ser avisos que fecham sozinhos em 15 segundos, com botão para fechar, sem bloquear a tela. No caso de função interrompida, o motivo continua no painel.
- Cabeçalho do aplicativo em janelas de até 980 px: o campo Buscar contas e as caixas Página e Todos ficam dentro do cabeçalho, sem passar da borda nem cobrir os filtros. Em telas de celular, o campo ocupa a linha inteira. A faixa de aviso da verificação não cobre mais o topo da lista.
- Cabeçalho do aplicativo em janelas de 981 a 1260 px: o campo Buscar contas e as caixas Página e Todos passam para uma segunda linha, sem sair da tela à direita.
- Lista em telas de celular: nomes longos quebram de linha, e a caixa de seleção e as abas não saem mais da tela.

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

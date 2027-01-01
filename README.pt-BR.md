<p align="center">
  <img src="assets/banner.png" alt="Instagram Unfollowers: identifique quem não segue de volta no Instagram, com limites de segurança, no próprio navegador" width="100%">
</p>

<h1 align="center">
  <img src="assets/icon.svg" alt="" width="40" height="40" align="top">
  Instagram Unfollowers
</h1>

<p align="center">
  Userscript que identifica quem não segue de volta no Instagram, permite deixar de seguir em lote com limites de segurança e oculta publicações patrocinadas.
</p>

<p align="center">
  <img alt="código base: v8.5.9" src="https://img.shields.io/badge/c%C3%B3digo%20base-v8.5.9-6366F1?style=flat">
  <img alt="plataforma: instagram.com" src="https://img.shields.io/badge/plataforma-instagram.com-0E7490?style=flat&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAyNCAyNCcgZmlsbD0nbm9uZScgc3Ryb2tlPSd3aGl0ZScgc3Ryb2tlLXdpZHRoPScyLjInIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcgc3Ryb2tlLWxpbmVqb2luPSdyb3VuZCc%2BPGNpcmNsZSBjeD0nMTInIGN5PScxMicgcj0nOScvPjxwYXRoIGQ9J00zIDEyaDE4Jy8%2BPHBhdGggZD0nTTEyIDNjMi42IDIuNiAzLjggNS42IDMuOCA5cy0xLjIgNi40LTMuOCA5Yy0yLjYtMi42LTMuOC01LjYtMy44LTlTOS40IDUuNiAxMiAzeicvPjwvc3ZnPg%3D%3D">
  <img alt="idiomas: pt-BR | en-US | es | tr" src="https://img.shields.io/badge/idiomas-pt--BR%20%7C%20en--US%20%7C%20es%20%7C%20tr-16A34A?style=flat">
  <img alt="sincronização: automática" src="https://img.shields.io/badge/sincroniza%C3%A7%C3%A3o-autom%C3%A1tica-0891B2?style=flat&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAyNCAyNCcgZmlsbD0nbm9uZScgc3Ryb2tlPSd3aGl0ZScgc3Ryb2tlLXdpZHRoPScyLjInIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcgc3Ryb2tlLWxpbmVqb2luPSdyb3VuZCc%2BPHBhdGggZD0nTTIwLjUgMTJhOC41IDguNSAwIDEgMS0yLjUtNicvPjxwYXRoIGQ9J00yMC41IDR2NWgtNScvPjwvc3ZnPg%3D%3D">
  <a href="https://github.com/RudaGabriel/instagram-unfollowers-rgtools/actions/workflows/ci.yml"><img alt="CI: estado das verificações no branch main" src="https://img.shields.io/github/actions/workflow/status/RudaGabriel/instagram-unfollowers-rgtools/ci.yml?branch=main&style=flat&label=CI&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAyNCAyNCcgZmlsbD0nbm9uZScgc3Ryb2tlPSd3aGl0ZScgc3Ryb2tlLXdpZHRoPScyLjInIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcgc3Ryb2tlLWxpbmVqb2luPSdyb3VuZCc%2BPGNpcmNsZSBjeD0nMTInIGN5PScxMicgcj0nOScvPjxwYXRoIGQ9J004LjIgMTIuNGwyLjYgMi42IDUtNS4yJy8%2BPC9zdmc%2B"></a>
  <a href="LICENSE"><img alt="licença: MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-6B7280?style=flat"></a>
</p>

<p align="center">
  <a href="#instalacao">Instalar</a> | <a href="#uso">Usar</a> | <a href="#lote">Deixar de seguir</a> | <a href="#configuracoes">Configurar</a> | <a href="#anuncios">Anúncios</a> | <a href="#seguir">Seguir continuamente</a> | <a href="#pendentes">Solicitações pendentes</a> | <a href="#atualizacoes">Atualizações</a> | <a href="#seguranca">Segurança</a> | <a href="#problemas">Problemas</a>
</p>

<p align="center">
  <img src="assets/icones/tecnologias.svg" alt="" width="18" height="18" align="absmiddle"> <b>Português</b> | <a href="README.md">English</a>
</p>

O Instagram não apresenta, em um único lugar, as contas que deixaram de seguir o usuário ou que nunca o seguiram de volta. O **Instagram Unfollowers** adiciona ao instagram.com um **painel flutuante** que abre o aplicativo InstagramUnfollowers, lista essas contas e permite **deixar de segui-las em lote**, com limite a cada 24 horas e lista de proteção. O painel também oculta publicações patrocinadas e reúne outras ferramentas de navegação.

![Lista de contas que não seguem de volta no aplicativo InstagramUnfollowers, com o painel RG Tools aberto à esquerda](assets/capturas/principal.png)

## <img src="assets/icones/capturas.svg" alt="" width="24" height="24" align="absmiddle"> Capturas de tela

As capturas foram feitas com o script em uma página de teste, com contas fictícias.

| Tela inicial | Lista de resultados |
|---|---|
| ![Tela inicial do aplicativo, com o botão Iniciar verificação, a área Gerenciar solicitações pendentes e o painel recolhido na borda esquerda](assets/capturas/inicial.png) | ![Resultado da verificação, com filtros, contadores, três contas selecionadas e o botão Deixar de seguir](assets/capturas/lista.png) |

| Painel do script | Configurações |
|---|---|
| ![Painel RG Tools com os botões Detectar quem não segue de volta, Marcar todos, Reduzir lista, Voltar ao topo, Ocultar anúncios e Seguir continuamente](assets/capturas/painel.png) | ![Janela Configurações com o intervalo, os limites de contas seguidas e as opções de atualização](assets/capturas/configuracoes.png) |

| Menu de idiomas | Resultado do lote |
|---|---|
| ![Menu de idiomas aberto na barra do aplicativo, com English, Español, Türkçe e Português (Brasil)](assets/capturas/idiomas.png) | ![Fila concluída, com três contas que deixaram de ser seguidas, uma conta mantida porque segue o usuário e o aviso correspondente no canto da tela](assets/capturas/lote.png) |

**Solicitações pendentes:** os pedidos para seguir enviados pelo usuário são lidos da exportação de dados do Instagram e podem ser verificados e cancelados em lote:

<p align="center">
  <img src="assets/capturas/pedidos.png" alt="Tela Solicitações pendentes com os pedidos agrupados por mês, a verificação em grupos e o botão Cancelar / Deixar de seguir" width="640">
</p>

## <img src="assets/icones/recursos.svg" alt="" width="24" height="24" align="absmiddle"> Recursos

- **Detectar quem não segue de volta.** Abre o aplicativo InstagramUnfollowers dentro do Instagram e lista as contas que não seguem de volta, com busca, filtros, lista de proteção e opção de deixar de seguir em lote.
- **Marcar todos e Desmarcar todos.** O mesmo botão seleciona os resultados de todas as páginas da lista ou, com tudo selecionado, retira a seleção.
- **Ocultar anúncios.** Oculta as publicações patrocinadas no momento em que são exibidas, em qualquer idioma, sem interromper a rolagem do feed. Consulte [Ocultar anúncios](#anuncios).
- **Seguir continuamente.** Segue contas sugeridas em um intervalo definido, dentro de limites por hora e por dia, e é interrompido ao primeiro aviso do Instagram. Consulte [Seguir continuamente](#seguir).
- **Solicitações pendentes.** Permite revisar e cancelar as solicitações enviadas, a partir da exportação de dados do Instagram. Consulte [Solicitações pendentes](#pendentes).
- **Reduzir lista e Voltar ao topo.** Alterna a lista do aplicativo entre 100% e 70% do tamanho e acrescenta, no centro do rodapé da tela, um botão para retornar ao início da página.
- **Configurações.** Reúne o intervalo e os limites da função Seguir continuamente, a verificação automática de atualizações e a frequência dela, com opção de restaurar os padrões.
- **Restaurar painel.** Comando no menu do Tampermonkey que abre o painel novamente, caso ele não apareça.
- **Aviso de atualização.** O script verifica se há versão nova e exibe um link de instalação quando ela existe. Consulte [Atualizações](#atualizacoes).
- **Quatro idiomas.** O aplicativo, o painel e os avisos estão disponíveis em português do Brasil, inglês, espanhol e turco. O idioma segue o do navegador, com inglês para os demais, e pode ser escolhido no menu do aplicativo.
- **Interface padronizada.** O painel fica recolhido na borda esquerda da tela até ser aberto, e todos os ícones são desenhados em SVG.

<a id="instalacao"></a>

## <img src="assets/icones/instalacao.svg" alt="" width="24" height="24" align="absmiddle"> Instalação em 3 passos

> **Requisitos:** um navegador com gerenciador de userscripts e uma conta do Instagram com a sessão iniciada.

1. **Instale um gerenciador de userscripts:** [Tampermonkey](https://www.tampermonkey.net/), Violentmonkey ou Greasemonkey.
2. **Abra o link de instalação** e confirme no gerenciador: **[instagram-unfollowers.user.js](https://github.com/RudaGabriel/instagram-unfollowers-rgtools/releases/latest/download/instagram-unfollowers.user.js)**.
3. **Acesse o [instagram.com](https://www.instagram.com/).** O painel **RG Tools** fica recolhido em uma aba na borda esquerda, no meio da altura da tela. Selecione a aba para abri-lo.

> **Observação:** existe um único release, chamado `latest`. O arquivo dele é substituído a cada atualização; por isso, o link acima sempre instala a versão mais recente.

---

<a id="uso"></a>

## <img src="assets/icones/uso.svg" alt="" width="24" height="24" align="absmiddle"> Uso do painel

| Controle | Função |
|---|---|
| <img src="assets/icones/lote.svg" alt="" width="18" height="18" align="absmiddle"> **Detectar quem não segue de volta** | Abre o aplicativo InstagramUnfollowers. Para iniciar a verificação, selecione **Iniciar verificação**. Com uma lista na tela, o botão passa a ser **Verificar novamente**. Enquanto a função **Seguir continuamente** está ativada, o aplicativo não é aberto, e um aviso pede que ela seja desativada antes. |
| <img src="assets/icones/uso.svg" alt="" width="18" height="18" align="absmiddle"> **Marcar todos** | Seleciona os resultados de todas as páginas. Durante a marcação, o botão passa a ser **Parar**; com todos selecionados, passa a ser **Desmarcar todos**. |
| <img src="assets/icones/anuncios.svg" alt="" width="18" height="18" align="absmiddle"> **Ocultar anúncios** | Ativa ou desativa o filtro de publicações patrocinadas. |
| <img src="assets/icones/reduzir.svg" alt="" width="18" height="18" align="absmiddle"> **Reduzir lista** | Exibe a lista do aplicativo com 70% do tamanho e passa a ser **Aumentar lista**, que retorna a 100%. A página do Instagram não é alterada. |
| <img src="assets/icones/topo.svg" alt="" width="18" height="18" align="absmiddle"> **Voltar ao topo** | Ativa ou desativa o botão que retorna ao início da página. |
| <img src="assets/icones/seguir.svg" alt="" width="18" height="18" align="absmiddle"> **Seguir continuamente** | Ativa ou desativa a função, que opera somente em `/explore/people/`. |
| <img src="assets/icones/atualizacao.svg" alt="" width="18" height="18" align="absmiddle"> **Verificar atualizações** (topo) | Verifica imediatamente se há versão nova. |
| <img src="assets/icones/configuracoes.svg" alt="" width="18" height="18" align="absmiddle"> **Configurações** (topo) | Abre a janela de configurações. |
| <img src="assets/icones/minimizar.svg" alt="" width="18" height="18" align="absmiddle"> **Recolher para a borda** (topo) | Recolhe o painel na aba da borda esquerda. A tecla Esc tem o mesmo efeito. |

O painel é aberto junto à borda esquerda, e o estado aberto ou recolhido é mantido entre as visitas. Ao abrir o aplicativo InstagramUnfollowers, o painel é recolhido e pode ser aberto sobre ele, com a quantidade de contas marcadas e as pausas de segurança no status.

> **Idioma:** na barra do aplicativo, o botão com o código do idioma abre a lista English, Español, Türkçe e Português (Brasil). A escolha vale também para o painel e os avisos e é mantida entre as visitas.

<a id="lote"></a>

### <img src="assets/icones/lote.svg" alt="" width="20" height="20" align="absmiddle"> Deixar de seguir em lote

O aplicativo lista as contas que não seguem de volta e deixa de seguir, em sequência, as contas selecionadas. A fila obedece às seguintes proteções:

| Situação | Comportamento |
|---|---|
| Interrupção manual | O botão **Parar** interrompe a fila a qualquer momento. |
| Limite de 24 horas | Por padrão, no máximo **200 contas** deixam de ser seguidas em qualquer período de 24 horas. |
| Bloqueio ou pedido de verificação do Instagram | A fila é interrompida, e as novas ações ficam em espera por 24 horas. |
| Sessão recusada pelo Instagram | A fila é interrompida. Recarregue a página, entre na conta novamente e repita a operação. |
| Contas da lista de proteção | Não são incluídas no lote. |
| Consulta antes de cada conta | O Instagram é consultado para confirmar se a conta segue o usuário. Quem segue é mantido e não conta no limite. |
| Consulta sem resposta válida | A conta é mantida. Após 3 falhas seguidas, a fila é interrompida, com o motivo na mensagem. |
| Verificação incompleta | A opção de deixar de seguir é bloqueada até que uma nova verificação seja concluída. |
| Verificação salva por uma versão antiga | É ignorada. Realize a verificação novamente uma vez. |

---

<a id="configuracoes"></a>

## <img src="assets/icones/configuracoes.svg" alt="" width="24" height="24" align="absmiddle"> Configurações

| Opção | Padrão | Valores aceitos |
|---|---|---|
| Intervalo da função Seguir continuamente | 2 minutos | 1 a 60 minutos |
| Limite de contas seguidas por hora | 20 | 1 a 30 |
| Limite de contas seguidas a cada 24 horas | 100 | 1 a 200 |
| Verificar atualizações automaticamente | Ativado | Ativado ou desativado |
| Frequência da verificação de atualizações | 1 hora | 1 a 24 horas |

- **Valores altos.** Ao salvar mais de 20 contas por hora ou de 100 por dia, um aviso de risco é exibido.
- **Limites antigos.** Valores salvos acima dos máximos atuais são reduzidos automaticamente, e o usuário é avisado.
- **Restaurar padrões.** O botão preenche os valores da tabela acima, que entram em vigor somente após selecionar **Salvar**.

---

<a id="anuncios"></a>

## <img src="assets/icones/anuncios.svg" alt="" width="24" height="24" align="absmiddle"> Ocultar anúncios

- **Detecção pelo link.** As publicações patrocinadas contêm um link de anúncio. O script as oculta por CSS no momento em que são exibidas, em qualquer idioma.
- **Rótulo como reforço.** Quando o link não é encontrado, o script procura o rótulo de patrocínio (por exemplo, "Patrocinado", "Publicidade", "Parceria paga", "Sponsored" ou "Paid partnership") e repete a verificação enquanto a publicação termina de ser carregada.
- **Rolagem preservada.** Os anúncios são recolhidos, e não removidos da estrutura da página, e a ancoragem de rolagem do navegador é desativada no feed enquanto a função está ativa. Dessa forma, o carregamento contínuo do feed permanece normal.

---

<a id="seguir"></a>

## <img src="assets/icones/seguir.svg" alt="" width="24" height="24" align="absmiddle"> Seguir continuamente

> **Atenção:** seguir contas de forma automática viola os Termos de Uso do Instagram e pode resultar em bloqueio temporário de ações ou na suspensão da conta. O Instagram não divulga limites oficiais, e os valores padrão deste script são conservadores. A utilização é de responsabilidade do usuário. Os limites reduzem o risco, mas não o eliminam.

- **Página e confirmação.** A função opera somente em `/explore/people/` e solicita confirmação antes de iniciar.
- **Ritmo.** Uma conta sugerida é seguida por intervalo, dentro dos limites por hora e por dia. A contagem é mantida após o recarregamento da página.
- **Interrupção por aviso.** A função é interrompida imediatamente quando o Instagram exibe um aviso de limite ou bloqueio. Recomenda-se aguardar de 24 a 48 horas, no mínimo.
- **Lista não carregada.** A página é recarregada no máximo 3 vezes em 10 minutos quando a lista de sugestões não é carregada. Em seguida, a função é interrompida, e um aviso é exibido.

---

<a id="pendentes"></a>

## <img src="assets/icones/pendentes.svg" alt="" width="24" height="24" align="absmiddle"> Solicitações pendentes

A versão web do Instagram não lista as solicitações para seguir enviadas pelo usuário. Por isso, o script as lê da exportação de dados:

1. No Instagram, acesse *Central de Contas > Suas informações e permissões > Exportar suas informações*.
2. Escolha a exportação para o dispositivo, selecione somente **Seguidores e seguindo** e defina o formato **JSON**.
3. Quando a exportação estiver pronta, baixe o arquivo e localize `pending_follow_requests.json`, na pasta `connections/followers_and_following`.
4. No painel, selecione **Detectar quem não segue de volta** e arraste o arquivo para a área **Gerenciar solicitações pendentes** para revisar e cancelar as solicitações. Quem já aceitou a solicitação só deixa de ser seguido após a consulta que confirma que a conta não segue o usuário.

---

<a id="atualizacoes"></a>

## <img src="assets/icones/atualizacao.svg" alt="" width="24" height="24" align="absmiddle"> Atualizações

O script verifica a cada hora se há versão nova; a frequência pode ser alterada em [Configurações](#configuracoes). Quando há uma versão nova, o painel e um aviso exibem um link de instalação. O Tampermonkey também instala as versões novas por meio da própria verificação automática.

> **Garantia:** a verificação de atualizações nunca executa código baixado e nunca recarrega a página. A instalação é feita pelo link ou pelo Tampermonkey.

<details>
<summary><b>Como as versões são publicadas</b></summary>

1. O fluxo **Sync Instagram Unfollowers upstream** é agendado para consultar a cada 15 minutos a versão publicada pelo projeto InstagramUnfollowers e compará-la com a cópia aprovada em `upstream/`. O GitHub pode atrasar as execuções agendadas em algumas horas; já foram observados atrasos de 4 a 8 horas.
2. Uma versão diferente da aprovada **não** é publicada. O fluxo abre uma issue com o pedido de revisão ou atualiza a issue já aberta. Uma issue fechada não é reaberta para a mesma versão.
3. Quando a versão aprovada ou o userscript deste repositório é alterado, o fluxo insere o código aprovado no userscript, publica o resultado no Gist permanente usado pelo `@updateURL` e substitui o arquivo do release `latest`.
4. Cada publicação recebe a versão `8.<carimbo de tempo>`, em que o carimbo é a hora atual em milissegundos. Se esse valor não for maior que a versão atual, o último número da versão atual é acrescido de um.

Se a página do projeto original mudar de formato e o código não for encontrado, o fluxo emite um aviso, mantém a versão aprovada e não publica nenhum código novo do projeto.
</details>

<details>
<summary><b>Como aprovar uma versão nova do projeto original</b></summary>

1. Em um branch, execute `node scripts/sync-upstream.mjs --approve`. O comando grava o código em `upstream/approved-bundle.js` e o SHA-256 correspondente em `upstream/approved.json`.
2. Revise as alterações e abra um pull request.
3. Faça o merge, que inicia o fluxo de sincronização.
</details>

---

## <img src="assets/icones/funcionamento.svg" alt="" width="24" height="24" align="absmiddle"> Como é organizado

O código percorre as seguintes etapas, do projeto original até o navegador:

1. **Consulta.** Agendada a cada 15 minutos, o GitHub Actions compara, por SHA-256, o código publicado pelo projeto InstagramUnfollowers com o código aprovado.
2. **Montagem.** O `scripts/sync-upstream.mjs` insere o código aprovado na função `GETFL()` do userscript deste repositório.
3. **Publicação.** O resultado é enviado ao Gist e ao release `latest`, e o estado é gravado em `status/latest.json`.
4. **Aviso.** No navegador, o script consulta o Gist a cada hora e exibe o link de instalação quando há versão nova.
5. **Instalação.** A versão nova é instalada pelo Tampermonkey.

<details>
<summary><b>Arquivos do repositório</b></summary>

- `Instagram_Doesnt_Follow_You_Back_v*.user.js`: código base do userscript, no qual o fluxo insere o código aprovado.
- `upstream/approved.json` e `upstream/approved-bundle.js`: código aprovado do projeto InstagramUnfollowers e o SHA-256 correspondente.
- `.github/workflows/sync-upstream.yml`: sincronização agendada e manual, atualização do Gist e do release.
- `.github/workflows/ci.yml`: verificações em pull requests e em envios para `main`: sintaxe, montagem e testes.
- `.github/workflows/keepalive.yml`: commit mensal de manutenção, que mantém ativas as execuções agendadas.
- `scripts/sync-upstream.mjs`: confere o código do projeto original, monta o userscript e o publica.
- `scripts/upstream-patches.mjs`: ajustes aplicados ao código aprovado.
- `scripts/upstream-pt.mjs`: textos do aplicativo em português do Brasil.
- `scripts/upstream-runtime.js`: código de apoio inserido antes do código aprovado na `GETFL()`.
- `scripts/release.sh`: mantém o release único `latest`.
- `status/latest.json`: estado da publicação, lido pelo userscript.
- `tests/`: testes automatizados.
- `assets/`: ícone do projeto, banners, ícones das seções, capturas de tela e prévia social.
- `LICENSE`: licença MIT deste repositório.
- `THIRD_PARTY_NOTICES`: licença do código do InstagramUnfollowers incluído no userscript.
- `CHANGELOG.md`: mudanças relevantes, a partir da seção não lançada.
</details>

<details>
<summary><b>Configuração do repositório</b></summary>

1. Crie um token de acesso pessoal (classic) somente com o escopo `gist`.
2. No repositório, acesse *Settings > Secrets and variables > Actions* e crie um secret chamado `GIST_TOKEN` com esse token.
3. Acesse *Actions > Sync Instagram Unfollowers upstream* e selecione **Run workflow** para validar a primeira execução.
4. Em um fork ou após renomear o repositório, altere a constante `RG_REPO` do userscript. Ela define o endereço do link de instalação e do arquivo de estado e aponta para `RudaGabriel/instagram-unfollowers-rgtools`.

O GitHub desativa as execuções agendadas após 60 dias sem atividade no repositório. O fluxo `keepalive.yml` é executado no dia 1 de cada mês, grava `status/keepalive.txt` e garante que a sincronização permaneça habilitada.
</details>

---

<a id="seguranca"></a>

## <img src="assets/icones/seguranca.svg" alt="" width="24" height="24" align="absmiddle"> Segurança e privacidade

- **Nenhuma senha solicitada.** O script utiliza a sessão do Instagram já aberta no navegador e nunca solicita credenciais.
- **Dados no navegador.** As configurações, os contadores e o estado do painel ficam no `localStorage` e no armazenamento do gerenciador de userscripts.
- **Acesso externo restrito.** Para atualizações e estado, o script acessa somente o GitHub (`gist.github.com`, `gist.githubusercontent.com` e `raw.githubusercontent.com`).
- **Conteúdo tratado.** Os nomes e links lidos do Instagram são escapados antes da exibição no painel e nos avisos.
- **Token restrito ao GitHub Actions.** O `GIST_TOKEN` é usado somente nos fluxos e não deve ser incluído no userscript, em arquivos do repositório nem em registros de execução.

---

## <img src="assets/icones/limitacoes.svg" alt="" width="24" height="24" align="absmiddle"> Limitações conhecidas

- O script não instala versões novas por conta própria. Cada atualização é instalada pelo link ou pela verificação do Tampermonkey.
- A versão web do Instagram não lista as solicitações para seguir enviadas; é necessário usar a exportação de dados.
- O reforço pelo rótulo de patrocínio reconhece somente português e inglês. A detecção pelo link de anúncio funciona em qualquer idioma.
- Mudanças na interface do Instagram podem afetar as funções Ocultar anúncios e Seguir continuamente até que o script seja ajustado.
- A automação pode resultar em bloqueio de ações ou na suspensão da conta pelo Instagram. Os limites reduzem esse risco, mas não o eliminam.

---

<a id="problemas"></a>

## <img src="assets/icones/problemas.svg" alt="" width="24" height="24" align="absmiddle"> Solução de problemas

| Sintoma | O que fazer |
|---|---|
| O painel não aparece na tela | Selecione **Restaurar painel** no menu do Tampermonkey. |
| O painel exibe um link de instalação | Abra o link, confirme no Tampermonkey e recarregue a página do Instagram. |
| A função Seguir continuamente foi interrompida | O Instagram exibiu um aviso ou a página não foi carregada. Aguarde antes de ativá-la novamente. |
| Anúncios continuam visíveis | Verifique se **Ocultar anúncios** está ativado e se o script está na versão mais recente. |
| O feed não é carregado durante a rolagem | Instale a versão mais recente. As versões antigas removiam os anúncios da estrutura da página. |
| A opção de deixar de seguir está bloqueada | A verificação está incompleta. Realize uma nova verificação e aguarde a conclusão. |

---

## <img src="assets/icones/tecnologias.svg" alt="" width="24" height="24" align="absmiddle"> Tecnologias

<p align="center">
  <img alt="Tampermonkey: compatível" src="https://img.shields.io/badge/Tampermonkey-compat%C3%ADvel-00485B?style=flat&logo=tampermonkey&logoColor=white">
  <img alt="Violentmonkey: compatível" src="https://img.shields.io/badge/Violentmonkey-compat%C3%ADvel-1E2A3A?style=flat">
  <img alt="Greasemonkey: compatível" src="https://img.shields.io/badge/Greasemonkey-compat%C3%ADvel-6B8E23?style=flat">
  <img alt="JavaScript: ES2022" src="https://img.shields.io/badge/JavaScript-ES2022-B59F00?style=flat&logo=javascript&logoColor=F7DF1E">
  <img alt="Node.js: 26" src="https://img.shields.io/badge/Node.js-26-339933?style=flat&logo=nodedotjs&logoColor=white">
  <img alt="GitHub Actions: sincronização e release" src="https://img.shields.io/badge/GitHub%20Actions-sincroniza%C3%A7%C3%A3o%20e%20release-2088FF?style=flat&logo=githubactions&logoColor=white">
</p>

| Tecnologia | Finalidade |
|---|---|
| JavaScript, CSS e ícones em SVG | Painel, avisos e janelas no instagram.com. |
| InstagramUnfollowers, código de terceiros | Verificação das contas, lista e fila para deixar de seguir. |
| Node.js e GitHub Actions | Montagem, testes e publicação. |
| GitHub Gist e GitHub Releases | Canal de atualização e arquivo de instalação. |

---

## <img src="assets/icones/desenvolvimento.svg" alt="" width="24" height="24" align="absmiddle"> Testes e desenvolvimento

```bash
# Executa os testes
node --test tests/*.test.mjs

# Monta o userscript em dist/, sem publicar
node scripts/sync-upstream.mjs --build
```

- O userscript base fica na raiz do repositório, com a função `GETFL()` vazia, preenchida pelo fluxo com o código aprovado.
- Cada versão tem um nome de arquivo próprio (`Instagram_Doesnt_Follow_You_Back_vX.Y.Z.user.js`), e o cabeçalho contém somente as mudanças da versão atual.
- Toda mudança é feita por pull request e passa pelo fluxo de CI, que verifica a sintaxe com `node --check`, monta o userscript e executa os testes.
- O merge em `main` inicia a sincronização quando há mudanças no userscript, em `upstream/`, em `scripts/` ou em `THIRD_PARTY_NOTICES`.

O histórico das mudanças está em [`CHANGELOG.md`](CHANGELOG.md).

---

<div align="center">

## <img src="assets/icones/autoria.svg" alt="" width="24" height="24" align="absmiddle"> Autoria e licença

O **Instagram Unfollowers** é desenvolvido e mantido por **Ruda Gabriel**: o userscript, o painel, as funções Ocultar anúncios e Seguir continuamente, as configurações, o sistema de atualização e a automação no GitHub Actions.

O userscript inclui o código do projeto InstagramUnfollowers, um software de terceiros que mantém a própria licença MIT, reproduzida em [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES).

Este é um projeto independente, sem vínculo com o Instagram ou com a Meta.

Copyright (c) 2026 Ruda Gabriel. Distribuído sob a [licença MIT](LICENSE).

</div>

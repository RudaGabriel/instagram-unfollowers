<p align="center">
  <img src="assets/social-preview.png" alt="Instagram Unfollowers: veja quem não te segue de volta, com um userscript do Tampermonkey que se atualiza sozinho" width="100%">
</p>

<h1 align="center">
  <img src="assets/icon.svg" alt="" width="40" height="40" align="top">
  Instagram Unfollowers
</h1>

<p align="center">
  Veja quem não te segue de volta no Instagram, oculte posts patrocinados e mantenha o script sempre atualizado, sem esforço. Um userscript para Tampermonkey, Violentmonkey e Greasemonkey.
</p>

<p align="center">
  <img alt="userscript: v8.5.9" src="https://img.shields.io/badge/userscript-v8.5.9-6366F1?style=flat">
  <img alt="release: latest" src="https://img.shields.io/badge/release-latest-8B5CF6?style=flat">
  <img alt="sincronização: a cada 15 min" src="https://img.shields.io/badge/sincroniza%C3%A7%C3%A3o-a%20cada%2015%20min-22C55E?style=flat">
  <img alt="idiomas: pt-BR | en-US" src="https://img.shields.io/badge/idiomas-pt--BR%20%7C%20en--US-0EA5E9?style=flat">
  <a href="LICENSE"><img alt="licença: MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-6B7280?style=flat"></a>
</p>

<p align="center">
  <img alt="Tampermonkey" src="https://img.shields.io/badge/Tampermonkey-compat%C3%ADvel-00485B?style=flat&logo=tampermonkey&logoColor=white">
  <img alt="Violentmonkey" src="https://img.shields.io/badge/Violentmonkey-compat%C3%ADvel-1E2A3A?style=flat">
  <img alt="Greasemonkey" src="https://img.shields.io/badge/Greasemonkey-compat%C3%ADvel-6B8E23?style=flat">
  <img alt="JavaScript: ES2022" src="https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=flat&logo=javascript&logoColor=black">
  <img alt="CSS" src="https://img.shields.io/badge/CSS-1572B6?style=flat&logo=css&logoColor=white">
  <img alt="SVG: ícones" src="https://img.shields.io/badge/SVG-%C3%ADcones-FFB13B?style=flat&logo=svg&logoColor=black">
  <img alt="Node.js: 26" src="https://img.shields.io/badge/Node.js-26-339933?style=flat&logo=nodedotjs&logoColor=white">
  <img alt="GitHub Actions: sincronização e release" src="https://img.shields.io/badge/GitHub%20Actions-sincroniza%C3%A7%C3%A3o%20e%20release-2088FF?style=flat&logo=githubactions&logoColor=white">
  <img alt="GitHub Gist: canal de atualização" src="https://img.shields.io/badge/GitHub%20Gist-canal%20de%20atualiza%C3%A7%C3%A3o-181717?style=flat&logo=github&logoColor=white">
</p>

O Instagram não mostra, num só lugar, quem deixou de te seguir ou nunca te seguiu de volta. O **Instagram Unfollowers** adiciona ao instagram.com um painel flutuante que abre o aplicativo InstagramUnfollowers, lista essas contas e permite deixar de segui-las em lote, além de ferramentas que deixam o feed mais prático.

Um fluxo do GitHub Actions verifica o projeto InstagramUnfollowers a cada 15 minutos. Uma build nova desse projeto só é publicada aqui depois de aprovada em um pull request. A build aprovada é então inserida neste userscript e publicada num Gist e num release único. No navegador, o script verifica sozinho se há versões novas e mostra um link de instalação; a instalação é feita pelo Tampermonkey.

## Sumário

- [Recursos](#recursos)
- [Instalação](#instalação)
- [Uso](#uso)
- [Configurações](#configurações)
- [Anti-ads](#anti-ads)
- [Follow contínuo e limites](#follow-contínuo-e-limites)
- [Solicitações de seguir pendentes](#solicitações-de-seguir-pendentes)
- [Atualização automática](#atualização-automática)
- [Como funciona](#como-funciona)
- [Configuração do repositório](#configuração-do-repositório)
- [Segurança e privacidade](#segurança-e-privacidade)
- [Limitações conhecidas](#limitações-conhecidas)
- [Solução de problemas](#solução-de-problemas)
- [Desenvolvimento](#desenvolvimento)
- [Autoria e licença](#autoria-e-licença)

## Recursos

- **Detectar Unfollowers.** Abre o aplicativo InstagramUnfollowers dentro do Instagram para listar quem não te segue de volta, com busca, filtros, lista de exceções e deixar de seguir em lote.
- **Marcar todos.** Seleciona todos os resultados, em todas as páginas, com um clique, e para quando não há mais páginas.
- **Anti-ads.** Oculta os posts patrocinados no instante em que aparecem, em qualquer idioma, sem travar a rolagem do feed. Veja [Anti-ads](#anti-ads).
- **Follow contínuo.** Segue contas sugeridas num ritmo seguro, dentro de limites por hora e por dia, e para ao primeiro aviso do Instagram. Veja [Follow contínuo e limites](#follow-contínuo-e-limites).
- **Solicitações pendentes.** Revisa e cancela as solicitações que você enviou, a partir da exportação de dados do Instagram. Veja [Solicitações de seguir pendentes](#solicitações-de-seguir-pendentes).
- **Zoom out e Scroll up.** Visão compacta do feed e botão de voltar ao topo, centralizado no rodapé da tela.
- **Configurações.** Intervalo e limites do follow, verificação automática de atualizações e sua frequência, com opção de restaurar os padrões.
- **Restaurar painel.** Comando no menu do Tampermonkey que traz o painel de volta à posição padrão, caso ele saia da tela.
- **Sempre atual.** O script verifica sozinho se há versão nova e mostra um link de instalação quando ela existe. Veja [Atualização automática](#atualização-automática).
- **Dois idiomas.** Português para qualquer idioma português do navegador (pt-BR, pt-PT e outros) e inglês dos EUA para os demais, detectado automaticamente.
- **Interface moderna.** Painel translúcido e arrastável, que minimiza para uma barra compacta, com avisos, janelas e somente ícones em SVG.

## Instalação

1. Instale um gerenciador de userscripts: [Tampermonkey](https://www.tampermonkey.net/), Violentmonkey ou Greasemonkey.
2. Abra a versão mais recente e confirme a instalação:

   **https://github.com/RudaGabriel/instagram-unfollowers-rgtools/releases/latest/download/instagram-unfollowers.user.js**

3. Abra o [instagram.com](https://www.instagram.com/). O painel **RG Tools** aparece à esquerda, perto do topo da tela.

Existe um único release, chamado `latest`. O arquivo dele é substituído a cada atualização, então o link acima sempre instala a versão mais nova.

## Uso

| Controle | O que faz |
| --- | --- |
| **Detectar Unfollowers** | Abre o aplicativo InstagramUnfollowers para verificar quem não te segue de volta. |
| **Marcar todos** | Seleciona todos os resultados de todas as páginas. Clique de novo para interromper. |
| **Anti-ads** | Liga ou desliga o filtro de posts patrocinados. |
| **Zoom out** | Reduz a página para ver mais do feed. |
| **Scroll up** | Mostra o botão de voltar ao topo. |
| **Follow contínuo** | Inicia ou para o follow automático em `/explore/people/`. |
| **Atualizar** (topo) | Verifica agora se há versão nova. |
| **Configurações** (topo) | Abre a janela de configurações. |
| **Minimizar** (topo) | Recolhe o painel numa barra compacta, com os botões de atualizar e restaurar. |

Arraste o painel pelo topo para movê-lo. A posição fica guardada entre as visitas. Quando o aplicativo InstagramUnfollowers está aberto, o painel vira uma barra no rodapé da tela e volta ao tamanho e ao lugar de antes quando você fecha o aplicativo.

O aplicativo InstagramUnfollowers está disponível só em inglês, espanhol e turco. Em navegador em português, ele abre em inglês e mostra um aviso na primeira vez.

### Deixar de seguir em lote

O aplicativo lista as contas que não seguem você de volta e deixa de segui-las em lotes. O lote tem estes limites e paradas:

- **Parar** interrompe a fila a qualquer momento.
- Por padrão, no máximo 200 unfollows em qualquer janela de 24 horas.
- Quando o Instagram bloqueia uma ação ou pede verificação, a fila para e as novas ações ficam em espera por 24 horas.
- Quando o Instagram recusa a sua sessão, a fila para. Recarregue a página, entre na conta de novo e tente outra vez.
- Contas da whitelist ficam de fora do lote.
- Varredura incompleta bloqueia o unfollow até você fazer uma nova varredura. Varredura salva por uma versão antiga é ignorada, então faça a varredura uma vez de novo.

## Configurações

| Opção | Padrão | Faixa |
| --- | --- | --- |
| Intervalo do follow contínuo | 2 minutos | 1 a 60 minutos |
| Limite de follows por hora | 20 | 1 a 30 |
| Limite de follows a cada 24 horas | 100 | 1 a 200 |
| Verificar atualizações automaticamente | Ligado | Ligado ou desligado |
| Frequência da verificação | 1 hora | 1 a 24 horas |

Salvar mais de 20 follows por hora ou 100 por dia exibe um aviso de risco. Limites salvos acima dos máximos atuais são reduzidos automaticamente, e você é avisado. **Restaurar padrões** preenche todos os valores da tabela acima, mas eles só ficam salvos depois que você clica em **Salvar**.

## Anti-ads

- **Detecção pelo link.** Todo post patrocinado traz um link de anúncio. O script oculta esses posts por CSS no momento em que são exibidos, então eles não chegam a piscar na tela, e a detecção funciona em qualquer idioma.
- **Rótulo como reforço.** Quando o link não aparece, o script procura o rótulo de patrocínio ("Patrocinado", "Publicidade", "Parceria paga", "Sponsored", "Paid partnership") e confere de novo enquanto o post termina de carregar.
- **Rolagem sem travar.** Os anúncios são recolhidos, em vez de removidos do layout, e a ancoragem de rolagem do navegador fica desativada no feed enquanto o Anti-ads está ligado. Assim, o carregamento contínuo do feed funciona normalmente.

## Follow contínuo e limites

> **Atenção:** seguir contas de forma automática viola os Termos de Uso do Instagram e pode resultar em bloqueio temporário de ações ou suspensão da conta. O Instagram não publica limites oficiais; os padrões abaixo são conservadores. Use por sua conta e risco. Os limites reduzem o risco, mas não o eliminam.

- Funciona somente em `/explore/people/` e pede confirmação antes de começar.
- Segue uma conta sugerida por intervalo, dentro dos limites por hora e por dia. A contagem continua valendo após recarregar a página.
- Para imediatamente quando o Instagram exibe aviso de limite ou bloqueio, e recomenda aguardar de 24 a 48 horas.
- Recarrega a página no máximo 3 vezes em 10 minutos quando a lista de sugestões não carrega; depois disso, para e exibe um aviso.

## Solicitações de seguir pendentes

A versão web do Instagram não lista as solicitações de seguir que você enviou, então o script as lê da exportação de dados:

1. No Instagram, abra **Central de Contas → Suas informações e permissões → Exportar suas informações**.
2. Escolha exportar para o dispositivo, selecione somente **Seguidores e seguindo** e o formato **JSON**.
3. Quando a exportação estiver pronta, baixe o arquivo e localize `connections/followers_and_following/pending_follow_requests.json`.
4. Clique em **Detectar Unfollowers** e arraste o arquivo para a caixa **Manage Pending Requests** para revisar e cancelar as solicitações.

## Atualização automática

1. A cada 15 minutos, o fluxo **Sync Instagram Unfollowers upstream** verifica a última versão publicada pelo projeto InstagramUnfollowers e a compara com a cópia aprovada em `upstream/`. O GitHub pode atrasar as execuções agendadas por horas; já foram observados atrasos de 4 a 8 horas.
2. Uma build diferente da aprovada **não** é publicada. O fluxo abre uma issue, ou atualiza a aberta, pedindo revisão. Uma issue fechada não volta para a mesma build.
3. Para aprovar uma build nova, rode `node scripts/sync-upstream.mjs --approve` em um branch. O comando grava a build em `upstream/approved-bundle.js` e o SHA-256 dela em `upstream/approved.json`. Abra um pull request e faça o merge. O merge dispara o fluxo de sincronização.
4. Quando a build aprovada ou o userscript deste repositório muda, o fluxo insere a build no userscript, publica no Gist permanente usado pelo `@updateURL` e substitui o arquivo do release `latest`.
5. Cada publicação recebe a versão `8.<carimbo de tempo>`, em que o carimbo é a hora atual em milissegundos. Se esse número não for maior que a versão atual, o último número sobe em um.
6. O script verifica se há versão nova de hora em hora (ajustável). Quando há uma, o painel e um aviso mostram um link de instalação. O Tampermonkey também instala as versões novas pela verificação automática dele.
7. A verificação de atualização nunca executa código baixado e nunca recarrega a página. A instalação é feita pelo link de instalação ou pelo Tampermonkey.

Se a página do projeto original mudar de formato e a build não for encontrada, o fluxo avisa, mantém a build aprovada e não publica nada novo do projeto.

## Como funciona

```
 InstagramUnfollowers (GitHub Pages)
   └─ sync-upstream.yml, a cada 15 min ──> scripts/sync-upstream.mjs
                                              ├─ compara com upstream/approved.json (SHA-256)
                                              ├─ base: *.user.js deste repositório
                                              ├─ insere a build aprovada na GETFL()
                                              ├─ Gist (@updateURL / @downloadURL)
                                              ├─ scripts/release.sh ──> release "latest"
                                              └─ status/latest.json
 Navegador (Tampermonkey) ──> consulta o Gist de hora em hora ──> link de instalação ──> o Tampermonkey instala
```

| Arquivo | Função |
| --- | --- |
| `Instagram_Doesnt_Follow_You_Back_v*.user.js` | Código base do userscript. O fluxo insere a build aprovada na `GETFL()`. |
| `upstream/approved.json`, `upstream/approved-bundle.js` | Build aprovada do projeto InstagramUnfollowers e o seu SHA-256. |
| `.github/workflows/sync-upstream.yml` | Sincronização agendada e manual, atualização do Gist e release. |
| `.github/workflows/ci.yml` | Verificações em pull requests e em envios para `main`: sintaxe, build e testes. |
| `.github/workflows/keepalive.yml` | Commit mensal de manutenção que mantém as execuções agendadas ativas. |
| `scripts/sync-upstream.mjs` | Confere a build do projeto original, monta o userscript e publica. |
| `scripts/upstream-patches.mjs` | Ajustes aplicados à build aprovada. |
| `scripts/upstream-runtime.js` | Código de apoio colocado antes da build na `GETFL()`. |
| `scripts/release.sh` | Mantém o release único `latest`. |
| `status/latest.json` | Estado da publicação, lido pelo userscript. |
| `assets/` | Ícone do projeto (SVG e PNG) e imagem de prévia social. |
| `LICENSE` | Licença MIT deste repositório. |
| `THIRD_PARTY_NOTICES` | Licença do código do InstagramUnfollowers incluído no userscript. |
| `CHANGELOG.md` | Mudanças relevantes, começando pela seção não lançada. |

## Configuração do repositório

1. Crie um token de acesso pessoal (classic) somente com o escopo `gist`.
2. No repositório, abra **Settings → Secrets and variables → Actions** e crie um secret chamado `GIST_TOKEN` com esse token.
3. Abra **Actions → Sync Instagram Unfollowers upstream** e clique em **Run workflow** para validar a primeira execução.
4. A constante `RG_REPO` do userscript define o endereço do link de instalação e do arquivo de estado. Ela aponta para `RudaGabriel/instagram-unfollowers-rgtools`. Se fizer um fork ou renomear este repositório, altere esse valor também.

O GitHub desativa execuções agendadas após 60 dias sem atividade no repositório. O fluxo `keepalive.yml` roda no dia 1 de cada mês, grava `status/keepalive.txt` e confirma que a sincronização continua habilitada.

## Segurança e privacidade

- **Nenhuma senha ou token no navegador.** O script usa a sessão do Instagram que já está aberta e nunca pede credenciais.
- **Os dados ficam no seu navegador.** Configurações, contadores e a posição do painel ficam no `localStorage` e no armazenamento do gerenciador de userscripts.
- **Acesso à rede restrito** ao GitHub (`gist.github.com`, `gist.githubusercontent.com`, `raw.githubusercontent.com`), para atualizações e estado.
- **Conteúdo escapado.** Nomes e links lidos do Instagram são escapados antes de chegar ao painel e aos avisos.
- **Token só no runner.** O `GIST_TOKEN` é usado apenas dentro do GitHub Actions e nunca deve ir para o userscript, para arquivos do repositório ou para logs.

## Limitações conhecidas

- O script nunca instala uma versão nova sozinho. Cada atualização é instalada pelo link de instalação ou pela verificação do próprio Tampermonkey.
- A versão web do Instagram não lista as solicitações de seguir enviadas; é preciso usar a exportação de dados.
- O reforço pelo rótulo de patrocínio reconhece só português e inglês. A detecção pelo link de anúncio funciona em qualquer idioma.
- Mudanças na interface do Instagram podem afetar o Anti-ads e o follow contínuo até que o script seja ajustado.
- A automação pode levar a bloqueio de ações ou suspensão da conta pelo Instagram. Os limites reduzem esse risco, mas não o eliminam.

## Solução de problemas

| Problema | O que fazer |
| --- | --- |
| O painel sumiu | Use **Restaurar painel** no menu do Tampermonkey. |
| O painel mostra um link de instalação | Clique nele, confirme no Tampermonkey e depois recarregue a aba do Instagram. |
| O follow contínuo parou | O Instagram exibiu um aviso ou a página não carregou. Aguarde antes de ativar de novo. |
| Ainda aparecem anúncios | Confira se o Anti-ads está ligado e se o script está na versão mais recente. |
| O feed não carrega ao rolar | Atualize para a versão mais recente; as versões antigas removiam os anúncios do layout. |

## Desenvolvimento

- O userscript base fica na raiz do repositório, com a `GETFL()` vazia, que o fluxo preenche com a build aprovada.
- Cada versão tem nome de arquivo próprio (`Instagram_Doesnt_Follow_You_Back_vX.Y.Z.user.js`) e changelog no cabeçalho somente com a versão atual.
- Os testes ficam em `tests/` e rodam com `node --test tests/*.test.mjs`.
- Toda mudança passa por pull request, e todo pull request passa pelo fluxo de CI (`.github/workflows/ci.yml`): verificação de sintaxe (`node --check`), build do userscript e testes. O merge em `main` dispara a sincronização quando mudam o userscript, `upstream/`, `scripts/` ou `THIRD_PARTY_NOTICES`.

## Autoria e licença

O **Instagram Unfollowers** é desenvolvido e mantido por **Ruda Gabriel**: o userscript, o painel, o Anti-ads, o follow contínuo, as configurações, o sistema de atualização e a automação no GitHub Actions. É um projeto independente, sem vínculo com o Instagram ou com a Meta.

O userscript é distribuído sob a [licença MIT](LICENSE). Ele inclui o código do projeto InstagramUnfollowers, um software de terceiros que mantém a própria licença MIT, reproduzida em [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES).

> English: [README.md](README.md)

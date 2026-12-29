# Instagram Unfollowers — atualização automática com fallback GitHub Actions

Este pacote acompanha o bundle oficial do projeto InstagramUnfollowers (localizado pelo ID do repositório no GitHub), substitui somente o `GETFL()` do userscript e preserva o restante das personalizações de Ruda.


## Instalar

Com o Tampermonkey, Violentmonkey ou Greasemonkey instalado, abra:

https://github.com/RudaGabriel/instagram-unfollowers/releases/latest/download/instagram-unfollowers.user.js

Existe um único release, chamado `latest`, cujo arquivo é substituído a cada atualização, já com o código mais recente do projeto:

- quando o `.user.js` deste repositório muda no `main`;
- quando o projeto InstagramUnfollowers publica código novo.

As duas coisas passam pelo workflow **Sync Instagram Unfollowers upstream**: ele usa o `.user.js` do repositório como base, coloca o código atual do projeto na `GETFL()`, atualiza o Gist permanente (de onde o Tampermonkey puxa a atualização automática) e cria o release. Não é preciso colar nada no Gist à mão.

## O que o userscript v8.4.7 faz

1. Compara o bundle local com o código publicado do projeto, lendo o `status/latest.json` que a Action mantém. Uma `GETFL()` vazia conta como atualização disponível.
2. Quando há mudança, pede confirmação antes de buscar a nova versão.
3. Se a GitHub Action já publicou o código novo, o painel baixa esse código do Gist, confere a identificação e passa a usá-lo na hora, sem abrir aba nem reinstalar. Se o navegador não permitir, abre o instalador do release em segundo plano.
4. Se ainda não publicou, abre a GitHub Action para execução manual. A Action usa `GIST_TOKEN` armazenado em GitHub Secrets, troca só a `function GETFL()`, atualiza o Gist permanente, cria o release e publica o link de instalação em `status/latest.json`.
5. O userscript acompanha o status por até 10 minutos e abre o instalador quando a Action conclui.

Os links do Gist terminam em `.user.js`, que é o formato que o Tampermonkey reconhece para abrir o instalador. Por isso Pawste e paste.gg saíram do fluxo.

## Configuração do fallback GitHub Actions

O pacote está preparado para este repositório público:

`RudaGabriel/instagram-unfollowers`

1. Crie um repositório **público** com exatamente esse nome na conta RudaGabriel.
2. Envie o conteúdo deste pacote para a raiz do repositório, preservando `.github/workflows`, `scripts` e `status`.
3. Na conta GitHub, crie um Personal Access Token (classic) com o escopo mínimo `gist`.
4. No repositório, abra **Settings → Secrets and variables → Actions → New repository secret**.
5. Crie o secret chamado `GIST_TOKEN` e cole o token recém-criado.
6. Abra **Actions → Sync Instagram Unfollowers upstream** e execute **Run workflow** para validar a primeira execução.
7. No userscript v8.4.7, a constante `RG_REPO` já aponta para esse repositório. Se escolher outro nome/conta, altere só ela.
8. O Gist permanente é atualizado pela Action a partir do `.user.js` do repositório.

A Action também verifica o projeto a cada 15 minutos. A execução agendada pode sofrer atrasos do GitHub; o botão **Run workflow** é a opção imediata quando houver atualização.

## Segurança

- Nunca coloque `GIST_TOKEN` no userscript, em arquivos do repositório ou em logs.
- O workflow usa o secret somente no runner do GitHub Actions.
- O `GITHUB_TOKEN` automático da Action tem apenas `contents: write` para atualizar `status/latest.json`.
- Como o token antigo apareceu em um arquivo de código enviado anteriormente, considere-o comprometido: revogue-o e crie um token novo. Não reutilize o token exposto.

## Arquivos

- `Instagram_Doesnt_Follow_You_Back_v8.4.7.user.js`: userscript atualizado.
- `.github/workflows/sync-upstream.yml`: workflow agendado e manual.
- `scripts/sync-upstream.mjs`: rotina de atualização e publicação.
- `status/latest.json`: estado de publicação consultado pelo userscript.
- `THIRD_PARTY_NOTICES`: licença do código do projeto InstagramUnfollowers incluído no userscript.
- `scripts/release.sh`: release automático com o userscript pronto para instalar.

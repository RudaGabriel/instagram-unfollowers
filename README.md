# Instagram Unfollowers — atualização automática com fallback GitHub Actions

Este pacote acompanha o bundle oficial de `davidarroyo1234/InstagramUnfollowers`, substitui somente o `GETFL()` do userscript e preserva o restante das personalizações de Ruda.

## O que o userscript v8.4 faz

1. Compara o bundle local com o bundle publicado pelo projeto original.
2. Quando há mudança, pede confirmação antes de montar a nova versão.
3. Baixa o userscript principal do Gist permanente e substitui apenas `function GETFL()`.
4. Tenta publicar o arquivo completo no Pawste (validade de 1 dia) e confere o conteúdo pela URL raw.
5. Se falhar, tenta paste.gg anônimo (validade de 1 dia), também verificando o conteúdo antes de abrir.
6. Se os dois falharem, abre a GitHub Action para execução manual. A Action usa `GIST_TOKEN` armazenado em GitHub Secrets, atualiza o Gist permanente, cria um Gist secreto temporário e publica o link em `status/latest.json`.
7. O userscript acompanha o status e abre o instalador quando a Action conclui.

Pawste e paste.gg recebem o código completo do userscript. Não recebem o token GitHub. Os links temporários são não listados, mas qualquer pessoa que obtiver o link pode ler o código.

## Configuração do fallback GitHub Actions

O pacote está preparado para este repositório público:

`RudaGabriel/instagram-unfollowers-updater`

1. Crie um repositório **público** com exatamente esse nome na conta RudaGabriel.
2. Envie o conteúdo deste pacote para a raiz do repositório, preservando `.github/workflows`, `scripts` e `status`.
3. Na conta GitHub, crie um Personal Access Token (classic) com o escopo mínimo `gist`.
4. No repositório, abra **Settings → Secrets and variables → Actions → New repository secret**.
5. Crie o secret chamado `GIST_TOKEN` e cole o token recém-criado.
6. Abra **Actions → Sync Instagram Unfollowers upstream** e execute **Run workflow** para validar a primeira execução.
7. No userscript v8.4, os endereços `GH_ACTIONS_RUN_URL` e `GH_ACTIONS_STATUS_URL` já apontam para esse repositório. Se escolher outro nome/conta, altere esses dois endereços.
8. Atualize o Gist permanente com `Instagram_Doesnt_Follow_You_Back_v8.4.user.js`.

A Action também verifica o projeto a cada 15 minutos. A execução agendada pode sofrer atrasos do GitHub; o botão **Run workflow** é a opção imediata quando os dois serviços de paste falharem.

## Segurança

- Nunca coloque `GIST_TOKEN` no userscript, em arquivos do repositório ou em logs.
- O workflow usa o secret somente no runner do GitHub Actions.
- O `GITHUB_TOKEN` automático da Action tem apenas `contents: write` para atualizar `status/latest.json`.
- O Gist temporário é secreto/não listado (`public: false`). O workflow apaga o Gist temporário anterior quando publica uma nova versão; se não houver nova versão, ele permanece disponível por até 24 horas e é apagado na próxima execução agendada.
- Como o token antigo apareceu em um arquivo de código enviado anteriormente, considere-o comprometido: revogue-o e crie um token novo. Não reutilize o token exposto.

## Arquivos

- `Instagram_Doesnt_Follow_You_Back_v8.4.user.js`: userscript atualizado.
- `.github/workflows/sync-upstream.yml`: workflow agendado e manual.
- `scripts/sync-upstream.mjs`: rotina de atualização e publicação.
- `status/latest.json`: estado de publicação consultado pelo userscript.

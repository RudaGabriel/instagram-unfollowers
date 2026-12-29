# Instagram Unfollowers — atualização automática com fallback GitHub Actions

Este pacote acompanha o bundle oficial do projeto InstagramUnfollowers (localizado pelo ID do repositório no GitHub), substitui somente o `GETFL()` do userscript e preserva o restante das personalizações de Ruda.


## Instalar

Com o Tampermonkey, Violentmonkey ou Greasemonkey instalado, abra:

https://github.com/RudaGabriel/instagram-unfollowers/releases/latest/download/instagram-unfollowers.user.js

Existe um único release, chamado `latest`, cujo arquivo é substituído a cada atualização, já com o código mais recente do projeto:

- quando o `.user.js` deste repositório muda no `main`;
- quando o projeto InstagramUnfollowers publica código novo.

As duas coisas passam pelo workflow **Sync Instagram Unfollowers upstream**: ele usa o `.user.js` do repositório como base, coloca o código atual do projeto na `GETFL()`, atualiza o Gist permanente (de onde o Tampermonkey puxa a atualização automática) e cria o release. Não é preciso colar nada no Gist à mão.

## O que o userscript v8.5.6 faz

1. De hora em hora (e no botão de verificar), lê a versão publicada no Gist.
2. Se houver versão nova, baixa, confere (cabeçalho, versão maior, `GETFL()` com código e sintaxe) e passa a rodar a versão nova na hora, sem abrir aba, sem recarregar a página e sem pedir confirmação.
3. A versão baixada fica guardada e continua valendo nas próximas visitas, até o Tampermonkey instalar a mesma versão pela atualização automática dele.
4. Se houver uma tarefa em andamento (Marcar todos ou um diálogo aberto), a troca espera ela terminar.
5. O menu do Tampermonkey tem **Restaurar painel**, que traz o painel de volta à posição padrão.
6. Idioma: qualquer português usa pt-BR; os demais idiomas usam inglês dos EUA.
7. O botão **Configurações** no topo do painel define o intervalo e os limites do follow contínuo (padrão: 2 minutos, 20 por hora e 100 a cada 24 horas) e a verificação automática de atualizações.
8. O follow contínuo é interrompido automaticamente quando o Instagram exibe aviso de limite ou bloqueio de ações.
9. O Anti-ads esconde posts patrocinados, inclusive os que recebem o rótulo depois de aparecer.

## Configuração do fallback GitHub Actions

O pacote está preparado para este repositório público:

`RudaGabriel/instagram-unfollowers`

1. Crie um repositório **público** com exatamente esse nome na conta RudaGabriel.
2. Envie o conteúdo deste pacote para a raiz do repositório, preservando `.github/workflows`, `scripts` e `status`.
3. Na conta GitHub, crie um Personal Access Token (classic) com o escopo mínimo `gist`.
4. No repositório, abra **Settings → Secrets and variables → Actions → New repository secret**.
5. Crie o secret chamado `GIST_TOKEN` e cole o token recém-criado.
6. Abra **Actions → Sync Instagram Unfollowers upstream** e execute **Run workflow** para validar a primeira execução.
7. No userscript v8.5.6, a constante `RG_REPO` já aponta para esse repositório. Se escolher outro nome/conta, altere só ela.
8. O Gist permanente é atualizado pela Action a partir do `.user.js` do repositório.

A Action também verifica o projeto a cada 15 minutos. A execução agendada pode sofrer atrasos do GitHub; o botão **Run workflow** é a opção imediata quando houver atualização.

## Segurança

- Nunca coloque `GIST_TOKEN` no userscript, em arquivos do repositório ou em logs.
- O workflow usa o secret somente no runner do GitHub Actions.
- O `GITHUB_TOKEN` automático da Action tem apenas `contents: write` para atualizar `status/latest.json`.
- Como o token antigo apareceu em um arquivo de código enviado anteriormente, considere-o comprometido: revogue-o e crie um token novo. Não reutilize o token exposto.

## Arquivos

- `Instagram_Doesnt_Follow_You_Back_v8.5.6.user.js`: userscript atualizado.
- `.github/workflows/sync-upstream.yml`: workflow agendado e manual.
- `scripts/sync-upstream.mjs`: rotina de atualização e publicação.
- `status/latest.json`: estado de publicação consultado pelo userscript.
- `THIRD_PARTY_NOTICES`: licença do código do projeto InstagramUnfollowers incluído no userscript.
- `scripts/release.sh`: release automático com o userscript pronto para instalar.

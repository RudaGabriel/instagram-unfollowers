// scripts/sync-upstream.mjs: publicação só do bundle aprovado, conferida antes de qualquer gravação.
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { baseOf, buildScript, compareVersion, contentOf, decide, extractUpstream, hash, licenseComment, nextVersion, pickApproved, versionOf } from "../scripts/sync-upstream.mjs";
import { AJUSTES, aplicarAjustes, sha256 } from "../scripts/upstream-patches.mjs";
import { BUNDLE, RAIZ, SCRIPT_BASE, STATUS_INICIAL, criarRepo, nomeDoScript, semCR } from "./apoio/repo.mjs";

const GIST = "api.github.com/gists/50499db214cfdf871696c0b410c73e2c";
const DIST = "dist/instagram-unfollowers.user.js";
const NAO_APROVADO = `${BUNDLE}\n;globalThis.__rgNaoAprovado=1;`;
const sintaxeValida = codigo => new vm.Script(codigo);

const comRepo = fazer => t => {
    const repo = criarRepo();
    t.after(() => repo.apagar());
    fazer(repo);
};

const nadaPublicado = (repo, execucao) => {
    assert.deepEqual(execucao.gravacoes.filter(pedido => pedido.includes("/gists/")), []);
    assert.equal(repo.cenario().gist, SCRIPT_BASE);
    assert.deepEqual(repo.status(), STATUS_INICIAL);
    assert.equal(repo.existe(DIST), false);
    assert.deepEqual(execucao.saidas, {});
};

describe("publicação", () => {
    test("bundle aprovado igual ao do projeto é publicado no Gist, no status e no dist", comRepo(repo => {
        const execucao = repo.rodar();
        assert.equal(execucao.codigo, 0, execucao.texto);
        assert.deepEqual(execucao.gravacoes, [`PATCH ${GIST}`]);
        const gist = repo.cenario().gist;
        sintaxeValida(gist);
        assert.equal(repo.ler(DIST), gist);
        assert.equal(execucao.saidas.published, "true");
        assert.equal(execucao.saidas.version, versionOf(gist));
        assert.equal(repo.status().version, versionOf(gist));
        assert.equal(repo.status().upstream_hash, hash(contentOf(gist)));
    }));

    test("sem mudança, a execução seguinte não grava nada", comRepo(repo => {
        repo.rodar();
        const status = repo.status();
        const execucao = repo.rodar();
        assert.equal(execucao.codigo, 0, execucao.texto);
        assert.deepEqual(execucao.gravacoes, []);
        assert.deepEqual(execucao.saidas, {});
        assert.deepEqual(repo.status(), status);
    }));

    test("release que falhou é refeito com a mesma versão, sem gravar o Gist de novo", comRepo(repo => {
        const primeira = repo.rodar();
        const gist = repo.cenario().gist;
        // O fluxo só comita o status depois do release: se o release falha, o status antigo é o que sobra.
        repo.gravar("status/latest.json", JSON.stringify(STATUS_INICIAL));
        repo.remover("dist");

        const segunda = repo.rodar();
        assert.equal(segunda.codigo, 0, segunda.texto);
        assert.deepEqual(segunda.gravacoes, []);
        assert.equal(segunda.saidas.published, "true");
        assert.equal(segunda.saidas.version, primeira.saidas.version);
        assert.equal(repo.ler(DIST), gist);

        const terceira = repo.rodar();
        assert.deepEqual(terceira.saidas, {});
    }));

    test("Gist que recusa a gravação não deixa status nem saída de release", comRepo(repo => {
        repo.mudarCenario({ gistFalha: true });
        const execucao = repo.rodar();
        assert.notEqual(execucao.codigo, 0);
        assert.deepEqual(repo.status(), STATUS_INICIAL);
        assert.deepEqual(execucao.saidas, {});
        assert.equal(repo.existe(DIST), false);
    }));

    test("com a página do projeto fora do ar, publica o bundle aprovado e não abre issue", comRepo(repo => {
        repo.mudarCenario({ paginaStatus: 503 });
        const execucao = repo.rodar();
        assert.equal(execucao.codigo, 0, execucao.texto);
        assert.deepEqual(execucao.gravacoes, [`PATCH ${GIST}`]);
        assert.deepEqual(repo.cenario().issues, []);
    }));
});

describe("bundle não aprovado", () => {
    test("não é publicado: sai o aprovado", comRepo(repo => {
        repo.mudarCenario({ bundle: NAO_APROVADO });
        const execucao = repo.rodar();
        assert.equal(execucao.codigo, 0, execucao.texto);
        assert.equal(repo.cenario().gist.includes("__rgNaoAprovado"), false);
        assert.equal(repo.ler(DIST).includes("__rgNaoAprovado"), false);
        assert.equal(repo.status().bundle_sha256, sha256(BUNDLE));
    }));

    test("com o Gist em dia, só abre a issue: nada é publicado", comRepo(repo => {
        repo.rodar();
        const gist = repo.cenario().gist;
        const status = repo.status();
        repo.remover("dist");
        repo.mudarCenario({ bundle: NAO_APROVADO });

        const execucao = repo.rodar();
        assert.equal(execucao.codigo, 0, execucao.texto);
        assert.deepEqual(execucao.gravacoes, ["POST api.github.com/repos/dono/repo/issues"]);
        assert.equal(repo.cenario().gist, gist);
        assert.deepEqual(repo.status(), status);
        assert.deepEqual(execucao.saidas, {});
        assert.equal(repo.existe(DIST), false);
        assert.ok(repo.cenario().issues[0].body.includes(sha256(NAO_APROVADO)));
    }));

    test("sem a cópia aprovada, um bundle diferente no ar não serve de substituto", comRepo(repo => {
        repo.remover("upstream/approved-bundle.js");
        repo.mudarCenario({ bundle: NAO_APROVADO });
        const execucao = repo.rodar();
        assert.notEqual(execucao.codigo, 0);
        nadaPublicado(repo, execucao);
    }));
});

describe("issue única de aprovação", () => {
    const issues = repo => repo.cenario().issues;
    const comPendente = (existentes, fazer) => comRepo(repo => {
        repo.mudarCenario({ bundle: NAO_APROVADO, issues: existentes });
        const execucao = repo.rodar();
        assert.equal(execucao.codigo, 0, execucao.texto);
        fazer(repo, execucao.gravacoes.filter(pedido => pedido.includes("/issues")));
    });
    const antiga = (estado, sha) => ({ number: 1, state: estado, body: `<!-- rg-upstream-pendente -->\n${sha}` });

    test("execuções repetidas não criam outra", comPendente([], (repo, gravadas) => {
        assert.equal(gravadas.length, 1);
        repo.rodar();
        repo.rodar();
        assert.equal(issues(repo).length, 1);
    }));

    for (const estado of ["open", "closed"]) {
        test(`issue ${estado === "open" ? "aberta" : "fechada"} do mesmo bundle não é mexida`, comPendente([antiga(estado, sha256(NAO_APROVADO))], (repo, gravadas) => {
            assert.deepEqual(gravadas, []);
        }));
    }

    test("issue aberta de um bundle anterior é atualizada", comPendente([antiga("open", "hash-antigo")], (repo, gravadas) => {
        assert.deepEqual(gravadas, ["PATCH api.github.com/repos/dono/repo/issues/1"]);
        assert.ok(issues(repo)[0].body.includes(sha256(NAO_APROVADO)));
    }));

    test("issue fechada de um bundle anterior não é reaberta: abre uma nova", comPendente([antiga("closed", "hash-antigo")], repo => {
        assert.deepEqual(issues(repo).map(issue => issue.state), ["closed", "open"]);
    }));
});

describe("falha na conferência não publica nada", () => {
    const { de } = AJUSTES[0];
    const casos = {
        "bundle com sintaxe quebrada": [/Sintaxe inválida em bundle do projeto/, repo => repo.aprovar(`${BUNDLE}\nfunction(`)],
        "âncora ausente": [/âncora encontrada 0 vez/, repo => repo.aprovar(BUNDLE.replace(de, "0"))],
        "âncora duplicada": [/âncora encontrada 2 vez/, repo => repo.aprovar(`${BUNDLE}\n;/*${de}*/`)],
        "código de apoio com sintaxe quebrada": [/Sintaxe inválida em bundle com os ajustes/, repo => repo.gravar("scripts/upstream-runtime.js", "const rgApp = (;")],
        "userscript com sintaxe quebrada": [/Sintaxe inválida em userscript final/, repo => repo.gravar(nomeDoScript, `${SCRIPT_BASE}\nfunction(`)]
    };
    for (const [nome, [motivo, estragar]] of Object.entries(casos)) {
        test(nome, comRepo(repo => {
            estragar(repo);
            const execucao = repo.rodar();
            assert.notEqual(execucao.codigo, 0, execucao.texto);
            assert.match(execucao.texto, motivo);
            nadaPublicado(repo, execucao);
        }));
    }

    for (const [nome, bundle] of Object.entries({
        "âncora ausente": NAO_APROVADO.replace(de, "0"),
        "âncora duplicada": `${NAO_APROVADO}\n;/*${de}*/`,
        "sintaxe quebrada": `${NAO_APROVADO}\nfunction(`
    })) {
        test(`--approve com ${nome} não altera a pasta upstream/`, comRepo(repo => {
            const antes = [repo.ler("upstream/approved.json"), repo.ler("upstream/approved-bundle.js")];
            repo.mudarCenario({ bundle });
            const execucao = repo.rodar("--approve");
            assert.notEqual(execucao.codigo, 0, execucao.texto);
            assert.deepEqual([repo.ler("upstream/approved.json"), repo.ler("upstream/approved-bundle.js")], antes);
        }));
    }

    test("--approve grava o bundle conferido, e ele passa a ser o publicado", comRepo(repo => {
        repo.mudarCenario({ bundle: NAO_APROVADO });
        assert.equal(repo.rodar("--approve").codigo, 0);
        assert.equal(JSON.parse(repo.ler("upstream/approved.json")).sha256, sha256(NAO_APROVADO));
        assert.deepEqual(repo.cenario().issues, []);
        assert.equal(repo.rodar("--build").codigo, 0);
        assert.ok(repo.ler(DIST).includes("__rgNaoAprovado"));
    }));

    test("--approve aceita o bundle do ar em CRLF e grava em LF, com o mesmo SHA-256", comRepo(repo => {
        repo.mudarCenario({ bundle: NAO_APROVADO.replace(/\n/g, "\r\n") });
        const execucao = repo.rodar("--approve");
        assert.equal(execucao.codigo, 0, execucao.texto);
        assert.equal(JSON.parse(repo.ler("upstream/approved.json")).sha256, sha256(NAO_APROVADO));
        assert.equal(repo.ler("upstream/approved-bundle.js"), `${NAO_APROVADO}\n`);
        assert.equal(repo.rodar("--build").codigo, 0);
    }));
});

describe("--build", () => {
    const cabecalho = script => script.slice(0, script.indexOf("// ==/UserScript==")).split("\n");
    const campo = (script, nome) => cabecalho(script).filter(linha => linha.startsWith(`// @${nome} `)).map(linha => linha.replace(/^\/\/ @\S+\s+/, ""));

    const montar = fazer => comRepo(repo => {
        const execucao = repo.rodar("--build");
        assert.equal(execucao.codigo, 0, execucao.texto);
        assert.deepEqual(execucao.pedidos, []);
        fazer(repo.ler(DIST), repo);
    });

    test("gera um userscript com sintaxe válida e a GETFL preenchida, sem usar a rede", montar(script => {
        sintaxeValida(script);
        const conteudo = contentOf(script);
        assert.ok(conteudo.includes("const rgApp"));
        assert.ok(conteudo.length > BUNDLE.length);
        assert.equal(baseOf(script), baseOf(SCRIPT_BASE));
    }));

    test("leva o aviso de licença MIT do projeto original", montar(script => {
        const conteudo = contentOf(script);
        assert.ok(conteudo.includes("Copyright (c) 2023 David Arroyo"));
        assert.ok(conteudo.includes("Permission is hereby granted, free of charge"));
        assert.ok(conteudo.includes('THE SOFTWARE IS PROVIDED "AS IS"'));
    }));

    test("não altera @name, @namespace, @updateURL nem @downloadURL", montar(script => {
        const gist = "https://gist.github.com/RudaGabriel/50499db214cfdf871696c0b410c73e2c/raw/";
        assert.deepEqual(campo(script, "name"), ["Instagram Doesn't follow you back"]);
        assert.deepEqual(campo(script, "namespace"), ["ruda.gabriel"]);
        assert.deepEqual(campo(script, "updateURL"), [gist]);
        assert.deepEqual(campo(script, "downloadURL"), [`${gist}instagram-dfyb.user.js`]);
    }));

    test("funciona com todos os arquivos em CRLF (checkout no Windows)", comRepo(repo => {
        // O bundle de hoje tem uma linha só; este tem duas, para o fim de linha entrar no SHA-256.
        repo.aprovar(`${BUNDLE}\n;globalThis.__rgSegundaLinha=1;`);
        for (const nome of [nomeDoScript, "upstream/approved-bundle.js", "upstream/approved.json", "scripts/upstream-runtime.js", "THIRD_PARTY_NOTICES"]) {
            repo.gravar(nome, semCR(repo.ler(nome)).replace(/\n/g, "\r\n"));
        }
        const execucao = repo.rodar("--build");
        assert.equal(execucao.codigo, 0, execucao.texto);
        sintaxeValida(repo.ler(DIST));
    }));
});

describe("cópia aprovada do repositório", () => {
    const ler = nome => fs.readFileSync(path.join(RAIZ, nome), "utf8");

    test("o SHA-256 da cópia é o de approved.json, com LF ou CRLF", () => {
        const { sha256: aprovado } = JSON.parse(ler("upstream/approved.json"));
        const copia = ler("upstream/approved-bundle.js");
        for (const texto of [copia, semCR(copia).replace(/\n/g, "\r\n")]) assert.equal(sha256(semCR(texto).trim()), aprovado);
    });

    test(".gitattributes mantém os arquivos .js em LF", () => {
        assert.match(ler(".gitattributes"), /^\*\.js\s+text\s+eol=lf\s*$/m);
    });
});

describe("cabeçalho do aplicativo", () => {
    const css = aplicarAjustes(BUNDLE);

    test("em janela estreita, a altura automática vem depois da altura fixa do CSS original", () => {
        const fixa = css.indexOf(".iu .app-header-content{height:4.5rem;");
        const automatica = css.indexOf("@media(max-width: 980px){html .iu .app-header-content{height:auto;");
        assert.ok(fixa > 0 && automatica > fixa);
    });

    test("de 981 a 1260 px, a barra lateral, a lista e as abas reservam a altura das duas linhas do cabeçalho", () => {
        const inicio = css.indexOf("@media(min-width: 981px) and (max-width: 1260px){.iu{--rg-cabecalho:calc(7.25rem + 1px)}");
        assert.ok(inicio > css.indexOf(".iu .app-header-content{height:4.5rem;"));
        const faixa = css.slice(inicio, css.indexOf("@media", inicio + 1));
        assert.match(faixa, /\.app-header-content\{height:7\.25rem;flex-wrap:wrap;/);
        assert.match(faixa, /\.app-sidebar\{padding-top:calc\(var\(--rg-cabecalho\) \+ 1rem\) !important\}/);
        assert.match(faixa, /:is\(\.results-container,\.unfollow-log-container\)\{padding-top:var\(--rg-cabecalho\) !important\}/);
        assert.match(faixa, /\.tabs-container\{top:var\(--rg-cabecalho\) !important\}/);
    });

    test("em tela de celular, a linha da lista encolhe e a caixa de seleção não", () => {
        const faixa = css.slice(css.indexOf("@media(max-width: 480px){html .iu .tabs-container .tab{min-width:0;"));
        assert.match(faixa, /^@media[^@]*\.iu \.result-item>\.grow\{min-width:0;flex-wrap:wrap\}/);
        assert.match(faixa, /^@media[^@]*\.account-checkbox\{flex:none\}/);
    });

    test("a faixa de aviso e a borda do cabeçalho somam os 28 px reservados no CSS original", () => {
        assert.match(css, /\.iu\.has-scan-warning\{--header-height: calc\(4\.5rem \+ 28px\)\}/);
        assert.match(css, /\.iu \.scan-warning-banner\{width:100%;min-height:27px;/);
    });
});

describe("funções puras", () => {
    test("pickApproved só aceita o que bate com o SHA-256", () => {
        const sha = sha256("certo");
        assert.equal(pickApproved(sha, "certo", "outro"), "certo");
        assert.equal(pickApproved(sha, "", "certo"), "certo");
        assert.throws(() => pickApproved(sha, "errado", "outro"), /Nenhum bundle/);
        assert.throws(() => pickApproved(sha, "", ""), /Nenhum bundle/);
        for (const invalido of [undefined, null, "", "abc", sha.toUpperCase()]) assert.throws(() => pickApproved(invalido, "certo", "certo"), /SHA-256 válido/);
    });

    test("decide entre publicar, repetir o release e não fazer nada", () => {
        const content = "const a = 1;";
        const gistScript = buildScript(SCRIPT_BASE, content, "8.20");
        const caso = (parte = {}) => decide({ repoScript: SCRIPT_BASE, content, gistScript, status: { version: "8.20" }, ...parte });
        assert.equal(caso(), "nada");
        assert.equal(caso({ status: { version: "8.19" } }), "repetir");
        assert.equal(caso({ status: {} }), "repetir");
        assert.equal(caso({ content: "const a = 2;" }), "publicar");
        assert.equal(caso({ repoScript: `${SCRIPT_BASE}\n// mudou` }), "publicar");
    });

    test("a versão nova é sempre maior que a do repositório e a já publicada", () => {
        for (const [propria, publicada] of [["8.5.9", "0"], ["8.5.9", "8.999"], ["9.0", "8.100"], ["8.5.9", "9.1"]]) {
            const nova = nextVersion(propria, publicada, 500);
            assert.equal(compareVersion(nova, propria), 1);
            assert.equal(compareVersion(nova, publicada), 1);
        }
        assert.equal(compareVersion("8.5", "8.5.0"), 0);
    });

    test("versão com formato inválido não é gravada", () => {
        for (const versao of ["", "8.x", "8.1\n// @grant none"]) assert.throws(() => buildScript(SCRIPT_BASE, "", versao), /Versão inválida/);
    });

    test("página sem os marcadores do bundle é erro", () => {
        assert.throws(() => extractUpstream("<html></html>"), /marcadores/);
        assert.throws(() => extractUpstream(""), /marcadores/);
    });

    test("sem a licença MIT completa não há montagem", () => {
        for (const texto of ["", "MIT License", "MIT License\nCopyright (c) 2023 Fulano"]) assert.throws(() => licenseComment(texto), /licença MIT/);
    });
});

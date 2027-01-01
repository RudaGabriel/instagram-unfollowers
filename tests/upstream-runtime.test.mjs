// Proteções do unfollow (scripts/upstream-runtime.js), rodando junto do bundle aprovado já ajustado.
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { AGORA, drenar } from "./apoio/falsos.mjs";
import { aplicarAjustes } from "../scripts/upstream-patches.mjs";
import { BUNDLE } from "./apoio/repo.mjs";
import { carregarApp, conta, contas, destino, iniciarLote, COOKIE, OK_UNFOLLOW } from "./apoio/app.mjs";

const HORA = 36e5;
const DIA = 24 * HORA;
const WHITELIST = "iu_whitelisted-results";
const ENVIOS = "rg_unfollow_log-1";
const BLOQUEIO = "iu_blocked_until";

const abrir = (opcoes = {}) => carregarApp({ rede: () => OK_UNFOLLOW, ...opcoes });
const enviosGravados = app => JSON.parse(app.ls.getItem(ENVIOS) || "[]");
const historico = (quantos, hora = AGORA - HORA) => JSON.stringify(Array(quantos).fill(hora));
// Array.from: a lista vem do contexto do vm, e o assert estrito distingue os dois.
const ids = lista => Array.from(lista, item => item.id);

describe("whitelist nunca recebe envio", () => {
    test("conta protegida na tela ou no armazenamento (por id ou só pelo nome) fica fora do lote", async () => {
        const app = abrir({ armazenamento: { [WHITELIST]: JSON.stringify([{ id: "pasted_x", username: "CONTA_11" }]) } });
        const lote = iniciarLote(app, contas(4), { whitelist: [{ id: "12", username: "nome_antigo" }] });
        await lote.fim();
        assert.deepEqual(lote.enviados, ["10", "13"]);
        assert.deepEqual(ids(lote.estado.selectedResults), ["10", "13"]);
    });

    test("conta protegida durante a espera, no meio do lote, não é enviada", async () => {
        const app = abrir();
        const lote = iniciarLote(app, contas(4));
        await lote.ate(() => app.envios().length === 1);
        app.guarda.saveWhitelist(app.interno([conta(11), conta(13)]));
        await lote.fim();
        assert.deepEqual(lote.enviados, ["10", "12"]);
    });

    test("conta protegida durante a pausa longa, depois de cinco envios, não é enviada", async () => {
        const app = abrir();
        const lote = iniciarLote(app, contas(7));
        await lote.ate(() => app.relogio.esperas().includes(60000));
        app.ls.setItem(WHITELIST, JSON.stringify([conta(15)]));
        await lote.fim();
        assert.deepEqual(lote.enviados, ["10", "11", "12", "13", "14", "16"]);
    });

    test("se a whitelist não couber no armazenamento, a proteção ainda vale nesta página", async () => {
        const app = abrir();
        app.ls.falha = chave => chave === WHITELIST;
        app.guarda.saveWhitelist(app.interno([conta(10)]));
        assert.deepEqual(ids(app.guarda.loadWhitelist()), ["10"]);
        const lote = iniciarLote(app, contas(2));
        await lote.fim();
        assert.deepEqual(lote.enviados, ["11"]);
    });

    test("seleção só com protegidas: a confirmação recusa e nada é enviado", () => {
        const app = abrir();
        const estado = app.interno({ selectedResults: contas(2), whitelistedResults: contas(2) });
        assert.equal(app.rgApp.confirmar(estado, "en", app.guarda), false);
        assert.equal(app.confirmacoes.length, 0);
        assert.match(app.alertas[0], /whitelisted/);
    });

    test("comparação de protegidas aceita listas vazias", () => {
        const { rgApp } = abrir();
        assert.equal(rgApp.semProtegidas([], [conta(1)]).length, 0);
        assert.equal(rgApp.semProtegidas([conta(1)], []).length, 1);
    });
});

describe("respostas do Instagram que param o lote no primeiro envio", () => {
    const casos = [
        ["401", { status: 401, body: {} }, false],
        ["login_required", { status: 400, body: { message: "login_required", status: "fail" } }, false],
        ["redirecionamento para o login", { url: "https://www.instagram.com/accounts/login/", body: "<html></html>" }, false],
        ["403", { status: 403, body: "<html>Forbidden</html>" }, true],
        ["429", { status: 429, body: {} }, true],
        ["checkpoint_required", { status: 400, body: { message: "checkpoint_required", status: "fail" } }, true],
        ["redirecionamento para checkpoint", { url: "https://www.instagram.com/challenge/?next=/", body: "<html></html>" }, true],
        ["feedback_required", { status: 400, body: { message: "feedback_required", status: "fail" } }, true]
    ];
    for (const [nome, simulada, bloqueia] of casos) {
        test(`${nome}: um envio só${bloqueia ? " e espera de 24 horas" : ""}`, async () => {
            const app = abrir({ rede: () => simulada });
            const lote = iniciarLote(app, contas(3));
            await lote.fim();
            assert.equal(app.envios().length, 1);
            assert.equal(lote.estado.aborted, bloqueia ? "blocked" : "sessao");
            assert.equal(lote.estado.unfollowLog[0].unfollowedSuccessfully, false);
            assert.equal(app.guarda.getBlockedUntil(), bloqueia ? app.relogio.now() + DIA : 0);
        });
    }

    test("página sem os dados da sessão para o lote sem enviar nada", async () => {
        const app = abrir({ tokens: false, rede: () => ({ body: "<html></html>" }) });
        const lote = iniciarLote(app, contas(3));
        await lote.fim();
        assert.equal(app.envios().length, 0);
        assert.equal(lote.estado.aborted, "sessao");
        assert.equal(lote.estado.unfollowLog.length, 1);
    });

    test("sem o cookie csrftoken nada é enviado", async () => {
        const app = abrir({ cookie: "ds_user_id=1" });
        const lote = iniciarLote(app, contas(3));
        await lote.fim();
        assert.equal(app.envios().length, 0);
        assert.equal(lote.estado.aborted, "sessionMissing");
    });

    test("falha comum (500) registra o erro e segue para a próxima conta", async () => {
        const app = abrir({ rede: () => ({ status: 500, body: {} }) });
        const lote = iniciarLote(app, contas(3));
        await lote.fim();
        assert.equal(app.envios().length, 3);
        assert.equal(lote.estado.rgFim, true);
        assert.equal(app.guarda.getBlockedUntil(), 0);
    });
});

describe("botão Parar", () => {
    test("interrompe a espera entre unfollows sem precisar o tempo passar", async () => {
        const app = abrir();
        const lote = iniciarLote(app, contas(3));
        await lote.ate(() => app.envios().length === 1);
        const antes = app.relogio.now();
        app.rgApp.parar();
        await drenar();
        assert.equal(lote.estado.aborted, "parado");
        assert.equal(app.relogio.now(), antes);
        assert.deepEqual(app.relogio.esperas(), []);
        assert.equal(app.envios().length, 1);
    });

    test("interrompe a pausa longa depois de cinco unfollows", async () => {
        const app = abrir();
        const lote = iniciarLote(app, contas(8));
        await lote.ate(() => app.relogio.esperas().includes(60000));
        const antes = app.relogio.now();
        app.rgApp.parar();
        await drenar();
        assert.equal(lote.estado.aborted, "parado");
        assert.equal(app.relogio.now(), antes);
        assert.deepEqual(app.relogio.esperas(), []);
        assert.equal(app.envios().length, 5);
    });

    test("sair da tela do lote também o para", async () => {
        const app = abrir();
        const lote = iniciarLote(app, contas(3));
        await lote.ate(() => app.envios().length === 1);
        lote.sair();
        await drenar();
        while (await app.relogio.proximoTimer());
        assert.equal(app.envios().length, 1);
    });
});

describe("limite de 24 horas", () => {
    test("com o padrão de 200 atingido, a confirmação recusa e o lote não envia", async () => {
        const app = abrir({ armazenamento: { [ENVIOS]: historico(200) } });
        const estado = app.interno({ selectedResults: contas(2), whitelistedResults: [] });
        assert.equal(app.rgApp.confirmar(estado, "en", app.guarda), false);
        const lote = iniciarLote(app, contas(2));
        await lote.fim();
        assert.equal(app.envios().length, 0);
        assert.equal(lote.estado.aborted, "limite");
    });

    test("com 199 envios, sai só mais um", async () => {
        const app = abrir({ armazenamento: { [ENVIOS]: historico(199) } });
        const lote = iniciarLote(app, contas(3));
        await lote.fim();
        assert.equal(app.envios().length, 1);
        assert.equal(lote.estado.aborted, "limite");
        assert.equal(enviosGravados(app).length, 200);
    });

    test("o envio deixa de contar ao completar 24 horas", async () => {
        const quase = abrir({ armazenamento: { [ENVIOS]: historico(200, AGORA - DIA + 1000) } });
        const loteQuase = iniciarLote(quase, contas(1));
        await loteQuase.fim();
        assert.equal(quase.envios().length, 0);

        const passou = abrir({ armazenamento: { [ENVIOS]: historico(200, AGORA - DIA) } });
        const lotePassou = iniciarLote(passou, contas(1));
        await lotePassou.fim();
        assert.equal(passou.envios().length, 1);
    });

    test("o limite é por conta logada", async () => {
        const app = abrir({ armazenamento: { "rg_unfollow_log-2": historico(200) } });
        const lote = iniciarLote(app, contas(1));
        await lote.fim();
        assert.equal(app.envios().length, 1);
    });

    for (const [valor, aceito] of [["1", 1], ["1000", 1000], ["0", 200], ["1001", 200], ["2.5", 200], ["abc", 200], ["", 200]]) {
        test(`limite configurado "${valor}" vale ${aceito}`, async () => {
            const app = abrir({ armazenamento: { rg_unfollow_day_limit: valor, [ENVIOS]: historico(aceito - 1) } });
            const lote = iniciarLote(app, contas(2));
            await lote.fim();
            assert.equal(app.envios().length, 1);
            assert.equal(lote.estado.aborted, "limite");
        });
    }
});

describe("gravação que falha para o lote", () => {
    test("contador de envios sem espaço: nada é enviado", async () => {
        const app = abrir();
        app.ls.falha = chave => chave === ENVIOS;
        const lote = iniciarLote(app, contas(3));
        await lote.fim();
        assert.equal(app.envios().length, 0);
        assert.equal(lote.estado.aborted, "gravacao");
    });

    test("contador que não fica gravado (sem erro): nada é enviado", async () => {
        const app = abrir();
        app.ls.ignora = chave => chave === ENVIOS;
        const lote = iniciarLote(app, contas(3));
        await lote.fim();
        assert.equal(app.envios().length, 0);
        assert.equal(lote.estado.aborted, "gravacao");
    });

    test("falha no meio do lote para antes do envio seguinte", async () => {
        const app = abrir();
        const lote = iniciarLote(app, contas(3));
        await lote.ate(() => app.envios().length === 1);
        app.ls.falha = () => true;
        await lote.fim();
        assert.equal(app.envios().length, 1);
        assert.equal(lote.estado.aborted, "gravacao");
    });

    test("sem como guardar a espera de um bloqueio, o lote nem começa", async () => {
        const app = abrir();
        app.ls.falha = chave => chave === BLOQUEIO;
        const lote = iniciarLote(app, contas(3));
        await lote.fim();
        assert.equal(app.envios().length, 0);
        assert.equal(lote.estado.aborted, "gravacao");
    });

    test("com o armazenamento cheio durante o lote, a espera do bloqueio ainda é gravada", async () => {
        const app = abrir({
            rede: () => {
                // Cheio a partir do envio: só cabe o que não aumenta o que já está gravado.
                app.ls.falha = (chave, valor) => valor.length > (app.ls.getItem(chave) ?? "").length;
                return { status: 429, body: {} };
            }
        });
        const lote = iniciarLote(app, contas(2));
        await lote.fim();
        assert.equal(app.guarda.getBlockedUntil(), app.relogio.now() + DIA);
    });
});

describe("espera depois de um bloqueio", () => {
    test("com espera em andamento nada é enviado nem confirmado", async () => {
        const app = abrir({ armazenamento: { [BLOQUEIO]: String(AGORA + HORA) } });
        const estado = app.interno({ selectedResults: contas(2), whitelistedResults: [] });
        assert.equal(app.rgApp.confirmar(estado, "en", app.guarda), false);
        const lote = iniciarLote(app, contas(2));
        await lote.fim();
        assert.equal(app.envios().length, 0);
        assert.equal(lote.estado.aborted, "espera");
    });

    test("espera gravada por outra aba no meio do lote para o envio seguinte", async () => {
        const app = abrir();
        const lote = iniciarLote(app, contas(3));
        await lote.ate(() => app.envios().length === 1);
        app.ls.setItem(BLOQUEIO, String(app.relogio.now() + DIA));
        await lote.fim();
        assert.equal(app.envios().length, 1);
        assert.equal(lote.estado.aborted, "espera");
    });

    test("uma espera menor não substitui a maior", () => {
        const app = abrir();
        app.guarda.setBlockedUntil(AGORA + DIA);
        app.guarda.setBlockedUntil(AGORA + HORA);
        assert.equal(app.guarda.getBlockedUntil(), AGORA + DIA);
    });
});

describe("um lote por vez", () => {
    const travas = ocupada => ({ request: async (nome, opcoes, rodar) => rodar(ocupada ? null : { name: nome }) });

    test("com a trava em outra aba, o lote não envia", async () => {
        const app = abrir({ travas: travas(true) });
        const lote = iniciarLote(app, contas(2));
        await lote.fim();
        assert.equal(app.envios().length, 0);
        assert.equal(lote.estado.aborted, "ocupado");
    });

    test("a fila de pedidos usa a mesma trava", async () => {
        const nomes = [];
        const app = abrir({ travas: { request: async (nome, opcoes, rodar) => { nomes.push(nome); return rodar(nomes.length === 1 ? {} : null); } } });
        const lote = iniciarLote(app, contas(1));
        await lote.fim();
        let rodou = false;
        const avisos = [];
        await app.rgApp.comTrava("en", texto => avisos.push(texto), () => { rodou = true; });
        assert.equal(nomes[0], nomes[1]);
        assert.equal(rodou, false);
        assert.match(avisos[0], /already in progress/);
    });
});

describe("varredura incompleta", () => {
    const perfil = (seguidores, seguindo) => ({ body: { user: { follower_count: seguidores, following_count: seguindo } } });
    const pagina = (quantas, extra = {}) => ({ ok: true, page: { users: Array.from({ length: quantas }, (_, i) => ({ pk: String(i + 1) })), ...extra } });

    const conferir = async (app, resultado, cursor, tipo = "followers") => {
        let saida;
        app.rgApp.conferirPagina(tipo, resultado, cursor, app.utils).then(valor => { saida = { valor }; });
        await app.relogio.ate(() => saida);
        return saida.valor;
    };
    const comTotal = total => abrir({ rede: () => perfil(total, total) });

    test("resposta sem a lista de contas reprova", async () => {
        for (const page of [{}, { users: null }, undefined]) {
            const saida = await conferir(comTotal(5), { ok: true, page }, undefined);
            assert.equal(saida.ok, false);
        }
    });

    test("lista vazia de um perfil que tem contas reprova", async () => {
        assert.equal((await conferir(comTotal(100), pagina(0), undefined)).ok, false);
        assert.equal((await conferir(comTotal(1), pagina(0), undefined)).ok, false);
    });

    test("página vazia antes do fim da lista reprova", async () => {
        assert.equal((await conferir(comTotal(0), pagina(0, { has_more: true }), undefined)).ok, false);
    });

    for (const [recebidas, total, passa] of [[0, 0, true], [1, 1, true], [3, 5, true], [2, 5, false], [90, 100, true], [89, 100, false], [12, 10, true]]) {
        test(`${recebidas} de ${total} conta(s) ${passa ? "passa" : "reprova"}`, async () => {
            assert.equal((await conferir(comTotal(total), pagina(recebidas), undefined)).ok, passa);
        });
    }

    test("usa o total de seguindo na lista de seguindo", async () => {
        const app = abrir({ rede: () => perfil(1, 100) });
        assert.equal((await conferir(app, pagina(50), undefined, "following")).ok, false);
    });

    test("página repetida não completa a contagem", async () => {
        const app = comTotal(100);
        assert.equal((await conferir(app, pagina(50, { next_max_id: "a", has_more: true }), undefined)).ok, true);
        assert.equal((await conferir(app, pagina(50), "a")).ok, false);
    });

    test("página com contas, has_more verdadeiro e sem cursor não é fim de lista", async () => {
        const app = comTotal(12);
        assert.equal((await conferir(app, pagina(12, { has_more: true }), undefined)).ok, false);
        assert.match(app.rgApp.comMotivo("en", "x"), /did not send the rest of the list/);
        assert.equal((await conferir(comTotal(12), pagina(12, { has_more: false, next_max_id: "a" }), undefined)).ok, true);
    });

    test("falha passageira no total é repetida e a lista completa passa", async () => {
        const app = abrir({ rede: (_, todas) => todas.length === 1 ? { status: 500, body: {} } : perfil(3, 3) });
        assert.equal((await conferir(app, pagina(3), undefined)).ok, true);
    });

    test("falha que já veio do app segue como falha", async () => {
        const app = abrir({ rede: () => perfil(3, 3) });
        assert.equal((await conferir(app, { ok: false }, undefined)).ok, false);
        assert.equal(app.chamadas.length, 0);
    });
});

describe("total do perfil indisponível", () => {
    const pagina = (quantas, extra = {}) => ({ ok: true, page: { users: Array.from({ length: quantas }, (_, i) => ({ pk: String(i + 1) })), has_more: false, ...extra } });
    const totais = (seguidores, seguindo) => ({ body: { user: { pk: "1", follower_count: seguidores, following_count: seguindo } } });
    // Varre seguidores e seguindo, como o app, e devolve se cada lista passou.
    const varrer = async (app, seguidores = 12, seguindo = 50) => {
        const passou = {};
        for (const [tipo, quantas] of [["followers", seguidores], ["following", seguindo]]) {
            let saida;
            app.rgApp.conferirPagina(tipo, pagina(quantas), undefined, app.utils).then(valor => { saida = valor; });
            await app.relogio.ate(() => saida);
            passou[tipo] = saida.ok;
            if (!saida.ok) break;
        }
        return passou;
    };
    const respostas = [
        ["400", { status: 400, body: { message: "useragent mismatch", status: "fail" } }, "HTTP 400: useragent mismatch", 2],
        ["401", { status: 401, body: {} }, "HTTP 401: resposta sem os totais", 2],
        ["404", { status: 404, body: "<html></html>" }, "HTTP 404: resposta que não é JSON", 2],
        ["429", { status: 429, body: { message: "Please wait a few minutes" } }, "HTTP 429: Please wait a few minutes", 2],
        ["500", { status: 500, body: "" }, "HTTP 500: resposta que não é JSON", 6],
        ["200 sem os campos", { body: { user: { pk: "1" }, status: "ok" } }, "HTTP 200: resposta sem os totais", 2],
        ["200 em HTML", { body: "<html></html>" }, "HTTP 200: resposta que não é JSON", 2]
    ];
    for (const [nome, simulada, erro, pedidos] of respostas) {
        test(`${nome} com 12 contas: a varredura conclui, sem aviso na tela, e o status vai para o console`, async () => {
            const app = abrir({ rede: () => simulada });
            assert.deepEqual(await varrer(app), { followers: true, following: true });
            assert.equal(app.chamadas.length, pedidos);
            assert.equal(app.rgApp.comMotivo("en", "The scan is complete."), "The scan is complete.");
            assert.equal(app.alertas.length + app.confirmacoes.length, 0);
            assert.ok(app.registros.some(linha => linha.includes(`(${erro})`)), app.registros.join("\n"));
            assert.match(app.registros.at(-1), /followers \(12 recebidas\), following \(50 recebidas\)/);
        });
    }

    test("falha de rede é repetida e a varredura conclui", async () => {
        const app = abrir({ rede: () => { throw new TypeError("Failed to fetch"); } });
        assert.deepEqual(await varrer(app), { followers: true, following: true });
        assert.equal(app.chamadas.length, 6);
        assert.match(app.registros[0], /falha de rede/);
    });

    test("o registro do erro não leva tokens, endereços nem marcação", async () => {
        const segredo = "AQF4kZ9xT2mLw8vN3bR7cY1dH6gJ5";
        const app = abrir({ rede: () => ({ status: 403, body: { message: `Denied <b>csrftoken=abc123</b> ${segredo} https://x.test/?t=1 ${"palavra ".repeat(40)}` } }) });
        await varrer(app);
        assert.match(app.registros[0], /HTTP 403: Denied/);
        assert.ok(app.registros[0].length < 160);
        assert.doesNotMatch(app.registros.join(" "), /abc123|AQF4|x\.test|[<>]/);
    });

    test("12 de 60 segue bloqueado, inclusive se o total só aparecer no fim", async () => {
        assert.deepEqual(await varrer(abrir({ rede: () => totais(60, 50) })), { followers: false });
        const tarde = abrir({ rede: (_, todas) => todas.length === 1 ? { status: 429, body: {} } : totais(60, 50) });
        assert.deepEqual(await varrer(tarde), { followers: true, following: false });
        assert.match(tarde.rgApp.comMotivo("en", ""), /returned 12 of 60/);
    });

    test("o total de seguindo lido no fim dos seguidores evita outro pedido", async () => {
        const app = abrir({ rede: () => totais(12, 50) });
        assert.deepEqual(await varrer(app), { followers: true, following: true });
        assert.equal(app.chamadas.length, 1);
    });

    describe("dados da página", () => {
        const dados = (pk, seguidores, seguindo) => [{ require: [["x", null, [{ user: { pk, follower_count: seguidores, following_count: seguindo } }]]] }];

        test("totais da conta logada dispensam o pedido", async () => {
            const app = abrir({ dadosDaPagina: dados("1", 12, 50) });
            assert.deepEqual(await varrer(app), { followers: true, following: true });
            assert.equal(app.chamadas.length, 0);
        });

        test("totais de outra conta não são usados", async () => {
            const app = abrir({ dadosDaPagina: dados("2", 60, 50), rede: () => totais(12, 50) });
            assert.deepEqual(await varrer(app), { followers: true, following: true });
            assert.equal(app.chamadas.length, 1);
        });

        test("total que acusa falta é conferido no perfil e, sem resposta, bloqueia", async () => {
            const antigo = abrir({ dadosDaPagina: dados("1", 60, 50), rede: () => totais(12, 50) });
            assert.deepEqual(await varrer(antigo), { followers: true, following: true });
            const app = abrir({ dadosDaPagina: dados("1", 60, 50), rede: () => ({ status: 400, body: {} }) });
            assert.deepEqual(await varrer(app), { followers: false });
        });

        test("página aberta há mais de uma hora não vale", async () => {
            const app = abrir({ dadosDaPagina: dados("1", 12, 50), rede: () => totais(60, 50) });
            app.relogio.passar(HORA);
            assert.deepEqual(await varrer(app), { followers: false });
        });
    });
});

// O unfollow só é enviado depois de o Instagram responder que a conta não segue o usuário.
describe("consulta antes de cada unfollow", () => {
    const mostrar = resposta => ({ segue: null, rede: (chamada, todas) => chamada.metodo === "POST" ? OK_UNFOLLOW : resposta(chamada, todas) });

    test("cada conta é consultada logo antes do próprio envio", async () => {
        const app = abrir();
        const lote = iniciarLote(app, contas(2));
        await lote.fim();
        const ordem = app.chamadas.filter(({ url }) => /friendships\/(?:show|destroy)/.test(url)).map(({ url }) => url.match(/(show|destroy)\/(\d+)/).slice(1).join(" "));
        assert.deepEqual(ordem, ["show 10", "destroy 10", "show 11", "destroy 11"]);
    });

    test("quem segue o usuário é mantido, avisado no registro e fora do limite", async () => {
        const app = abrir({ segue: id => id === "11" });
        const lote = iniciarLote(app, contas(3));
        await lote.fim();
        assert.deepEqual(lote.enviados, ["10", "12"]);
        assert.equal(enviosGravados(app).length, 2);
        assert.equal(lote.estado.unfollowLog[1].rgPulada, "mantidaSegue");
        assert.equal(lote.estado.percentage, 100);
        assert.equal(app.rgApp.resumo("en", lote.estado.unfollowLog), app.rgApp.txt("en", "resumo", 2, 0) + app.rgApp.txt("en", "resumoSeguem", 1));
    });

    test("conta mantida também respeita o intervalo antes da próxima", async () => {
        const app = abrir({ segue: () => true });
        const lote = iniciarLote(app, contas(3), { entre: 5000 });
        await lote.fim();
        assert.equal(app.envios().length, 0);
        assert.ok(app.relogio.now() - AGORA >= 10000);
    });

    for (const [nome, resposta, motivo] of [
        ["erro 500", { status: 500, body: "erro" }, "motivoHttp"],
        ["resposta sem o campo", { body: { following: true } }, "motivoSemCampo"],
        ["campo que não é verdadeiro nem falso", { body: { followed_by: null } }, "motivoSemCampo"]
    ]) {
        test(`${nome} em 3 consultas seguidas para a fila sem nenhum envio`, async () => {
            const app = abrir(mostrar(() => resposta));
            const lote = iniciarLote(app, contas(5));
            await lote.fim();
            const { txt } = app.rgApp;
            assert.equal(app.envios().length, 0);
            assert.equal(lote.estado.aborted, "consulta");
            assert.equal(lote.estado.unfollowLog.length, 3);
            assert.equal(lote.estado.rgTexto, txt("en", "semConfirmacao", 3, txt("en", motivo, resposta.status || 200)) + txt("en", "resumoFalha", 3));
            assert.equal(app.guarda.getBlockedUntil(), 0);
        });
    }

    test("uma resposta válida recomeça a contagem de falhas", async () => {
        const app = abrir(mostrar(({ url }) => url.includes("/show/12/") ? { body: { followed_by: false } } : { status: 500, body: "" }));
        const lote = iniciarLote(app, contas(5));
        await lote.fim();
        assert.deepEqual(lote.enviados, ["12"]);
        assert.equal(lote.estado.rgFim, true);
    });

    for (const [nome, resposta, aborted] of [
        ["401", { status: 401, body: {} }, "sessao"],
        ["403", { status: 403, body: "<html>Forbidden</html>" }, "blocked"],
        ["429", { status: 429, body: {} }, "blocked"],
        ["checkpoint_required", { status: 400, body: { message: "checkpoint_required" } }, "blocked"],
        ["redirecionamento para o login", { url: "https://www.instagram.com/accounts/login/", body: "<html></html>" }, "sessao"]
    ]) {
        test(`${nome} na consulta para a fila na hora`, async () => {
            const app = abrir(mostrar(() => resposta));
            const lote = iniciarLote(app, contas(3));
            await lote.fim();
            assert.equal(app.chamadas.length, 1);
            assert.equal(lote.estado.aborted, aborted);
            assert.equal(app.guarda.getBlockedUntil(), aborted === "blocked" ? app.relogio.now() + DIA : 0);
        });
    }

    test("Parar ou proteger a conta durante a consulta impede o envio", async () => {
        const parada = abrir(mostrar(() => { parada.rgApp.parar(); return { body: { followed_by: false } }; }));
        const lote = iniciarLote(parada, contas(2));
        await lote.fim();
        assert.equal(parada.envios().length, 0);
        assert.equal(lote.estado.aborted, "parado");

        const protegida = abrir(mostrar(({ url }) => {
            if (url.includes("/show/10/")) protegida.ls.setItem(WHITELIST, JSON.stringify([conta(10)]));
            return { body: { followed_by: false } };
        }));
        const outro = iniciarLote(protegida, contas(2));
        await outro.fim();
        assert.deepEqual(outro.enviados, ["11"]);
    });
});

describe("idioma das mensagens", () => {
    test("sem escolha salva, o app segue o idioma do navegador", () => {
        for (const [navegador, esperado] of [["pt-PT", "pt"], ["es-MX", "es"], ["tr", "tr"], ["fr-FR", "en"], ["en-GB", "en"]]) {
            const { rgApp } = abrir({ idioma: navegador });
            assert.equal(rgApp.idiomaInicial(null), esperado, navegador);
            assert.equal(rgApp.idiomaInicial("tr"), "tr", navegador);
            assert.equal(rgApp.idiomaInicial("xx"), esperado, navegador);
        }
    });

    test("o português tem todos os textos do app, com a mesma quantidade de valores", () => {
        const bundle = aplicarAjustes(BUNDLE);
        const inicio = bundle.indexOf("t.translations={") + "t.translations=".length;
        const textos = vm.runInNewContext(`(${bundle.slice(inicio, bundle.indexOf("}},135:function", inicio) + 1)})`);
        const valores = texto => texto.split("%s").length;
        assert.deepEqual(Object.keys(textos.pt).sort(), Object.keys(textos.en).sort());
        for (const chave of Object.keys(textos.en)) assert.equal(valores(textos.pt[chave]), valores(textos.en[chave]), chave);
    });

    test("segue o idioma do app, e não o do navegador", () => {
        const { rgApp } = abrir({ idioma: "pt-BR" });
        assert.deepEqual(["en", "es", "tr", "pt", "xx"].map(idioma => rgApp.txt(idioma, "parar")), ["Stop", "Detener", "Durdur", "Parar", "Stop"]);
    });

    test("todo idioma tem todos os textos, com a mesma quantidade de valores", () => {
        const { rgApp } = abrir();
        const codigo = fs.readFileSync(new URL("../scripts/upstream-runtime.js", import.meta.url), "utf8");
        const chaves = [...codigo.slice(codigo.indexOf("        pt: {"), codigo.indexOf("        en: {")).matchAll(/^ {12}(\w+): "/gm)].map(([, chave]) => chave);
        assert.ok(chaves.length > 20);
        const valores = texto => texto.split("%s").length;
        for (const chave of chaves) {
            for (const idioma of ["pt", "es", "tr"]) {
                assert.equal(valores(rgApp.txt(idioma, chave)), valores(rgApp.txt("en", chave)), `${idioma}.${chave}`);
                assert.notEqual(rgApp.txt(idioma, chave), rgApp.txt("en", chave), `${idioma}.${chave}`);
            }
        }
    });
});

describe("última varredura salva", () => {
    const LISTA = [conta(10), conta(11)];
    const salvar = () => {
        const app = abrir();
        app.guarda.saveCachedScanResults(app.interno(LISTA), "1");
        return app;
    };
    const chaves = app => ({
        lista: [...app.ls.dados.keys()].find(chave => chave.startsWith("iu_last-scan-results")),
        hora: [...app.ls.dados.keys()].find(chave => chave.startsWith("iu_last-scan-time")),
        marca: "rg_scan_complete-1"
    });

    test("varredura completa salva é aceita", () => {
        const app = salvar();
        assert.deepEqual(ids(app.guarda.loadCachedScanResults().results), ["10", "11"]);
        assert.equal(app.rgApp.cacheRecusado(), false);
    });

    const adulteracoes = {
        "salva sem a marca (versão antiga)": (app, k) => app.ls.removeItem(k.marca),
        "com a lista alterada": (app, k) => app.ls.setItem(k.lista, JSON.stringify([conta(99)])),
        "com a hora alterada": (app, k) => app.ls.setItem(k.hora, String(AGORA + 1)),
        "sem a hora": (app, k) => app.ls.removeItem(k.hora)
    };
    for (const [nome, mexer] of Object.entries(adulteracoes)) {
        test(`${nome} é recusada`, () => {
            const app = salvar();
            mexer(app, chaves(app));
            assert.equal(app.guarda.loadCachedScanResults(), null);
        });
    }

    test("a recusa é avisada e não apaga a lista guardada", () => {
        const app = salvar();
        app.ls.removeItem(chaves(app).marca);
        app.guarda.loadCachedScanResults();
        assert.equal(app.rgApp.cacheRecusado(), true);
        assert.notEqual(app.ls.getItem(chaves(app).lista), null);
    });

    test("gravação pela metade fica sem marca válida", () => {
        const app = salvar();
        app.ls.falha = chave => chave === "rg_scan_complete-1";
        app.relogio.passar(1000);
        app.guarda.saveCachedScanResults(app.interno([conta(20)]), "1");
        assert.equal(app.guarda.loadCachedScanResults(), null);
    });

    test("nada salvo ou lista vazia: sem cache e sem aviso", () => {
        const app = abrir();
        assert.equal(app.guarda.loadCachedScanResults(), null);
        app.guarda.saveCachedScanResults(app.interno([]), "1");
        assert.equal(app.guarda.loadCachedScanResults(), null);
        assert.equal(app.rgApp.cacheRecusado(), false);
    });
});

// A tela de pedidos pendentes usa o cancelamento real do bundle (cancelFollowRequest).
describe("fila de pedidos pendentes", () => {
    const pendente = { body: { following: false, outgoing_request: true, is_private: true } };
    const aceito = { body: { following: true, followed_by: false, outgoing_request: false, is_private: true } };
    const mutuo = { body: { following: true, followed_by: true, outgoing_request: false, is_private: true } };
    const resolvido = { body: { following: false, outgoing_request: false } };

    const fila = ({ show = pendente, envio = OK_UNFOLLOW, ...opcoes } = {}) =>
        abrir({ segue: null, rede: chamada => chamada.url.includes("/friendships/show/") ? show : envio, ...opcoes });

    const cancelar = (app, { relacao = "pending", nomes = [], ...contexto } = {}) =>
        app.pedidos.cancelFollowRequest("10", "conta_10", "falso", "1", relacao, {
            dados: app.guarda,
            lista: { loadCancelWhitelist: () => app.interno(nomes) },
            util: app.utils,
            idioma: "en",
            parado: () => false,
            protegida: () => false,
            ...contexto
        });

    test("pedido ainda pendente é cancelado e não conta no limite", async () => {
        const app = fila({ armazenamento: { [ENVIOS]: historico(200) } });
        assert.equal(await cancelar(app), true);
        assert.deepEqual(app.envios().map(destino), ["10"]);
        assert.equal(enviosGravados(app).length, 200);
    });

    test("pedido já aceito vira unfollow e conta no limite", async () => {
        const app = fila({ show: aceito });
        assert.equal(await cancelar(app), true);
        assert.equal(enviosGravados(app).length, 1);
    });

    test("pedido já aceito com o limite cheio não é enviado", async () => {
        const app = fila({ show: aceito, armazenamento: { [ENVIOS]: historico(200) } });
        assert.equal((await cancelar(app)).motivo, "limite");
        assert.equal(app.envios().length, 0);
    });

    test("quem já aceitou e segue o usuário é mantido, sem contar no limite", async () => {
        const app = fila({ show: mutuo });
        const saida = await cancelar(app);
        assert.equal(saida.motivo, "mantida");
        assert.equal(saida.texto, app.rgApp.txt("en", "mantidaSegue", "conta_10"));
        assert.equal(app.envios().length, 0);
        assert.equal(enviosGravados(app).length, 0);
    });

    for (const [nome, show] of [["consulta que falhou", { status: 500, body: "erro" }], ["resposta sem o campo followed_by", { body: { following: true } }]]) {
        test(`${nome}: a conta é mantida, e a terceira seguida para a fila`, async () => {
            const app = fila({ show });
            assert.equal((await cancelar(app, { relacao: "following" })).motivo, "mantida");
            assert.equal((await cancelar(app, { relacao: "following" })).motivo, "mantida");
            const terceira = await cancelar(app, { relacao: "following" });
            assert.equal(terceira.motivo, "consulta");
            assert.match(terceira.texto, show.status ? /HTTP 500/ : /HTTP 200/);
            assert.equal(app.envios().length, 0);
            assert.equal(app.rgApp.resumoMantidas("en"), app.rgApp.txt("en", "resumoFalha", 3));
        });
    }

    test("a fila seguinte recomeça a contagem de falhas", async () => {
        const app = fila({ show: { status: 500, body: "erro" } });
        for (let i = 0; i < 2; i++) await cancelar(app, { relacao: "following" });
        let saida;
        await app.rgApp.comTrava("en", () => {}, async () => { saida = await cancelar(app, { relacao: "following" }); });
        assert.equal(saida.motivo, "mantida");
    });

    test("o app marca a conta mantida como ignorada, espera o intervalo e segue", () => {
        const bundle = aplicarAjustes(BUNDLE);
        assert.ok(bundle.includes('"mantida"===v.motivo?(a.rgMantida=!0,Se(v.texto,"warning"),h="resolved",[3,14])'));
        assert.ok(bundle.includes('case 14:return"resolved"!==h?[3,16]:(a.status=a.rgMantida?"skipped":"accepted",a.rgMantida=!1,a.selected=!1,i(),[4,g()])'));
    });

    test("pedido que já não existe não é enviado", async () => {
        const app = fila({ show: resolvido });
        assert.equal((await cancelar(app)).motivo, "resolvida");
        assert.equal(app.envios().length, 0);
    });

    const protecoes = {
        "whitelist principal": { antes: app => app.ls.setItem(WHITELIST, JSON.stringify([conta(10)])) },
        "whitelist dos pedidos": { contexto: { nomes: ["CONTA_10"] } },
        "protegida na tela": { contexto: { protegida: nome => nome === "conta_10" } }
    };
    for (const [nome, { antes, contexto }] of Object.entries(protecoes)) {
        test(`conta na ${nome.replace("protegida na tela", "proteção da tela")} não é enviada`, async () => {
            const app = fila({ show: aceito });
            antes?.(app);
            assert.equal((await cancelar(app, contexto)).motivo, "protegida");
            assert.equal(app.envios().length, 0);
        });
    }

    test("com espera em andamento nada é enviado", async () => {
        const app = fila({ armazenamento: { [BLOQUEIO]: String(AGORA + HORA) } });
        assert.equal((await cancelar(app)).motivo, "espera");
        assert.equal(app.envios().length, 0);
    });

    test("parada pedida antes ou durante a conferência impede o envio", async () => {
        const antes = fila();
        assert.equal((await cancelar(antes, { parado: () => true })).motivo, "parado");
        assert.equal(antes.chamadas.length, 0);

        const durante = fila();
        assert.equal((await cancelar(durante, { parado: () => durante.chamadas.length > 0 })).motivo, "parado");
        assert.equal(durante.envios().length, 0);
    });

    test("sem conseguir gravar o contador, o unfollow não é enviado", async () => {
        const app = fila({ show: aceito });
        app.ls.falha = chave => chave === ENVIOS;
        assert.equal((await cancelar(app)).motivo, "gravacao");
        assert.equal(app.envios().length, 0);
    });

    test("429 na conferência depois do envio também devolve bloqueio", async () => {
        const app = fila({ show: { status: 429, body: {} }, envio: { body: { status: "ok" } } });
        assert.equal(await cancelar(app, { conferido: true }), "RATE_LIMIT");
        assert.equal(app.envios().length, 1);
    });

    test("429 já na conferência devolve bloqueio sem enviar", async () => {
        const app = fila({ show: { status: 429, body: {} } });
        assert.equal(await cancelar(app), "RATE_LIMIT");
        assert.equal(app.envios().length, 0);
    });

    for (const [nome, envio, codigo] of [
        ["401", { status: 401, body: {} }, "AUTH"],
        ["403", { status: 403, body: "<html>Forbidden</html>" }, "RATE_LIMIT"],
        ["429", { status: 429, body: {} }, "RATE_LIMIT"],
        ["checkpoint", { url: "https://www.instagram.com/challenge/", body: "<html></html>" }, "RATE_LIMIT"]
    ]) {
        test(`${nome} no envio devolve ${codigo}, que para a fila`, async () => {
            const app = fila({ envio });
            assert.equal(await cancelar(app), codigo);
            assert.equal(app.envios().length, 1);
        });
    }

    test("página sem os dados da sessão devolve AUTH sem enviar", async () => {
        const app = abrir({ segue: null, tokens: false, rede: chamada => chamada.url.includes("/show/") ? pendente : { body: "<html></html>" } });
        assert.equal(await cancelar(app), "AUTH");
        assert.equal(app.envios().length, 0);
    });

    test("reciclar nunca vira unfollow de quem já aceitou", async () => {
        const app = fila({ show: aceito });
        assert.equal((await cancelar(app, { reciclar: true })).motivo, "naoPendente");
        assert.equal(app.envios().length, 0);
    });

    test("reciclar vale para conta da whitelist com o pedido pendente", async () => {
        const app = fila({ armazenamento: { [WHITELIST]: JSON.stringify([conta(10)]) } });
        assert.equal(await cancelar(app, { reciclar: true }), true);
        assert.equal(app.envios().length, 1);
    });

    test("outra conta logada não é usada para enviar", async () => {
        const app = fila({ cookie: COOKIE.replace("ds_user_id=1", "ds_user_id=2") });
        assert.equal(await cancelar(app), "AUTH");
        assert.equal(app.envios().length, 0);
    });
});

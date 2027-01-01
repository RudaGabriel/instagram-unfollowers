// Carrega em node:vm o mesmo conteúdo que vai para a GETFL(): scripts/upstream-runtime.js e o bundle aprovado com os ajustes.
// O app não é iniciado (não há tela); os módulos dele são usados direto, com rede, armazenamento e relógio falsos.
import fs from "node:fs";
import vm from "node:vm";
import { buildContent } from "../../scripts/sync-upstream.mjs";
import { AGORA, criarArmazenamento, criarRelogio, drenar, resposta } from "./falsos.mjs";

const ler = caminho => fs.readFileSync(new URL(`../../${caminho}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");

const INICIO_DO_APP = "n.nc=void 0,n(221)})();";
let codigo;
const montarCodigo = () => {
    if (codigo) return codigo;
    const conteudo = buildContent({
        bundle: ler("upstream/approved-bundle.js").trim(),
        runtime: ler("scripts/upstream-runtime.js"),
        notices: ler("THIRD_PARTY_NOTICES")
    });
    // Em vez de abrir o app, entrega ao teste o carregador de módulos do webpack.
    const final = /n\.nc=void 0,n\(\d+\)\}\)\(\);$/;
    if (!final.test(conteudo)) throw new Error(`O fim do bundle mudou (esperava algo como "${INICIO_DO_APP}"). Ajuste tests/apoio/app.mjs.`);
    codigo = new vm.Script(`${conteudo.replace(final, "n.nc=void 0,globalThis.__req=n,globalThis.__modulos=e})();")}\n;globalThis.__rgApp=rgApp;`);
    return codigo;
};

const RELOGIO_NA_PAGINA = `{
    const DataReal = Date;
    Date = class extends DataReal {
        constructor(...args) { super(...(args.length ? args : [__agora()])); }
        static now() { return __agora(); }
    };
}`;

export const COOKIE = "ds_user_id=1; csrftoken=falso";
const TOKENS = '<script>"DTSGInitialData",[],{"token":"falso"} "LSD",[],{"token":"falso"}</script>';

const RELACAO = seguido => ({ body: { status: "ok", following: true, followed_by: seguido, outgoing_request: false } });
// "segue(id)" responde se a conta segue o usuário, na consulta anterior a cada unfollow. Com null, a consulta vai para "rede".
export const carregarApp = ({ segue = () => false, idioma = "en-US", armazenamento = {}, cookie = COOKIE, tokens = true, rede, travas, inicio = AGORA, dadosDaPagina = [] } = {}) => {
    const relogio = criarRelogio(inicio);
    const ls = criarArmazenamento(armazenamento);
    const chamadas = [];
    const alertas = [];
    const confirmacoes = [];
    const registros = [];
    const registrar = (...partes) => { registros.push(partes.join(" ")); };
    const semSaida = () => {};
    const pagina = {
        __agora: relogio.now,
        console: { log: semSaida, info: semSaida, warn: registrar, error: registrar, debug: semSaida },
        navigator: { language: idioma, languages: [idioma], ...(travas ? { locks: travas } : {}) },
        document: {
            cookie,
            documentElement: { innerHTML: tokens ? TOKENS : "" },
            querySelectorAll: () => dadosDaPagina.map(dados => ({ textContent: JSON.stringify(dados) }))
        },
        performance: { now: () => relogio.now() - inicio },
        localStorage: ls,
        sessionStorage: criarArmazenamento(),
        setTimeout: relogio.setTimeout,
        clearTimeout: relogio.clearTimeout,
        URL,
        URLSearchParams,
        CustomEvent: class {},
        alert: texto => alertas.push(texto),
        confirm: texto => { confirmacoes.push(texto); return true; },
        fetch: async (endereco, opcoes = {}) => {
            const url = String(endereco);
            const chamada = { url, metodo: opcoes.method || "GET", corpo: opcoes.body };
            chamadas.push(chamada);
            const simulada = segue && url.includes("/friendships/show/") ? RELACAO(segue(url.split("/show/")[1].replace("/", ""))) : rede ? await rede(chamada, chamadas) : undefined;
            if (!simulada) throw new Error(`Rede não simulada no teste: ${chamada.metodo} ${url}`);
            return resposta(simulada, url);
        }
    };
    pagina.window = pagina;
    pagina.dispatchEvent = semSaida;
    vm.createContext(pagina);
    vm.runInContext(RELOGIO_NA_PAGINA, pagina);
    montarCodigo().runInContext(pagina);

    // Acha o módulo pelo que ele exporta, porque os números mudam a cada bundle.
    const modulo = marca => {
        const ids = Object.keys(pagina.__modulos).filter(id => String(pagina.__modulos[id]).includes(marca));
        if (ids.length !== 1) throw new Error(`Esperava 1 módulo com "${marca}", achei ${ids.length}.`);
        return pagina.__req(Number(ids[0]));
    };
    const envios = () => chamadas.filter(chamada => chamada.metodo === "POST");
    // Cria objetos no mesmo "mundo" do código carregado.
    const interno = valor => vm.runInContext(`(${JSON.stringify(valor)})`, pagina);

    return {
        rgApp: pagina.__rgApp,
        relogio,
        ls,
        chamadas,
        envios,
        alertas,
        confirmacoes,
        registros,
        interno,
        utils: modulo("t.unfollowUser=function"),
        guarda: modulo("t.loadWhitelist=function"),
        pedidos: modulo("t.cancelFollowRequest=function")
    };
};

export const conta = n => ({ id: String(n), username: `conta_${n}` });
export const contas = quantas => Array.from({ length: quantas }, (_, i) => conta(i + 10));
export const destino = chamada => chamada.url.split("/friendships/destroy/")[1]?.replace("/", "");
export const OK_UNFOLLOW = { body: { status: "ok", friendship_status: { following: false, outgoing_request: false } } };

// Monta um lote de unfollow como o app faz, com o envio real do bundle (utils.unfollowUser) e a guarda real.
export const iniciarLote = (app, selecionadas, { whitelist = [], entre = 1000, pausa = 60000 } = {}) => {
    let estado = app.interno({ status: "unfollowing", percentage: 0, unfollowLog: [], selectedResults: selecionadas, whitelistedResults: whitelist });
    const lote = {
        get estado() { return estado; },
        get enviados() { return app.envios().map(destino); },
        get terminou() { return Boolean(estado.aborted || estado.rgFim); },
        sair: null,
        ate: condicao => app.relogio.ate(condicao),
        async fim() { await app.relogio.ate(() => lote.terminou); await drenar(); return lote; }
    };
    lote.sair = app.rgApp.iniciarLote({
        estado,
        set: mudar => { estado = mudar(estado); },
        toast: () => {},
        tempos: { current: { timeBetweenUnfollows: entre, timeToWaitAfterFiveUnfollows: pausa } },
        idioma: { current: "en" },
        util: app.utils,
        dados: app.guarda,
        textos: { t: (_, chave) => chave }
    });
    return lote;
};

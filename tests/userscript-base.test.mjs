// Script base (.user.js): follow contínuo, anti-anúncios e ausência de execução de código montado em texto.
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { baseOf } from "../scripts/sync-upstream.mjs";
import { carregarBase } from "./apoio/base.mjs";
import { documento, h } from "./apoio/dom.mjs";
import { AGORA } from "./apoio/falsos.mjs";
import { SCRIPT_BASE } from "./apoio/repo.mjs";

const FOLLOW = [
    "idioma", "RG_LANGS", "RG_LOCALES", "RG_LANG_KEY", "rgLangDoNavegador", "rgLangSalvo", "rgLang", "rgT", "rgLocale", "Working", "rgEsc", "LS", "lsGet", "lsSet", "lsDel", "lsJson",
    "inExplorePeople", "RG_FOLLOW_KEY", "RG_SET_KEY", "RG_SET_DEF", "RG_SET_LIM", "rgSettings", "rgSaveSettings", "rgAjustaLimites",
    "rgFollowLog", "rgHora", "rgFollowSave", "rgFollowWait", "rgFollowNoticeAt", "rgFollowParou", "rgFollowMotivo", "rgFollowInterrompe", "RG_FOLLOW_RELOADS", "rgFollowReload",
    "RG_BLOQUEIO_RE", "RG_DIALOGO_SEGURO_RE", "rgDialogosDoInstagram", "rgFollowBarrado", "rgAdsNorm",
    "RG_SEGUIR", "RG_JA_SEGUE", "RG_BOTAO_SEL", "RG_PERFIL_RE", "rgTextoBotao", "rgBotoesDePessoa", "rgLinkDePerfil", "rgCartaoDe",
    "rgFollowFeitos", "rgFollowProximo", "rgFollowLimpa", "startFollowLoop", "stopFollowLoop"
];

const pessoa = (nome, texto) => h("li", {},
    h("a", { href: `/${nome}/` }, h("span", {}, nome)),
    h("button", {}, texto));
const sugestoes = (...textos) => {
    const botoes = textos.map((texto, i) => pessoa(`pessoa${i}`, texto));
    const pagina = documento(h("main", {}, h("ul", {}, ...botoes)));
    return { pagina, botoes: pagina.querySelectorAll("button") };
};
const HORA = 36e5;
const registro = (quantos, idade) => JSON.stringify(Array(quantos).fill(AGORA - idade));

// Liga o follow contínuo e devolve a função que executa uma rodada (o intervalo configurado).
const ligar = (opcoes = {}) => {
    const base = carregarBase(FOLLOW, { ...opcoes, armazenamento: { SeguindoAsContas: "sim", ...opcoes.armazenamento } });
    base.startFollowLoop();
    const rodada = base.intervalos.find(intervalo => intervalo.ms >= 60000);
    return { ...base, rodada: () => { base.relogio.passar(rodada.ms); if (rodada.ativo) rodada.fn(); } };
};
const cliques = botoes => botoes.map(botao => botao.cliques);

describe("botão Seguir", () => {
    const nao = ["Seguindo", "Solicitado", "Following", "Requested", "Siguiendo", "Abonné(e)", "Gefolgt", "Segui già", "Deixar de seguir", "Unfollow", "Seguidores", "Seguir hashtag", "Remover", ""];
    const sim = ["Seguir", "Seguir de volta", "Follow", "Follow back", " seguir ", "S’abonner", "Folgen"];

    test("só os textos exatos de Seguir podem ser clicados", () => {
        const base = carregarBase(FOLLOW);
        for (const texto of sim) assert.equal(base.RG_SEGUIR.has(base.rgTextoBotao({ textContent: texto })), true, texto);
        for (const texto of nao) assert.equal(base.RG_SEGUIR.has(base.rgTextoBotao({ textContent: texto })), false, texto);
    });

    test("em uma lista mista, só quem mostra Seguir é clicado", () => {
        const { pagina, botoes } = sugestoes("Seguindo", "Solicitado", "Seguir", "Deixar de seguir");
        const base = ligar({ pagina });
        base.rodada();
        base.rodada();
        assert.deepEqual(cliques(botoes), [0, 0, 1, 0]);
    });

    test("lista sem ninguém para seguir: nenhum clique e nada registrado", () => {
        const { pagina, botoes } = sugestoes("Seguindo", "Solicitado");
        const base = ligar({ pagina });
        base.rodada();
        assert.deepEqual(cliques(botoes), [0, 0]);
        assert.equal(base.ls.getItem("__rg_follow_log__"), null);
    });

    test("sem conseguir gravar o registro, não clica e desliga", () => {
        const { pagina, botoes } = sugestoes("Seguir", "Seguir");
        const base = ligar({ pagina });
        base.ls.falha = chave => chave === "__rg_follow_log__";
        base.rodada();
        base.rodada();
        assert.deepEqual(cliques(botoes), [0, 0]);
        assert.equal(base.ls.getItem("SeguindoAsContas"), "nao");
    });
});

describe("limites do follow contínuo", () => {
    const semCorte = JSON.stringify({ followMin: 1, followHour: 60, followDay: 500 });

    for (const [salvo, esperado] of [
        [{ followHour: 60, followDay: 500 }, [30, 200]],
        [{ followHour: 30, followDay: 200 }, [30, 200]],
        [{ followHour: 31, followDay: 201 }, [30, 200]],
        [{ followHour: 0, followDay: 0 }, [1, 1]],
        [{ followHour: "x", followDay: null }, [20, 100]],
        [{}, [20, 100]]
    ]) {
        test(`salvo ${JSON.stringify(salvo)} vale ${esperado[0]} por hora e ${esperado[1]} por dia`, () => {
            const { followHour, followDay } = carregarBase(FOLLOW, { armazenamento: { __rg_settings__: JSON.stringify(salvo) } }).rgSettings();
            assert.deepEqual([followHour, followDay], esperado);
        });
    }

    test("limite antigo acima do máximo é regravado, com aviso", () => {
        const base = carregarBase(FOLLOW, { armazenamento: { __rg_settings__: semCorte } });
        base.rgAjustaLimites();
        const salvo = JSON.parse(base.ls.getItem("__rg_settings__"));
        assert.deepEqual([salvo.followHour, salvo.followDay], [30, 200]);
        assert.equal(base.avisos.length, 1);
    });

    for (const [nome, quantos, idade, clica] of [
        ["29 na última hora", 29, HORA / 2, 1],
        ["30 na última hora", 30, HORA / 2, 0],
        ["199 nas últimas 24 horas", 199, 2 * HORA, 1],
        ["200 nas últimas 24 horas", 200, 2 * HORA, 0],
        ["200 há mais de 24 horas", 200, 25 * HORA, 1]
    ]) {
        test(`com ${nome}, ${clica ? "segue mais um" : "não clica"}, mesmo com 60/h e 500/dia salvos`, () => {
            const { pagina, botoes } = sugestoes("Seguir", "Seguir");
            const base = ligar({ pagina, armazenamento: { __rg_settings__: semCorte, __rg_follow_log__: registro(quantos, idade) } });
            base.rodada();
            assert.equal(botoes[0].cliques + botoes[1].cliques, clica);
        });
    }
});

describe("avisos do Instagram param o follow", () => {
    const textos = ["Tente novamente mais tarde", "Try Again Later", "Inténtalo de nuevo más tarde", "Réessayer plus tard", "Versuche es später noch einmal", "Riprova più tardi", "Um aviso desconhecido"];
    for (const texto of textos) {
        test(`"${texto}": desliga sem clicar em nada`, () => {
            const botoes = [h("button", {}, "Seguir"), h("button", {}, "OK")];
            const pagina = documento(
                h("main", {}, h("ul", {}, h("li", {}, h("a", { href: "/pessoa/" }, "pessoa"), botoes[0]))),
                h("div", { role: "dialog" }, texto, botoes[1]));
            const base = ligar({ pagina });
            base.rodada();
            assert.deepEqual(cliques(botoes), [0, 0]);
            assert.equal(base.ls.getItem("SeguindoAsContas"), "nao");
            assert.deepEqual([base.janelas.length, base.rgFollowMotivo()], [1, ""]);
        });
    }
});

describe("parada por erro: aviso sem janela, com o motivo guardado para o painel", () => {
    const conferir = (base, noAviso, noPainel) => {
        assert.equal(base.ls.getItem("SeguindoAsContas"), "nao");
        assert.equal(base.intervalos.some(intervalo => intervalo.ativo), false);
        assert.equal(base.janelas.length, 0);
        assert.match(base.avisos.at(-1), noAviso);
        assert.match(base.rgFollowMotivo(), noPainel);
    };
    const vigiar = base => { for (let i = 0; i < 15; i++) base.intervalos.find(intervalo => intervalo.ms === 1000).fn(); };

    test("a lista não carregou depois de três recargas", () => {
        const base = ligar({ pagina: documento(h("main", {})), armazenamento: { __rg_follow_reloads__: registro(3, 1000) } });
        vigiar(base);
        conferir(base, /lista de sugestões não foi carregada/, /^Interrompida: a lista/);
    });

    test("o navegador não gravou o registro: para antes de clicar", () => {
        const { pagina, botoes } = sugestoes("Seguir", "Seguir");
        const base = ligar({ pagina });
        const gravar = base.ls.setItem;
        base.ls.setItem = (chave, valor) => { if (chave === "__rg_follow_log__") throw new Error("cheio"); gravar.call(base.ls, chave, valor); };
        base.rodada();
        assert.deepEqual(cliques(botoes), [0, 0]);
        conferir(base, /não permitiu gravar o registro/, /^Interrompida: o navegador/);
    });

    test("nenhum botão Seguir conhecido na lista", () => {
        const pagina = documento(h("main", {}, ...["Volgen", "Volgen", "Volgen"].map(texto => h("div", {}, h("img", {}), h("button", {}, texto)))));
        const base = ligar({ pagina });
        vigiar(base);
        conferir(base, /nenhum botão Seguir conhecido/, /^Interrompida: nenhum botão/);
    });
});

describe("anti-anúncios", () => {
    const ADS = ["rgAdsNorm", "rgAdsRe", "rgAdsAnyRe", "rgIsAdLabel", "rgLinkInterno", "rgFotoDePerfil", "rgCabecalhoDe", "rgScanAdItem", "rgAdsObs", "RG_ADS_MAX_TRIES"];
    const oculto = post => {
        const { rgScanAdItem } = carregarBase(ADS);
        documento(post);
        rgScanAdItem(post);
        return post.getAttribute("data-rg-adhide") === "1";
    };
    const autor = nome => h("a", { href: `/${nome}/` }, nome);
    const midia = () => h("img", { alt: "foto do post" });

    test("rótulos de patrocínio são reconhecidos", () => {
        const { rgIsAdLabel } = carregarBase(ADS);
        for (const texto of ["Patrocinado", "Sponsored", "Publicidade", "Parceria paga", "Paid partnership", "Anúncio", "Patrocinado • Loja"]) {
            assert.equal(rgIsAdLabel(texto), true, texto);
        }
    });

    test("nomes e legendas que só contêm a palavra não são rótulo", () => {
        const { rgIsAdLabel } = carregarBase(ADS);
        for (const texto of ["Publicidade e Marketing", "patrocinados_oficial", "Fui patrocinado hoje", "Sponsored by coffee", "Adriana", "Nomads", "", null]) {
            assert.equal(rgIsAdLabel(texto), false, String(texto));
        }
    });

    test("post com rótulo no cabeçalho, ou link de anúncio, é ocultado", () => {
        assert.equal(oculto(h("article", {}, h("header", {}, autor("loja"), h("span", {}, "Patrocinado")), midia())), true);
        assert.equal(oculto(h("article", {}, h("div", {}, autor("loja"), h("span", {}, "Sponsored")), midia())), true);
        assert.equal(oculto(h("article", {}, h("header", {}, h("a", { href: "https://www.facebook.com/ads/about" }, "x")), midia())), true);
    });

    test("perfil ou local com nome de anúncio não oculta o post", () => {
        for (const nome of ["patrocinado", "publicidade", "ad", "sponsored"]) {
            assert.equal(oculto(h("article", {}, h("header", {}, autor(nome)), midia())), false, nome);
        }
        assert.equal(oculto(h("article", {}, h("header", {}, h("a", { href: "/explore/locations/1/" }, h("span", {}, "Publicidade"))), midia())), false);
    });

    test("legenda depois da mídia não oculta o post", () => {
        assert.equal(oculto(h("article", {}, h("header", {}, autor("amiga")), midia(), h("span", {}, "Publicidade"))), false);
        assert.equal(oculto(h("article", {}, h("div", {}, autor("amiga")), midia(), h("div", {}, h("span", {}, "Patrocinado")))), false);
    });

    test("sem cabeçalho nem mídia reconhecível, nada é ocultado", () => {
        assert.equal(oculto(h("article", {}, h("span", {}, "Patrocinado"))), false);
        assert.equal(oculto(h("article", {})), false);
    });
});

describe("idioma do painel", () => {
    const NOMES = ["idioma", "RG_LANGS", "RG_LANG_KEY", "rgLangDoNavegador", "rgLangSalvo", "rgLang", "rgT"];
    const escolhido = opcoes => carregarBase(NOMES, opcoes).rgT("pt", "en", "es", "tr");

    test("sem escolha salva, segue o navegador; os demais idiomas usam inglês", () => {
        for (const [idioma, esperado] of [["pt-BR", "pt"], ["pt-PT", "pt"], ["es-AR", "es"], ["tr-TR", "tr"], ["fr", "en"]]) assert.equal(escolhido({ idioma }), esperado, idioma);
    });

    test("a escolha feita no aplicativo vale para o painel", () => {
        assert.equal(escolhido({ idioma: "en-US", armazenamento: { iu_language: "tr" } }), "tr");
        assert.equal(escolhido({ idioma: "pt-BR", armazenamento: { iu_language: "xx" } }), "pt");
    });

    test("todo texto do script base tem os quatro idiomas", () => {
        const base = baseOf(SCRIPT_BASE);
        const chamadas = base.split("rgT(").slice(1).map(trecho => {
            let nivel = 1, partes = 1, i = 0, aspas = "";
            for (; nivel; i++) {
                const letra = trecho[i];
                if (aspas) { if (letra === "\\") i++; else if (letra === aspas) aspas = ""; continue; }
                if ("\"'`".includes(letra)) aspas = letra;
                else if ("([{".includes(letra)) nivel++;
                else if (")]}".includes(letra)) nivel--;
                else if (letra === "," && nivel === 1) partes++;
            }
            return [partes, trecho.slice(0, 60)];
        });
        assert.ok(chamadas.length > 80);
        for (const [partes, trecho] of chamadas.slice(1)) assert.equal(partes, 4, trecho);
    });
});

describe("código do script base", () => {
    // Fora da GETFL(), o script não executa texto como código (o que impede rodar algo baixado da rede).
    test("não usa eval, new Function nem cria elemento script", () => {
        const base = baseOf(SCRIPT_BASE);
        for (const proibido of [/\beval\b/, /\bnew\s+Function\b/, /(?<![\w.])Function\s*\(/, /createElement\(\s*["'`]script["'`]/, /set(?:Timeout|Interval)\(\s*["'`]/]) {
            assert.doesNotMatch(base, proibido);
        }
    });
});

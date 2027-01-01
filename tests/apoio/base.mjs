// Tira do userscript base só as declarações de topo pedidas e as roda em node:vm, sem mudar o arquivo.
import vm from "node:vm";
import { AGORA, criarArmazenamento, criarRelogio } from "./falsos.mjs";
import { documento } from "./dom.mjs";
import { SCRIPT_BASE } from "./repo.mjs";

const LINHAS = SCRIPT_BASE.split("\n");
const PROXIMA = /^(?:const |let |var |function |async function |\/\/|\/\*|rgInit\()/;

const declaracao = nome => {
    const escapado = nome.replace(/\$/g, "\\$");
    const inicio = LINHAS.findIndex(linha => new RegExp(`^(?:const|let|function|async function) ${escapado}(?![\\w$])`).test(linha));
    if (inicio < 0) throw new Error(`Não achei "${nome}" no userscript base.`);
    let fim = inicio + 1;
    while (fim < LINHAS.length && !PROXIMA.test(LINHAS[fim])) fim++;
    return { inicio, texto: LINHAS.slice(inicio, fim).join("\n") };
};

export const carregarBase = (nomes, { pagina = documento(), caminho = "/explore/people/", armazenamento = {}, idioma = "pt-BR", extras = {} } = {}) => {
    const relogio = criarRelogio(AGORA);
    const ls = criarArmazenamento(armazenamento);
    const avisos = [];
    const janelas = [];
    const intervalos = [];
    const contexto = {
        __agora: relogio.now,
        navigator: { language: idioma, languages: [idioma] },
        localStorage: ls,
        document: pagina,
        location: { pathname: caminho, reload: () => {} },
        getComputedStyle: el => ({ visibility: el.getAttribute("data-visibility") || "visible" }),
        setInterval: (fn, ms) => intervalos.push({ fn, ms, ativo: true }),
        clearInterval: id => { if (intervalos[id - 1]) intervalos[id - 1].ativo = false; },
        showCascadeAlert: texto => avisos.push(texto),
        showNeonAlert: texto => janelas.push(texto),
        RG_TXT: { parou: "parou" },
        ...extras
    };
    contexto.window = contexto;
    vm.createContext(contexto);
    vm.runInContext("{const R=Date;Date=class extends R{constructor(...a){super(...(a.length?a:[__agora()]))}static now(){return __agora()}}}", contexto);
    const partes = nomes.map(declaracao).sort((a, b) => a.inicio - b.inicio).map(parte => parte.texto);
    vm.runInContext(`${partes.join("\n")}\nglobalThis.__base={${nomes.join(",")}};`, contexto);
    return { ...contexto.__base, relogio, ls, avisos, janelas, intervalos };
};

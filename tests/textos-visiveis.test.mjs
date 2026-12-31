// Script final (base, código de apoio e app): nenhum emoji ou símbolo no lugar de ícone, e todo ícone sai do mesmo conjunto SVG.
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { buildContent, buildScript } from "../scripts/sync-upstream.mjs";
import { BUNDLE, RAIZ, SCRIPT_BASE } from "./apoio/repo.mjs";

const ler = nome => fs.readFileSync(path.join(RAIZ, nome), "utf8");
const FINAL = buildScript(SCRIPT_BASE, buildContent({ bundle: BUNDLE, runtime: ler("scripts/upstream-runtime.js"), notices: ler("THIRD_PARTY_NOTICES") }), "9.9.9");

// Trechos que contêm símbolos por função, nunca exibidos. Cada um precisa existir exatamente uma vez.
const EXCECOES = [
    // Separadores que o próprio Instagram usa junto do rótulo de patrocínio (Ocultar anúncios).
    "n.split(/\\s*[•·|∙]\\s*/)"
];

// Emojis e pictogramas; ponto médio, marcadores e sinal de vezes; setas, símbolos técnicos, formas geométricas e dingbats.
const SIMBOLO = /(?![\d#*©®™])\p{Extended_Pictographic}|[\u00B7\u00D7\u2022\u2190-\u21FF\u2219\u2300-\u23FF\u2500-\u27BF\u27F0-\u27FF\u2900-\u297F\u2B00-\u2BFF\uFE0F\u{1F000}-\u{1FAFF}]/gu;
// Símbolos escritos como \uXXXX, \u{XXXXX}, \xXX ou entidade HTML também contam.
const ENTIDADES = { times: "×", middot: "·", bull: "•", check: "✓", star: "☆", larr: "←", uarr: "↑", rarr: "→", darr: "↓", hearts: "♥" };
const decodificar = codigo => codigo
    .replace(/(?:\\u[0-9a-f]{4})+/gi, trecho => JSON.parse(`"${trecho}"`))
    .replace(/\\u\{([0-9a-f]+)\}|\\x([0-9a-f]{2})|&#x([0-9a-f]+);/gi, (_, a, b, c) => String.fromCodePoint(parseInt(a || b || c, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&([a-z]+);/g, (tudo, nome) => ENTIDADES[nome] || tudo);
const simbolos = codigo => {
    const texto = decodificar(codigo);
    return [...texto.matchAll(SIMBOLO)].map(({ 0: s, index }) => `U+${s.codePointAt(0).toString(16).toUpperCase()} em ${JSON.stringify(texto.slice(Math.max(0, index - 50), index + 30))}`);
};

describe("símbolos no script final", () => {
    test("nenhum emoji, pictograma, dingbat ou seta fora das exceções", () => {
        let codigo = FINAL;
        for (const trecho of EXCECOES) {
            assert.equal(codigo.split(trecho).length, 2, `a exceção ${trecho} deveria aparecer uma vez`);
            codigo = codigo.replace(trecho, "");
        }
        assert.deepEqual(simbolos(codigo), []);
    });

    test("a busca reconhece símbolos diretos, escapados e em entidade", () => {
        for (const amostra of ["⚠️", "⚡", "★", "✔", "❮", "×", "a · b", "→", "♻️", "🗑️", "⏳", "\\u26A0", "\\uD83C\\uDF10", "\\u{1F310}", "\\xd7", "&#9733;", "&#x2714;", "&times;"]) {
            assert.notDeepEqual(simbolos(amostra), [], amostra);
        }
        for (const amostra of ["Atualizado. Versão 8.5.9", "¿Desea volver?", "Ação concluída: 5 de 10 (página 1/2)", "geri takip etmeyenleri", "© MIT"]) {
            assert.deepEqual(simbolos(amostra), [], amostra);
        }
    });
});

describe("ícones em SVG", () => {
    const conjunto = FINAL.slice(FINAL.indexOf("const RG_SVG={"), FINAL.indexOf("const rgSvg="));
    const nomes = new Set([...conjunto.matchAll(/^\s+(\w+):'</gm)].map(([, nome]) => nome));

    test("o app não desenha SVG próprio: usa o conjunto do script base", () => {
        assert.doesNotMatch(FINAL, /createElement\("svg"/);
        assert.match(FINAL, /const rgSvg=.*viewBox="0 0 24 24".*fill="none" stroke="currentColor" stroke-width="1\.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"/);
    });

    test("todo ícone citado existe no conjunto e usa um dos tamanhos padrão", () => {
        const usos = [
            ...FINAL.matchAll(/rgSvg\("(\w+)"(?:,(\d+))?\)/g),
            ...FINAL.matchAll(/rgApp\.icone\(\w+\.default,"(\w+)"(?:,(\d+))?/g),
            ...FINAL.matchAll(/rgApp\.seta\(\w+\.default,"(\w+)"/g)
        ];
        assert.ok(usos.length > 40, `só ${usos.length} usos encontrados`);
        for (const [trecho, nome, tamanho = "16"] of usos) {
            assert.ok(nomes.has(nome), trecho);
            assert.ok(["14", "16", "17", "20"].includes(tamanho), trecho);
        }
    });
});

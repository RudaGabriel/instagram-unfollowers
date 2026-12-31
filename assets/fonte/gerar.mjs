// Gera os ícones dos READMEs, os dois banners e a prévia social.
//   node assets/fonte/gerar.mjs icones            assets/icones/*.svg, a partir do RG_SVG do userscript
//   node assets/fonte/gerar.mjs imagens <pasta>   banners e prévia em PNG, sem compactação; requer Playwright e a fonte Inter
//   python3 assets/fonte/compactar.py <destino> <arquivos>   reduz os PNG a 256 cores; requer Pillow e NumPy
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const FONTE = path.dirname(fileURLToPath(import.meta.url));
const ASSETS = path.dirname(FONTE);
const RAIZ = path.dirname(ASSETS);
// Contraste de 4,47 no fundo branco e de 4,24 no fundo escuro do GitHub.
const COR = "#6366F1";
const ICONES = {
    capturas: "logo", recursos: "star", instalacao: "download", uso: "checkSquare", lote: "userX", configuracoes: "sliders",
    anuncios: "shield", seguir: "userPlus", pendentes: "clock", atualizacao: "refresh", funcionamento: "recycle",
    seguranca: "checkCircle", limitacoes: "alert", problemas: "bulb", tecnologias: "globe",
    desenvolvimento: "clipboard", autoria: "userCheck", reduzir: "zoomOut", topo: "arrowUp", minimizar: "minus"
};

const script = fs.readdirSync(RAIZ).find(nome => nome.endsWith(".user.js"));
const bloco = fs.readFileSync(path.join(RAIZ, script), "utf8").match(/const RG_SVG=(\{[\s\S]*?\n\});/);
if (!bloco) throw new Error("O conjunto RG_SVG não foi encontrado no userscript.");
const RG_SVG = new Function(`return ${bloco[1]}`)();

const svg = (nome, cor, tamanho) => {
    if (!RG_SVG[nome]) throw new Error(`O ícone ${nome} não existe no userscript.`);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${tamanho}" height="${tamanho}" fill="none" stroke="${cor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${RG_SVG[nome]}</svg>`;
};

const icones = () => {
    const pasta = path.join(ASSETS, "icones");
    fs.mkdirSync(pasta, { recursive: true });
    for (const [secao, nome] of Object.entries(ICONES)) fs.writeFileSync(path.join(pasta, `${secao}.svg`), `${svg(nome, COR, 24)}\n`);
};

const PT = {
    idioma: "pt-BR", tela: "principal.png",
    frase: "Identifique <b>quem não segue de volta</b> no Instagram,<br>com <b>limites de segurança</b>, no próprio navegador.",
    etiquetas: [["shield", "Lista de proteção"], ["clock", "Limite em 24 horas"], ["checkCircle", "Dados no navegador"], ["globe", "Português e inglês"]]
};
const EN = {
    idioma: "en-US", tela: "principal-en.png",
    frase: "Identify <b>who does not follow you back</b> on Instagram,<br>with <b>safety limits</b>, directly in the browser.",
    etiquetas: [["shield", "Protected whitelist"], ["clock", "24-hour limit"], ["checkCircle", "Data in the browser"], ["globe", "English and Portuguese"]]
};
const IMAGENS = [
    { arquivo: "banner.png", largura: 2560, altura: 800, classe: "", ...PT },
    { arquivo: "banner-en.png", largura: 2560, altura: 800, classe: "", ...EN },
    { arquivo: "social-preview.png", largura: 1280, altura: 640, classe: "social", ...EN, frase: "Identify <b>who does not follow<br>you back</b> on Instagram.", etiquetas: EN.etiquetas.slice(0, 2) }
];

const imagens = async destino => {
    const require = createRequire(path.join(process.env.NODE_PATH || RAIZ, "/"));
    const { chromium } = require("playwright");
    fs.mkdirSync(destino, { recursive: true });
    const modelo = fs.readFileSync(path.join(FONTE, "banner.html"), "utf8");
    const navegador = await chromium.launch();
    for (const { arquivo, largura, altura, etiquetas, tela, ...campos } of IMAGENS) {
        campos.tela = `data:image/png;base64,${fs.readFileSync(path.join(process.env.CAPTURAS || path.join(ASSETS, "capturas"), tela), "base64")}`;
        campos.icone = fs.readFileSync(path.join(ASSETS, "icon.svg"), "utf8");
        campos.etiquetas = etiquetas.map(([nome, texto]) => `<span class="etiqueta">${svg(nome, "currentColor", 30)}${texto}</span>`).join("");
        const pagina = await navegador.newPage({ viewport: { width: largura, height: altura } });
        await pagina.setContent(modelo.replace(/\{\{(\w+)\}\}/g, (_, campo) => campos[campo]), { waitUntil: "load" });
        await pagina.evaluate(() => document.fonts.ready);
        await pagina.screenshot({ path: path.join(destino, arquivo), omitBackground: true });
        await pagina.close();
    }
    await navegador.close();
};

const [etapa, pasta] = process.argv.slice(2);
if (etapa === "icones") icones();
else if (etapa === "imagens" && pasta) await imagens(path.resolve(pasta));
else throw new Error("Uso: gerar.mjs icones | gerar.mjs imagens <pasta>");

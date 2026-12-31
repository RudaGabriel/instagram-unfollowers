// Monta o userscript publicado: código deste repositório + bundle aprovado do projeto InstagramUnfollowers.
//   node scripts/sync-upstream.mjs            confere o projeto original e publica o que mudou (GitHub Actions)
//   node scripts/sync-upstream.mjs --build    só gera dist/, sem rede e sem token
//   node scripts/sync-upstream.mjs --approve  baixa o bundle atual e o grava em upstream/, para abrir um PR
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { aplicarAjustes, sha256 } from "./upstream-patches.mjs";

const GIST_ID = "50499db214cfdf871696c0b410c73e2c";
const GIST_FILE = "instagram-dfyb.user.js";
const GIST_RAW = `https://gist.githubusercontent.com/RudaGabriel/${GIST_ID}/raw/${GIST_FILE}`;
// Projeto InstagramUnfollowers, referenciado pelo ID numérico do repositório no GitHub.
const UPSTREAM_REPO_ID = 291759250;
const STATUS_FILE = "status/latest.json";
const DIST_FILE = "dist/instagram-unfollowers.user.js";
const RUNTIME_FILE = "scripts/upstream-runtime.js";
const NOTICES_FILE = "THIRD_PARTY_NOTICES";
// Bundle aprovado: approved.json guarda o SHA-256; a cópia permite publicar mesmo depois que o original muda.
const APPROVED_FILE = "upstream/approved.json";
const APPROVED_COPY = "upstream/approved-bundle.js";
const ISSUE_MARK = "<!-- rg-upstream-pendente -->";
const ISSUE_TITLE = "Nova versão do InstagramUnfollowers aguardando aprovação";

// ---------- Funções puras ----------
// FNV-1a de 32 bits: o script instalado usa este mesmo cálculo para comparar a GETFL() com o status.
export const hash = value => {
    let h = 2166136261;
    for (let i = 0; i < value.length; i++) {
        h ^= value.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
};

export const extractUpstream = html => {
    const startToken = 'const instagramScript = "';
    const endToken = '\";//__END_OF_SCRIPT__';
    const start = html.indexOf(startToken);
    const end = html.lastIndexOf(endToken);
    if (start < 0 || end < start + startToken.length) throw new Error("Não encontrei os marcadores do bundle original na página upstream.");
    // Sempre em LF, como a cópia em upstream/: o SHA-256 não depende do fim de linha usado na página.
    return semCR(String(JSON.parse('"' + html.slice(start + startToken.length, end) + '"'))).trim();
};

export const versionOf = script => {
    const match = script.match(/^\/\/ @version\s+([^\r\n]+)/m);
    if (!match) throw new Error("Não encontrei @version no userscript principal.");
    return match[1].trim();
};

export const compareVersion = (left, right) => {
    const a = String(left).split(".").map(value => parseInt(value, 10) || 0);
    const b = String(right).split(".").map(value => parseInt(value, 10) || 0);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
        if ((a[i] || 0) > (b[i] || 0)) return 1;
        if ((a[i] || 0) < (b[i] || 0)) return -1;
    }
    return 0;
};

const bumpVersion = version => {
    const parts = version.split(".").map(value => Math.max(0, parseInt(value, 10) || 0));
    parts[parts.length - 1] = (parts[parts.length - 1] || 0) + 1;
    return parts.join(".");
};

const GETFL_BLOCK = /function GETFL\s*\(\s*\)\s*\{[\s\S]*?\n\};(?=\s*\nlet Working)/;
const GETFL_CONTENT = /function GETFL\s*\(\s*\)\s*\{\s*([\s\S]*?)\n\};(?=\s*\nlet Working)/;
const VERSION_LINE = /^\/\/ @version\s+[^\r\n]+/m;
const semCR = texto => texto.replace(/\r\n/g, "\n");
// Compara dois userscripts ignorando o conteúdo da GETFL() e a linha @version.
export const baseOf = script => semCR(script.replace(GETFL_BLOCK, "function GETFL() {\n};").replace(VERSION_LINE, "")).trim();
export const contentOf = script => {
    const match = script.match(GETFL_CONTENT);
    if (!match) throw new Error("Não consegui extrair o conteúdo da GETFL() do userscript.");
    return semCR(match[1]).trim();
};

export const nextVersion = (ownVersion, floorVersion = "0", now = Date.now()) => {
    const currentVersion = compareVersion(floorVersion, ownVersion) > 0 ? floorVersion : ownVersion;
    const timestampVersion = `8.${now}`;
    return compareVersion(timestampVersion, currentVersion) > 0 ? timestampVersion : bumpVersion(currentVersion);
};

// Texto da licença do projeto original, como está em THIRD_PARTY_NOTICES, em um comentário de bloco.
export const licenseComment = notices => {
    const texto = semCR(notices);
    const inicio = texto.indexOf("MIT License");
    const licenca = inicio < 0 ? "" : texto.slice(inicio).trim();
    if (!/^Copyright \(c\) .+/m.test(licenca) || !licenca.includes("Permission is hereby granted") || !licenca.includes('THE SOFTWARE IS PROVIDED "AS IS"') || licenca.includes("*/")) {
        throw new Error(`Não encontrei a licença MIT completa do projeto original em ${NOTICES_FILE}.`);
    }
    return `/*!\nInstagramUnfollowers, com ajustes deste repositório.\n\n${licenca}\n*/`;
};

// Conteúdo da GETFL(): licença, código de apoio e bundle ajustado.
export const buildContent = ({ bundle, runtime, notices }) => [licenseComment(notices), semCR(runtime).trim(), aplicarAjustes(bundle)].join("\n");

export const buildScript = (script, content, version) => {
    if (!GETFL_BLOCK.test(script)) throw new Error("Não consegui identificar o bloco GETFL() no userscript principal.");
    if (!/^[0-9]+(\.[0-9]+)*$/.test(version)) throw new Error(`Versão inválida para release: ${version}`);
    const updated = script.replace(GETFL_BLOCK, () => `function GETFL() {\n${content}\n};`).replace(VERSION_LINE, `// @version      ${version}`);
    if (contentOf(updated) !== content || baseOf(updated) !== baseOf(script) || versionOf(updated) !== version) throw new Error("A substituição do bundle não foi validada.");
    return updated;
};

// Escolhe o bundle aprovado entre a cópia do repositório e o que está no ar. Só vale o que bater com o SHA-256.
export const pickApproved = (approvedSha, copy, live) => {
    if (!/^[0-9a-f]{64}$/.test(approvedSha || "")) throw new Error(`${APPROVED_FILE} não tem um SHA-256 válido.`);
    if (copy && sha256(copy) === approvedSha) return copy;
    if (live && sha256(live) === approvedSha) return live;
    throw new Error(`Nenhum bundle bate com o SHA-256 aprovado (${approvedSha}). Rode "node scripts/sync-upstream.mjs --approve" e abra um PR com a pasta upstream/.`);
};

// Decide o que fazer: "publicar" uma versão nova, "repetir" o release da versão que já está no Gist ou "nada".
export const decide = ({ repoScript, content, gistScript, status }) => {
    if (contentOf(gistScript) !== content || baseOf(gistScript) !== baseOf(repoScript)) return "publicar";
    return !status.version || compareVersion(versionOf(gistScript), status.version) > 0 ? "repetir" : "nada";
};

// ---------- Arquivos ----------
const setOutput = (key, value) => {
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`);
};
const avisar = texto => console.log(process.env.GITHUB_ACTIONS ? `::warning::${texto.replace(/%/g, "%25").replace(/\r?\n/g, "%0A")}` : `Aviso: ${texto}`);

const readRepoScript = () => {
    const files = fs.readdirSync(".").filter(name => /\.user\.js$/i.test(name)).sort();
    if (files.length !== 1) throw new Error(`Esperava 1 userscript na raiz do repositório, achei ${files.length}.`);
    const script = fs.readFileSync(files[0], "utf8");
    if (!script.startsWith("// ==UserScript==") || !GETFL_BLOCK.test(script)) throw new Error(`${files[0]} não parece o userscript esperado.`);
    return { name: files[0], script };
};

const readApproved = () => ({
    sha: JSON.parse(fs.readFileSync(APPROVED_FILE, "utf8")).sha256,
    copy: fs.existsSync(APPROVED_COPY) ? semCR(fs.readFileSync(APPROVED_COPY, "utf8")).trim() : ""
});

const readContent = bundle => buildContent({ bundle, runtime: fs.readFileSync(RUNTIME_FILE, "utf8"), notices: fs.readFileSync(NOTICES_FILE, "utf8") });

// Confere a sintaxe com o Node em um arquivo temporário, sem executar o código.
export const checkSyntax = (code, label) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rg-sync-"));
    const file = path.join(dir, "codigo.cjs");
    try {
        fs.writeFileSync(file, code);
        execFileSync(process.execPath, ["--check", file], { stdio: ["ignore", "ignore", "pipe"], env: { ...process.env, NODE_OPTIONS: "" } });
    } catch (error) {
        const detail = String(error.stderr || error.message).split("\n").filter(line => /^\w*Error:/.test(line)).join(" ").slice(0, 300);
        throw new Error(`Sintaxe inválida em ${label}; nada foi publicado. ${detail}`);
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
};

const writeStatus = status => {
    fs.mkdirSync(path.dirname(STATUS_FILE), { recursive: true });
    fs.writeFileSync(STATUS_FILE, JSON.stringify(status, null, 2) + "\n");
};
const writeDist = script => {
    fs.mkdirSync(path.dirname(DIST_FILE), { recursive: true });
    fs.writeFileSync(DIST_FILE, script);
};

// Monta e confere o conteúdo da GETFL() a partir do bundle aprovado.
const prepareContent = bundle => {
    checkSyntax(bundle, "bundle do projeto original");
    const content = readContent(bundle);
    checkSyntax(content, "bundle com os ajustes");
    return content;
};
const prepareScript = (repoScript, content, version) => {
    const script = buildScript(repoScript.script, content, version);
    checkSyntax(script, "userscript final");
    return script;
};

// ---------- Rede ----------
const github = async (url, token, method = "GET", body) => {
    const response = await fetch(url, {
        method,
        headers: {
            Accept: "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...(body ? { "Content-Type": "application/json" } : {})
        },
        ...(body ? { body: JSON.stringify(body) } : {})
    });
    const text = await response.text();
    if (!response.ok) throw new Error(`GitHub API ${response.status}: ${text.slice(0, 600)}`);
    return text ? JSON.parse(text) : null;
};

const getText = async url => {
    const response = await fetch(url, { headers: { "Cache-Control": "no-cache" } });
    if (!response.ok) throw new Error(`HTTP ${response.status} ao acessar ${url}`);
    return response.text();
};

const resolveUpstreamPage = async token => {
    const data = await github(`https://api.github.com/repositories/${UPSTREAM_REPO_ID}`, token);
    const owner = String(data?.owner?.login || "");
    const name = String(data?.name || "");
    if (!/^[A-Za-z0-9-]{1,39}$/.test(owner) || !/^[A-Za-z0-9._-]{1,100}$/.test(name)) throw new Error("Dados do repositório do projeto inválidos.");
    if (data.has_pages === false) throw new Error("O projeto não publica mais a página com o bundle.");
    return `https://${owner.toLowerCase()}.github.io/${name}/`;
};
const fetchUpstream = async token => extractUpstream(await getText(`${await resolveUpstreamPage(token)}?cache=${Date.now()}`));

// Avisa em uma issue única que há um bundle novo. Issue fechada com o mesmo hash não é reaberta nem repetida.
const reportPending = async (repo, token, liveSha, approvedSha) => {
    if (!repo || !token) return avisar("Sem GITHUB_REPOSITORY ou GITHUB_TOKEN: a issue de aprovação não foi criada.");
    const api = `https://api.github.com/repos/${repo}/issues`;
    const list = await github(`${api}?state=all&per_page=100&creator=${encodeURIComponent("github-actions[bot]")}`, token);
    const mine = list.filter(issue => !issue.pull_request && String(issue.body || "").includes(ISSUE_MARK));
    if (mine.some(issue => issue.body.includes(liveSha))) return console.log("A issue de aprovação deste bundle já existe.");
    const body = [
        ISSUE_MARK,
        "O projeto InstagramUnfollowers publicou um bundle diferente do aprovado. Ele **não** foi publicado; o script segue com o bundle aprovado.",
        "",
        `- Novo SHA-256: \`${liveSha}\``,
        `- SHA-256 aprovado: \`${approvedSha}\``,
        "",
        "Para aprovar:",
        "",
        "1. Revise a mudança no projeto original.",
        "2. Rode `node scripts/sync-upstream.mjs --approve` em um branch. O comando baixa o bundle, confere os ajustes e a sintaxe e atualiza a pasta `upstream/`.",
        "3. Confira se o SHA-256 em `upstream/approved.json` é o desta issue, abra um PR e faça o merge.",
        "",
        "Para recusar, feche esta issue: ela só volta quando houver outro bundle."
    ].join("\n");
    const open = mine.find(issue => issue.state === "open");
    if (open) await github(`${api}/${open.number}`, token, "PATCH", { title: ISSUE_TITLE, body });
    else await github(api, token, "POST", { title: ISSUE_TITLE, body });
    console.log(open ? `Issue #${open.number} atualizada com o bundle novo.` : "Issue de aprovação criada.");
};

// ---------- Comandos ----------
const build = () => {
    const { sha, copy } = readApproved();
    const repoScript = readRepoScript();
    const script = prepareScript(repoScript, prepareContent(pickApproved(sha, copy, "")), nextVersion(versionOf(repoScript.script)));
    writeDist(script);
    console.log(`Gerado ${DIST_FILE}, versão ${versionOf(script)}. Nada foi publicado.`);
};

const approve = async () => {
    const live = await fetchUpstream(process.env.GITHUB_TOKEN || "");
    prepareScript(readRepoScript(), prepareContent(live), "0");
    fs.mkdirSync(path.dirname(APPROVED_FILE), { recursive: true });
    fs.writeFileSync(APPROVED_COPY, `${live}\n`);
    fs.writeFileSync(APPROVED_FILE, JSON.stringify({ sha256: sha256(live), approved_at: new Date().toISOString().slice(0, 10) }, null, 2) + "\n");
    console.log(`Bundle ${sha256(live)} gravado em upstream/. Revise e abra um PR.`);
};

const sync = async () => {
    const gistToken = process.env.GIST_TOKEN;
    const repoToken = process.env.GITHUB_TOKEN || "";
    if (!gistToken) throw new Error("Configure o Secret GIST_TOKEN com um token GitHub que tenha escopo gist.");
    const repo = process.env.GITHUB_REPOSITORY || "RudaGabriel/instagram-unfollowers-rgtools";
    const status = fs.existsSync(STATUS_FILE) ? JSON.parse(fs.readFileSync(STATUS_FILE, "utf8")) : {};
    const approved = readApproved();
    const repoScript = readRepoScript();

    const [gistScript, live] = await Promise.all([
        getText(`${GIST_RAW}?cache=${Date.now()}`),
        fetchUpstream(repoToken || gistToken).catch(error => {
            avisar(`Não consegui conferir o projeto original: ${error.message} O bundle aprovado continua em uso.`);
            return "";
        })
    ]);
    const liveSha = live ? sha256(live) : "";
    if (live && liveSha !== approved.sha) {
        avisar(`O projeto original publicou um bundle que não está aprovado (${liveSha}). Ele não será publicado.`);
        await reportPending(process.env.GITHUB_REPOSITORY, repoToken, liveSha, approved.sha).catch(error => avisar(`Não consegui registrar a issue de aprovação: ${error.message}`));
    }

    // Tudo é montado e conferido antes de qualquer gravação no Gist ou no release.
    const content = prepareContent(pickApproved(approved.sha, approved.copy, live));
    const contentHash = hash(content);
    const action = decide({ repoScript: repoScript.script, content, gistScript, status });

    if (action === "nada") {
        if (status.upstream_hash !== contentHash || !status.status) {
            writeStatus({ ...status, status: status.install_url ? "success" : "up-to-date", upstream_hash: contentHash, checked_at: new Date().toISOString() });
        }
        console.log(`Nada a publicar. Bundle aprovado ${approved.sha}.`);
        return;
    }

    let script = gistScript;
    if (action === "publicar") {
        const floor = compareVersion(versionOf(gistScript), status.version || "0") > 0 ? versionOf(gistScript) : status.version;
        script = prepareScript(repoScript, content, nextVersion(versionOf(repoScript.script), floor));
        await github(`https://api.github.com/gists/${GIST_ID}`, gistToken, "PATCH", { files: { [GIST_FILE]: { content: script } } });
    } else {
        checkSyntax(script, "userscript do Gist");
        console.log("O Gist está à frente do status: o release anterior não terminou e será refeito.");
    }

    const version = versionOf(script);
    if (!/^[0-9]+(\.[0-9]+)*$/.test(version)) throw new Error(`Versão inválida para release: ${version}`);
    const now = new Date().toISOString();
    // O fluxo só grava este status no repositório depois do release; sem ele, a próxima execução repete o release.
    writeStatus({
        status: "success",
        version,
        upstream_hash: contentHash,
        bundle_sha256: approved.sha,
        install_url: `https://github.com/${repo}/releases/download/latest/instagram-unfollowers.user.js`,
        permanent_raw_url: GIST_RAW,
        published_at: now,
        checked_at: now
    });
    writeDist(script);
    setOutput("published", "true");
    setOutput("version", version);
    setOutput("file", DIST_FILE);
    console.log(`${action === "publicar" ? "Publicado no Gist o" : "Refazendo o release do"} userscript ${version}. Status: https://raw.githubusercontent.com/${repo}/main/${STATUS_FILE}`);
};

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
    const command = { "": sync, "--build": build, "--approve": approve }[process.argv[2] || ""];
    if (!command) throw new Error(`Opção desconhecida: ${process.argv[2]}`);
    await command();
}

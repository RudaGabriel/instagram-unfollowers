import fs from "node:fs";

const GIST_ID = "50499db214cfdf871696c0b410c73e2c";
const GIST_FILE = "instagram-dfyb.user.js";
const GIST_RAW = `https://gist.githubusercontent.com/RudaGabriel/${GIST_ID}/raw/${GIST_FILE}`;
// Projeto InstagramUnfollowers, referenciado pelo ID numérico do repositório no GitHub.
const UPSTREAM_REPO_ID = 291759250;
const STATUS_FILE = "status/latest.json";
const TOKEN = process.env.GIST_TOKEN;
const MODE = process.env.MODE === "repo" ? "repo" : "gist";
const API_TOKEN = TOKEN || process.env.GITHUB_TOKEN || "";
const DIST_FILE = "dist/instagram-unfollowers.user.js";
const setOutput = (key, value) => {
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`);
};
const writeDist = (script, version) => {
    if (!/^[0-9]+(\.[0-9]+)*$/.test(version)) throw new Error(`Versão inválida para release: ${version}`);
    fs.mkdirSync("dist", { recursive: true });
    fs.writeFileSync(DIST_FILE, script);
    setOutput("published", "true");
    setOutput("version", version);
    setOutput("file", DIST_FILE);
};

if (MODE === "gist" && !TOKEN) throw new Error("Configure o Secret GIST_TOKEN com um token GitHub que tenha escopo gist.");

const github = async (url, method = "GET", body) => {
    const response = await fetch(url, {
        method,
        headers: {
            Accept: "application/vnd.github+json",
            Authorization: `Bearer ${TOKEN}`,
            "X-GitHub-Api-Version": "2022-11-28",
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

const resolveUpstreamPage = async () => {
    const response = await fetch(`https://api.github.com/repositories/${UPSTREAM_REPO_ID}`, {
        headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...(API_TOKEN ? { Authorization: `Bearer ${API_TOKEN}` } : {}) }
    });
    if (!response.ok) throw new Error(`Não consegui localizar o repositório do projeto (HTTP ${response.status}).`);
    const data = await response.json();
    const owner = String(data?.owner?.login || "");
    const name = String(data?.name || "");
    if (!/^[A-Za-z0-9-]{1,39}$/.test(owner) || !/^[A-Za-z0-9._-]{1,100}$/.test(name)) throw new Error("Dados do repositório do projeto inválidos.");
    if (data.has_pages === false) throw new Error("O projeto não publica mais a página com o bundle.");
    return `https://${owner.toLowerCase()}.github.io/${name}/`;
};

const hash = value => {
    let h = 2166136261;
    for (let i = 0; i < value.length; i++) {
        h ^= value.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
};

const extractUpstream = html => {
    const startToken = 'const instagramScript = "';
    const endToken = '\";//__END_OF_SCRIPT__';
    const start = html.indexOf(startToken);
    const end = html.lastIndexOf(endToken);
    if (start < 0 || end < start + startToken.length) throw new Error("Não encontrei os marcadores do bundle original na página upstream.");
    return String(JSON.parse('"' + html.slice(start + startToken.length, end) + '"')).trim();
};

const versionOf = script => {
    const match = script.match(/^\/\/ @version\s+([^\r\n]+)/m);
    if (!match) throw new Error("Não encontrei @version no userscript principal.");
    return match[1].trim();
};

const compareVersion = (left, right) => {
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

const replaceBundle = (script, bundle) => {
    const block = /function GETFL\s*\(\s*\)\s*\{[\s\S]*?\n\};(?=\s*\nlet Working)/;
    if (!block.test(script)) throw new Error("Não consegui identificar o bloco GETFL() no userscript principal.");
    const updated = script.replace(block, () => `function GETFL() {\n${bundle}\n};`);
    if (updated === script || !updated.includes(bundle)) throw new Error("A substituição do bundle não foi validada.");
    const currentVersion = versionOf(script);
    const timestampVersion = `8.${Date.now()}`;
    const nextVersion = compareVersion(timestampVersion, currentVersion) > 0 ? timestampVersion : bumpVersion(currentVersion);
    return updated.replace(/^\/\/ @version\s+[^\r\n]+/m, `// @version      ${nextVersion}`);
};

if (MODE === "repo") {
    // Monta o userscript do repositório com o bundle atual do projeto, para o release.
    const files = fs.readdirSync(".").filter(name => /\.user\.js$/i.test(name)).sort();
    if (files.length !== 1) throw new Error(`Esperava 1 userscript na raiz do repositório, achei ${files.length}.`);
    const base = fs.readFileSync(files[0], "utf8");
    if (!base.startsWith("// ==UserScript==")) throw new Error(`${files[0]} não parece um userscript.`);
    const page = await resolveUpstreamPage();
    const bundle = extractUpstream(await getText(`${page}?cache=${Date.now()}`));
    const block = /function GETFL\s*\(\s*\)\s*\{[\s\S]*?\n\};(?=\s*\nlet Working)/;
    if (!block.test(base)) throw new Error("Não consegui identificar o bloco GETFL() no userscript do repositório.");
    const built = base.replace(block, () => `function GETFL() {\n${bundle}\n};`);
    if (built === base || !built.includes(bundle)) throw new Error("A substituição do bundle não foi validada.");
    const version = versionOf(built);
    writeDist(built, version);
    console.log(`Userscript ${version} montado a partir de ${files[0]} para release.`);
    process.exit(0);
}

const status = fs.existsSync(STATUS_FILE) ? JSON.parse(fs.readFileSync(STATUS_FILE, "utf8")) : {};
let statusChanged = false;
if (status.temp_gist_id && status.created_at && Date.now() - Date.parse(status.created_at) > 24 * 60 * 60 * 1000) {
    const deleted = await fetch(`https://api.github.com/gists/${status.temp_gist_id}`, {
        method: "DELETE",
        headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${TOKEN}`, "X-GitHub-Api-Version": "2022-11-28" }
    });
    if (!deleted.ok && deleted.status !== 404) throw new Error(`Não consegui limpar o Gist temporário antigo: HTTP ${deleted.status}`);
    status.temp_gist_id = null;
    status.temporary_raw_url = null;
    status.created_at = null;
    statusChanged = true;
}

const [currentScript, upstreamHTML] = await Promise.all([
    getText(`${GIST_RAW}?cache=${Date.now()}`),
    resolveUpstreamPage().then(page => getText(`${page}?cache=${Date.now()}`))
]);

const upstreamBundle = extractUpstream(upstreamHTML);
const currentBlock = currentScript.match(/function GETFL\s*\(\s*\)\s*\{\s*([\s\S]*?)\n\};(?=\s*\nlet Working)/);
if (!currentBlock) throw new Error("Não consegui extrair o GETFL() atualmente publicado.");

const upstreamHash = hash(upstreamBundle);
const currentHash = hash(currentBlock[1].trim());

if (upstreamHash === currentHash) {
    if (statusChanged || status.upstream_hash !== upstreamHash || !status.status) {
        status.status = status.temporary_raw_url ? "success" : "up-to-date";
        status.checked_at = new Date().toISOString();
        status.upstream_hash = upstreamHash;
        fs.mkdirSync("status", { recursive: true });
        fs.writeFileSync(STATUS_FILE, JSON.stringify(status, null, 2) + "\n");
    }
    console.log(`Sem atualização upstream. Bundle ${upstreamHash}.`);
} else {
    if (compareVersion(versionOf(currentScript), "8.4") < 0) throw new Error("O Gist principal precisa ser atualizado manualmente para o userscript v8.4 antes de habilitar o fluxo automático.");
    const updatedScript = replaceBundle(currentScript, upstreamBundle);
    const version = versionOf(updatedScript);

    await github(`https://api.github.com/gists/${GIST_ID}`, "PATCH", {
        files: { [GIST_FILE]: { content: updatedScript } }
    });

    const temporary = await github("https://api.github.com/gists", "POST", {
        description: `Instagram Unfollowers ${version} - instalação temporária (expira pelo limpador em 24h)`,
        public: false,
        files: { [GIST_FILE]: { content: updatedScript } }
    });
    const raw = temporary.files?.[GIST_FILE]?.raw_url;
    if (!temporary.id || !raw) throw new Error("O GitHub não retornou os dados do Gist temporário.");
    if (status.temp_gist_id && status.temp_gist_id !== temporary.id) {
        const old = await fetch(`https://api.github.com/gists/${status.temp_gist_id}`, {
            method: "DELETE",
            headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${TOKEN}`, "X-GitHub-Api-Version": "2022-11-28" }
        });
        if (!old.ok && old.status !== 404) console.warn(`Não foi possível remover o Gist temporário anterior: HTTP ${old.status}`);
    }

    const repo = process.env.GITHUB_REPOSITORY || "RudaGabriel/instagram-unfollowers";
    const statusUrl = `https://raw.githubusercontent.com/${repo}/main/${STATUS_FILE}`;
    const newStatus = {
        status: "success",
        version,
        upstream_hash: upstreamHash,
        temporary_raw_url: raw,
        permanent_raw_url: GIST_RAW,
        temp_gist_id: temporary.id,
        created_at: new Date().toISOString(),
        checked_at: new Date().toISOString()
    };
    fs.mkdirSync("status", { recursive: true });
    fs.writeFileSync(STATUS_FILE, JSON.stringify(newStatus, null, 2) + "\n");
    writeDist(updatedScript, version);
    console.log(`Publicado userscript ${version}. Status: ${statusUrl}`);
}

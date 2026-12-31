// Cópia temporária do repositório para rodar scripts/sync-upstream.mjs de ponta a ponta, sem rede e sem tocar no original.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { sha256 } from "../../scripts/upstream-patches.mjs";

export const RAIZ = fileURLToPath(new URL("../../", import.meta.url));
const REDE_FALSA = new URL("./rede-falsa.mjs", import.meta.url).href;
export const semCR = texto => texto.replace(/\r\n/g, "\n");
const lerRaiz = nome => semCR(fs.readFileSync(path.join(RAIZ, nome), "utf8"));

export const nomeDoScript = fs.readdirSync(RAIZ).find(nome => nome.endsWith(".user.js"));
export const SCRIPT_BASE = lerRaiz(nomeDoScript);
export const BUNDLE = lerRaiz("upstream/approved-bundle.js").trim();
export const STATUS_INICIAL = { status: "success", version: "8.1" };

export const criarRepo = () => {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "rg-teste-")));
    for (const item of ["scripts", "upstream", "THIRD_PARTY_NOTICES", nomeDoScript]) fs.cpSync(path.join(RAIZ, item), path.join(dir, item), { recursive: true });
    const caminho = nome => path.join(dir, nome);
    const cenarioArquivo = caminho("cenario.json");

    const repo = {
        dir,
        ler: nome => fs.readFileSync(caminho(nome), "utf8"),
        existe: nome => fs.existsSync(caminho(nome)),
        gravar: (nome, texto) => { fs.mkdirSync(path.dirname(caminho(nome)), { recursive: true }); fs.writeFileSync(caminho(nome), texto); },
        remover: nome => fs.rmSync(caminho(nome), { recursive: true, force: true }),
        apagar: () => fs.rmSync(dir, { recursive: true, force: true }),
        status: () => JSON.parse(repo.ler("status/latest.json")),
        // Troca a cópia aprovada, com o SHA-256 correspondente.
        aprovar(bundle) {
            repo.gravar("upstream/approved-bundle.js", `${bundle}\n`);
            repo.gravar("upstream/approved.json", JSON.stringify({ sha256: sha256(bundle) }));
        },
        cenario: () => JSON.parse(fs.readFileSync(cenarioArquivo, "utf8")),
        mudarCenario: parte => fs.writeFileSync(cenarioArquivo, JSON.stringify({ ...repo.cenario(), ...parte })),
        rodar(comando = "") {
            const env = Object.fromEntries(Object.entries(process.env).filter(([chave]) => !/^(GITHUB_|GIST_|NODE_OPTIONS$|NODE_TEST)/i.test(chave)));
            const saidas = caminho("saidas.txt");
            fs.writeFileSync(saidas, "");
            const antes = repo.cenario().pedidos.length;
            const execucao = spawnSync(process.execPath, ["--import", REDE_FALSA, "scripts/sync-upstream.mjs", ...(comando ? [comando] : [])], {
                cwd: dir,
                encoding: "utf8",
                timeout: 30000,
                env: { ...env, RG_CENARIO: cenarioArquivo, GIST_TOKEN: "falso", GITHUB_TOKEN: "falso", GITHUB_REPOSITORY: "dono/repo", GITHUB_OUTPUT: saidas }
            });
            const pedidos = repo.cenario().pedidos.slice(antes);
            return {
                codigo: execucao.status,
                texto: execucao.stdout + execucao.stderr,
                saidas: Object.fromEntries(fs.readFileSync(saidas, "utf8").split("\n").filter(Boolean).map(linha => linha.split("="))),
                pedidos,
                gravacoes: pedidos.filter(pedido => !pedido.startsWith("GET "))
            };
        }
    };
    fs.writeFileSync(cenarioArquivo, JSON.stringify({ bundle: BUNDLE, gist: SCRIPT_BASE, issues: [], pedidos: [] }));
    repo.gravar("status/latest.json", JSON.stringify(STATUS_INICIAL));
    return repo;
};

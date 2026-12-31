// Carregado com --import antes de scripts/sync-upstream.mjs: troca o fetch por respostas lidas de um cenário em disco.
// O que for gravado (Gist e issues) volta para o cenário, para a execução seguinte enxergar. Nada sai para a rede.
import fs from "node:fs";

const arquivo = process.env.RG_CENARIO;
const ler = () => JSON.parse(fs.readFileSync(arquivo, "utf8"));
const gravar = cenario => fs.writeFileSync(arquivo, JSON.stringify(cenario));
const json = (corpo, status = 200) => new Response(JSON.stringify(corpo), { status });

globalThis.fetch = async (endereco, opcoes = {}) => {
    const url = new URL(endereco);
    const metodo = opcoes.method || "GET";
    const corpo = opcoes.body ? JSON.parse(opcoes.body) : undefined;
    const cenario = ler();
    cenario.pedidos.push(`${metodo} ${url.host}${url.pathname}`);
    gravar(cenario);

    if (url.host === "api.github.com" && url.pathname === "/repositories/291759250") return json({ owner: { login: "Dono" }, name: "InstagramUnfollowers" });
    if (url.host === "dono.github.io") {
        if (cenario.paginaStatus) return new Response("erro", { status: cenario.paginaStatus });
        const script = JSON.stringify(cenario.bundle).slice(1, -1);
        return new Response(cenario.pagina ?? `<script>const instagramScript = "${script}";//__END_OF_SCRIPT__\n</script>`);
    }
    if (url.host === "gist.githubusercontent.com") return new Response(cenario.gist);
    if (url.host === "api.github.com" && url.pathname.startsWith("/gists/") && metodo === "PATCH") {
        if (cenario.gistFalha) return json({ message: "falha simulada" }, 500);
        cenario.gist = Object.values(corpo.files)[0].content;
        gravar(cenario);
        return json({});
    }
    const issues = url.pathname.match(/^\/repos\/dono\/repo\/issues(?:\/(\d+))?$/);
    if (url.host === "api.github.com" && issues) {
        if (metodo === "GET") return json(cenario.issues);
        if (metodo === "POST") cenario.issues.push({ number: cenario.issues.length + 1, state: "open", ...corpo });
        if (metodo === "PATCH") Object.assign(cenario.issues.find(issue => issue.number === Number(issues[1])), corpo);
        gravar(cenario);
        return json({});
    }
    throw new Error(`Rede não simulada no teste: ${metodo} ${url.href}`);
};

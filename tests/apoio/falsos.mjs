// Relógio, armazenamento e rede falsos. Nada aqui usa a hora real nem a rede.
export const AGORA = Date.parse("2030-01-15T12:00:00Z");

// Deixa as promessas pendentes terminarem.
export const drenar = async (voltas = 3) => {
    for (let i = 0; i < voltas; i++) await new Promise(pronto => setImmediate(pronto));
};

export const criarRelogio = (inicio = AGORA) => {
    let agora = inicio;
    let proximo = 0;
    const timers = new Map();
    const relogio = {
        now: () => agora,
        passar: ms => { agora += ms; },
        setTimeout: (fn, ms = 0) => { timers.set(++proximo, { em: agora + ms, ms, fn }); return proximo; },
        clearTimeout: id => { timers.delete(id); },
        esperas: () => [...timers.values()].map(timer => timer.ms),
        // Dispara o timer mais próximo. Devolve false se não houver nenhum.
        async proximoTimer() {
            await drenar();
            const [id, timer] = [...timers].sort((a, b) => a[1].em - b[1].em)[0] || [];
            if (!timer) return false;
            timers.delete(id);
            agora = Math.max(agora, timer.em);
            timer.fn();
            await drenar();
            return true;
        },
        // Dispara os timers, em ordem, até a condição valer.
        async ate(condicao, limite = 2000) {
            await drenar();
            for (let i = 0; !condicao(); i++) {
                if (i >= limite || !await relogio.proximoTimer()) throw new Error("A condição esperada não aconteceu.");
            }
        }
    };
    return relogio;
};

// localStorage em memória. "falha(chave, valor)" verdadeiro simula armazenamento cheio; "ignora" simula gravação sem efeito.
export const criarArmazenamento = (inicial = {}) => {
    const dados = new Map(Object.entries(inicial));
    const armazenamento = {
        dados,
        falha: () => false,
        ignora: () => false,
        getItem: chave => dados.has(chave) ? dados.get(chave) : null,
        setItem: (chave, valor) => {
            if (armazenamento.falha(chave, String(valor))) throw new Error("QuotaExceededError");
            if (!armazenamento.ignora(chave, String(valor))) dados.set(chave, String(valor));
        },
        removeItem: chave => { dados.delete(chave); }
    };
    return armazenamento;
};

export const resposta = ({ status = 200, body = { status: "ok" }, url = "", headers = {} } = {}, pedido = "") => {
    const texto = typeof body === "string" ? body : JSON.stringify(body);
    return {
        status,
        ok: status >= 200 && status < 300,
        url: url || pedido,
        redirected: Boolean(url),
        headers: { get: nome => headers[nome.toLowerCase()] ?? null },
        text: async () => texto,
        json: async () => JSON.parse(texto)
    };
};

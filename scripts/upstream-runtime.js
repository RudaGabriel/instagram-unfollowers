// Código de apoio injetado na GETFL(), antes do bundle do projeto InstagramUnfollowers.
// Os ajustes de scripts/upstream-patches.mjs fazem o bundle chamar as funções deste objeto.
const rgApp = (() => {
    "use strict";
    const DIA = 864e5;
    const LIMITE_PADRAO = 200;
    // Limite de unfollows em 24 horas. Para mudar, grave um inteiro de 1 a 1000 nesta chave do localStorage.
    const CHAVE_LIMITE = "rg_unfollow_day_limit";
    // Horários dos unfollows enviados nas últimas 24 horas, por conta logada.
    const CHAVE_ENVIOS = "rg_unfollow_log";
    const CHAVE_BLOQUEIO = "iu_blocked_until";
    // Marca de varredura completa, por conta logada: prende a lista salva à hora e ao conteúdo dela.
    const CHAVE_COMPLETA = "rg_scan_complete";
    const TRAVA = "rg-unfollow-lote";

    const TEXTOS = {
        pt: {
            confirmar: "Deixar de seguir %s conta(s)?\n\nLimite de %s em 24 horas. Restam %s agora.",
            confirmarParcial: "\nO lote para quando o limite acabar.",
            protegidas: "\n%s conta(s) da whitelist ficam de fora.",
            semAlvo: "As contas marcadas estão na whitelist. Nenhuma será removida.",
            parar: "Parar",
            parando: "Parando...",
            parado: "Lote parado por você: %s de %s conta(s) processada(s).",
            limite: "Limite de %s unfollows em 24 horas atingido. O lote parou. Tente de novo em %s.",
            bloqueado: "⚠️ O Instagram bloqueou a ação ou pediu uma verificação. O lote parou para proteger sua conta. Novas ações ficam em espera por 24 horas.",
            espera: "O app está em espera depois de um bloqueio do Instagram. Tente de novo em %s.",
            sessao: "⚠️ O Instagram recusou a sua sessão. O lote parou. Recarregue a página, entre na conta de novo e tente outra vez.",
            gravacao: "⚠️ Não foi possível gravar o contador de unfollows (armazenamento do navegador cheio ou bloqueado). O lote parou para não passar do limite.",
            ocupado: "Já existe um lote de unfollow em andamento nesta ou em outra aba. Espere ele terminar ou pare-o.",
            erro: "⚠️ O lote parou por um erro inesperado. Veja o console do navegador.",
            whitelist: "⚠️ A whitelist não foi gravada (armazenamento do navegador cheio ou bloqueado). A mudança vale só até você recarregar a página.",
            semLista: "O Instagram respondeu sem a lista de contas. O unfollow foi bloqueado. Faça a varredura de novo mais tarde.",
            vaziaComMais: "O Instagram devolveu uma página vazia antes do fim da lista. O unfollow foi bloqueado. Faça a varredura de novo mais tarde.",
            listaCurta: "O Instagram devolveu %s de %s conta(s) da lista. O unfollow foi bloqueado. Faça a varredura de novo mais tarde.",
            semConfirmar: "O Instagram devolveu %s conta(s) da lista e não foi possível obter o total do perfil para conferir se ela está completa. O unfollow foi bloqueado. Faça a varredura de novo mais tarde.",
            cacheRecusado: "⚠️ A varredura salva neste navegador foi ignorada: ela é de uma versão antiga, ficou incompleta ou está corrompida. Faça a varredura de novo. Sua whitelist e suas configurações não mudaram.",
            aceitas: "\n\nContas que já aceitaram contam no limite de %s unfollows em 24 horas. Restam %s agora.",
            naoReciclado: "%s não foi reciclada: o pedido não está mais pendente ou não foi possível confirmar isso. Nada foi enviado."
        },
        en: {
            confirmar: "Unfollow %s account(s)?\n\nLimit of %s every 24 hours. %s left now.",
            confirmarParcial: "\nThe queue stops when the limit runs out.",
            protegidas: "\n%s whitelisted account(s) will be skipped.",
            semAlvo: "The selected accounts are whitelisted. None will be unfollowed.",
            parar: "Stop",
            parando: "Stopping...",
            parado: "Queue stopped by you: %s of %s account(s) processed.",
            limite: "Limit of %s unfollows every 24 hours reached. The queue stopped. Try again in %s.",
            bloqueado: "⚠️ Instagram blocked the action or asked for a checkpoint. The queue stopped to protect your account. New actions are on hold for 24 hours.",
            espera: "The app is on hold after an Instagram block. Try again in %s.",
            sessao: "⚠️ Instagram refused your session. The queue stopped. Reload the page, log in again, and retry.",
            gravacao: "⚠️ Could not save the unfollow counter (browser storage full or blocked). The queue stopped so it won't exceed the limit.",
            ocupado: "An unfollow queue is already running in this or another tab. Wait for it to finish or stop it.",
            erro: "⚠️ The queue stopped after an unexpected error. See the browser console.",
            whitelist: "⚠️ The whitelist was not saved (browser storage full or blocked). The change lasts only until you reload the page.",
            semLista: "Instagram answered without the account list. Unfollow is blocked. Scan again later.",
            vaziaComMais: "Instagram returned an empty page before the end of the list. Unfollow is blocked. Scan again later.",
            listaCurta: "Instagram returned %s of %s account(s) in the list. Unfollow is blocked. Scan again later.",
            semConfirmar: "Instagram returned %s account(s) in the list, and the profile total could not be read to check that it is complete. Unfollow is blocked. Scan again later.",
            cacheRecusado: "⚠️ The scan saved in this browser was ignored: it is from an old version, incomplete, or corrupted. Scan again. Your whitelist and settings have not changed.",
            aceitas: "\n\nAccounts that already accepted count toward the limit of %s unfollows every 24 hours. %s left now.",
            naoReciclado: "%s was not recycled: the request is no longer pending, or that could not be confirmed. Nothing was sent."
        },
        es: {
            confirmar: "¿Dejar de seguir %s cuenta(s)?\n\nLímite de %s cada 24 horas. Quedan %s ahora.",
            confirmarParcial: "\nLa cola se detiene cuando se agota el límite.",
            protegidas: "\nSe omitirán %s cuenta(s) de la lista blanca.",
            semAlvo: "Las cuentas seleccionadas están en la lista blanca. No se dejará de seguir a ninguna.",
            parar: "Detener",
            parando: "Deteniendo...",
            parado: "Detuviste la cola: %s de %s cuenta(s) procesada(s).",
            limite: "Alcanzaste el límite de %s unfollows cada 24 horas. La cola se detuvo. Inténtalo de nuevo en %s.",
            bloqueado: "⚠️ Instagram bloqueó la acción o pidió una verificación. La cola se detuvo para proteger tu cuenta. Las nuevas acciones quedan en espera 24 horas.",
            espera: "La app está en espera tras un bloqueo de Instagram. Inténtalo de nuevo en %s.",
            sessao: "⚠️ Instagram rechazó tu sesión. La cola se detuvo. Recarga la página, inicia sesión de nuevo y vuelve a intentarlo.",
            gravacao: "⚠️ No se pudo guardar el contador de unfollows (almacenamiento del navegador lleno o bloqueado). La cola se detuvo para no superar el límite.",
            ocupado: "Ya hay una cola de unfollow en curso en esta u otra pestaña. Espera a que termine o detenla.",
            erro: "⚠️ La cola se detuvo por un error inesperado. Revisa la consola del navegador.",
            whitelist: "⚠️ La lista blanca no se guardó (almacenamiento del navegador lleno o bloqueado). El cambio dura solo hasta que recargues la página.",
            semLista: "Instagram respondió sin la lista de cuentas. El unfollow está bloqueado. Escanea de nuevo más tarde.",
            vaziaComMais: "Instagram devolvió una página vacía antes del final de la lista. El unfollow está bloqueado. Escanea de nuevo más tarde.",
            listaCurta: "Instagram devolvió %s de %s cuenta(s) de la lista. El unfollow está bloqueado. Escanea de nuevo más tarde.",
            semConfirmar: "Instagram devolvió %s cuenta(s) de la lista y no se pudo obtener el total del perfil para comprobar si está completa. El unfollow está bloqueado. Escanea de nuevo más tarde.",
            cacheRecusado: "⚠️ Se ignoró el escaneo guardado en este navegador: es de una versión antigua, quedó incompleto o está dañado. Escanea de nuevo. Tu lista blanca y tus ajustes no cambiaron.",
            aceitas: "\n\nLas cuentas que ya aceptaron cuentan para el límite de %s unfollows cada 24 horas. Quedan %s ahora.",
            naoReciclado: "%s no se recicló: la solicitud ya no está pendiente o no se pudo confirmar. No se envió nada."
        }
    };
    // O app oferece inglês, espanhol e turco. Em navegador em português, o inglês dá lugar ao português; turco usa inglês.
    const emPortugues = /^pt(?:[-_]|$)/i.test(String((navigator.languages && navigator.languages[0]) || navigator.language || ""));
    const txt = (idioma, chave, ...valores) => {
        const lista = idioma === "es" ? TEXTOS.es : emPortugues && idioma !== "tr" ? TEXTOS.pt : TEXTOS.en;
        return valores.reduce((texto, valor) => texto.replace("%s", () => String(valor)), lista[chave]);
    };
    const duracao = ms => {
        const minutos = Math.max(1, Math.ceil(ms / 6e4));
        const horas = Math.floor(minutos / 60);
        return horas ? `${horas} h ${minutos % 60} min` : `${minutos} min`;
    };

    let mostrarToast = null;
    let idiomaAtual = { current: "en" };
    const ligar = (toast, idioma) => {
        mostrarToast = toast;
        idiomaAtual = idioma;
    };

    // ---------- Contrato com o script base: window.__RG_APP_STATE e o evento rg-app-state ----------
    let encerrada = false;
    const faseDe = estado => {
        if (estado.status === "scanning") {
            if (estado.isScanningActive) return "scanning";
            return estado.scanIncomplete || estado.percentage !== 100 ? "error" : "ready";
        }
        if (estado.status === "unfollowing") {
            if (estado.aborted) return estado.aborted === "parado" || estado.aborted === "limite" ? "stopped" : "error";
            return estado.rgFim ? "ready" : "unfollowing";
        }
        return "idle";
    };
    const emitir = phase => {
        if (encerrada) return;
        window.__RG_APP_STATE = { phase };
        window.dispatchEvent(new CustomEvent("rg-app-state", { detail: { phase } }));
    };
    // A tela de pedidos pendentes guarda a própria fila. Ela informa a fase aqui e deixa a função que a para.
    let pararPedidos = null;
    let limiteNosPedidos = false;
    const fase = estado => {
        pararPedidos = null;
        emitir(faseDe(estado));
    };
    const fasePedidos = ({ rodando, falhou, parado, parar }) => {
        if (rodando) pararPedidos = parar;
        // Antes da primeira operação, vale a fase idle emitida ao entrar na tela.
        if (pararPedidos) emitir(rodando || (falhou && !limiteNosPedidos ? "error" : parado ? "stopped" : "ready"));
    };

    // ---------- Whitelist ----------
    // Guarda em memória a whitelist que não coube no armazenamento, para a proteção valer nesta página.
    let whitelistMemoria = null;
    const whitelistGravada = () => { whitelistMemoria = null; };
    const whitelistNaoGravou = lista => {
        if (lista) whitelistMemoria = lista;
        const texto = txt(idiomaAtual.current, "whitelist");
        if (mostrarToast) mostrarToast({ show: true, text: texto });
        else alert(texto);
    };
    // Contas coladas na whitelist só têm o nome de usuário certo; por isso a comparação usa id e nome.
    const semProtegidas = (contas, whitelist) => {
        const ids = new Set(whitelist.map(conta => String(conta.id)));
        const nomes = new Set(whitelist.map(conta => String(conta.username || "").toLowerCase()));
        return contas.filter(conta => !ids.has(String(conta.id)) && !nomes.has(String(conta.username || "").toLowerCase()));
    };

    // ---------- Varredura ----------
    // O total do perfil inclui contas desativadas, que a lista omite; por isso a folga de 10%, ou de 2 contas em perfil pequeno.
    const FOLGA = 0.1;
    const FOLGA_MINIMA = 2;
    const ESPERAS_TOTAL = [2e3, 5e3];
    let motivoVarredura = null;
    // Contas diferentes já recebidas na lista atual: página repetida não aumenta a contagem.
    let recebidas = new Set();
    let ultimoPerfil = null;
    const comMotivo = (idioma, texto) => motivoVarredura ? `${texto} ${txt(idioma, ...motivoVarredura)}` : texto;
    const lerPerfil = async util => {
        try {
            const resposta = await fetch(`https://www.instagram.com/api/v1/users/${encodeURIComponent(util.getCookie("ds_user_id"))}/info/`, {
                credentials: "same-origin",
                headers: util.instagramApiHeaders()
            });
            return resposta.ok ? (await resposta.json())?.user : null;
        } catch {
            return null;
        }
    };
    // Tenta três vezes. Sem resposta, usa o total lido nesta mesma varredura, ao fim da lista de seguidores.
    const totalDoPerfil = async (tipo, util) => {
        const totalEm = perfil => {
            const total = perfil?.[tipo === "followers" ? "follower_count" : "following_count"];
            return Number.isInteger(total) && total >= 0 ? total : null;
        };
        for (let tentativa = 0; ; tentativa++) {
            const perfil = await lerPerfil(util);
            if (totalEm(perfil) !== null) {
                ultimoPerfil = perfil;
                return totalEm(perfil);
            }
            if (tentativa === ESPERAS_TOTAL.length) return totalEm(ultimoPerfil);
            await new Promise(pronto => setTimeout(pronto, ESPERAS_TOTAL[tentativa]));
        }
    };
    const listaCurta = (quantas, total) => quantas ? total - quantas > Math.max(total * FOLGA, FOLGA_MINIMA) : total > 0;
    // Confere uma página de /followers/ ou /following/. Página suspeita vira falha, e a varredura fica incompleta.
    const conferirPagina = async (tipo, resultado, cursor, util) => {
        if (cursor === undefined) {
            recebidas = new Set();
            motivoVarredura = null;
            if (tipo === "followers") ultimoPerfil = null;
        }
        if (!resultado.ok) return resultado;
        const falha = (...motivo) => {
            motivoVarredura = motivo;
            console.error(`[RG Tools] varredura de ${tipo} incompleta: ${motivo.join(" ")}`);
            return { ok: false };
        };
        const pagina = resultado.page || {};
        if (!Array.isArray(pagina.users)) return falha("semLista");
        for (const conta of pagina.users) recebidas.add(String(conta.pk ?? conta.pk_id ?? conta.id ?? conta.username));
        // A mesma regra do app: sem cursor, com has_more falso ou sem contas, a lista termina aqui.
        const continua = Boolean(pagina.next_max_id) && pagina.has_more !== false;
        if (pagina.users.length && continua) return resultado;
        if (!pagina.users.length && (continua || pagina.has_more === true)) return falha("vaziaComMais");
        const total = await totalDoPerfil(tipo, util);
        // Sem o total, não há como saber se faltou gente: um mútuo ausente viraria "não seguidor". O unfollow fica bloqueado.
        if (total === null) return falha("semConfirmar", recebidas.size);
        return listaCurta(recebidas.size, total) ? falha("listaCurta", recebidas.size, total) : resultado;
    };

    // ---------- Última varredura salva ----------
    let cacheRecusado = false;
    const marcaDe = (texto, hora) => {
        let h = 2166136261;
        for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 16777619);
        return `1:${hora}:${texto.length}:${(h >>> 0).toString(16)}`;
    };
    // Só é chamada depois de uma varredura completa. A marca vai por último: gravação pela metade fica sem marca válida.
    const salvarVarredura = (chaveLista, chaveHora, lista, conta) => {
        const texto = JSON.stringify(lista);
        const hora = String(Date.now());
        localStorage.setItem(chaveLista, texto);
        localStorage.setItem(chaveHora, hora);
        localStorage.setItem(CHAVE_COMPLETA + conta, marcaDe(texto, hora));
        cacheRecusado = false;
    };
    // Recusa a lista sem a marca, que pode ter mútuos como não seguidores. Nada é apagado.
    const varreduraValida = (texto, hora, conta) => {
        cacheRecusado = false;
        if (!texto || texto === "[]") return false;
        cacheRecusado = !hora || localStorage.getItem(CHAVE_COMPLETA + conta) !== marcaDe(texto, hora);
        return !cacheRecusado;
    };

    // ---------- Limite de 24 horas ----------
    const limite = () => {
        try {
            const valor = Number(localStorage.getItem(CHAVE_LIMITE));
            return Number.isInteger(valor) && valor >= 1 && valor <= 1000 ? valor : LIMITE_PADRAO;
        } catch {
            return LIMITE_PADRAO;
        }
    };
    const chaveEnvios = () => `${CHAVE_ENVIOS}-${(/(?:^|; )ds_user_id=([^;]*)/.exec(document.cookie) || [])[1] || ""}`;
    const lerEnvios = () => {
        let lista = [];
        try { lista = JSON.parse(localStorage.getItem(chaveEnvios()) || "[]"); } catch {}
        const agora = Date.now();
        return (Array.isArray(lista) ? lista : []).filter(hora => Number.isFinite(hora) && Math.abs(agora - hora) < DIA).sort((a, b) => a - b);
    };
    const gravar = (chave, valor) => {
        try {
            localStorage.setItem(chave, valor);
            return localStorage.getItem(chave) === valor;
        } catch {
            return false;
        }
    };
    // Conta o envio antes de fazê-lo: se a gravação falhar, nada é enviado.
    const registrarEnvio = () => {
        const envios = lerEnvios();
        if (envios.length >= limite()) return { ok: false, motivo: "limite", espera: envios[envios.length - limite()] + DIA - Date.now() };
        return gravar(chaveEnvios(), JSON.stringify([...envios, Date.now()])) ? { ok: true } : { ok: false, motivo: "gravacao" };
    };
    // Deixa o espaço do bloqueio reservado (13 dígitos), para ele caber mesmo com o armazenamento cheio.
    const reservarBloqueio = () => {
        try {
            const atual = localStorage.getItem(CHAVE_BLOQUEIO);
            return (atual && atual.length >= 13) || gravar(CHAVE_BLOQUEIO, "0".repeat(13));
        } catch {
            return false;
        }
    };

    // ---------- Lote de unfollow ----------
    // Classifica a resposta do unfollow que exige parar tudo.
    const recusa = (resposta, mensagem, corpo) => {
        const texto = `${mensagem} ${resposta.status === 403 ? String(corpo).slice(0, 2000) : ""}`;
        if (/\/(?:challenge|checkpoint)\b/.test(resposta.url)) return "blocked";
        if (resposta.status === 401 || /login_required|csrf/i.test(texto) || /\/accounts\/login\b/.test(resposta.url)) return "session";
        return resposta.status === 403 ? "blocked" : "";
    };
    // O mesmo para os envios da tela de pedidos pendentes, com os códigos que ela usa.
    const recusaPedido = (resposta, corpo, codigo) => {
        if (codigo === "RATE_LIMIT" || corpo?.require_login === true) return codigo;
        const tipo = recusa(resposta, String(corpo?.message || ""), JSON.stringify(corpo));
        return tipo === "blocked" ? "RATE_LIMIT" : tipo === "session" ? "AUTH" : codigo;
    };
    const confirmar = (estado, idioma, dados) => {
        const espera = dados.getBlockedUntil() - Date.now();
        if (espera > 0) return alert(txt(idioma, "espera", duracao(espera))), false;
        const alvo = semProtegidas(estado.selectedResults, [...dados.loadWhitelist(), ...estado.whitelistedResults]);
        if (!alvo.length) return alert(txt(idioma, "semAlvo")), false;
        const envios = lerEnvios();
        const restam = Math.max(0, limite() - envios.length);
        if (!restam) return alert(txt(idioma, "limite", limite(), duracao(envios[envios.length - limite()] + DIA - Date.now()))), false;
        const fora = estado.selectedResults.length - alvo.length;
        return confirm(txt(idioma, "confirmar", alvo.length, limite(), restam)
            + (fora ? txt(idioma, "protegidas", fora) : "")
            + (alvo.length > restam ? txt(idioma, "confirmarParcial") : ""));
    };

    let loteAtual = null;
    const criarLote = ({ estado, set, toast, tempos, idioma, util, dados, textos }) => {
        const lote = { parado: false, saiu: false, acordar: null };
        const t = (...args) => txt(idioma.current, ...args);
        const mudar = parte => {
            if (!lote.saiu) set(atual => atual.status === "unfollowing" ? { ...atual, ...(typeof parte === "function" ? parte(atual) : parte) } : atual);
        };
        const avisar = texto => { if (!lote.saiu) toast(texto ? { show: true, text: texto } : { show: false }); };
        const encerrar = (motivo, texto) => {
            mudar({ aborted: motivo, rgTexto: texto });
            avisar(texto);
        };
        const dormir = ms => new Promise(pronto => {
            if (lote.parado) return pronto();
            const fim = () => {
                clearTimeout(timer);
                lote.acordar = null;
                pronto();
            };
            const timer = setTimeout(fim, ms);
            lote.acordar = fim;
        });
        const esperar = async enviados => {
            const base = tempos.current.timeBetweenUnfollows;
            await dormir(base + Math.floor(Math.random() * 0.2 * base));
            if (enviados % 5 || lote.parado) return;
            const pausa = tempos.current.timeToWaitAfterFiveUnfollows;
            avisar(textos.t(idioma.current, "sleepingSafety", `${Math.round(pausa / 6e4)}m`));
            await dormir(pausa);
            avisar("");
        };
        const livre = conta => semProtegidas([conta], [...dados.loadWhitelist(), ...estado.whitelistedResults]).length > 0;
        const pular = conta => mudar(atual => ({ selectedResults: atual.selectedResults.filter(outra => outra.id !== conta.id) }));
        const emEspera = () => {
            const espera = dados.getBlockedUntil() - Date.now();
            if (espera > 0) encerrar("espera", t("espera", duracao(espera)));
            return espera > 0;
        };
        const rodar = async () => {
            if (emEspera()) return;
            const csrf = util.getCookie("csrftoken");
            if (csrf === null) return encerrar("sessionMissing", textos.t(idioma.current, "sessionTokenMissing"));
            if (!reservarBloqueio()) return encerrar("gravacao", t("gravacao"));
            const fila = estado.selectedResults.filter(livre);
            mudar({ selectedResults: fila });
            let enviados = 0;
            const pararSePedido = () => {
                if (lote.parado) encerrar("parado", t("parado", enviados, fila.length));
                return lote.parado;
            };
            for (const conta of fila) {
                if (pararSePedido()) return;
                if (!livre(conta)) { pular(conta); continue; }
                if (enviados) {
                    await esperar(enviados);
                    if (pararSePedido()) return;
                    // A whitelist pode ter mudado durante a espera, nesta ou em outra aba.
                    if (!livre(conta)) { pular(conta); continue; }
                    if (emEspera()) return;
                }
                const registro = registrarEnvio();
                if (!registro.ok) return encerrar(registro.motivo, registro.motivo === "limite" ? t("limite", limite(), duracao(registro.espera)) : t("gravacao"));
                enviados++;
                let resposta;
                try {
                    resposta = await util.unfollowUser(conta, csrf);
                } catch (erro) {
                    resposta = { outcome: "failed", detail: String(erro) };
                }
                const ok = resposta.outcome === "unfollowed";
                if (!ok) console.warn(`Unfollow for ${conta.username} not confirmed: ${resposta.detail}`);
                mudar(atual => ({
                    unfollowLog: [...atual.unfollowLog, { user: conta, unfollowedSuccessfully: ok }],
                    percentage: Math.min(99, Math.round((atual.unfollowLog.length + 1) / Math.max(1, atual.selectedResults.length) * 100))
                }));
                if (resposta.outcome === "blocked") {
                    dados.setBlockedUntil(Date.now() + DIA);
                    return encerrar("blocked", t("bloqueado"));
                }
                if (resposta.outcome === "session") return encerrar("sessao", t("sessao"));
            }
            mudar({ percentage: 100, rgFim: true });
        };
        // Uma trava do navegador garante um só lote por vez, inclusive entre abas.
        lote.iniciar = async () => {
            try {
                if (!navigator.locks?.request) await rodar();
                else await navigator.locks.request(TRAVA, { ifAvailable: true }, trava => trava ? rodar() : encerrar("ocupado", t("ocupado")));
            } catch (erro) {
                console.error("[RG Tools] o lote de unfollow parou:", erro);
                encerrar("erro", t("erro"));
            }
        };
        lote.parar = () => {
            lote.parado = true;
            mudar({ rgParando: true });
            lote.acordar?.();
        };
        return lote;
    };
    const parar = () => loteAtual?.parar();
    // Inicia o lote e devolve a limpeza que o para quando a tela de unfollow é deixada.
    const iniciarLote = contexto => {
        parar();
        const lote = loteAtual = criarLote(contexto);
        lote.iniciar();
        return () => {
            lote.saiu = true;
            lote.parar();
        };
    };

    // ---------- Tela de pedidos pendentes ----------
    const avisoAceitas = idioma => txt(idioma, "aceitas", limite(), Math.max(0, limite() - lerEnvios().length));
    // A fila de pedidos usa a mesma trava do lote de unfollow. Ela vale desde o clique até o fim da fila.
    const comTrava = async (idioma, avisar, rodar) => {
        const comecar = () => {
            limiteNosPedidos = false;
            return rodar();
        };
        try {
            if (!navigator.locks?.request) await comecar();
            else await navigator.locks.request(TRAVA, { ifAvailable: true }, trava => trava ? comecar() : avisar(txt(idioma, "ocupado"), "error"));
        } catch (erro) {
            console.error("[RG Tools] a fila de pedidos parou:", erro);
            avisar(txt(idioma, "erro"), "error");
        }
    };
    // Faz as conferências finais e envia. O mesmo endereço cancela um pedido e deixa de seguir quem já aceitou.
    // Devolve a resposta do envio, o código de recusa do app ou { motivo, status, texto } quando nada foi enviado.
    const enviarPedido = async ({ conta, relacao, conferir, enviar, contexto }) => {
        const { dados, lista, idioma, parado, protegida, conferido, reciclar } = contexto;
        let atual = relacao;
        if (relacao === "pending" && !conferido) {
            if (parado()) return { motivo: "parado" };
            const resposta = await conferir();
            if (typeof resposta === "string") return resposta;
            atual = resposta?.relationship || null;
        }
        if (parado()) return { motivo: "parado" };
        // Reciclar vale para contas da whitelist: só segue com o pedido ainda pendente, para nunca virar unfollow.
        if (reciclar && atual !== "pending") {
            const status = atual === "resolved" ? "accepted" : atual || "unverified";
            return { motivo: "naoPendente", status, texto: txt(idioma, "naoReciclado", conta.username) };
        }
        if (atual === "resolved") return { motivo: "resolvida" };
        const recusar = (motivo, ...valores) => ({ motivo, status: atual || relacao, texto: txt(idioma, motivo, ...valores) });
        const espera = dados.getBlockedUntil() - Date.now();
        if (espera > 0) return recusar("espera", duracao(espera));
        if (!reciclar) {
            const nomes = lista.loadCancelWhitelist().map(username => ({ username }));
            if (protegida(conta.username) || !semProtegidas([conta], [...dados.loadWhitelist(), ...nomes]).length) return { motivo: "protegida" };
        }
        if (!reservarBloqueio()) return recusar("gravacao");
        // Só o pedido confirmado como pendente fica fora do limite. Sem confirmação, conta como unfollow.
        if (atual !== "pending") {
            const registro = registrarEnvio();
            limiteNosPedidos = registro.motivo === "limite";
            if (limiteNosPedidos) return recusar("limite", limite(), duracao(registro.espera));
            if (!registro.ok) return recusar("gravacao");
        }
        return enviar();
    };

    // O app pode ser aberto de novo na mesma página: a abertura anterior para o lote dela e fica muda.
    try { window.__RG_APP_ENCERRAR?.(); } catch {}
    window.__RG_APP_ENCERRAR = () => {
        encerrada = true;
        if (loteAtual) loteAtual.saiu = true;
        parar();
        pararPedidos?.();
    };

    return { txt, duracao, ligar, fase, faseDe, fasePedidos, whitelistGravada, whitelistNaoGravou, whitelistEmMemoria: () => whitelistMemoria, semProtegidas, comMotivo, conferirPagina, salvarVarredura, varreduraValida, cacheRecusado: () => cacheRecusado, recusa, recusaPedido, confirmar, parar, iniciarLote, avisoAceitas, comTrava, enviarPedido };
})();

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
            confirmar: "Deseja deixar de seguir %s conta(s)?\n\nLimite: %s contas a cada 24 horas. Disponíveis agora: %s.",
            confirmarParcial: "\nA fila será interrompida quando o limite for atingido.",
            protegidas: "\nContas da lista de proteção que não serão incluídas: %s.",
            semAlvo: "Todas as contas selecionadas estão na lista de proteção. Nenhuma deixará de ser seguida.",
            parar: "Parar",
            parando: "Parando",
            fechar: "Fechar",
            parado: "A fila foi interrompida pelo usuário. Contas processadas: %s de %s.",
            limite: "O limite de %s contas em 24 horas para deixar de seguir foi atingido, e a fila foi interrompida. Tente novamente em %s.",
            pausa: "Pausa de segurança de %s antes da próxima conta.",
            bloqueado: "O Instagram bloqueou a ação ou solicitou uma verificação. A fila foi interrompida para proteger a conta. Novas ações ficarão em espera por 24 horas.",
            espera: "O aplicativo está em espera após um bloqueio do Instagram. Tente novamente em %s.",
            sessao: "O Instagram recusou a sessão atual, e a fila foi interrompida. Recarregue a página, entre na conta novamente e repita a operação.",
            gravacao: "Não foi possível gravar o contador de contas que deixaram de ser seguidas, porque o armazenamento do navegador está cheio ou bloqueado. A fila foi interrompida para não exceder o limite.",
            ocupado: "Já existe uma fila para deixar de seguir em andamento nesta ou em outra aba. Aguarde o término ou interrompa a fila.",
            erro: "A fila foi interrompida por um erro inesperado. Consulte os detalhes no console do navegador.",
            whitelist: "A lista de proteção não foi gravada, porque o armazenamento do navegador está cheio ou bloqueado. A alteração é válida somente até o recarregamento da página.",
            semLista: "O Instagram respondeu sem a lista de contas. A opção de deixar de seguir foi bloqueada. Repita a verificação mais tarde.",
            vaziaComMais: "O Instagram retornou uma página vazia antes do fim da lista. A opção de deixar de seguir foi bloqueada. Repita a verificação mais tarde.",
            listaCurta: "O Instagram retornou %s de %s conta(s) da lista. A opção de deixar de seguir foi bloqueada. Repita a verificação mais tarde.",
            semCursor: "O Instagram informou que há mais contas, mas não enviou a continuação da lista. A opção de deixar de seguir foi bloqueada. Repita a verificação mais tarde.",
            cacheRecusado: "A verificação salva neste navegador foi ignorada, porque é de uma versão anterior, está incompleta ou está corrompida. Realize uma nova verificação. A lista de proteção e as configurações não foram alteradas.",
            aceitas: "\n\nAs contas que já aceitaram o pedido são consideradas no limite de %s contas a cada 24 horas. Disponíveis agora: %s.",
            naoReciclado: "%s não foi reciclada: o pedido não está mais pendente ou não foi possível confirmar essa condição. Nenhuma solicitação foi enviada.",
            mantidaSegue: "%s foi mantida porque segue você.",
            mantidaFalha: "%s foi mantida porque não foi possível confirmar se segue você.",
            semConfirmacao: "A fila foi interrompida porque não foi possível confirmar, em %s consultas seguidas, se as contas seguem você. Motivo: %s. Tente novamente mais tarde.",
            motivoRede: "falha de rede",
            motivoHttp: "resposta HTTP %s",
            motivoSemCampo: "resposta HTTP %s, sem a informação necessária",
            resumoSeguem: " Mantidas porque seguem você: %s.",
            resumoFalha: " Mantidas por falta de confirmação: %s.",
            resumo: "A fila foi concluída. Deixaram de ser seguidas: %s. Falhas: %s.",
            idioma: "Idioma"
        },
        en: {
            confirmar: "Do you want to unfollow %s account(s)?\n\nLimit: %s accounts every 24 hours. Available now: %s.",
            confirmarParcial: "\nThe queue will stop when the limit is reached.",
            protegidas: "\nWhitelisted accounts that will not be included: %s.",
            semAlvo: "All of the selected accounts are whitelisted. None will be unfollowed.",
            parar: "Stop",
            parando: "Stopping",
            fechar: "Close",
            parado: "The queue was stopped by the user. Accounts processed: %s of %s.",
            limite: "The limit of %s accounts unfollowed in 24 hours was reached, and the queue was stopped. Try again in %s.",
            pausa: "Safety pause of %s before the next account.",
            bloqueado: "Instagram blocked the action or requested a verification. The queue was stopped to protect the account. New actions will remain on hold for 24 hours.",
            espera: "The app is on hold after an Instagram block. Try again in %s.",
            sessao: "Instagram refused the current session, and the queue was stopped. Reload the page, log in again, and repeat the operation.",
            gravacao: "The counter of unfollowed accounts could not be saved because the browser storage is full or blocked. The queue was stopped so that the limit is not exceeded.",
            ocupado: "An unfollow queue is already in progress in this or another tab. Wait until it finishes or stop it.",
            erro: "The queue was stopped by an unexpected error. See the browser console for details.",
            whitelist: "The whitelist was not saved because the browser storage is full or blocked. The change is valid only until the page is reloaded.",
            semLista: "Instagram responded without the list of accounts. Unfollow was disabled. Repeat the scan later.",
            vaziaComMais: "Instagram returned an empty page before the end of the list. Unfollow was disabled. Repeat the scan later.",
            listaCurta: "Instagram returned %s of %s account(s) in the list. Unfollow was disabled. Repeat the scan later.",
            semCursor: "Instagram reported that there are more accounts but did not send the rest of the list. Unfollow was disabled. Repeat the scan later.",
            cacheRecusado: "The scan saved in this browser was ignored because it is from an earlier version, incomplete, or corrupted. Run a new scan. The whitelist and the settings were not changed.",
            aceitas: "\n\nAccounts that have already accepted the request count toward the limit of %s accounts every 24 hours. Available now: %s.",
            naoReciclado: "%s was not recycled: the request is no longer pending, or this could not be confirmed. No request was sent.",
            mantidaSegue: "%s was kept because the account follows you.",
            mantidaFalha: "%s was kept because it could not be confirmed whether the account follows you.",
            semConfirmacao: "The queue was stopped because %s consecutive checks could not confirm whether the accounts follow you. Reason: %s. Try again later.",
            motivoRede: "network failure",
            motivoHttp: "status HTTP %s",
            motivoSemCampo: "status HTTP %s, without the required information",
            resumoSeguem: " Kept because they follow you: %s.",
            resumoFalha: " Kept because this could not be confirmed: %s.",
            resumo: "The queue has finished. Unfollowed: %s. Failed: %s.",
            idioma: "Language"
        },
        es: {
            confirmar: "¿Desea dejar de seguir %s cuenta(s)?\n\nLímite: %s cuentas cada 24 horas. Disponibles ahora: %s.",
            confirmarParcial: "\nLa cola se detendrá cuando se alcance el límite.",
            protegidas: "\nCuentas de la lista blanca que no se incluirán: %s.",
            semAlvo: "Todas las cuentas seleccionadas están en la lista blanca. No se dejará de seguir ninguna.",
            parar: "Detener",
            parando: "Deteniendo",
            fechar: "Cerrar",
            parado: "El usuario detuvo la cola. Cuentas procesadas: %s de %s.",
            limite: "Se alcanzó el límite de %s cuentas en 24 horas para dejar de seguir y la cola se detuvo. Inténtelo de nuevo en %s.",
            pausa: "Pausa de seguridad de %s antes de la siguiente cuenta.",
            bloqueado: "Instagram bloqueó la acción o solicitó una verificación. La cola se detuvo para proteger la cuenta. Las nuevas acciones quedarán en espera durante 24 horas.",
            espera: "La aplicación está en espera tras un bloqueo de Instagram. Inténtelo de nuevo en %s.",
            sessao: "Instagram rechazó la sesión actual y la cola se detuvo. Recargue la página, inicie sesión de nuevo y repita la operación.",
            gravacao: "No se pudo guardar el contador de cuentas que se dejaron de seguir, porque el almacenamiento del navegador está lleno o bloqueado. La cola se detuvo para no superar el límite.",
            ocupado: "Ya hay una cola para dejar de seguir en curso en esta u otra pestaña. Espere a que termine o deténgala.",
            erro: "La cola se detuvo por un error inesperado. Consulte los detalles en la consola del navegador.",
            whitelist: "La lista blanca no se guardó, porque el almacenamiento del navegador está lleno o bloqueado. El cambio es válido solo hasta que se recargue la página.",
            semLista: "Instagram respondió sin la lista de cuentas. La opción de dejar de seguir se desactivó. Repita el escaneo más tarde.",
            vaziaComMais: "Instagram devolvió una página vacía antes del final de la lista. La opción de dejar de seguir se desactivó. Repita el escaneo más tarde.",
            listaCurta: "Instagram devolvió %s de %s cuenta(s) de la lista. La opción de dejar de seguir se desactivó. Repita el escaneo más tarde.",
            semCursor: "Instagram indicó que hay más cuentas, pero no envió la continuación de la lista. La opción de dejar de seguir se desactivó. Repita el escaneo más tarde.",
            cacheRecusado: "Se ignoró el escaneo guardado en este navegador, porque es de una versión anterior, está incompleto o está dañado. Realice un nuevo escaneo. La lista blanca y los ajustes no se modificaron.",
            aceitas: "\n\nLas cuentas que ya aceptaron la solicitud cuentan para el límite de %s cuentas cada 24 horas. Disponibles ahora: %s.",
            naoReciclado: "%s no se recicló: la solicitud ya no está pendiente o no se pudo confirmar esta condición. No se envió ninguna solicitud.",
            mantidaSegue: "%s se mantuvo porque la cuenta le sigue.",
            mantidaFalha: "%s se mantuvo porque no se pudo confirmar si la cuenta le sigue.",
            semConfirmacao: "La cola se detuvo porque no se pudo confirmar, en %s consultas seguidas, si las cuentas le siguen. Motivo: %s. Inténtelo de nuevo más tarde.",
            motivoRede: "error de red",
            motivoHttp: "respuesta HTTP %s",
            motivoSemCampo: "respuesta HTTP %s, sin la información necesaria",
            resumoSeguem: " Se mantuvieron porque le siguen: %s.",
            resumoFalha: " Se mantuvieron por falta de confirmación: %s.",
            resumo: "La cola ha finalizado. Se dejaron de seguir: %s. Errores: %s.",
            idioma: "Idioma"
        },
        tr: {
            confirmar: "%s hesabı takipten çıkarmak istiyor musunuz?\n\nSınır: 24 saatte %s hesap. Şu anda kullanılabilir: %s.",
            confirmarParcial: "\nSınıra ulaşıldığında kuyruk durdurulur.",
            protegidas: "\nBeyaz listede olduğu için dahil edilmeyecek hesaplar: %s.",
            semAlvo: "Seçilen hesapların tümü beyaz listede. Hiçbiri takipten çıkarılmayacak.",
            parar: "Durdur",
            parando: "Durduruluyor",
            fechar: "Kapat",
            parado: "Kuyruk kullanıcı tarafından durduruldu. İşlenen hesaplar: %s / %s.",
            limite: "24 saatte %s hesabı takipten çıkarma sınırına ulaşıldı ve kuyruk durduruldu. %s sonra tekrar deneyin.",
            pausa: "Sonraki hesaptan önce güvenlik beklemesi: %s.",
            bloqueado: "Instagram işlemi engelledi veya doğrulama istedi. Hesabı korumak için kuyruk durduruldu. Yeni işlemler 24 saat bekletilecek.",
            espera: "Uygulama, Instagram engelinden sonra beklemede. %s sonra tekrar deneyin.",
            sessao: "Instagram geçerli oturumu reddetti ve kuyruk durduruldu. Sayfayı yenileyin, tekrar giriş yapın ve işlemi yineleyin.",
            gravacao: "Tarayıcı depolama alanı dolu veya engelli olduğu için takipten çıkarılan hesapların sayacı kaydedilemedi. Sınırın aşılmaması için kuyruk durduruldu.",
            ocupado: "Bu sekmede veya başka bir sekmede devam eden bir takipten çıkarma kuyruğu var. Bitmesini bekleyin veya kuyruğu durdurun.",
            erro: "Kuyruk beklenmeyen bir hata nedeniyle durduruldu. Ayrıntılar için tarayıcı konsoluna bakın.",
            whitelist: "Tarayıcı depolama alanı dolu veya engelli olduğu için beyaz liste kaydedilemedi. Değişiklik yalnızca sayfa yenilenene kadar geçerlidir.",
            semLista: "Instagram hesap listesi olmadan yanıt verdi. Takipten çıkarma devre dışı bırakıldı. Taramayı daha sonra yineleyin.",
            vaziaComMais: "Instagram listenin sonundan önce boş bir sayfa döndürdü. Takipten çıkarma devre dışı bırakıldı. Taramayı daha sonra yineleyin.",
            listaCurta: "Instagram listedeki hesapların tümünü döndürmedi. Alınan: %s. Toplam: %s. Takipten çıkarma devre dışı bırakıldı. Taramayı daha sonra yineleyin.",
            semCursor: "Instagram daha fazla hesap olduğunu bildirdi ancak listenin devamını göndermedi. Takipten çıkarma devre dışı bırakıldı. Taramayı daha sonra yineleyin.",
            cacheRecusado: "Bu tarayıcıda kayıtlı tarama eski bir sürüme ait, eksik veya bozuk olduğu için yok sayıldı. Yeni bir tarama yapın. Beyaz liste ve ayarlar değiştirilmedi.",
            aceitas: "\n\nİsteği zaten kabul etmiş hesaplar 24 saatte %s hesap sınırına dahildir. Şu anda kullanılabilir: %s.",
            naoReciclado: "%s yenilenmedi: istek artık beklemede değil veya bu durum doğrulanamadı. Hiçbir istek gönderilmedi.",
            mantidaSegue: "%s sizi takip ettiği için takipte bırakıldı.",
            mantidaFalha: "%s hesabının sizi takip edip etmediği doğrulanamadığı için takipte bırakıldı.",
            semConfirmacao: "Art arda %s sorguda hesapların sizi takip edip etmediği doğrulanamadığı için kuyruk durduruldu. Neden: %s. Daha sonra tekrar deneyin.",
            motivoRede: "ağ hatası",
            motivoHttp: "HTTP %s yanıtı",
            motivoSemCampo: "HTTP %s yanıtı, gerekli bilgi yok",
            resumoSeguem: " Sizi takip ettiği için takipte bırakılan: %s.",
            resumoFalha: " Doğrulanamadığı için takipte bırakılan: %s.",
            resumo: "Kuyruk tamamlandı. Takipten çıkarılan: %s. Başarısız: %s.",
            idioma: "Dil"
        }
    };
    // Segue o idioma escolhido no app, para a tela não misturar dois idiomas. Idioma sem textos aqui usa inglês.
    const txt = (idioma, chave, ...valores) => {
        const lista = TEXTOS[idioma] || TEXTOS.en;
        return valores.reduce((texto, valor) => texto.replace("%s", () => String(valor)), lista[chave]);
    };
    const duracao = ms => {
        const minutos = Math.max(1, Math.ceil(ms / 6e4));
        const horas = Math.floor(minutos / 60);
        return horas ? `${horas} h ${minutos % 60} min` : `${minutos} min`;
    };

    // ---------- Ícones e faixa ----------
    // rgSvg e rgBanner são do script base, onde fica a GETFL(): o painel e o app usam os mesmos desenhos.
    // Com "so", o ícone fica sem texto ao lado; quem chama dá o nome acessível ao botão.
    const icone = (React, nome, tamanho = 16, so = false) => React.createElement("span", {
        className: so ? "rg-ico rg-solo" : "rg-ico",
        "aria-hidden": "true",
        dangerouslySetInnerHTML: { __html: rgSvg(nome, tamanho) }
    });
    const ICONE_DO_AVISO = { success: "checkCircle", error: "xCircle", warning: "alert", info: "info" };
    const iconeDoAviso = (React, tipo) => icone(React, ICONE_DO_AVISO[tipo] || "info");
    // Link de paginação do app: vira botão para o teclado e para o leitor de tela, e continua sendo <a> para o "Marcar todos".
    const seta = (React, nome, rotulo, aoClicar) => React.createElement("a", {
        role: "button",
        tabIndex: 0,
        "aria-label": rotulo,
        title: rotulo,
        onClick: aoClicar,
        onKeyDown: evento => {
            if (evento.key !== "Enter" && evento.key !== " ") return;
            evento.preventDefault();
            evento.currentTarget.click();
        }
    }, icone(React, nome, 16, true));
    // Duas versões da mesma faixa; o CSS do script base mostra a que cabe na tela.
    const banner = (React, frase, etiquetas) => React.createElement("div", { className: "rg-appbanner" },
        React.createElement("div", { className: "rg-appbanner-amplo", dangerouslySetInnerHTML: { __html: rgBanner("rg-bn-amplo", frase, etiquetas.split("|")) } }),
        React.createElement("div", { className: "rg-appbanner-compacto", dangerouslySetInnerHTML: { __html: rgBanner("rg-bn-compacto", frase) } }));

    // ---------- Idiomas ----------
    const bandeira = desenho => `<svg viewBox="0 0 22 16" width="22" height="16" aria-hidden="true">${desenho}</svg>`;
    const LISTRAS = [0, 2, 4, 6].map(i => `<rect y="${i * 2.286}" width="22" height="2.286" fill="#b22234"/>`).join("");
    const ESTRELAS = [2, 4.6, 7.2].flatMap(y => [2, 5, 8].map(x => `<circle cx="${x}" cy="${y}" r=".75" fill="#fff"/>`)).join("");
    // Código no app, código do idioma, nome no próprio idioma e bandeira.
    const IDIOMAS = [
        ["en", "en", "English", `<rect width="22" height="16" fill="#fff"/>${LISTRAS}<rect width="10" height="9.14" fill="#3c3b6e"/>${ESTRELAS}`],
        ["es", "es", "Español", '<rect width="22" height="16" fill="#c60b1e"/><rect y="4" width="22" height="8" fill="#ffc400"/><rect x="5" y="6" width="3" height="4" rx=".8" fill="#c60b1e"/>'],
        ["tr", "tr", "Türkçe", '<rect width="22" height="16" fill="#e30a17"/><circle cx="8" cy="8" r="4" fill="#fff"/><circle cx="9" cy="8" r="3.2" fill="#e30a17"/><path d="M14.4 6l-.45 1.38h-1.45l1.17.86-.45 1.38 1.18-.85 1.17.85-.45-1.38 1.18-.86h-1.46z" fill="#fff"/>'],
        ["pt", "pt-BR", "Português (Brasil)", '<rect width="22" height="16" fill="#009c3b"/><path d="M11 1.8L20 8l-9 6.2L2 8z" fill="#ffdf00"/><circle cx="11" cy="8" r="3.4" fill="#002776"/><path d="M7.8 7.1c2.3-.3 4.7.4 6.3 1.9" fill="none" stroke="#fff" stroke-width=".8"/>']
    ];
    // Vale o idioma escolhido no menu; sem escolha, o do navegador; sem textos para ele, o inglês.
    const idiomaInicial = salvo => {
        const conhecido = codigo => IDIOMAS.some(([outro]) => outro === codigo);
        if (conhecido(salvo)) return salvo;
        const doNavegador = String(navigator.languages?.[0] || navigator.language || "").toLowerCase().split(/[-_]/)[0];
        return conhecido(doNavegador) ? doNavegador : "en";
    };
    // O script base refaz o painel no idioma escolhido.
    const idiomaMudou = codigo => window.dispatchEvent(new CustomEvent("rg-app-idioma", { detail: codigo }));
    const Menu = ({ React, idioma, aoEscolher }) => {
        const h = React.createElement;
        const [aberto, setAberto] = React.useState(false);
        const caixa = React.useRef(null);
        const [, , nome] = IDIOMAS.find(([codigo]) => codigo === idioma);
        const opcoes = () => [...caixa.current.querySelectorAll('[role="menuitemradio"]')];
        const fechar = () => {
            setAberto(false);
            caixa.current.querySelector("button").focus();
        };
        React.useLayoutEffect(() => {
            if (!aberto) return;
            // O menu fica inteiro na tela: desloca-se para o lado e rola quando falta altura.
            const lista = caixa.current.lastChild;
            const { left, right, top } = lista.getBoundingClientRect();
            const largura = document.documentElement.clientWidth;
            lista.style.transform = `translateX(${Math.max(8 - left, 0) - Math.max(right - largura + 8, 0)}px)`;
            lista.style.maxHeight = `${Math.max(96, window.innerHeight - top - 8)}px`;
            lista.querySelector('[aria-checked="true"]').focus();
            const fora = evento => { if (!caixa.current?.contains(evento.target)) setAberto(false); };
            document.addEventListener("click", fora);
            return () => document.removeEventListener("click", fora);
        }, [aberto]);
        const tecla = evento => {
            if (!aberto) return;
            if (evento.key === "Tab") return setAberto(false);
            const lista = opcoes();
            const atual = lista.indexOf(document.activeElement);
            const destino = { ArrowDown: atual + 1, ArrowUp: atual - 1, Home: 0, End: -1 }[evento.key];
            if (evento.key !== "Escape" && destino === undefined) return;
            evento.preventDefault();
            if (evento.key === "Escape") fechar();
            else lista[(destino + lista.length) % lista.length].focus();
        };
        const rotulo = `${txt(idioma, "idioma")}: ${nome}`;
        return h("div", { className: "rg-idioma", ref: caixa, onKeyDown: tecla },
            h("button", {
                type: "button",
                className: "copy-list",
                title: rotulo,
                "aria-label": `${idioma.toUpperCase()}. ${rotulo}`,
                "aria-haspopup": "menu",
                "aria-expanded": aberto ? "true" : "false",
                style: { fontWeight: "bold" },
                onClick: () => setAberto(!aberto)
            }, icone(React, "globe"), idioma.toUpperCase(), h("span", { className: "rg-seta", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: rgSvg("chevronDown", 14) } })),
            aberto && h("div", { className: "rg-idioma-menu", role: "menu", "aria-label": txt(idioma, "idioma") }, IDIOMAS.map(([codigo, lang, nomeDele, desenho]) => h("button", {
                key: codigo,
                type: "button",
                role: "menuitemradio",
                tabIndex: -1,
                lang,
                "aria-checked": codigo === idioma ? "true" : "false",
                onClick: () => {
                    fechar();
                    if (codigo !== idioma) aoEscolher(codigo);
                }
            }, h("span", { className: "rg-bandeira", dangerouslySetInnerHTML: { __html: bandeira(desenho) } }), h("span", { className: "rg-idioma-nome" }, nomeDele), icone(React, "check", 16, true)))));
    };
    const menuIdioma = (React, idioma, aoEscolher) => React.createElement(Menu, { React, idioma, aoEscolher });

    // ---------- Avisos do app ----------
    const TEMPO_DO_AVISO = 6e3;
    const SAIDA_DO_AVISO = 240;
    // Contagem regressiva reescreve o mesmo aviso a cada segundo: ela não recomeça o tempo nem reabre o aviso já fechado.
    const RITMO_DA_CONTAGEM = 1500;
    let avisoFechado = null;
    const mesmaContagem = (antes, texto) => Boolean(antes) && antes.texto !== texto && Date.now() - antes.hora < RITMO_DA_CONTAGEM
        && antes.texto.replace(/\d+/g, "") === texto.replace(/\d+/g, "");
    const Aviso = ({ React, show, style: tipo = "info", message, onClose }) => {
        const h = React.createElement;
        const texto = String(message ?? "");
        const visto = React.useRef({ texto: null, hora: 0, vez: 0 });
        const fechar = React.useRef(null);
        const caixa = React.useRef(null);
        const timer = React.useRef({ id: 0, resta: 0, desde: 0, saindo: false });
        const calado = mesmaContagem(avisoFechado, texto);
        if (calado) avisoFechado = { texto, hora: Date.now() };
        if (visto.current.texto !== texto) {
            const continua = mesmaContagem(visto.current, texto);
            visto.current = { texto, hora: Date.now(), vez: visto.current.vez + (continua ? 0 : 1) };
        }
        fechar.current = () => {
            if (timer.current.saindo) return;
            clearTimeout(timer.current.id);
            timer.current.saindo = true;
            caixa.current?.classList.add("rg-sai");
            timer.current.id = setTimeout(() => {
                avisoFechado = { texto: visto.current.texto, hora: Date.now() };
                onClose();
            }, SAIDA_DO_AVISO);
        };
        const contar = () => {
            const atual = timer.current;
            if (atual.saindo) return;
            clearTimeout(atual.id);
            atual.desde = Date.now();
            atual.id = setTimeout(() => fechar.current(), atual.resta);
        };
        // O mouse sobre o aviso ou o foco dentro dele suspende a contagem.
        const pausar = () => {
            const atual = timer.current;
            if (atual.saindo || !atual.desde) return;
            clearTimeout(atual.id);
            atual.resta = Math.max(1e3, atual.resta - (Date.now() - atual.desde));
            atual.desde = 0;
            caixa.current?.classList.add("rg-pausa");
        };
        const seguir = () => setTimeout(() => {
            const no = caixa.current;
            if (!no || timer.current.desde || no.matches(":hover") || no.contains(document.activeElement)) return;
            no.classList.remove("rg-pausa");
            contar();
        });
        React.useEffect(() => {
            if (calado) return;
            timer.current = { id: timer.current.id, resta: TEMPO_DO_AVISO, desde: 0, saindo: false };
            caixa.current?.classList.remove("rg-sai", "rg-pausa");
            contar();
            if (caixa.current?.matches(":hover")) pausar();
            return () => clearTimeout(timer.current.id);
        }, [visto.current.vez, calado]);
        if (calado) return null;
        const rotulo = txt(idiomaAtual.current, "fechar");
        return h("div", {
            className: `toast ${show ? "show" : ""} ${tipo}`,
            role: "alert",
            ref: caixa,
            onMouseEnter: pausar,
            onMouseLeave: seguir,
            onFocusCapture: pausar,
            onBlurCapture: seguir
        },
            h("p", { className: "toast__message" }, iconeDoAviso(React, tipo), h("span", null, texto)),
            h("button", { className: "toast__close-button", type: "button", onClick: () => fechar.current(), title: rotulo, "aria-label": rotulo }, icone(React, "close", 16, true)),
            h("span", { key: visto.current.vez, className: "rg-toast-tempo", "aria-hidden": "true" }));
    };
    const aviso = (React, dados) => React.createElement(Aviso, { ...dados, React });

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
    // Texto da pausa de segurança em andamento, que o painel mostra no status.
    let pausa = "";
    let faseAtual = "idle";
    const emitir = phase => {
        if (encerrada) return;
        if (phase !== faseAtual) pausa = "";
        faseAtual = phase;
        const estado = pausa ? { phase, pausa } : { phase };
        window.__RG_APP_STATE = estado;
        window.dispatchEvent(new CustomEvent("rg-app-state", { detail: estado }));
    };
    const pausar = texto => {
        if (texto !== pausa) {
            pausa = texto;
            emitir(faseAtual);
        }
        return texto;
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
    const CAMPOS = { followers: "follower_count", following: "following_count" };
    let motivoVarredura = null;
    // Contas diferentes já recebidas na lista atual: página repetida não aumenta a contagem.
    let recebidas = new Set();
    // Por lista terminada nesta varredura: contas recebidas e total do perfil, quando conhecido.
    let contagens = {};
    let totais = {};
    const comMotivo = (idioma, texto) => motivoVarredura ? `${texto} ${txt(idioma, ...motivoVarredura)}` : texto;
    const contaLogada = () => (/(?:^|; )ds_user_id=([^;]*)/.exec(document.cookie) || [])[1] || "";
    const totalEm = (perfil, tipo) => {
        const total = perfil?.[CAMPOS[tipo]];
        return Number.isInteger(total) && total >= 0 ? total : undefined;
    };
    const guardarTotais = perfil => {
        for (const tipo of Object.keys(CAMPOS)) totais[tipo] = totalEm(perfil, tipo) ?? totais[tipo];
    };

    // Perfil da conta logada nos dados que o Instagram embute na página. É lido já na abertura, porque o app apaga a página.
    const PAGINA_RECENTE = 36e5;
    const acharPerfil = (valor, conta) => {
        if (!valor || typeof valor !== "object") return null;
        if (String(valor.pk ?? valor.id) === conta && Object.keys(CAMPOS).some(tipo => totalEm(valor, tipo) !== undefined)) return valor;
        for (const filho of Object.values(valor)) {
            const perfil = acharPerfil(filho, conta);
            if (perfil) return perfil;
        }
        return null;
    };
    const lerPagina = () => {
        const conta = contaLogada();
        try {
            for (const { textContent: texto } of conta ? document.querySelectorAll('script[type="application/json"]') : []) {
                if (!texto.includes(CAMPOS.followers) || !texto.includes(conta)) continue;
                const perfil = acharPerfil(JSON.parse(texto), conta);
                if (perfil) return { conta, perfil };
            }
        } catch (erro) {
            console.warn("[RG Tools] dados da página ilegíveis:", erro.name);
        }
        return null;
    };
    const daPagina = lerPagina();
    const perfilDaPagina = () => daPagina?.conta === contaLogada() && performance.now() < PAGINA_RECENTE ? daPagina.perfil : null;

    // Só a mensagem do Instagram, curta e sem endereços, pares chave=valor ou sequências longas, que podem conter tokens.
    const resumir = texto => typeof texto === "string"
        ? texto.replace(/https?:\S+|\S+=\S*|\S{25,}/g, "").replace(/[<>{}"%]/g, "").replace(/\s+/g, " ").trim().slice(0, 80)
        : "";
    // Devolve { perfil, erro, repetir }. O erro traz o status HTTP e o motivo, para o console.
    const lerPerfil = async util => {
        let resposta;
        try {
            resposta = await fetch(`https://www.instagram.com/api/v1/users/${encodeURIComponent(util.getCookie("ds_user_id"))}/info/`, {
                credentials: "same-origin",
                headers: util.instagramApiHeaders()
            });
        } catch {
            return { erro: "falha de rede", repetir: true };
        }
        let corpo = null;
        try { corpo = await resposta.json(); } catch {}
        const { ok, status } = resposta;
        const faltam = Object.keys(CAMPOS).some(tipo => totalEm(corpo?.user, tipo) === undefined);
        if (ok && !faltam) return { perfil: corpo.user };
        const motivo = resumir(corpo?.message) || (corpo ? "resposta sem os totais" : "resposta que não é JSON");
        return { perfil: ok ? corpo?.user : null, erro: `HTTP ${status}: ${motivo}`, repetir: status >= 500 };
    };
    // Só falha de rede ou do servidor é repetida: insistir após uma recusa (4xx) não muda a resposta e aumenta o risco de bloqueio.
    const consultarTotais = async util => {
        for (let tentativa = 0; ; tentativa++) {
            const { perfil, erro, repetir } = await lerPerfil(util);
            guardarTotais(perfil);
            if (!erro) return;
            console.warn(`[RG Tools] total do perfil indisponível (${erro})`);
            if (!repetir || tentativa === ESPERAS_TOTAL.length) return;
            await new Promise(pronto => setTimeout(pronto, ESPERAS_TOTAL[tentativa]));
        }
    };
    const listaCurta = (quantas, total) => quantas ? total - quantas > Math.max(total * FOLGA, FOLGA_MINIMA) : total > 0;
    // Confere uma página de /followers/ ou /following/. Página suspeita vira falha, e a varredura fica incompleta.
    const conferirPagina = async (tipo, resultado, cursor, util) => {
        if (cursor === undefined) {
            recebidas = new Set();
            motivoVarredura = null;
            if (tipo === "followers") {
                contagens = {};
                totais = {};
            }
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
        // A lista termina sem cursor ou com has_more falso. O app também a encerra sem cursor com has_more verdadeiro, o que aqui é falha.
        const continua = Boolean(pagina.next_max_id) && pagina.has_more !== false;
        if (pagina.users.length && continua) return resultado;
        if (!pagina.users.length && (continua || pagina.has_more === true)) return falha("vaziaComMais");
        if (pagina.has_more === true) return falha("semCursor");

        contagens[tipo] = recebidas.size;
        const listas = Object.keys(contagens);
        const semTotalEm = lista => totais[lista] === undefined;
        const curta = lista => !semTotalEm(lista) && listaCurta(contagens[lista], totais[lista]);
        // Primeiro os totais já lidos nesta varredura ou na página. A consulta só é feita se faltar um total ou se a lista parecer curta.
        if (semTotalEm(tipo)) totais[tipo] = totalEm(perfilDaPagina(), tipo);
        if (listas.some(lista => semTotalEm(lista) || curta(lista))) await consultarTotais(util);
        // Um mútuo ausente viraria "não seguidor": lista curta frente a um total conhecido bloqueia o unfollow.
        const incompleta = listas.find(curta);
        if (incompleta) return falha("listaCurta", contagens[incompleta], totais[incompleta]);
        // Sem o total, vale a regra do app original: a lista que terminou a paginação é completa.
        const semTotal = listas.filter(semTotalEm);
        if (tipo === "following" && semTotal.length) console.warn(`[RG Tools] varredura aceita sem conferir o total de: ${semTotal.map(lista => `${lista} (${contagens[lista]} recebidas)`).join(", ")}`);
        return resultado;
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
    const chaveEnvios = () => `${CHAVE_ENVIOS}-${contaLogada()}`;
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
    // ---------- Conferência antes de deixar de seguir ----------
    // A lista da varredura pode ter ficado antiga ou incompleta. Por isso, cada conta é consultada antes do envio.
    const FALHAS_SEGUIDAS = 3;
    const BLOQUEIO_NA_CONSULTA = /feedback_required|checkpoint|challenge|action_blocked|rate limit|please wait|try again later/i;
    let conferencia = null;
    const novaConferencia = () => conferencia = { seguem: 0, falhas: 0, seguidas: 0 };
    novaConferencia();
    // Devolve { segue: true | false | null, recusa, motivo }. Só um "followed_by" falso libera o envio.
    const consultarRelacao = async (conta, util) => {
        let resposta;
        try {
            resposta = await fetch(`https://www.instagram.com/api/v1/friendships/show/${encodeURIComponent(conta.id)}/`, {
                credentials: "same-origin",
                headers: util.instagramApiHeaders()
            });
        } catch {
            return { segue: null, motivo: ["motivoRede"] };
        }
        util.rememberWwwClaim(resposta);
        const texto = await resposta.text().catch(() => "");
        let corpo = null;
        try { corpo = JSON.parse(texto); } catch {}
        const mensagem = String(corpo?.message || "");
        const { ok, status } = resposta;
        const bloqueio = status === 429 || corpo?.spam === true || BLOQUEIO_NA_CONSULTA.test(mensagem) ? "blocked" : "";
        const recusada = corpo?.require_login === true ? "session" : recusa(resposta, mensagem, texto) || bloqueio;
        const segue = ok && typeof corpo?.followed_by === "boolean" ? corpo.followed_by : null;
        return { segue, recusa: recusada, motivo: [ok ? "motivoSemCampo" : "motivoHttp", status] };
    };
    // Devolve null quando a conta não segue o usuário. Do contrário, { recusa } ou { pulada, texto, fim }.
    const conferirConta = async (conta, util, idioma) => {
        const { segue, recusa: recusada, motivo } = await consultarRelacao(conta, util);
        if (recusada) return { recusa: recusada };
        if (segue === null) {
            conferencia.falhas++;
            conferencia.seguidas++;
            console.warn(`[RG Tools] ${conta.username} foi mantida: ${txt("pt", ...motivo)}`);
            const fim = conferencia.seguidas >= FALHAS_SEGUIDAS ? txt(idioma, "semConfirmacao", FALHAS_SEGUIDAS, txt(idioma, ...motivo)) : "";
            return { pulada: "mantidaFalha", texto: txt(idioma, "mantidaFalha", conta.username), fim };
        }
        conferencia.seguidas = 0;
        if (!segue) return null;
        conferencia.seguem++;
        return { pulada: "mantidaSegue", texto: txt(idioma, "mantidaSegue", conta.username), fim: "" };
    };
    const resumoMantidas = idioma => (conferencia.seguem ? txt(idioma, "resumoSeguem", conferencia.seguem) : "")
        + (conferencia.falhas ? txt(idioma, "resumoFalha", conferencia.falhas) : "");
    // Resumo do fim da fila. Os números saem do registro, para acompanhar a troca de idioma.
    const resumo = (idioma, registros) => {
        const quantas = teste => registros.filter(teste).length;
        const seguem = quantas(r => r.rgPulada === "mantidaSegue");
        const falhas = quantas(r => r.rgPulada === "mantidaFalha");
        return txt(idioma, "resumo", quantas(r => r.unfollowedSuccessfully), quantas(r => !r.unfollowedSuccessfully && !r.rgPulada))
            + (seguem ? txt(idioma, "resumoSeguem", seguem) : "")
            + (falhas ? txt(idioma, "resumoFalha", falhas) : "");
    };
    const mantidaNoRegistro = (React, idioma, registro, posicao) => React.createElement("div", { className: "p-medium", key: registro.user.id },
        icone(React, registro.rgPulada === "mantidaSegue" ? "userCheck" : "alert"),
        txt(idioma, registro.rgPulada, registro.user.username),
        React.createElement("span", { className: "clr-cyan" }, ` [${posicao}]`));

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
        const encerrar = (motivo, aviso) => {
            const texto = aviso + resumoMantidas(idioma.current);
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
        const esperar = async longa => {
            const base = tempos.current.timeBetweenUnfollows;
            await dormir(base + Math.floor(Math.random() * 0.2 * base));
            if (!longa || lote.parado) return;
            const descanso = tempos.current.timeToWaitAfterFiveUnfollows;
            avisar(pausar(t("pausa", duracao(descanso))));
            await dormir(descanso);
            pausar("");
            avisar("");
        };
        const livre = conta => semProtegidas([conta], [...dados.loadWhitelist(), ...estado.whitelistedResults]).length > 0;
        const pular = conta => mudar(atual => ({ selectedResults: atual.selectedResults.filter(outra => outra.id !== conta.id) }));
        const emEspera = () => {
            const espera = dados.getBlockedUntil() - Date.now();
            if (espera > 0) encerrar("espera", t("espera", duracao(espera)));
            return espera > 0;
        };
        const bloqueou = () => {
            dados.setBlockedUntil(Date.now() + DIA);
            encerrar("blocked", t("bloqueado"));
        };
        const registrar = entrada => mudar(atual => ({
            unfollowLog: [...atual.unfollowLog, entrada],
            percentage: Math.min(99, Math.round((atual.unfollowLog.length + 1) / Math.max(1, atual.selectedResults.length) * 100))
        }));
        const rodar = async () => {
            novaConferencia();
            if (emEspera()) return;
            const csrf = util.getCookie("csrftoken");
            if (csrf === null) return encerrar("sessionMissing", textos.t(idioma.current, "sessionTokenMissing"));
            if (!reservarBloqueio()) return encerrar("gravacao", t("gravacao"));
            const fila = estado.selectedResults.filter(livre);
            mudar({ selectedResults: fila });
            let processadas = 0;
            let enviados = 0;
            let pausaLonga = false;
            const pararSePedido = () => {
                if (lote.parado) encerrar("parado", t("parado", processadas, fila.length));
                return lote.parado;
            };
            for (const conta of fila) {
                if (pararSePedido()) return;
                if (!livre(conta)) { pular(conta); continue; }
                if (processadas) {
                    await esperar(pausaLonga);
                    pausaLonga = false;
                    if (pararSePedido()) return;
                    // A whitelist pode ter mudado durante a espera, nesta ou em outra aba.
                    if (!livre(conta)) { pular(conta); continue; }
                    if (emEspera()) return;
                }
                const conferida = await conferirConta(conta, util, idioma.current);
                if (conferida?.recusa === "blocked") return bloqueou();
                if (conferida?.recusa) return encerrar("sessao", t("sessao"));
                if (conferida) {
                    processadas++;
                    registrar({ user: conta, unfollowedSuccessfully: false, rgPulada: conferida.pulada });
                    if (conferida.fim) return encerrar("consulta", conferida.fim);
                    avisar(conferida.texto);
                    continue;
                }
                // O usuário pode ter parado a fila ou protegido a conta durante a consulta.
                if (pararSePedido()) return;
                if (!livre(conta)) { pular(conta); continue; }
                const registro = registrarEnvio();
                if (!registro.ok) return encerrar(registro.motivo, registro.motivo === "limite" ? t("limite", limite(), duracao(registro.espera)) : t("gravacao"));
                processadas++;
                enviados++;
                pausaLonga = enviados % 5 === 0;
                let resposta;
                try {
                    resposta = await util.unfollowUser(conta, csrf);
                } catch (erro) {
                    resposta = { outcome: "failed", detail: String(erro) };
                }
                const ok = resposta.outcome === "unfollowed";
                if (!ok) console.warn(`Unfollow for ${conta.username} not confirmed: ${resposta.detail}`);
                registrar({ user: conta, unfollowedSuccessfully: ok });
                if (resposta.outcome === "blocked") return bloqueou();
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
            novaConferencia();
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
        const { dados, lista, util, idioma, parado, protegida, conferido, reciclar } = contexto;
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
        // Quem já aceitou o pedido, ou pode ter aceitado, só deixa de ser seguido depois da mesma consulta do lote.
        if (atual !== "pending") {
            const conferida = await conferirConta(conta, util, idioma);
            if (conferida?.recusa) return conferida.recusa === "blocked" ? "RATE_LIMIT" : "AUTH";
            if (conferida?.fim) return { motivo: "consulta", status: "skipped", texto: conferida.fim };
            if (conferida) return { motivo: "mantida", texto: conferida.texto };
            if (parado()) return { motivo: "parado" };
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

    return { txt, duracao, icone, seta, banner, idiomaInicial, idiomaMudou, menuIdioma, aviso, ligar, fase, faseDe, fasePedidos, pausar, whitelistGravada, whitelistNaoGravou, whitelistEmMemoria: () => whitelistMemoria, semProtegidas, comMotivo, conferirPagina, salvarVarredura, varreduraValida, cacheRecusado: () => cacheRecusado, recusa, recusaPedido, confirmar, parar, iniciarLote, resumo, resumoMantidas, mantidaNoRegistro, avisoAceitas, comTrava, enviarPedido };
})();

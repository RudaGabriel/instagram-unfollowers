// Ajustes aplicados ao bundle do projeto InstagramUnfollowers antes da injeção na GETFL().
// Cada âncora precisa casar exatamente uma vez no bundle original; se qualquer uma falhar, nada é publicado.
// As funções rgApp.* ficam em scripts/upstream-runtime.js.
import crypto from "node:crypto";

export const sha256 = texto => crypto.createHash("sha256").update(texto, "utf8").digest("hex");

// Forma comum: { nome, de, para }. Para trocar um trecho longo: { nome, inicio, fim, sha256, para }.
export const AJUSTES = [
    // 1. Whitelist
    {
        nome: "proteger tira a conta da seleção",
        de: "(0,s.saveWhitelist)(o),i(r(r({},n),{whitelistedResults:o}))",
        para: "(0,s.saveWhitelist)(o),i(r(r({},n),{whitelistedResults:o,selectedResults:n.selectedResults.filter((function(t){return t.id!==e.id}))}))"
    },
    {
        nome: "whitelist alterada nas configurações tira as contas da seleção",
        de: '(0,k.saveWhitelist)(e),"scanning"===n.status&&r(a(a({},n),{whitelistedResults:e}))',
        para: '(0,k.saveWhitelist)(e),"scanning"===n.status&&r(a(a({},n),{whitelistedResults:e,selectedResults:"non_whitelisted"===n.currentTab?rgApp.semProtegidas(n.selectedResults,e):n.selectedResults}))'
    },
    {
        nome: "leitura da whitelist que não foi gravada",
        de: "t.loadWhitelist=function(){try{",
        para: "t.loadWhitelist=function(){try{if(rgApp.whitelistEmMemoria())return rgApp.whitelistEmMemoria();"
    },
    {
        nome: "aviso quando a whitelist não grava",
        de: 'localStorage.setItem(a.WHITELISTED_RESULTS_STORAGE_KEY,JSON.stringify(e))}catch(e){console.warn("Could not save whitelist to storage:",e)}',
        para: 'localStorage.setItem(a.WHITELISTED_RESULTS_STORAGE_KEY,JSON.stringify(e)),rgApp.whitelistGravada()}catch(t){console.warn("Could not save whitelist to storage:",t),rgApp.whitelistNaoGravou(e)}'
    },
    {
        nome: "aviso quando a whitelist de pedidos não grava",
        de: "localStorage.setItem(o.CANCEL_WHITELIST_STORAGE_KEY,JSON.stringify(t))",
        para: "try{localStorage.setItem(o.CANCEL_WHITELIST_STORAGE_KEY,JSON.stringify(t))}catch(e){rgApp.whitelistNaoGravou()}"
    },
    // 2. Varredura incompleta
    {
        nome: "conferência de cada página da varredura",
        de: "return[4,d(t,a,W.current.usersPerSearchCycle)]",
        para: "return[4,d(t,a,W.current.usersPerSearchCycle).then((function(e){return rgApp.conferirPagina(t,e,a,v)}))]"
    },
    {
        nome: "motivo da falha em seguidores",
        de: '(0,x.t)(U.current,"scanFailedFollowers")',
        para: 'rgApp.comMotivo(U.current,(0,x.t)(U.current,"scanFailedFollowers"))'
    },
    {
        nome: "motivo da varredura parcial",
        de: '(0,x.t)(U.current,"partialScanInterrupted",h)',
        para: 'rgApp.comMotivo(U.current,(0,x.t)(U.current,"partialScanInterrupted",h))'
    },
    {
        nome: "falha em seguindo marca a varredura como incompleta",
        de: 'a(a({},e),{isScanningActive:!1}):e})),l({show:!0,text:(0,x.t)(U.current,"scanFailedFollowing")})',
        para: 'a(a({},e),{isScanningActive:!1,scanIncomplete:!0}):e})),l({show:!0,text:rgApp.comMotivo(U.current,(0,x.t)(U.current,"scanFailedFollowing"))})'
    },
    {
        nome: "motivo na faixa de varredura incompleta",
        de: '(0,c.t)(g,"partialScanWarning")',
        para: 'rgApp.comMotivo(g,(0,c.t)(g,"partialScanWarning"))'
    },
    // 3. Lote: confirmação, botão Parar e saída
    {
        nome: "confirmação com a quantidade",
        de: 'confirm((0,c.t)(g,"unfollowConfirm"))&&i(',
        para: "rgApp.confirmar(n,g,s)&&i("
    },
    {
        nome: "lote começa sem estado do anterior",
        de: '{status:"unfollowing",percentage:0,unfollowLog:[],',
        para: '{status:"unfollowing",percentage:0,unfollowLog:[],aborted:void 0,rgTexto:void 0,rgFim:!1,rgParando:!1,'
    },
    {
        nome: "logotipo sai do lote em andamento",
        de: "onClick:function(){if(!r)switch(i.status){",
        para: 'onClick:function(){if(!r||"unfollowing"===i.status)switch(i.status){'
    },
    {
        nome: "botão Parar e mensagem do fim do lote",
        de: 'a.default.createElement("article",{className:"unfollow-log-container"},t.aborted&&a.default.createElement("div",{className:"fs-large p-medium clr-red",role:"alert"},(0,o.t)(r,"sessionMissing"===t.aborted?"sessionTokenMissing":"actionBlockedWarning")),t.unfollowLog.length===t.selectedResults.length&&',
        para: 'a.default.createElement("article",{className:"unfollow-log-container"},!t.aborted&&!t.rgFim&&a.default.createElement("div",{style:{position:"fixed",top:"clamp(.25rem,(100vw - 768px)*9,5rem)",right:"1.25rem",zIndex:11}},a.default.createElement("button",{type:"button",className:"unfollow rg-parar",style:{width:"auto",minWidth:"9rem",minHeight:"44px"},disabled:Boolean(t.rgParando),onClick:rgApp.parar},rgApp.txt(r,t.rgParando?"parando":"parar"))),t.aborted&&a.default.createElement("div",{className:"fs-large p-medium clr-red",role:"alert"},t.rgTexto),t.rgFim&&!t.aborted&&'
    },
    // 3, 4, 5 e 7. A fila inteira passa para rgApp.iniciarLote; o estado do app vai para o script base.
    {
        nome: "fila de unfollow",
        inicio: "(0,d.useEffect)((function(){s(e,void 0,void 0,(function(){var e,t,i,o,s,d,f;",
        fim: 'case 3:return s++,[3,1];case 4:return[2]}}))}))}),[n.status])',
        sha256: "f6e6bde1a1ed6b93804a095197d1b3aad9fb833d2c0e12ef4ebf821dc96859c5",
        para: '(rgApp.ligar(l,U),(0,d.useLayoutEffect)((function(){rgApp.fase(n)}),[rgApp.faseDe(n),n.status]),(0,d.useEffect)((function(){if("unfollowing"===n.status&&!T)return rgApp.iniciarLote({estado:n,set:r,toast:l,tempos:W,idioma:U,util:v,dados:k,textos:x})}),[n.status]))'
    },
    // 4. Respostas do unfollow que param o lote
    {
        nome: "401, 403 e verificação param o lote",
        de: 'detail:"HTTP ".concat(i.status,": ").concat(c.trim())}]:!i.ok||null===s',
        para: 'detail:"HTTP ".concat(i.status,": ").concat(c.trim())}]:rgApp.recusa(i,c,o)?[2,{outcome:rgApp.recusa(i,c,o),detail:"HTTP ".concat(i.status,": ").concat(c.trim())}]:!i.ok||null===s'
    },
    {
        nome: "página sem os dados da sessão para o lote",
        de: '{outcome:"failed",detail:"could not find the fb_dtsg/lsd session tokens on the page"}',
        para: '{outcome:"session",detail:"could not find the fb_dtsg/lsd session tokens on the page"}'
    },
    // 5. Espera depois de bloqueio
    {
        nome: "uma espera menor não substitui a maior",
        de: "t.setBlockedUntil=function(e){try{",
        para: "t.setBlockedUntil=function(e){e=Math.max(e,t.getBlockedUntil());try{"
    },
    {
        nome: "espera em horas ao iniciar a varredura",
        de: '(0,x.t)(L,"rateLimitPause",Math.ceil((t-Date.now())/1e3))',
        para: 'rgApp.txt(L,"espera",rgApp.duracao(t-Date.now()))'
    },
    // Última varredura salva: só vale com a marca de varredura completa
    {
        nome: "varredura incompleta não vai para o cache",
        de: "((w=b)||f.length>0)&&(",
        para: "(w=b)&&("
    },
    {
        nome: "marca de varredura completa no cache",
        de: "localStorage.setItem(a.LAST_SCAN_RESULTS_STORAGE_KEY+n,JSON.stringify(e)),localStorage.setItem(a.LAST_SCAN_TIMESTAMP_STORAGE_KEY+n,String(Date.now()))",
        para: "rgApp.salvarVarredura(a.LAST_SCAN_RESULTS_STORAGE_KEY+n,a.LAST_SCAN_TIMESTAMP_STORAGE_KEY+n,e,n)"
    },
    {
        nome: "cache sem a marca é ignorado",
        de: "if(!t||!n)return null;var r=JSON.parse(t);",
        para: "if(!rgApp.varreduraValida(t,n,e))return null;var r=JSON.parse(t);"
    },
    {
        nome: "aviso de cache ignorado na tela inicial",
        de: '(0,i.t)(n,"loadCachedScan",r.results.length)),',
        para: '(0,i.t)(n,"loadCachedScan",r.results.length)),!(r&&r.results.length>0)&&rgApp.cacheRecusado()&&a.default.createElement("p",{className:"rg-cache-recusado",role:"status",style:{flexBasis:"100%",margin:0}},rgApp.txt(n,"cacheRecusado")),'
    },
    // Tela de pedidos pendentes: fase para o script base e parada no primeiro bloqueio
    {
        nome: "fase da tela de pedidos",
        de: "var Ye=o.current,Ve=",
        para: '(0,d.useLayoutEffect)((function(){rgApp.fasePedidos({rodando:W||xe?"unfollowing":j?"scanning":"",falhou:Boolean(Z.current),parado:I.current,parar:ct})}),[W,xe,j]);var rgPedidos={dados:p,lista:m,idioma:r,parado:function(){return I.current},protegida:ve},Ye=o.current,Ve='
    },
    {
        nome: "bloqueio ao conferir a conta para a fila de pedidos",
        de: '"RATE_LIMIT"!==_?[3,9]:(a.status=d,[4,bt(a.username)])',
        para: '"RATE_LIMIT"!==_?[3,9]:(a.status=d,ht(),mt(rgApp.txt(r,"bloqueado")),[2,(p=n,"break")])'
    },
    {
        nome: "bloqueio e conferência final ao cancelar para a fila de pedidos",
        de: '"RATE_LIMIT"!==v?[3,22]:(a.status=d,[4,bt(a.username)])',
        para: 'v&&v.motivo?"parado"===v.motivo?(a.status=d,[2,(p=n,"break")]):"protegida"===v.motivo?(a.status="skipped",i(),[2,(p=n,"continue")]):"resolvida"===v.motivo?(h="resolved",[3,14]):(a.status=v.status,mt(v.texto),[2,(p=n,"break")]):"RATE_LIMIT"!==v?[3,22]:(a.status="unverified",a.checked=!1,ht(),mt(rgApp.txt(r,"bloqueado")),[2,(p=n,"break")])'
    },
    {
        nome: "bloqueio e conferência final ao reciclar",
        de: '"RATE_LIMIT"===a?(ht(),',
        para: 'a&&a.motivo?"naoPendente"===a.motivo?(n.status=a.status,n.checked="unverified"!==a.status,n.selected=!1,R(),Se(a.texto,"warning"),[2,!1]):(a.texto&&mt(a.texto),[2,"abort"]):"RATE_LIMIT"===a?(n.status="unverified",n.checked=!1,R(),ht(),'
    },
    {
        nome: "bloqueio nos pedidos espera 24 horas",
        de: "ht=function(){return(0,p.setBlockedUntil)(Date.now()+h.BLOCKED_COOLDOWN_MS)}",
        para: "ht=function(){return(0,p.setBlockedUntil)(Date.now()+864e5)}"
    },
    {
        nome: "leitura dos pedidos mantém a espera original",
        de: '(ht(),mt((0,E.t)(r,"crKeepsRefusing")))',
        para: '((0,p.setBlockedUntil)(Date.now()+h.BLOCKED_COOLDOWN_MS),mt((0,E.t)(r,"crKeepsRefusing")))'
    },
    {
        nome: "espera em horas nos pedidos",
        de: '(0,E.t)(r,"crBlockedWait",Math.ceil((e-Date.now())/6e4))',
        para: 'rgApp.txt(r,"espera",rgApp.duracao(e-Date.now()))'
    },
    {
        nome: "403 e verificação nos envios de pedidos",
        de: "(f=p(u,d))?[2,f]",
        para: "(f=rgApp.recusaPedido(u,d,p(u,d)))?[2,f]"
    },
    {
        nome: "página sem os dados da sessão para os pedidos",
        de: 'session tokens on the page"),[2,null])',
        para: 'session tokens on the page"),[2,"AUTH"])'
    },
    {
        nome: "bloqueio na conferência do cancelamento",
        de: '"resolved"===u.relationship,null!==u||"following"!==l?',
        para: '"resolved"===u.relationship,"string"==typeof u?[2,u]:null!==u||"following"!==l?'
    },
    // Tela de pedidos pendentes: as proteções do lote de unfollow (limite, trava, whitelist e espera)
    {
        nome: "conferência final antes de cancelar ou deixar de seguir",
        de: '[4,x("destroy",e,i,o)]',
        para: '[4,rgApp.enviarPedido({conta:{id:e,username:n},relacao:l,conferir:function(){return k(e)},enviar:function(){return x("destroy",e,i,o)},contexto:rgContexto})]'
    },
    {
        nome: "cancelamento recebe o contexto da fila",
        de: "t.cancelFollowRequest=function(e,n,i,o,l){",
        para: "t.cancelFollowRequest=function(e,n,i,o,l,rgContexto){"
    },
    {
        nome: "cancelamento devolve o motivo de não enviar",
        de: '"RATE_LIMIT"===r||"AUTH"===r?[2,r]:!0===(null==(c=',
        para: '"RATE_LIMIT"===r||"AUTH"===r||r.motivo?[2,r]:!0===(null==(c='
    },
    {
        nome: "fila de pedidos passa o contexto",
        de: "(0,m.cancelFollowRequest)(a.id,a.username,e,l.current,h)",
        para: '(0,m.cancelFollowRequest)(a.id,a.username,e,l.current,h,Object.assign({conferido:"pending"===_},rgPedidos))'
    },
    {
        nome: "reciclar passa o contexto",
        de: '(0,m.cancelFollowRequest)(n.id,n.username,t,l.current,"pending")',
        para: '(0,m.cancelFollowRequest)(n.id,n.username,t,l.current,"pending",Object.assign({reciclar:!0},rgPedidos))'
    },
    {
        nome: "confirmação dos pedidos mostra o limite",
        de: 'confirm((0,E.t)(r,"crProcessConfirm",t.length))',
        para: 'confirm((0,E.t)(r,"crProcessConfirm",t.length)+rgApp.avisoAceitas(r))'
    },
    {
        nome: "início da trava na fila de pedidos",
        de: "onClick:W||xe?ct:function(){return s(",
        para: "onClick:W||xe?ct:function(){return rgApp.comTrava(r,Se,(function(){return s("
    },
    {
        nome: "fim da trava na fila de pedidos",
        de: "},disabled:j},W||xe?",
        para: "}))},disabled:j},W||xe?"
    },
    {
        nome: "início da trava ao reciclar",
        de: 'concat(xe?" is-running":""),onClick:function(){return s(',
        para: 'concat(xe?" is-running":""),onClick:function(){return rgApp.comTrava(r,Se,(function(){return s('
    },
    {
        nome: "fim da trava ao reciclar",
        de: "},disabled:Ge,title:Ke>0?",
        para: "}))},disabled:Ge,title:Ke>0?"
    }
];

const contar = (texto, trecho) => texto.split(trecho).length - 1;

// Devolve o trecho original que o ajuste troca, ou lança um erro com o motivo.
const localizar = (bundle, ajuste) => {
    if (ajuste.de !== undefined) {
        const vezes = contar(bundle, ajuste.de);
        if (vezes !== 1) throw new Error(`âncora encontrada ${vezes} vez(es), esperava 1`);
        return ajuste.de;
    }
    const inicios = contar(bundle, ajuste.inicio);
    const fins = contar(bundle, ajuste.fim);
    if (inicios !== 1 || fins !== 1) throw new Error(`início encontrado ${inicios} vez(es) e fim ${fins} vez(es), esperava 1 de cada`);
    const comeco = bundle.indexOf(ajuste.inicio);
    const final = bundle.indexOf(ajuste.fim) + ajuste.fim.length;
    if (final <= comeco) throw new Error("o fim vem antes do início");
    const trecho = bundle.slice(comeco, final);
    if (sha256(trecho) !== ajuste.sha256) throw new Error("o trecho a trocar mudou");
    return trecho;
};

export const aplicarAjustes = (bundle, ajustes = AJUSTES) => {
    const falhas = [];
    const trocas = [];
    if (bundle.includes("rgApp")) falhas.push('- o bundle já usa o nome "rgApp"');
    for (const ajuste of ajustes) {
        try {
            const trecho = localizar(bundle, ajuste);
            const inicio = bundle.indexOf(trecho);
            trocas.push({ nome: ajuste.nome, inicio, fim: inicio + trecho.length, para: ajuste.para });
        } catch (erro) {
            falhas.push(`- ${ajuste.nome}: ${erro.message}`);
        }
    }
    trocas.sort((a, b) => a.inicio - b.inicio);
    trocas.forEach((troca, i) => {
        if (i && troca.inicio < trocas[i - 1].fim) falhas.push(`- ${troca.nome}: sobrepõe o ajuste "${trocas[i - 1].nome}"`);
    });
    if (falhas.length) throw new Error(`Os ajustes não casam com o bundle do projeto original; nada foi publicado:\n${falhas.join("\n")}`);
    let saida = "";
    let posicao = 0;
    for (const troca of trocas) {
        saida += bundle.slice(posicao, troca.inicio) + troca.para;
        posicao = troca.fim;
    }
    return saida + bundle.slice(posicao);
};

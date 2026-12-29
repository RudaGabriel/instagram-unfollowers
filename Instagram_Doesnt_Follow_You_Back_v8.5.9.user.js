// ==UserScript==
// @name         Instagram Doesn't follow you back
// @namespace    ruda.gabriel
// @version      8.5.9
// @description  Shows who doesn't follow you back on Instagram (InstagramUnfollowers)
// @author       Ruda Gabriel
// @license      MIT
// @homepage     https://gist.github.com/RudaGabriel/50499db214cfdf871696c0b410c73e2c
// @updateURL    https://gist.github.com/RudaGabriel/50499db214cfdf871696c0b410c73e2c/raw/
// @downloadURL  https://gist.github.com/RudaGabriel/50499db214cfdf871696c0b410c73e2c/raw/instagram-dfyb.user.js
// @supportURL   https://gist.github.com/RudaGabriel/50499db214cfdf871696c0b410c73e2c#new_comment_field
// @icon         https://raw.githubusercontent.com/RudaGabriel/instagram-unfollowers/main/assets/icon-128.png
// @noframes     true
// @grant        GM_xmlhttpRequest
// @grant        GM_info
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_addValueChangeListener
// @grant        GM_removeValueChangeListener
// @connect      gist.github.com
// @connect      gist.githubusercontent.com
// @connect      raw.githubusercontent.com
// @match        http*://www.instagram.com/*
// @match        http*://*.instagram.com/*
// @run-at       document-start
// ==/UserScript==
// Changelog v8.5.9:
// - Botão Voltar ao topo mais visível: borda e brilho na cor do painel, entrada com subida e leve salto seguida de dois pulsos suaves, e saída com descida e redução. Sem animação para quem ativou a redução de movimento no sistema.
// Aplicativo original de src/main.tsx e componentes, empacotado pelo webpack para execução no navegador.
function GETFL() {
};
let Working=null,observer=null,initialButtonText,macro=null,rgScanObs=null,rgEnsuring=false,rgStatusLock=0,rgStatusMsg="",rgStatusTimer=null,panelApi=null,rgScanRunning=false,rgUpdLock=0,rgUpdLast=null,rgUpdBtn=null,rgUpdIcon=null;
const idioma=String((navigator.languages&&navigator.languages[0])||navigator.language||"en-US");
// Qualquer variante de português (pt, pt-BR, pt-PT...) usa pt-BR; o resto usa en-US.
const ptBr=/^pt(?:[-_]|$)/i.test(idioma);
// Inicializa rgStatusMsg com o idioma correto (ptBr definido antes do let acima)
rgStatusMsg=ptBr?"Pronto":"Ready";
const rgEsc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const RG_SVG={
    logo:'<path d="M3 9a2.5 2.5 0 0 1 2.5-2.5h2l1.5-2.5h4l1.5 2.5h2A2.5 2.5 0 0 1 19 9v2.5"/><path d="M12 19.5H5.5A2.5 2.5 0 0 1 3 17V9"/><circle cx="11" cy="12.5" r="3.2"/><path d="M21.3 15.6a2.4 2.4 0 0 1-3.1 3.1l-2.7 2.7a1.05 1.05 0 0 1-1.5-1.5l2.7-2.7a2.4 2.4 0 0 1 3.1-3.1l-1.5 1.5.15 1.35 1.35.15z"/>',
    refresh:'<path d="M20.5 12a8.5 8.5 0 1 1-2.5-6"/><path d="M20.5 4v5h-5"/>',
    minus:'<path d="M5 12h14"/>',
    expand:'<path d="M15 4h5v5"/><path d="M9 20H4v-5"/><path d="M20 4l-6 6"/><path d="M4 20l6-6"/>',
    userX:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 9l4.5 4.5"/><path d="M21.5 9L17 13.5"/>',
    userPlus:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M19 8v6"/><path d="M16 11h6"/>',
    checkSquare:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 12.2l2.8 2.8L16 9.5"/>',
    stop:'<rect x="6" y="6" width="12" height="12" rx="2.5"/>',
    zoomOut:'<circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5l-4.8-4.8"/><path d="M8.2 11h5.6"/>',
    arrowUp:'<path d="M12 19V5"/><path d="M5.5 11.5L12 5l6.5 6.5"/>',
    shield:'<path d="M12 3l7.5 3v5.6c0 4.6-3.2 7.9-7.5 9.4-4.3-1.5-7.5-4.8-7.5-9.4V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    download:'<path d="M12 4v11"/><path d="M7 10.5l5 5 5-5"/><path d="M5 20h14"/>',
    checkCircle:'<circle cx="12" cy="12" r="9"/><path d="M8.2 12.4l2.6 2.6 5-5.2"/>',
    xCircle:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9.2l5.6 5.6"/><path d="M14.8 9.2l-5.6 5.6"/>',
    alert:'<path d="M10.3 4.2L2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4"/><path d="M12 17h.01"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    close:'<path d="M6.5 6.5l11 11"/><path d="M17.5 6.5l-11 11"/>',
    sliders:'<path d="M4 7h9"/><path d="M17 7h3"/><circle cx="15" cy="7" r="2"/><path d="M4 17h3"/><path d="M11 17h9"/><circle cx="9" cy="17" r="2"/>',
    trash:'<path d="M4 7h16"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M6 7l1 12.5a1.5 1.5 0 0 0 1.5 1.5h7a1.5 1.5 0 0 0 1.5-1.5L18 7"/><path d="M9 7V4.5h6V7"/>'
};
const rgSvg=(name,size=16)=>`<svg class="rg-svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${RG_SVG[name]||RG_SVG.info}</svg>`;
const rgSetToggle=(btn,label,on)=>{
    if(!btn) return;
    rgSetBtn(btn,label);
    btn.classList.toggle("rg-on",!!on);
    btn.setAttribute("aria-pressed",on?"true":"false");
    btn.title=`${label}: ${ptBr?(on?"Ligado":"Desligado"):(on?"On":"Off")}`;
};
const RG_KIND_ICON={success:"checkCircle",error:"xCircle",warn:"alert",info:"info",update:"download"};
const rgSetBtn=(btn,label,icon)=>{
    if(!btn) return;
    let l=btn.querySelector(".rg-lbl");
    if(!l){btn.textContent="";l=document.createElement("span");l.className="rg-lbl";btn.appendChild(l);}
    if(l.textContent!==label) l.textContent=label;
    if(icon&&btn.dataset.rgIcon!==icon){
        btn.dataset.rgIcon=icon;
        const tmp=document.createElement("span");
        tmp.innerHTML=rgSvg(icon);
        const n=tmp.firstElementChild;
        const old=btn.querySelector(".rg-svg");
        if(old) old.replaceWith(n); else btn.insertBefore(n,l);
    }
};
const LS={seguir:"SeguindoAsContas",zoom:"zoomoutpanel",panelPos:"rg_panel_pos",panelMin:"rg_panel_min",updLast:"rg_upd_last_check",scrollUp:"rg_scroll_up"};
const VERSION=GM_info?.script?.version||"0";
const GIST_RAW="https://gist.github.com/RudaGabriel/50499db214cfdf871696c0b410c73e2c/raw/instagram-dfyb.user.js";
const UPSTREAM_CHECK_KEY="rg_upstream_code_check";
let rgUpstreamLock=false;
const getUpstreamState=()=>{try{return JSON.parse(localStorage.getItem(UPSTREAM_CHECK_KEY)||"{}")||{}}catch{return{}}};
const setUpstreamState=o=>{try{localStorage.setItem(UPSTREAM_CHECK_KEY,JSON.stringify(o||{}))}catch{}};
const hashUpstreamCode=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(16).padStart(8,"0")};
const getLocalUpstreamCode=()=>{
    const source=Function.prototype.toString.call(GETFL);
    const match=source.match(/^function GETFL\s*\(\s*\)\s*\{\s*([\s\S]*?)\s*\}\s*$/);
    return match?match[1].trim():"";
};
const RG_REPO="RudaGabriel/instagram-unfollowers";
const RG_INSTALL_URL=`https://github.com/${RG_REPO}/releases/download/latest/instagram-unfollowers.user.js`;
const GH_ACTIONS_STATUS_URL=`https://raw.githubusercontent.com/${RG_REPO}/main/status/latest.json`;
const rgValidHash=h=>typeof h==="string"&&/^[0-9a-f]{8}$/.test(h);
const readUpstreamStatus=cb=>{
    const url=GH_ACTIONS_STATUS_URL+(GH_ACTIONS_STATUS_URL.includes("?")?"&":"?")+"t="+Date.now();
    const parse=txt=>{try{const o=JSON.parse(String(txt||""));return o&&typeof o==="object"?o:null}catch{return null}};
    if(typeof GM_xmlhttpRequest==="function"){
        GM_xmlhttpRequest({
            method:"GET",
            url,
            timeout:20000,
            headers:{"Cache-Control":"no-cache","Pragma":"no-cache"},
            onload:r=>{
                if(r.status<200||r.status>=300) return cb(null,"http-"+r.status);
                const o=parse(r.responseText);
                cb(o,o?"":"parse");
            },
            onerror:()=>cb(null,"network"),
            ontimeout:()=>cb(null,"timeout")
        });
        return;
    }
    fetch(url,{cache:"no-store"}).then(r=>{if(!r.ok) throw new Error("http-"+r.status);return r.text()}).then(t=>{const o=parse(t);cb(o,o?"":"parse")}).catch(()=>cb(null,"network"));
};
const getActiveUpstreamCode=getLocalUpstreamCode;
const rgRunBundle=()=>GETFL();
const checkUpstreamUpdates=(silent=true)=>{
    if(rgUpstreamLock) return;
    rgUpstreamLock=true;
    readUpstreamStatus((status,error)=>{
        rgUpstreamLock=false;
        const remoteHash=status?.upstream_hash;
        if(!status||!rgValidHash(remoteHash)){
            setUpstreamState({at:Date.now(),err:error||"status"});
            if(!silent) showCascadeAlert(ptBr?"Não foi possível verificar o código do projeto InstagramUnfollowers.":"Could not check the InstagramUnfollowers project code.","error");
            panelApi?.sync?.();
            return;
        }
        const local=getLocalUpstreamCode();
        const localHash=local?hashUpstreamCode(local):"";
        const available=localHash!==remoteHash;
        setUpstreamState({at:Date.now(),localHash,remoteHash,available,err:""});
        if(available){
            // Se a versão completa já foi publicada, a checagem de versão atualiza sozinha.
            if(status.version&&compareVersion(String(status.version),VERSION)>0) checkUpdates(true);
            else if(!silent) showCascadeAlert(ptBr?"O projeto publicou um novo código e a versão atualizada está sendo preparada.<br>O script será atualizado automaticamente assim que ela estiver disponível.":"The project published new code and the updated version is being prepared.<br>The script will update itself as soon as it's ready.","info");
        }else if(!silent){
            showCascadeAlert(ptBr?"O código do projeto está em dia.":"The project code is up to date.","success");
        }
        panelApi?.sync?.();
    });
};

const rgRequest=options=>new Promise(resolve=>{
    GM_xmlhttpRequest({...options,onload:r=>resolve({ok:r.status>=200&&r.status<300,status:r.status,response:r.response,responseText:String(r.responseText||""),headers:String(r.responseHeaders||"")}),onerror:()=>resolve({ok:false,status:0,response:null,responseText:"",headers:""}),ontimeout:()=>resolve({ok:false,status:0,response:null,responseText:"",headers:""})});
});
// ---------- Autoatualização sem aba ----------
const RG_SELF_KEY="rg_self_script";
const RG_JUST_KEY="rg_just_updated";
const RG_HOSTED_FLAG=typeof RG_HOSTED!=="undefined"&&RG_HOSTED===true;
const RG_INSTANCE=`${Date.now()}-${Math.random().toString(36).slice(2)}`;
const rgAlive=()=>globalThis.__rgActiveInstance===RG_INSTANCE;
const RG_BLOCK_KEY="rg_self_blocked";
let rgSelfFail=null;
const RG_LIVE_KEY="rg_live_version";
let rgLiveListener=null,rgAwaitInstall=0,rgReloadWanted=false;
const rgIdleReload=reason=>{
    if(!rgAlive()) return;
    rgReloadWanted=true;
    if(rgIsBusy()||localStorage.getItem("__rg_reload_guard__")===String(Math.floor(Date.now()/30000))) return;
    try{localStorage.setItem("__rg_reload_guard__",String(Math.floor(Date.now()/30000)));}catch{}
    console.info("[RG Tools] recarregando para aplicar a versão instalada:",reason);
    location.reload();
};
const rgFallbackFor=remote=>{if(!remote) return false;if(rgSelfFail&&rgSelfFail.version===remote) return true;const b=gmGet(RG_BLOCK_KEY,null);return !!(b&&b.version===remote);};
const rgInstallLink=v=>`<a class="rg-updlink" data-rg-install="1" href="${RG_INSTALL_URL}" target="_blank" rel="noopener noreferrer">${ptBr?"Instalar a versão "+rgEsc(v||""):"Install version "+rgEsc(v||"")}</a>`;
let rgMainObs=null,rgCheckInterval=null,rgMutTimer=0,rgSelfLock=false,rgPendingSelf=null,rgMenuId=null;
const gmGet=(k,d)=>{try{return typeof GM_getValue==="function"?GM_getValue(k,d):d}catch{return d}};
const gmSet=(k,v)=>{try{if(typeof GM_setValue==="function") GM_setValue(k,v)}catch{}};
const gmDel=k=>{try{if(typeof GM_deleteValue==="function") GM_deleteValue(k)}catch{}};
const RG_GM_NAMES=["GM_xmlhttpRequest","GM_info","GM_getValue","GM_setValue","GM_deleteValue","GM_registerMenuCommand","GM_unregisterMenuCommand","GM_addValueChangeListener","GM_removeValueChangeListener","RG_HOSTED"];
// Executa um userscript completo (versão baixada) no mesmo contexto, com as APIs do gerenciador.
const rgExecScript=(code,version)=>{
    const baseInfo=typeof GM_info==="object"&&GM_info?GM_info:{};
    const info={...baseInfo,script:{...(baseInfo.script||{}),version}};
    const fn=new Function(...RG_GM_NAMES,code);
    fn(typeof GM_xmlhttpRequest==="function"?GM_xmlhttpRequest:undefined,info,typeof GM_getValue==="function"?GM_getValue:undefined,typeof GM_setValue==="function"?GM_setValue:undefined,typeof GM_deleteValue==="function"?GM_deleteValue:undefined,typeof GM_registerMenuCommand==="function"?GM_registerMenuCommand:undefined,typeof GM_unregisterMenuCommand==="function"?GM_unregisterMenuCommand:undefined,typeof GM_addValueChangeListener==="function"?GM_addValueChangeListener:undefined,typeof GM_removeValueChangeListener==="function"?GM_removeValueChangeListener:undefined,true);
};
// Valida o texto de uma versão nova: cabeçalho, versão maior, GETFL() com código e sintaxe.
const rgValidateScript=(text,expectedVersion)=>{
    const t=String(text||"").replace(/^\uFEFF/,"");
    if(!t.startsWith("// ==UserScript==")) return {ok:false,err:"header"};
    const vm=t.match(/^\/\/ @version\s+([0-9]+(?:\.[0-9]+)*)\s*$/m);
    if(!vm) return {ok:false,err:"version"};
    const version=vm[1];
    if(expectedVersion&&version!==expectedVersion) return {ok:false,err:"version-mismatch"};
    if(compareVersion(version,VERSION)<=0) return {ok:false,err:"not-newer"};
    const block=t.match(/function GETFL\s*\(\s*\)\s*\{\s*([\s\S]*?)\n\};(?=\s*\nlet Working)/);
    if(!block||!block[1].trim()) return {ok:false,err:"bundle"};
    const blk=gmGet(RG_BLOCK_KEY,null);
    if(blk&&Date.now()-(blk.at||0)<86400000) return {ok:false,err:"blocked",detail:"bloqueio registrado nas últimas 24 horas"};
    try{new Function(...RG_GM_NAMES,t)}catch(e){
        const msg=String(e&&e.message||e);
        const csp=(e&&e.name==="EvalError")||/unsafe-eval|content security|refused to evaluate|not allowed/i.test(msg);
        console.warn("[RG Tools] a nova versão não pôde ser compilada:",e);
        return {ok:false,err:csp?"blocked":"syntax",detail:msg};
    }
    return {ok:true,version,code:t};
};
// Encerra esta instância: tira o painel e os elementos, para observadores e timers.
const rgTeardown=()=>{
    if(globalThis.__rgActiveInstance===RG_INSTANCE) globalThis.__rgActiveInstance=null;
    try{rgMainObs?.disconnect()}catch{}
    try{rgScanObs?.disconnect()}catch{}
    try{rgAdsObs?.disconnect()}catch{}
    rgMainObs=null;rgScanObs=null;rgAdsObs=null;
    [Working,observer,macro,rgCheckInterval].forEach(id=>{if(id) clearInterval(id)});
    Working=null;observer=null;macro=null;rgCheckInterval=null;
    if(rgMutTimer){clearTimeout(rgMutTimer);rgMutTimer=0;}
    if(rgStatusTimer){clearTimeout(rgStatusTimer);rgStatusTimer=null;}
    ["#rg-floating-panel","#rg-style","#rg-toasts",".scrollRGup",".rg-modal-overlay"].forEach(sel=>document.querySelectorAll(sel).forEach(el=>el.remove()));
    panelApi=null;
    if(rgMenuId!=null&&typeof GM_unregisterMenuCommand==="function"){try{GM_unregisterMenuCommand(rgMenuId)}catch{}}
    rgMenuId=null;
    if(rgLiveListener!=null&&typeof GM_removeValueChangeListener==="function"){try{GM_removeValueChangeListener(rgLiveListener)}catch{}}
    rgLiveListener=null;
};
const rgIsBusy=()=>!!macro||!!document.querySelector(".rg-modal-overlay");
// Troca o script em execução pela versão guardada, na hora.
const rgApplyNow=stored=>{
    if(!stored||!rgAlive()) return false;
    if(rgIsBusy()){rgPendingSelf=stored;return false;}
    rgPendingSelf=null;
    gmSet(RG_JUST_KEY,{from:VERSION,to:stored.version,at:Date.now()});
    rgTeardown();
    try{rgExecScript(stored.code,stored.version);return true;}
    catch(e){
        console.error("[RG Tools] a versão nova falhou ao iniciar; voltando para a atual.",e);
        gmDel(RG_SELF_KEY);gmDel(RG_JUST_KEY);
        rgInit();
        showCascadeAlert(ptBr?"A nova versão não pôde ser iniciada e foi descartada. A versão atual permanece em uso.":"The new version could not be started and has been discarded. The current version remains in use.","error");
        return false;
    }
};
// Recebe o texto da versão nova (já baixado), guarda e aplica.
const rgSelfUpdate=(text,remoteVersion,silent)=>{
    if(rgSelfLock) return;
    rgSelfLock=true;
    try{
        const v=rgValidateScript(text,remoteVersion);
        if(!v.ok){
            if(v.err==="not-newer") return;
            if(v.err!=="version-mismatch") rgSelfFail={version:remoteVersion||"",err:v.err};
            panelApi?.sync?.();
            console.warn("[RG Tools] atualização automática não aplicada:",v.err,v.detail||"");
            if(v.err==="blocked") gmSet(RG_BLOCK_KEY,{version:remoteVersion||"",at:Date.now()});
            if(silent) return;
            const M=ptBr?{
                blocked:"O navegador bloqueou a execução direta da nova versão por política de segurança da página.<br>A versão <b>"+rgEsc(remoteVersion||"")+"</b> será instalada pela verificação automática do Tampermonkey. Para instalar agora, utilize o link abaixo ou a opção de verificar atualizações no painel do Tampermonkey.<br>"+rgInstallLink(remoteVersion),
                syntax:"A nova versão publicada contém um erro e não foi aplicada. A versão atual permanece em uso.",
                bundle:"A nova versão publicada está incompleta e não foi aplicada. A versão atual permanece em uso.",
                header:"O arquivo publicado não é um userscript válido e não foi aplicado.",
                version:"Não foi possível identificar a versão do arquivo publicado.",
                "version-mismatch":"A versão baixada difere da versão anunciada. Uma nova tentativa será feita na próxima verificação."
            }:{
                blocked:"The browser blocked direct execution of the new version due to the page's security policy.<br>Version <b>"+rgEsc(remoteVersion||"")+"</b> will be installed by Tampermonkey's automatic check. To install it now, use the link below or the check for updates option in the Tampermonkey dashboard.<br>"+rgInstallLink(remoteVersion),
                syntax:"The published version contains an error and was not applied. The current version remains in use.",
                bundle:"The published version is incomplete and was not applied. The current version remains in use.",
                header:"The published file is not a valid userscript and was not applied.",
                version:"The version of the published file could not be identified.",
                "version-mismatch":"The downloaded version differs from the announced version. Another attempt will be made at the next check."
            };
            showCascadeAlert(M[v.err]||(ptBr?"Não foi possível aplicar a nova versão automaticamente.":"The new version could not be applied automatically."),v.err==="blocked"?"info":"warn");
            return;
        }
        const stored={version:v.version,code:v.code,hash:hashUpstreamCode(v.code),at:Date.now()};
        gmSet(RG_SELF_KEY,stored);
        if(!rgApplyNow(stored)&&rgPendingSelf) msgStatus(ptBr?"Atualização disponível. Ela será aplicada ao término da tarefa atual.":"Update available. It will be applied when the current task finishes.",5000);
    }finally{rgSelfLock=false;}
};
// Na inicialização: se houver versão baixada mais nova que esta, roda ela no lugar.
const rgBootStored=()=>{
    try{
        const s=gmGet(RG_SELF_KEY,null);
        if(!s||typeof s.code!=="string"||typeof s.version!=="string") return false;
        if(hashUpstreamCode(s.code)!==s.hash){gmDel(RG_SELF_KEY);return false;}
        const c=compareVersion(s.version,VERSION);
        if(c<0||(c===0&&!RG_HOSTED_FLAG)){gmDel(RG_SELF_KEY);return false;}
        if(c===0) return false;
        rgExecScript(s.code,s.version);
        return true;
    }catch(e){
        console.error("[RG Tools] versão baixada inválida; usando a instalada.",e);
        gmDel(RG_SELF_KEY);
        return false;
    }
};
const css=`
#rg-floating-panel,#rg-toasts,.rg-modal-overlay,.scrollRGup{--rg-a1:#6366f1;--rg-a2:#8b5cf6;--rg-bg:rgba(17,17,23,.9);--rg-card:rgba(255,255,255,.035);--rg-line:rgba(255,255,255,.08);--rg-line2:rgba(255,255,255,.14);--rg-text:#ececf1;--rg-muted:#9a9aa8;--rg-font:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif}
.rg-svg{display:block;flex:0 0 auto}
.rg-t-success{--t-fg:#34d399;--t-bg:rgba(52,211,153,.14)}
.rg-t-error{--t-fg:#f87171;--t-bg:rgba(248,113,113,.14)}
.rg-t-warn{--t-fg:#fbbf24;--t-bg:rgba(251,191,36,.14)}
.rg-t-info{--t-fg:#818cf8;--t-bg:rgba(129,140,248,.14)}
.rg-t-update{--t-fg:#c4b5fd;--t-bg:rgba(139,92,246,.18)}
#rg-floating-panel{z-index:2147483646;position:fixed;top:90px;left:24px;width:300px;max-width:calc(100vw - 32px);border-radius:18px;background:var(--rg-bg);-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);border:1px solid var(--rg-line);box-shadow:0 22px 50px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.05);font-family:var(--rg-font);font-size:13px;color:var(--rg-text);overflow:hidden;user-select:none;-webkit-font-smoothing:antialiased}
#rg-floating-panel *{box-sizing:border-box}
#rg-floating-panel button{font-family:inherit}
#rg-floating-panel .rg-head{display:flex;align-items:center;gap:10px;padding:12px 10px 12px 12px;border-bottom:1px solid var(--rg-line);cursor:grab}
#rg-floating-panel .rg-head:active{cursor:grabbing}
#rg-floating-panel .rg-brand{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--rg-a1),var(--rg-a2));box-shadow:0 4px 14px rgba(139,92,246,.35);flex:0 0 auto}
#rg-floating-panel .rg-titlewrap{flex:1;min-width:0;line-height:1.2}
#rg-floating-panel .rg-title{font-weight:650;font-size:13.5px;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#rg-floating-panel .rg-sub{font-size:11px;color:var(--rg-muted)}
#rg-floating-panel .rg-mini{display:flex;gap:2px;flex:0 0 auto;margin-left:auto}
#rg-floating-panel .rg-iconbtn{width:30px;height:30px;border-radius:9px;border:0;background:transparent;color:var(--rg-muted);display:grid;place-items:center;cursor:pointer;transition:background .15s ease,color .15s ease}
#rg-floating-panel .rg-iconbtn:hover{background:rgba(255,255,255,.07);color:var(--rg-text)}
#rg-floating-panel .rg-updicon{display:grid;place-items:center;transform-origin:50% 50%}
#rg-floating-panel .rg-updicon.rg-spin{animation:rgspin .9s linear infinite}
@keyframes rgspin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
#rg-floating-panel .rg-body{padding:12px;display:flex;flex-direction:column;gap:10px}
#rg-floating-panel.rg-min .rg-body{display:none}
#rg-floating-panel.rg-rowmin{width:auto}
#rg-floating-panel.rg-rowmin .rg-head{border-bottom:0;padding:8px}
#rg-floating-panel.rg-rowmin .rg-titlewrap{display:none}
#rg-floating-panel.rg-rowmin .rg-brand,#rg-floating-panel.rg-rowmin .rg-cfgbtn{display:none}
#rg-floating-panel.rg-rowmin .rg-mini{margin-left:0}
#rg-floating-panel .rg-statusbar{display:flex;align-items:center;gap:9px;padding:9px 12px;border-radius:12px;background:var(--rg-card);border:1px solid var(--rg-line);font-size:12px}
#rg-floating-panel .rg-led{width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 0 3px rgba(52,211,153,.16);flex:0 0 auto}
#rg-floating-panel .rg-led.rg-busy{background:#fbbf24;box-shadow:0 0 0 3px rgba(251,191,36,.18);animation:rgpulse 1.4s ease-in-out infinite}
@keyframes rgpulse{50%{opacity:.45}}
#rg-floating-panel .rg-status{font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
#rg-floating-panel .rg-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
#rg-floating-panel .rg-grid>*,#rg-floating-panel .rg-body>*{min-width:0}
#rg-floating-panel .rg-btn{display:flex;align-items:center;gap:8px;min-height:40px;padding:9px 11px;border-radius:12px;border:1px solid var(--rg-line);background:rgba(255,255,255,.04);color:var(--rg-text);font-size:12px;font-weight:550;text-align:left;cursor:pointer;transition:background .15s ease,border-color .15s ease,transform .12s ease,filter .15s ease}
#rg-floating-panel .rg-btn .rg-svg{color:var(--rg-muted);transition:color .15s ease}
#rg-floating-panel .rg-btn:hover{background:rgba(255,255,255,.07);border-color:var(--rg-line2)}
#rg-floating-panel .rg-btn:hover .rg-svg{color:var(--rg-text)}
#rg-floating-panel .rg-btn:active{transform:scale(.98)}
#rg-floating-panel .rg-lbl{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#rg-floating-panel .rg-btn.rg-primary .rg-lbl{flex:0 1 auto}
#rg-floating-panel .rg-btn[aria-pressed]::after{content:"";flex:0 0 auto;width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.22);transition:background .15s ease,box-shadow .15s ease}
#rg-floating-panel .rg-btn[aria-pressed="true"]::after{background:#a78bfa;box-shadow:0 0 0 3px rgba(167,139,250,.2)}
#rg-floating-panel .rg-btn.rg-primary{grid-column:1/-1;justify-content:center;font-weight:600;font-size:12.5px;color:#fff;border-color:transparent;background:linear-gradient(135deg,var(--rg-a1),var(--rg-a2));box-shadow:0 8px 20px rgba(139,92,246,.28)}
#rg-floating-panel .rg-btn.rg-primary .rg-svg{color:#fff}
#rg-floating-panel .rg-btn.rg-primary:hover{filter:brightness(1.08)}
#rg-floating-panel .rg-btn.rg-on{background:rgba(139,92,246,.12);border-color:rgba(139,92,246,.38)}
#rg-floating-panel .rg-btn.rg-on .rg-svg{color:#c4b5fd}
#rg-floating-panel .rg-btn.rg-danger{background:rgba(248,113,113,.1);border-color:rgba(248,113,113,.32)}
#rg-floating-panel .rg-btn.rg-danger .rg-svg{color:#fca5a5}
#rg-floating-panel .rg-btn:disabled{opacity:.5;cursor:not-allowed;transform:none;filter:none}
#rg-floating-panel .rg-setting{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:var(--rg-card);border:1px solid var(--rg-line)}
#rg-floating-panel .rg-setting-ico{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:rgba(139,92,246,.14);color:#c4b5fd;flex:0 0 auto}
#rg-floating-panel .rg-setting-txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
#rg-floating-panel .rg-setting-txt b{font-size:12px;font-weight:600}
#rg-floating-panel .rg-setting-txt span{font-size:11px;color:var(--rg-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#rg-floating-panel .rg-setting-txt span.rg-updstate{white-space:normal;overflow-wrap:anywhere;line-height:1.4}
#rg-floating-panel .rg-updlink,.rg-toast .rg-updlink{color:#c4b5fd;font-weight:600;text-decoration:underline;text-underline-offset:2px;pointer-events:auto}
#rg-floating-panel .rg-updlink:hover,.rg-toast .rg-updlink:hover{color:#fff}
#rg-floating-panel .rg-link{color:#c4b5fd;font-weight:600;text-decoration:none;margin-left:4px}
#rg-floating-panel .rg-link:hover{text-decoration:underline}
#rg-floating-panel .rg-toggle{width:38px;height:22px;border-radius:999px;background:rgba(255,255,255,.14);position:relative;cursor:pointer;flex:0 0 auto;transition:background .2s ease}
#rg-floating-panel .rg-toggle:before{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.35);transition:transform .2s cubic-bezier(.2,.8,.2,1)}
#rg-floating-panel .rg-toggle.rg-on{background:linear-gradient(135deg,var(--rg-a1),var(--rg-a2))}
#rg-floating-panel .rg-toggle.rg-on:before{transform:translateX(16px)}
#rg-floating-panel .rg-small{font-size:11px;color:var(--rg-muted);line-height:1.5;padding:0 2px}
#rg-floating-panel .rg-small code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:10.5px;padding:1px 5px;border-radius:5px;background:rgba(255,255,255,.07);color:var(--rg-text)}
#rg-floating-panel .rg-btn:focus-visible,#rg-floating-panel .rg-iconbtn:focus-visible,#rg-floating-panel .rg-toggle:focus-visible,.scrollRGup:focus-visible,.rg-toast-x:focus-visible,.rg-toasts-clear:focus-visible,.rg-modal button:focus-visible{outline:2px solid #a78bfa;outline-offset:2px}
.scrollRGup{position:fixed;bottom:22px;left:50%;margin-left:-22px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:#fff;background:var(--rg-bg);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid rgba(167,139,250,.55);box-shadow:0 10px 26px rgba(0,0,0,.45),0 0 0 3px rgba(139,92,246,.14),0 0 18px rgba(139,92,246,.35);opacity:0;transform:translateY(16px);transition:opacity .3s ease,transform .3s ease,background .15s ease;z-index:2147483646}
.scrollRGup.show{opacity:1;transform:translateY(0)}
.scrollRGup.rg-in{animation:rgUpIn .55s cubic-bezier(.2,.9,.3,1.25) backwards,rgUpPulse 1.1s ease-out .55s 2}
.scrollRGup.rg-out{animation:rgUpOut .32s cubic-bezier(.4,0,.8,.4) both}
@keyframes rgUpIn{0%{opacity:0;transform:translateY(28px) scale(.6)}60%{opacity:1;transform:translateY(-6px) scale(1.08)}100%{opacity:1;transform:translateY(0) scale(1)}}
@keyframes rgUpOut{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(22px) scale(.7)}}
@keyframes rgUpPulse{0%{box-shadow:0 10px 26px rgba(0,0,0,.45),0 0 0 0 rgba(139,92,246,.55),0 0 18px rgba(139,92,246,.35)}100%{box-shadow:0 10px 26px rgba(0,0,0,.45),0 0 0 14px rgba(139,92,246,0),0 0 18px rgba(139,92,246,.35)}}
.scrollRGup.hide{opacity:0;transform:translateY(16px);pointer-events:none}
.scrollRGup:hover{background:linear-gradient(135deg,var(--rg-a1),var(--rg-a2));border-color:transparent}
.scrollRGup.show:active{transform:scale(.94)}
#rg-toasts{position:fixed;top:16px;right:16px;z-index:2147483647;display:flex;flex-direction:column;gap:10px;width:min(370px,calc(100vw - 32px));pointer-events:none;font-family:var(--rg-font)}
.rg-toasts-clear{align-self:flex-end;pointer-events:auto;display:none;gap:6px;align-items:center;padding:6px 11px;border-radius:999px;border:1px solid var(--rg-line2);background:var(--rg-bg);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:#c7c7d1;font:600 12px var(--rg-font);cursor:pointer;transition:color .15s ease,border-color .15s ease}
.rg-toasts-clear:hover{color:#fff;border-color:rgba(255,255,255,.24)}
.rg-toast{pointer-events:auto;position:relative;display:flex;gap:11px;align-items:flex-start;padding:12px 10px 14px 12px;border-radius:14px;background:rgba(20,20,27,.94);-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);border:1px solid var(--rg-line);box-shadow:0 14px 34px rgba(0,0,0,.38),inset 0 1px 0 rgba(255,255,255,.04);color:var(--rg-text);font-size:12.5px;line-height:1.5;overflow:hidden;animation:rgtoastin .32s cubic-bezier(.2,.8,.2,1);-webkit-font-smoothing:antialiased}
.rg-toast.rg-out{animation:rgtoastout .24s ease forwards}
@keyframes rgtoastin{from{opacity:0;transform:translateX(24px) scale(.98)}to{opacity:1;transform:none}}
@keyframes rgtoastout{to{opacity:0;transform:translateX(24px) scale(.98)}}
.rg-toast-ico{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:var(--t-bg);color:var(--t-fg);flex:0 0 auto}
.rg-toast-msg{flex:1;min-width:0;padding-top:5px;word-wrap:break-word;overflow-wrap:anywhere}
.rg-toast-msg b{font-weight:650;color:#fff}
.rg-toast-msg a{color:#a5b4fc;text-decoration:underline;text-underline-offset:2px}
.rg-toast-x{width:26px;height:26px;border-radius:8px;border:0;background:transparent;color:#8b8b98;display:grid;place-items:center;cursor:pointer;flex:0 0 auto;transition:background .15s ease,color .15s ease}
.rg-toast-x:hover{background:rgba(255,255,255,.07);color:#fff}
.rg-toast-bar{position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--t-fg);opacity:.6;transform-origin:left center;animation:rgtoastbar linear forwards}
@keyframes rgtoastbar{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.rg-modal-overlay{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(8,8,12,.58);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);font-family:var(--rg-font);animation:rgfade .2s ease}
@keyframes rgfade{from{opacity:0}}
.rg-modal{width:min(440px,100%);border-radius:18px;background:#15151c;border:1px solid var(--rg-line);box-shadow:0 30px 80px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.05);padding:22px;color:var(--rg-text);text-align:left;animation:rgpop .26s cubic-bezier(.2,.8,.2,1);-webkit-font-smoothing:antialiased}
@keyframes rgpop{from{opacity:0;transform:translateY(8px) scale(.97)}}
.rg-modal-ico{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--t-bg);color:var(--t-fg);margin-bottom:14px}
.rg-modal-msg{font-size:13.5px;line-height:1.6;color:#d4d4dc}
.rg-modal-msg b{color:#fff;font-weight:650}
.rg-modal-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:22px;flex-wrap:wrap}
.rg-modal-actions button{min-height:38px;padding:0 16px;border-radius:11px;font:600 13px var(--rg-font);cursor:pointer;transition:background .15s ease,filter .15s ease,border-color .15s ease}
.rg-modal-cancel{background:transparent;color:#c7c7d1;border:1px solid var(--rg-line2)}
.rg-modal-cancel:hover{background:rgba(255,255,255,.06);color:#fff}
.rg-cfg-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid var(--rg-line)}
.rg-cfg-row:first-of-type{border-top:0}
.rg-cfg-row label{font-size:13px;color:#e4e4ea;line-height:1.35}
.rg-cfg-row small{display:block;font-size:11px;color:var(--rg-muted)}
.rg-cfg-row input[type=number]{width:84px;min-height:34px;padding:0 10px;border-radius:9px;border:1px solid var(--rg-line2);background:rgba(255,255,255,.04);color:#fff;font:500 13px var(--rg-font);text-align:right}
.rg-cfg-row input[type=number]:focus{outline:2px solid #a78bfa;outline-offset:1px}
.rg-cfg-row input[type=checkbox]{width:18px;height:18px;accent-color:#8b5cf6}
.rg-cfg-title{font-size:15px;font-weight:650;color:#fff;margin-bottom:6px}
.rg-cfg-reset{margin-right:auto;background:transparent;color:#c7c7d1;border:1px solid var(--rg-line2)}
.rg-modal-confirm{border:0;color:#fff;background:linear-gradient(135deg,var(--rg-a1),var(--rg-a2));box-shadow:0 8px 20px rgba(139,92,246,.3)}
.rg-modal-confirm:hover{filter:brightness(1.08)}
.rg-modal.rg-t-warn .rg-modal-confirm{background:linear-gradient(135deg,#f59e0b,#ef4444);box-shadow:0 8px 20px rgba(239,68,68,.28)}
article.results-container .result-item.reduzed{zoom:70%;}
html.rg-antiads main,html.rg-antiads main *{overflow-anchor:none!important}
html.rg-antiads article[data-rg-adhide="1"],html.rg-antiads article:has(a[href*="facebook.com/ads"]){display:block!important;height:1px!important;min-height:0!important;max-height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important;margin:0!important;padding:0!important;border:0!important}
@media (prefers-reduced-motion:reduce){.scrollRGup.rg-in,.scrollRGup.rg-out{animation:none!important}#rg-floating-panel *,.scrollRGup,.rg-toast,.rg-modal,.rg-modal-overlay{transition:none!important;animation-duration:.01ms!important}#rg-floating-panel .rg-updicon.rg-spin,#rg-floating-panel .rg-led.rg-busy{animation:none}.rg-toast-bar{display:none}}
`;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const getPos=()=>{try{return JSON.parse(localStorage.getItem(LS.panelPos)||"{}")}catch{return{}}};
const setPos=(x,y)=>localStorage.setItem(LS.panelPos,JSON.stringify({x,y}));
const msgStatus=(msg,holdMs=3000)=>{
    const el=document.querySelector("#rg-floating-panel .rg-status");
    const m=String(msg||"").trim()||(ptBr?"Pronto":"Ready");
    rgStatusMsg=m;
    rgStatusLock=Date.now()+Math.max(0,holdMs);
    if(el) el.textContent=m;
    if(rgStatusTimer) clearTimeout(rgStatusTimer);
    rgStatusTimer=setTimeout(()=>{rgStatusLock=0;panelApi?.sync?.();},Math.max(0,holdMs));
    return true;
};
const ensureStyle=()=>{if(document.querySelector("#rg-style")) return;const s=document.createElement("style");s.id="rg-style";s.textContent=css;(document.head||document.documentElement).appendChild(s);};
const ensureZoom=()=>{const on=localStorage.getItem(LS.zoom)==="true";const resultados = document.querySelectorAll("article.results-container .result-item");resultados.forEach(e=>{e.classList.toggle("reduzed",on)});};
const ensureScrollTop=()=>{let b=document.querySelector(".scrollRGup");if(!b){b=document.createElement("button");b.className="scrollRGup hide";b.type="button";b.setAttribute("aria-label",ptBr?"Voltar ao topo":"Back to top");b.innerHTML=rgSvg("arrowUp",20);document.body.appendChild(b);}if(!b.dataset.rgInit){b.dataset.rgInit="1";b.dataset.rgvis="0";const update=()=>{const enabled=localStorage.getItem(LS.scrollUp)!=="false";if(!enabled){b.style.display="none";b.classList.add("hide");b.classList.remove("show","rg-in","rg-out");b.dataset.rgvis="0";return;}b.style.display="";const should=window.scrollY>200;const vis=b.dataset.rgvis==="1";if(should&&!vis){b.classList.remove("hide","rg-out");void b.offsetWidth;b.classList.add("show","rg-in");b.dataset.rgvis="1";}else if(!should&&vis){b.classList.remove("show","rg-in");void b.offsetWidth;b.classList.add("hide","rg-out");b.dataset.rgvis="0";}};b._rgUpdate=update;window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update,{passive:true});b.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));}b._rgUpdate?.();};
function wwm(s) {
    return new Promise(r => {
        if (document.querySelector(s)) return r();
        const o = new MutationObserver(() => {
            if (document.querySelector(s)) {
                o.disconnect();
                r();
            }
        });
        o.observe(document, { childList: true, subtree: true });
    });
}
function esperaGatilho() {
    if (esperaGatilho._rodando) return;
    esperaGatilho._rodando = true;
    const selCont = "article.unfollow-log-container";
    const selMsgs = "article.unfollow-log-container .p-medium";
    const selFim = ".p-medium.clr-green";
    (async () => {
        for (;;) {
            if (!rgAlive()) return;
            await wwm(selCont);
            if (!rgAlive()) return;
            const cont = document.querySelector(selCont);
            if (!cont) continue;
            await new Promise(done => {
                let mo = null;
                const scrollUltimo = () => {
                    const els = document.querySelectorAll(selMsgs);
                    const last = els[els.length - 1];
                    if (last) last.scrollIntoView({behavior:"smooth",block:"center"});
                };
                const tick = () => {
                    scrollUltimo();
                    if (document.querySelector(selFim)) {
                        mo && mo.disconnect();
                        done();
                    }
                };
                mo = new MutationObserver(tick);
                mo.observe(cont, { childList: true, subtree: true });
                tick();
            });
            await new Promise(done => {
                let mo = null;
                const tick = () => {
                    const atual = document.querySelector(selCont);
                    if (!cont.isConnected || atual !== cont || !document.querySelector(selFim)) {
                        mo && mo.disconnect();
                        done();
                    }
                };
                mo = new MutationObserver(tick);
                mo.observe(document, { childList: true, subtree: true });
                tick();
            });
        }
    })();
}
const cascadeAlertCache=new Set();
function showCascadeAlert(message,type="info"){
    const msg=String(message||"").trim();
    if(!msg||cascadeAlertCache.has(msg)) return;
    if(!document.body){setTimeout(()=>showCascadeAlert(message,type),300);return;}
    cascadeAlertCache.add(msg);
    ensureStyle();
    const kind=RG_KIND_ICON[type]?type:"info";
    let wrap=document.getElementById("rg-toasts");
    if(!wrap){
        wrap=document.createElement("div");
        wrap.id="rg-toasts";
        wrap.setAttribute("aria-live","polite");
        document.body.appendChild(wrap);
    }
    let clear=wrap.querySelector(".rg-toasts-clear");
    if(!clear){
        clear=document.createElement("button");
        clear.type="button";
        clear.className="rg-toasts-clear";
        clear.innerHTML=`${rgSvg("trash",14)}<span>${ptBr?"Limpar tudo":"Clear all"}</span>`;
        clear.addEventListener("click",()=>wrap.querySelectorAll(".rg-toast").forEach(t=>t._rgClose?.()));
        wrap.appendChild(clear);
    }
    const DUR=15000;
    const t=document.createElement("div");
    t.className=`rg-toast rg-t-${kind}`;
    t.setAttribute("role",kind==="error"?"alert":"status");
    const formatted=/<a\s/i.test(msg)?msg:msg.replace(/https?:\/\/[^\s<"']+/g,url=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`);
    t.innerHTML=`<div class="rg-toast-ico">${rgSvg(RG_KIND_ICON[kind],16)}</div><div class="rg-toast-msg">${formatted}</div><button type="button" class="rg-toast-x" aria-label="${ptBr?"Fechar":"Close"}">${rgSvg("close",14)}</button><div class="rg-toast-bar"></div>`;
    const bar=t.querySelector(".rg-toast-bar");
    bar.style.animationDuration=`${DUR}ms`;
    let remaining=DUR,started=0,timer=null,closed=false;
    const syncClear=()=>{clear.style.display=wrap.querySelectorAll(".rg-toast:not(.rg-out)").length>1?"inline-flex":"none";};
    const close=()=>{
        if(closed) return;
        closed=true;
        clearTimeout(timer);
        cascadeAlertCache.delete(msg);
        t.classList.add("rg-out");
        syncClear();
        setTimeout(()=>{t.remove();if(!wrap.querySelector(".rg-toast")) wrap.remove();},240);
    };
    const run=()=>{if(closed) return;started=Date.now();clearTimeout(timer);timer=setTimeout(close,remaining);bar.style.animationPlayState="running";};
    const pause=()=>{if(closed) return;clearTimeout(timer);remaining=Math.max(0,remaining-(Date.now()-started));bar.style.animationPlayState="paused";};
    t._rgClose=close;
    t.addEventListener("mouseenter",pause);
    t.addEventListener("mouseleave",run);
    t.querySelector(".rg-toast-x").addEventListener("click",close);
    wrap.insertBefore(t,clear.nextSibling);
    run();
    syncClear();
}
function showNeonAlert(message,buttonText,callback){
    const opts={confirm:ptBr?"Continuar":"Continue",cancel:ptBr?"Cancelar":"Cancel",variant:"info",...(buttonText||{})};
    const kind=RG_KIND_ICON[opts.variant]?opts.variant:"info";
    ensureStyle();
    const overlay=document.createElement("div");
    overlay.className="rg-modal-overlay";
    overlay.setAttribute("role","dialog");
    overlay.setAttribute("aria-modal","true");
    overlay.innerHTML=`<div class="rg-modal rg-t-${kind}"><div class="rg-modal-ico">${rgSvg(RG_KIND_ICON[kind],20)}</div><div class="rg-modal-msg">${message}</div><div class="rg-modal-actions"><button type="button" class="rg-modal-cancel">${rgEsc(opts.cancel)}</button><button type="button" class="rg-modal-confirm">${rgEsc(opts.confirm)}</button></div></div>`;
    let fechado=false;
    const onKey=e=>{if(e.key==="Escape"){e.preventDefault();fechar(false);}};
    const fechar=ok=>{
        if(fechado) return;
        fechado=true;
        document.removeEventListener("keydown",onKey,true);
        overlay.remove();
        try{if(typeof callback==="function") callback(ok)}catch(e){console.error(e)}
    };
    overlay.querySelector(".rg-modal-confirm").addEventListener("click",()=>fechar(true));
    overlay.querySelector(".rg-modal-cancel").addEventListener("click",()=>fechar(false));
    overlay.addEventListener("click",e=>{if(e.target===overlay) fechar(false);});
    document.addEventListener("keydown",onKey,true);
    (document.body||document.documentElement).appendChild(overlay);
    overlay.querySelector(".rg-modal-confirm").focus();
}
function openSettings(){
    if(document.querySelector(".rg-modal-overlay")) return;
    ensureStyle();
    const c=rgSettings();
    const T=ptBr?{
        t:"Configurações",fm:"Intervalo do follow contínuo",fmh:"Minutos entre cada ação (1 a 60)",fh:"Limite de follows por hora",fhh:"Entre 1 e 60",fd:"Limite de follows a cada 24 horas",fdh:"Entre 1 e 500",au:"Verificar atualizações automaticamente",auh:"Quando desativado, a verificação ocorre apenas pelo botão do painel",uh:"Frequência da verificação",uhh:"Horas entre verificações (1 a 24)",def:"Restaurar padrões",save:"Salvar",cancel:"Cancelar",ok:"As configurações foram salvas.",warn:"Valores acima de 20 follows por hora ou 100 por dia aumentam o risco de bloqueio da conta."
    }:{
        t:"Settings",fm:"Continuous follow interval",fmh:"Minutes between actions (1 to 60)",fh:"Follow limit per hour",fhh:"Between 1 and 60",fd:"Follow limit every 24 hours",fdh:"Between 1 and 500",au:"Check for updates automatically",auh:"When disabled, checks happen only through the panel button",uh:"Check frequency",uhh:"Hours between checks (1 to 24)",def:"Restore defaults",save:"Save",cancel:"Cancel",ok:"The settings have been saved.",warn:"Values above 20 follows per hour or 100 per day increase the risk of an account block."
    };
    const num=(id,v,l,h,[mi,ma])=>`<div class="rg-cfg-row"><label for="rg-cfg-${id}">${l}<small>${h}</small></label><input type="number" id="rg-cfg-${id}" min="${mi}" max="${ma}" step="1" value="${v}"></div>`;
    const overlay=document.createElement("div");
    overlay.className="rg-modal-overlay";
    overlay.setAttribute("role","dialog");
    overlay.setAttribute("aria-modal","true");
    overlay.setAttribute("aria-label",T.t);
    overlay.innerHTML=`<div class="rg-modal rg-t-info"><div class="rg-modal-ico">${rgSvg("sliders",20)}</div><div class="rg-cfg-title">${T.t}</div>
        ${num("followMin",c.followMin,T.fm,T.fmh,RG_SET_LIM.followMin)}
        ${num("followHour",c.followHour,T.fh,T.fhh,RG_SET_LIM.followHour)}
        ${num("followDay",c.followDay,T.fd,T.fdh,RG_SET_LIM.followDay)}
        <div class="rg-cfg-row"><label for="rg-cfg-autoUpd">${T.au}<small>${T.auh}</small></label><input type="checkbox" id="rg-cfg-autoUpd" ${c.autoUpd?"checked":""}></div>
        ${num("updHours",c.updHours,T.uh,T.uhh,RG_SET_LIM.updHours)}
        <div class="rg-modal-actions"><button type="button" class="rg-cfg-reset">${T.def}</button><button type="button" class="rg-modal-cancel">${T.cancel}</button><button type="button" class="rg-modal-confirm">${T.save}</button></div></div>`;
    const q=id=>overlay.querySelector("#rg-cfg-"+id);
    const syncUpd=()=>{q("updHours").disabled=!q("autoUpd").checked;};
    q("autoUpd").addEventListener("change",syncUpd);syncUpd();
    let fechado=false;
    const onKey=e=>{if(e.key==="Escape"){e.preventDefault();fechar();}};
    const fechar=()=>{if(fechado) return;fechado=true;document.removeEventListener("keydown",onKey,true);overlay.remove();};
    overlay.querySelector(".rg-cfg-reset").addEventListener("click",()=>{
        for(const k of Object.keys(RG_SET_LIM)) q(k).value=RG_SET_DEF[k];
        q("autoUpd").checked=RG_SET_DEF.autoUpd;syncUpd();
    });
    overlay.querySelector(".rg-modal-cancel").addEventListener("click",fechar);
    overlay.addEventListener("click",e=>{if(e.target===overlay) fechar();});
    overlay.querySelector(".rg-modal-confirm").addEventListener("click",()=>{
        const o={autoUpd:!!q("autoUpd").checked};
        for(const k of Object.keys(RG_SET_LIM)){const n=Math.round(Number(q(k).value));const [mi,ma]=RG_SET_LIM[k];o[k]=Number.isFinite(n)?Math.min(ma,Math.max(mi,n)):RG_SET_DEF[k];}
        if(o.followHour>o.followDay) o.followHour=o.followDay;
        rgSaveSettings(o);
        fechar();
        if(Working){clearInterval(Working);Working=null;startFollowLoop();}
        rgApplyUpdTimer?.();
        showCascadeAlert(o.followHour>20||o.followDay>100?`${T.ok}<br>${T.warn}`:T.ok,o.followHour>20||o.followDay>100?"warn":"success");
    });
    document.addEventListener("keydown",onKey,true);
    (document.body||document.documentElement).appendChild(overlay);
    q("followMin").focus();
}
let rgApplyUpdTimer=null;
const waitForElement=(selector,timeout=120000)=>new Promise(resolve=>{
    const start=Date.now();
    const tick=()=>{
        const el=document.querySelector(selector);
        if(el) return resolve(el);
        if(Date.now()-start>=timeout) return resolve(null);
        requestAnimationFrame(tick);
    };
    tick();
});
document.addEventListener("click",e=>{
    if(e.target instanceof Element&&e.target.closest(".pagination-controls a")) window.scrollTo({top:0,left:0,behavior:"smooth"});
},true);
const findLastOffsetParent=element=>{
    let lastValidElement=null;
    while(element){
        if(element.children&&element.children.length<3) lastValidElement=element;
        else break;
        element=element.offsetParent;
    }
    let currentElement=lastValidElement;
    while(currentElement){
        if((currentElement.children?.length||0)>5) break;
        lastValidElement=currentElement;
        currentElement=currentElement.parentElement;
    }
    if(lastValidElement&&!lastValidElement.querySelector("iframe")) return lastValidElement;
    if(currentElement&&!currentElement.querySelector("script")) return currentElement;
    return element;
};
const inExplorePeople=()=>window.location.pathname.includes("/explore/people/");
const RG_FOLLOW_KEY="__rg_follow_log__";
const RG_SET_KEY="__rg_settings__";
const RG_SET_DEF={followMin:2,followHour:20,followDay:100,autoUpd:true,updHours:1};
const RG_SET_LIM={followMin:[1,60],followHour:[1,60],followDay:[1,500],updHours:[1,24]};
const rgSettings=()=>{
    let o={};
    try{o=JSON.parse(localStorage.getItem(RG_SET_KEY)||"{}")||{};}catch{o={};}
    const r={...RG_SET_DEF};
    for(const k of Object.keys(RG_SET_LIM)){const n=Math.round(Number(o[k]));const [mi,ma]=RG_SET_LIM[k];if(Number.isFinite(n)) r[k]=Math.min(ma,Math.max(mi,n));}
    if(typeof o.autoUpd==="boolean") r.autoUpd=o.autoUpd;
    if(r.followHour>r.followDay) r.followHour=r.followDay;
    return r;
};
const rgSaveSettings=o=>{try{localStorage.setItem(RG_SET_KEY,JSON.stringify(o));}catch{}};
const rgFollowBlockRe=/tente novamente mais tarde|try again later|limitamos|we limit|restringimos|we restrict|a[çc][ãa]o (foi )?bloqueada|action blocked|atividade incomum|unusual activity|suspicious|suspeit/i;
const rgFollowLog=()=>{
    let arr=[];
    try{arr=JSON.parse(localStorage.getItem(RG_FOLLOW_KEY)||"[]");}catch{arr=[];}
    if(!Array.isArray(arr)) arr=[];
    const lim=Date.now()-86400000;
    return arr.filter(t=>typeof t==="number"&&t>lim&&t<=Date.now()+60000);
};
const rgFollowSave=arr=>{try{localStorage.setItem(RG_FOLLOW_KEY,JSON.stringify(arr.slice(-500)));}catch{}};
const rgFollowWait=()=>{
    const arr=rgFollowLog(),now=Date.now(),cfg=rgSettings();
    const hour=arr.filter(t=>t>now-3600000);
    if(arr.length>=cfg.followDay) return {kind:"day",until:arr[arr.length-cfg.followDay]+86400000};
    if(hour.length>=cfg.followHour) return {kind:"hour",until:hour[hour.length-cfg.followHour]+3600000};
    return null;
};
let rgFollowNoticeAt=0;
const RG_FOLLOW_RELOADS="__rg_follow_reloads__";
const rgFollowReload=()=>{
    let arr=[];
    try{arr=JSON.parse(localStorage.getItem(RG_FOLLOW_RELOADS)||"[]");}catch{arr=[];}
    if(!Array.isArray(arr)) arr=[];
    const now=Date.now();
    arr=arr.filter(t=>typeof t==="number"&&now-t<600000);
    if(arr.length>=3){
        try{localStorage.removeItem(RG_FOLLOW_RELOADS);}catch{}
        stopFollowLoop(true);
        showNeonAlert(ptBr
            ?"O follow contínuo foi interrompido porque a página precisou ser recarregada várias vezes seguidas sem exibir a lista de sugestões.<br>Verifique se a página /explore/people/ carrega normalmente e ative o follow contínuo novamente."
            :"Continuous follow was stopped because the page had to be reloaded several times in a row without showing the suggestions list.<br>Check that /explore/people/ loads normally and enable continuous follow again.",{variant:"warn"});
        return;
    }
    arr.push(now);
    try{localStorage.setItem(RG_FOLLOW_RELOADS,JSON.stringify(arr));}catch{}
    window.location.reload();
};
const startFollowLoop=()=>{
    if(!inExplorePeople()) return;
    if(localStorage.getItem(LS.seguir)!=="sim") return;
    const tick=()=>{
        if(!rgAlive()||!inExplorePeople()) return;
        if(localStorage.getItem(LS.seguir)!=="sim") return;
        const dialogs=[...document.querySelectorAll('div[role="dialog"]')];
        const bloqueio=dialogs.find(d=>rgFollowBlockRe.test(d.textContent||""));
        if(bloqueio){
            stopFollowLoop(true);
            showNeonAlert(ptBr
                ?"O Instagram exibiu um aviso de limite ou bloqueio de ações. O follow contínuo foi interrompido.<br>Recomenda-se aguardar no mínimo 24 a 48 horas antes de utilizá-lo novamente."
                :"Instagram displayed an action limit or block warning. Continuous follow has been stopped.<br>It is recommended to wait at least 24 to 48 hours before using it again.",{variant:"warn"});
            return;
        }
        const espera=rgFollowWait();
        if(espera){
            if(Date.now()-rgFollowNoticeAt>600000){
                rgFollowNoticeAt=Date.now();
                const quando=new Date(espera.until).toLocaleTimeString(ptBr?"pt-BR":"en-US",{hour:"2-digit",minute:"2-digit"});
                showCascadeAlert(ptBr
                    ?(espera.kind==="day"?`Limite diário de ${rgSettings().followDay} follows atingido. O follow contínuo será retomado às ${quando}.`:`Limite de ${rgSettings().followHour} follows por hora atingido. O follow contínuo será retomado às ${quando}.`)
                    :(espera.kind==="day"?`Daily limit of ${rgSettings().followDay} follows reached. Continuous follow will resume at ${quando}.`:`Limit of ${rgSettings().followHour} follows per hour reached. Continuous follow will resume at ${quando}.`),"warn");
            }
            return;
        }
        const dialogoComOk=dialogs.find(dialog=>[...dialog.querySelectorAll('button')].some(btn=>btn.textContent.includes('OK')));
        const botoes=dialogoComOk?[...dialogoComOk.querySelectorAll('button')]:[];
        const okButton=dialogoComOk?(botoes.find(btn=>btn.textContent.includes('OK'))||botoes[1]):null;
        const img=document.querySelector('main img[src*="fna.fbcdn.net/v/"], main img[src*=".cdninstagram.com/v/"]');
        if(!img) return;
        const parentDiv=img.closest("div");
        const urlpessoa=parentDiv?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement?.querySelector("div span a")?.href;
        const divtoda=img.closest("div")?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement;
        const spans=divtoda?divtoda.querySelectorAll("span"):[];
        const primeiro=Array.from(spans).find(span=>{const t=span.textContent.trim();return t&&(!urlpessoa||!urlpessoa.includes(t));});
        const nome=(primeiro?.textContent||"").trim()||(ptBr?"(sem nome)":"(no name)");
        const buttonDiv=parentDiv?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement?.querySelector("button div[dir='auto']");
        if(!buttonDiv) return rgFollowReload();
        if(initialButtonText===undefined) initialButtonText=buttonDiv.textContent;
        if(dialogoComOk){findLastOffsetParent(img)?.remove();okButton?.click();}
        if(buttonDiv.textContent!==initialButtonText){
            const rm=findLastOffsetParent(img);
            if(rm) rm.remove();
            initialButtonText=undefined;
            return;
        }
        buttonDiv.click();
        const log=rgFollowLog();log.push(Date.now());rgFollowSave(log);
        const hoje=log.length;
        showCascadeAlert(ptBr?`Solicitação de follow enviada: ${rgEsc(nome)}<br>${rgEsc(urlpessoa||"")}<br>Últimas 24 horas: ${hoje} de ${rgSettings().followDay}`:`Follow request sent: ${rgEsc(nome)}<br>${rgEsc(urlpessoa||"")}<br>Last 24 hours: ${hoje} of ${rgSettings().followDay}`,"success");
    };
    if(!Working){
        showCascadeAlert(ptBr
            ?`O follow contínuo foi ativado.<br>Intervalo entre ações: <b>${rgSettings().followMin} min</b>. Limites: <b>${rgSettings().followHour} por hora</b> e <b>${rgSettings().followDay} a cada 24 horas</b>.`
            :`Continuous follow has been enabled.<br>Interval between actions: <b>${rgSettings().followMin} min</b>. Limits: <b>${rgSettings().followHour} per hour</b> and <b>${rgSettings().followDay} every 24 hours</b>.`,"info");
    }
    if(!observer){
        let semImg=0;
        observer=setInterval(()=>{
            if(localStorage.getItem(LS.seguir)!=="sim"){
                clearInterval(observer);observer=null;
                if(Working){clearInterval(Working);Working=null;}
                panelApi?.sync?.();
                return;
            }
            if(!inExplorePeople()){semImg=0;return;}
            if(rgFollowWait()){semImg=0;return;}
            const img=document.querySelector('main img[src*="fna.fbcdn.net/v/"], main img[src*=".cdninstagram.com/v/"]');
            if(img){semImg=0;return;}
            if(++semImg>=15){semImg=0;rgFollowReload();}
        },1000);
    }
    if(!Working) Working=setInterval(tick,(rgSettings().followMin*60000));
};
const stopFollowLoop=(quiet)=>{
    localStorage.setItem(LS.seguir,"nao");
    if(Working) clearInterval(Working);
    if(observer) clearInterval(observer);
    Working=null;
    observer=null;
    initialButtonText=undefined;
    if(quiet!==true) showCascadeAlert(ptBr?"O follow contínuo foi desativado.":"Continuous follow has been disabled.");
    panelApi?.sync?.();
};
const startMarkAll=()=>{
    if(macro) return;
    if(!document.querySelector(".result-item")) return msgStatus(ptBr?"Não há resultados disponíveis.":"No results are available.");
    showCascadeAlert(ptBr?"A função Marcar todos está em execução.":"The Mark all function is running.");
    macro=setInterval(()=>{
        const naochecado=document.querySelector(".result-item input:not(:checked)");
        const barra = document.querySelector('div[class*="pagination-controls"] span,div[class*="sidebar-pagination"] span');
        // GUARD: elementos de paginação podem não existir no DOM → uso de optional chaining
        const pcEl=document.querySelector(".pagination-controls");
        const spEl=document.querySelector(".sidebar-pagination");
        const proxima=(pcEl?.lastChild)||(spEl?.lastChild?.lastChild)||(barra?.nextElementSibling);
        const pText=barra?.textContent.trim();
        const m=pText?.match(/(\d+)\s*\/\s*(\d+)/);
        const current=m?parseInt(m[1],10):1;
        const total=m?parseInt(m[2],10):1;
        if(naochecado){
            if(naochecado.scrollIntoViewIfNeeded) naochecado.scrollIntoViewIfNeeded();
            else naochecado.scrollIntoView({behavior:"smooth",block:"center"});
            naochecado.click();
        }else if(current!==total&&proxima){
            proxima.click();
        }else{
            showCascadeAlert(ptBr?"Todos os itens foram marcados e não há mais páginas.":"All users have been marked and there are no more pages.","success");
            clearInterval(macro);
            macro=null;
            panelApi?.sync?.();
        }
    },150);
};
const stopMarkAll=()=>{
    if(!macro) return msgStatus(ptBr?"A marcação não está em execução.":"The macro is not running");
    showCascadeAlert(ptBr?"A função Marcar todos foi interrompida pelo usuário.":"The mark all function was stopped by the user");
    clearInterval(macro);
    macro=null;
    panelApi?.sync?.();
};
let setZoomText=()=>{},setScrollUpText=()=>{};
const toggleZoomOut=()=>{
    localStorage.setItem(LS.zoom,localStorage.getItem(LS.zoom)==="true"?"false":"true");
    const on=localStorage.getItem(LS.zoom)==="true";
    showCascadeAlert(ptBr?("Zoom out: "+(on?"Ligado":"Desligado")):("Zoom out: "+(on?"On":"Off")));
    ensureZoom();
    setZoomText(on);
    panelApi?.sync?.();
};
const toggleScrollUp=()=>{
    localStorage.setItem(LS.scrollUp,localStorage.getItem(LS.scrollUp)!=="false"?"false":"true");
    const on=localStorage.getItem(LS.scrollUp)!=="false";
    showCascadeAlert(ptBr?("Scroll up: "+(on?"Ligado":"Desligado")):("Scroll up: "+(on?"On":"Off")));
    ensureScrollTop();
    setScrollUpText(on);
    panelApi?.sync?.();
};
const compareVersion=(a,b)=>{
    const pa=String(a||"").trim().split(".").map(n=>parseInt(n,10)).map(n=>Number.isFinite(n)?n:0);
    const pb=String(b||"").trim().split(".").map(n=>parseInt(n,10)).map(n=>Number.isFinite(n)?n:0);
    const n=Math.max(pa.length,pb.length);
    for(let i=0;i<n;i++){
        const da=pa[i]||0,db=pb[i]||0;
        if(da>db) return 1;
        if(da<db) return -1;
    }
    return 0;
};
const setUpdLast=o=>{try{localStorage.setItem(LS.updLast,JSON.stringify(o||{}))}catch{}};
const getUpdLast=()=>{try{return JSON.parse(localStorage.getItem(LS.updLast)||"{}")}catch{return{}}};
const fmtDT=ts=>{
    const d=new Date(ts);
    const dd=String(d.getDate()).padStart(2,"0");
    const mm=String(d.getMonth()+1).padStart(2,"0");
    const yy=d.getFullYear();
    const hh=String(d.getHours()).padStart(2,"0");
    const mi=String(d.getMinutes()).padStart(2,"0");
    return `${dd}/${mm}/${yy} ${hh}:${mi}`;
};
const setUpdSpin=on=>{
    if(!rgUpdIcon) return;
    rgUpdIcon.classList.toggle("rg-spin",!!on);
};
const checkUpdates=(silent=false)=>{
    const now=Date.now();
    if(now<rgUpdLock) return;
    rgUpdLock=now+1500;
    setUpdSpin(true);
    let text="";
    const done=(ok,remote,err)=>{
        rgUpdLock=0;
        setUpdSpin(false);
        rgUpdLast={ok:!!ok,remote:remote||"",at:Date.now(),err:err||""};
        setUpdLast(rgUpdLast);
        panelApi?.sync?.();
        if(!err&&remote&&compareVersion(remote,VERSION)>0){
            rgSelfUpdate(text,remote,silent);
            return;
        }
        if(silent) return;
        if(err) return showCascadeAlert(ptBr?"Ocorreu um erro ao verificar atualizações.":"Error while checking updates.","error");
        if(!remote) return showCascadeAlert(ptBr?"Não foi possível ler a versão publicada.":"Couldn't read the published version.","error");
        showCascadeAlert(ptBr?`O script já está na versão mais recente.<br>Versão: ${VERSION}`:`You're already on the latest version.<br>Version: ${VERSION}`,"success");
    };
    if(typeof GM_xmlhttpRequest==="function"){
        GM_xmlhttpRequest({
            method:"GET",
            url:GIST_RAW+(GIST_RAW.includes("?")?"&":"?")+"t="+now,
            timeout:20000,
            onload:r=>{
                if(r.status<200||r.status>=300) return done(false,"","http-"+r.status);
                const txt=String(r.responseText||"");
                text=txt;
                const m=txt.match(/^\/\/ @version\s+([0-9]+(?:\.[0-9]+)*)/m);
                done(true,m?m[1]:"",null);
            },
            onerror:()=>done(false,"","net"),
            ontimeout:()=>done(false,"","timeout")
        });
        return;
    }
    fetch(GIST_RAW+(GIST_RAW.includes("?")?"&":"?")+"t="+now,{cache:"no-store"}).then(r=>{if(!r.ok) throw new Error("http-"+r.status);return r.text()}).then(txt=>{
        text=String(txt||"");
        const m=text.match(/^\/\/ @version\s+([0-9]+(?:\.[0-9]+)*)/m);
        done(true,m?m[1]:"",null);
    }).catch(()=>done(false,"","net"));
};
const LS_ANTI_ADS="__rg_antiads__";
let rgAdsObs=null,rgAdsSched=false,rgAdsQ=new Set(),rgAdsTries=new WeakMap();
const RG_ADS_MAX_TRIES=60;
const rgAdsNorm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/\s+/g," ").trim();
const rgAdsRe=/^(SPONSORED|PROMOTED|ADVERTISEMENT|AD|ADS|PATROCINAD[OA]S?|PUBLICIDADE|ANUNCIOS?|PARCERIA PAGA|PAID PARTNERSHIP|CONTEUDO PATROCINADO|PUBLICACAO PATROCINADA)$/;
const rgAdsAnyRe=/(SPONSORED|PATROCINAD|PUBLICIDADE|PAID PARTNERSHIP|PARCERIA PAGA)/;
const rgIsAdLabel=t=>{
    const n=rgAdsNorm(t);
    if(!n||n.length>60||!rgAdsAnyRe.test(n)&&!/^(AD|ADS|PROMOTED|ADVERTISEMENT|ANUNCIOS?)$/.test(n)) return false;
    if(rgAdsRe.test(n)) return true;
    return n.split(/\s*[•·|∙]\s*/).some(p=>rgAdsRe.test(p.trim()));
};
const rgFeedItemOf=el=>{
    if(el&&el.nodeType!==1) el=el.parentElement;
    if(!el||!el.closest) return null;
    if(el.closest("#rg-floating-panel,#rg-toasts,.rg-modal-overlay")) return null;
    return el.closest("article");
};
const rgScanAdItem=item=>{
    if(!item||!item.isConnected) return;
    if(item.getAttribute("data-rg-adhide")==="1") return;
    const tries=(rgAdsTries.get(item)||0)+1;
    rgAdsTries.set(item,tries);
    if(tries>RG_ADS_MAX_TRIES) return;
    let isAd=false,count=0;
    const w=document.createTreeWalker(item,NodeFilter.SHOW_TEXT);
    let node;
    while((node=w.nextNode())&&count<400){
        count++;
        const v=node.nodeValue;
        if(!v||v.length>60) continue;
        if(rgIsAdLabel(v)){isAd=true;break;}
        const par=node.parentElement;
        if(par&&par.childElementCount===0&&par.textContent!==v&&rgIsAdLabel(par.textContent)){isAd=true;break;}
    }
    if(!isAd){
        const lab=item.querySelectorAll("[aria-label]");
        for(let i=0;i<lab.length&&i<60;i++){if(rgIsAdLabel(lab[i].getAttribute("aria-label"))){isAd=true;break;}}
    }
    if(isAd) item.setAttribute("data-rg-adhide","1");
};
const rgQueueAdItem=item=>{
    if(!item||item.getAttribute("data-rg-adhide")==="1") return;
    rgAdsQ.add(item);
    if(rgAdsSched) return;
    rgAdsSched=true;
    requestAnimationFrame(rgRunAdsScan);
};
const rgRunAdsScan=()=>{
    rgAdsSched=false;
    if(localStorage.getItem(LS_ANTI_ADS)!=="true"){rgAdsQ.clear();return;}
    const now=()=>(performance&&performance.now)?performance.now():Date.now();
    const t0=now();
    for(const item of rgAdsQ){
        rgAdsQ.delete(item);
        rgScanAdItem(item);
        if(now()-t0>10) break;
    }
    if(rgAdsQ.size){rgAdsSched=true;requestAnimationFrame(rgRunAdsScan);}
};
const rgScanAllAds=()=>{
    document.querySelectorAll("article").forEach(rgQueueAdItem);
};
function ensureAntiAds(){
    const on=localStorage.getItem(LS_ANTI_ADS)==="true";
    const btn=document.querySelector('#rg-floating-panel [data-act="antiads"]');
    if(btn){
        rgSetToggle(btn,"Anti-ads",on);
    }
    document.documentElement.classList.toggle("rg-antiads",on);
    if(!on){
        if(rgAdsObs){rgAdsObs.disconnect();rgAdsObs=null;}
        document.querySelectorAll('[data-rg-adhide="1"]').forEach(a=>a.removeAttribute("data-rg-adhide"));
        rgAdsTries=new WeakMap();
        rgAdsQ.clear();
        return;
    }
    if(!rgAdsObs){
        rgAdsObs=new MutationObserver(muts=>{
            for(const m of muts){
                const t=m.target;
                if(m.type==="characterData"){const it=rgFeedItemOf(t);if(it) rgQueueAdItem(it);continue;}
                const it=rgFeedItemOf(t);
                if(it){rgQueueAdItem(it);continue;}
                for(const n of m.addedNodes){
                    if(!n||n.nodeType!==1) continue;
                    if(n.matches&&n.matches("article")) rgQueueAdItem(n);
                    if(n.querySelectorAll){
                        n.querySelectorAll("article").forEach(rgQueueAdItem);
                    }
                }
            }
        });
        rgAdsObs.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
    }
    rgScanAllAds();
}
const toggleAntiAds=()=>{
    const on=localStorage.getItem(LS_ANTI_ADS)==="true";
    localStorage.setItem(LS_ANTI_ADS,on?"false":"true");
    rgAdsTries=new WeakMap();
    ensureAntiAds();
    showCascadeAlert(ptBr?("Anti-ads: "+(!on?"Ligado":"Desligado")):("Anti-ads: "+(!on?"On":"Off")));
    panelApi?.sync?.();
};
const ensureApp=()=>{
    if(rgEnsuring||!rgAlive()) return;
    rgEnsuring=true;
    requestAnimationFrame(()=>{
        ensureStyle();
        if(document.body){
            ensureScrollTop();
            if(!document.querySelector("#rg-floating-panel")) panelApi=buildPanel();
            else panelApi?.sync?.();
            ensureAntiAds();
        }
        ensureZoom();
        rgEnsuring=false;
    });
};
const watchRunScan=()=>{
    if(rgScanObs) return;
    rgScanObs=new MutationObserver(()=>{
        if(document.querySelector(".run-scan")){
            rgScanRunning=true;
            panelApi?.setDetectDisabled?.(true);
            ensureApp();
            rgScanObs.disconnect();
            rgScanObs=null;
        }
    });
    rgScanObs.observe(document.documentElement,{childList:true,subtree:true});
};
const buildPanel=()=>{
    if(!document.body||document.querySelector("#rg-floating-panel")) return panelApi;
    const p=document.createElement("div");
    p.id="rg-floating-panel";
    const head=document.createElement("div");
    head.className="rg-head";
    head.innerHTML=`<div class="rg-brand">${rgSvg("logo",17)}</div><div class="rg-titlewrap"><div class="rg-title">RG Tools</div><div class="rg-sub">Instagram</div></div><div class="rg-mini"><button type="button" class="rg-iconbtn" data-act="upd" title="${ptBr?"Verificar atualizações":"Check updates"}" aria-label="${ptBr?"Verificar atualizações":"Check updates"}"><span class="rg-updicon">${rgSvg("refresh")}</span></button><button type="button" class="rg-iconbtn rg-cfgbtn" data-act="cfg" title="${ptBr?"Configurações":"Settings"}" aria-label="${ptBr?"Configurações":"Settings"}">${rgSvg("sliders")}</button><button type="button" class="rg-iconbtn" data-act="min" data-rg-icon="minus" title="${ptBr?"Minimizar":"Minimize"}" aria-label="${ptBr?"Minimizar":"Minimize"}">${rgSvg("minus")}</button></div>`;
    const body=document.createElement("div");
    body.className="rg-body";
    const on=localStorage.getItem(LS.scrollUp)!=="false";
    const antiAdsOn=localStorage.getItem(LS_ANTI_ADS)==="true";
    body.innerHTML=`
        <div class="rg-statusbar"><span class="rg-led"></span><span class="rg-status">${ptBr?"Pronto":"Ready"}</span></div>
        <div class="rg-grid">
            <button type="button" class="rg-btn rg-primary" data-act="detect">${rgSvg("userX")}<span class="rg-lbl">${ptBr?"Detectar Unfollowers":"Detect Unfollowers"}</span></button>
            <button type="button" class="rg-btn" data-act="mark" data-rg-icon="checkSquare">${rgSvg("checkSquare")}<span class="rg-lbl">${ptBr?"Marcar todos":"Mark all"}</span></button>
            <button type="button" class="rg-btn" data-act="antiads">${rgSvg("shield")}<span class="rg-lbl">Anti-ads</span></button>
            <button type="button" class="rg-btn" data-act="zoom">${rgSvg("zoomOut")}<span class="rg-lbl">Zoom out</span></button>
            <button type="button" class="rg-btn" data-act="scrollup">${rgSvg("arrowUp")}<span class="rg-lbl">Scroll up</span></button>
        </div>
        <div class="rg-setting">
            <div class="rg-setting-ico">${rgSvg("userPlus")}</div>
            <div class="rg-setting-txt"><b>${ptBr?"Follow contínuo":"Continuous follow"}</b><span class="rg-followstate">${ptBr?"Desligado":"Off"}</span></div>
            <div class="rg-toggle" data-act="followtoggle" role="switch" tabindex="0" aria-checked="false" title="${ptBr?"Ativar ou desativar o follow contínuo":"Enable or disable continuous follow"}"></div>
        </div>
        <div class="rg-setting">
            <div class="rg-setting-ico">${rgSvg("download")}</div>
            <div class="rg-setting-txt"><b>${ptBr?"Atualização":"Update"}</b><span class="rg-updstate">${ptBr?"Ainda não verificado":"Never checked"}</span></div>
        </div>
        <div class="rg-small">${ptBr?"Arraste o painel pelo topo. O follow contínuo funciona somente em":"Drag the panel by its header. Continuous follow works only on"} <code>/explore/people/</code>.</div>
    `;
    p.appendChild(head);
    p.appendChild(body);
    document.body.appendChild(p);
    rgUpdBtn=p.querySelector('[data-act="upd"]');
    rgUpdIcon=p.querySelector(".rg-updicon");
    const minBtn=p.querySelector('[data-act="min"]');
    const pos=getPos();
    if(Number.isFinite(pos.x)&&Number.isFinite(pos.y)){p.style.left=`${pos.x}px`;p.style.top=`${pos.y}px`;}
    const detectBtn=p.querySelector('[data-act="detect"]');
    const statusEl=p.querySelector(".rg-status");
    const followStateEl=p.querySelector(".rg-followstate");
    const followToggleEl=p.querySelector('[data-act="followtoggle"]');
    const updStateEl=p.querySelector(".rg-updstate");
    const clampInto=()=>{
        const r=p.getBoundingClientRect();
        const w=r.width,h=r.height;
        let x=parseFloat(p.style.left),y=parseFloat(p.style.top);
        if(!Number.isFinite(x)) x=r.left;
        if(!Number.isFinite(y)) y=r.top;
        const vw=(window.visualViewport?.width)||window.innerWidth;
        const vh=(window.visualViewport?.height)||window.innerHeight;
        x=clamp(x,8,vw-w-8);
        y=clamp(y,8,vh-h-8);
        p.style.left=`${x}px`;
        p.style.top=`${y}px`;
        setPos(x,y);
    };
    const sync=()=>{
        const on=localStorage.getItem(LS.seguir)==="sim";
        followStateEl.textContent=on?(ptBr?"Ligado":"On"):(ptBr?"Desligado":"Off");
        followToggleEl.classList.toggle("rg-on",on);
        followToggleEl.setAttribute("aria-checked",on?"true":"false");
        const isMin=p.classList.contains("rg-min");
        if(minBtn){
            const ic=isMin?"expand":"minus";
            if(minBtn.dataset.rgIcon!==ic){minBtn.dataset.rgIcon=ic;minBtn.innerHTML=rgSvg(ic);}
            const tt=isMin?(ptBr?"Restaurar":"Restore"):(ptBr?"Minimizar":"Minimize");
            minBtn.title=tt;
            minBtn.setAttribute("aria-label",tt);
        }
        if(Date.now()<rgStatusLock){statusEl.textContent=rgStatusMsg;}else{
            const auto=on?(ptBr?"Follow contínuo em execução":"Continuous follow running"):(macro?(ptBr?"Marcação em execução":"Marking in progress"):(ptBr?"Pronto":"Ready"));
            rgStatusMsg=auto;
            rgStatusLock=0;
            statusEl.textContent=auto;
        }
        const led=p.querySelector(".rg-led");
        if(led) led.classList.toggle("rg-busy",on||!!macro||rgScanRunning);
        const markBtn=p.querySelector('[data-act="mark"]');
        if(markBtn){
            const running=!!macro;
            rgSetBtn(markBtn,running?(ptBr?"Interromper marcação":"Stop mark"):(ptBr?"Marcar todos":"Mark all"),running?"stop":"checkSquare");
            markBtn.classList.toggle("rg-danger",running);
        }
        const u=getUpdLast();
        if(!u?.at) updStateEl.textContent=ptBr?"Ainda não verificado":"Never checked";
        else{
            if(u.err) updStateEl.textContent=ptBr?`Falha na verificação (${fmtDT(u.at)})`:`Error (${fmtDT(u.at)})`;
            else if(u.remote){
                const cmp=compareVersion(u.remote,VERSION);
                if(cmp>0&&rgFallbackFor(u.remote)){
                    updStateEl.innerHTML=(ptBr?`A versão ${rgEsc(u.remote)} não pôde ser aplicada automaticamente. `:`Version ${rgEsc(u.remote)} could not be applied automatically. `)+rgInstallLink(u.remote);
                }else if(cmp>0){
                    updStateEl.textContent=rgPendingSelf
                        ?(ptBr?`Versão ${u.remote} disponível; será aplicada ao término da tarefa`:`Version ${u.remote} ready; applies when the task ends`)
                        :(ptBr?`Atualizando para a versão ${u.remote}...`:`Updating to ${u.remote}...`);
                }else{
                    updStateEl.textContent=ptBr?`Em dia · v${VERSION} (${fmtDT(u.at)})`:`Up to date · v${VERSION} (${fmtDT(u.at)})`;
                }
            }else updStateEl.textContent=ptBr?`Versão indisponível (${fmtDT(u.at)})`:`No version (${fmtDT(u.at)})`;
        }
        setUpdSpin(Date.now()<rgUpdLock);
    };
    const setDetectDisabled=v=>{if(detectBtn) detectBtn.disabled=!!v;};
    if(rgScanRunning) setDetectDisabled(true);
    const setMin=(v,restore=false)=>{
        const min=!!v;
        const r=p.getBoundingClientRect();
        const right=r.right;
        p.classList.toggle("rg-min",min);
        p.classList.toggle("rg-rowmin",min);
        localStorage.setItem(LS.panelMin,min?"true":"false");
        requestAnimationFrame(()=>{
            const nw=p.getBoundingClientRect().width;
            const nh=p.getBoundingClientRect().height;
            const vw=(window.visualViewport?.width)||window.innerWidth;
            const vh=(window.visualViewport?.height)||window.innerHeight;
            let x,y;
            if(restore){
                const pos=getPos();
                x=Number(pos.x);
                y=Number(pos.y);
                if(!Number.isFinite(x)) x=r.left;
                if(!Number.isFinite(y)) y=r.top;
            }else{
                x=right-nw;
                y=parseFloat(p.style.top);
                if(!Number.isFinite(y)) y=r.top;
            }
            x=clamp(x,8,vw-nw-8);
            y=clamp(y,8,vh-nh-8);
            p.style.left=`${x}px`;
            p.style.top=`${y}px`;
            setPos(x,y);
            sync();
        });
    };
    if(localStorage.getItem(LS.panelMin)==="true") setMin(true,true);
    window.addEventListener("resize",()=>{clampInto();sync();},{passive:true});
    p.addEventListener("keydown",e=>{
        const t=e.target instanceof Element?e.target.closest(".rg-toggle"):null;
        if(t&&(e.key==="Enter"||e.key===" ")){e.preventDefault();t.click();}
    });
    p.addEventListener("click",e=>{
        const b=e.target.closest("button,.rg-toggle");
        if(!b) return;
        const act=b.getAttribute("data-act");
        if(!act) return;
        if(act==="min") return setMin(!p.classList.contains("rg-min"));
        if(act==="cfg") return openSettings();
        if(act==="upd") return (checkUpdates(false),checkUpstreamUpdates(false),sync());
        if(act==="zoom") return toggleZoomOut();if(act==="scrollup") return toggleScrollUp();if(act==="antiads") return (toggleAntiAds(),sync());
        if(act==="mark") return ((macro?stopMarkAll():startMarkAll()),sync());
        if(act==="detect"){
            if(b.disabled) return msgStatus(ptBr?"A detecção de unfollowers está desativada.":"Unfollower detection is disabled.");
            if(typeof GETFL==="function"&&!getActiveUpstreamCode()){
                msgStatus(ptBr?"O código do projeto ainda não foi instalado.":"Project code not installed yet.",6000);
                checkUpstreamUpdates(false);
                return;
            }
            watchRunScan();
            if(typeof GETFL!=="function") return msgStatus(ptBr?"A função GETFL() não foi encontrada.":"GETFL() not found.");
            try{rgRunBundle()}catch(e){console.error(e)}
            if(document.querySelector(".run-scan")){
                rgScanRunning=true;
                setDetectDisabled(true);
                msgStatus(ptBr?"A verificação está em andamento.":"The scan is in progress.");
                ensureApp();
            }
            return;
        }
        if(act==="followtoggle"){
            if(localStorage.getItem(LS.seguir)==="sim"){stopFollowLoop();sync();return;}
            if(document.querySelector(".app-header-content .logo")) return msgStatus(ptBr?"Retorne ao Instagram antes de continuar.":"Please return to Instagram before continuing.");
            showNeonAlert(ptBr?"Deseja realmente continuar? Seguir contas de forma automática viola os Termos de Uso do Instagram e pode resultar em bloqueio temporário de ações ou na suspensão da conta. O script respeita os limites por hora e por dia e é interrompido ao primeiro aviso do Instagram.":"Do you really want to continue? Following accounts automatically violates Instagram's Terms of Use and may result in a temporary action block or account suspension. The script respects hourly and daily limits and stops at Instagram's first warning.",{variant:"warn",confirm:ptBr?"Sim, continuar":"Yes, continue",cancel:ptBr?"Cancelar":"Cancel"},c=>{
                if(!c) return;
                localStorage.setItem(LS.seguir,"sim");
                if(window.location.href!=="https://www.instagram.com/explore/people/") window.location.href="https://www.instagram.com/explore/people/";
                let navegando=false;
                window.addEventListener("beforeunload",()=>{navegando=true},{once:true});
                setTimeout(()=>{if(!navegando) startFollowLoop();},500);
                sync();
            });
        }
    });
    let dragging=false,dx=0,dy=0,blockOn=false;
    const blockScroll=e=>{
        if(!dragging) return;
        e.preventDefault();
    };
    const blockKeys=ev=>{
        if(!dragging) return;
        const k=ev.key;
        if(k==="ArrowUp"||k==="ArrowDown"||k==="PageUp"||k==="PageDown"||k==="Home"||k==="End"||k===" "){ev.preventDefault();}
    };
    const setScrollBlock=on=>{
        if(on===blockOn) return;
        blockOn=on;
        if(on){
            window.addEventListener("wheel",blockScroll,{passive:false});
            window.addEventListener("touchmove",blockScroll,{passive:false});
            window.addEventListener("keydown",blockKeys,{passive:false});
        }else{
            window.removeEventListener("wheel",blockScroll,{passive:false});
            window.removeEventListener("touchmove",blockScroll,{passive:false});
            window.removeEventListener("keydown",blockKeys,{passive:false});
        }
    };
    head.addEventListener("pointerdown",ev=>{
        if(ev.button!==undefined&&ev.button!==0) return;
        if(ev.target.closest("button")) return;
        dragging=true;
        setScrollBlock(true);
        const r=p.getBoundingClientRect();
        dx=ev.clientX-r.left;
        dy=ev.clientY-r.top;
        p.setPointerCapture?.(ev.pointerId);
        ev.preventDefault();
    });
    window.addEventListener("pointermove",ev=>{
        if(!dragging) return;
        const w=p.getBoundingClientRect().width;
        const h=p.getBoundingClientRect().height;
        const vw=(window.visualViewport?.width)||window.innerWidth;
        const vh=(window.visualViewport?.height)||window.innerHeight;
        const x=clamp(ev.clientX-dx,8,vw-w-8);
        const y=clamp(ev.clientY-dy,8,vh-h-8);
        p.style.left=`${x}px`;
        p.style.top=`${y}px`;
    },{passive:false});
    const endDrag=()=>{
        if(!dragging) return;
        dragging=false;
        setScrollBlock(false);
        const x=parseFloat(p.style.left),y=parseFloat(p.style.top);
        if(Number.isFinite(x)&&Number.isFinite(y)) setPos(x,y);
    };
    window.addEventListener("pointerup",endDrag);
    window.addEventListener("pointercancel",endDrag);
    window.addEventListener("blur",endDrag);
    setZoomText=on=>{const btn=p.querySelector('[data-act="zoom"]');if(!btn) return;rgSetToggle(btn,"Zoom out",on);};
    setScrollUpText=on=>{const btn=p.querySelector('[data-act="scrollup"]');if(!btn) return;rgSetToggle(btn,"Scroll up",on);};
    setZoomText(localStorage.getItem(LS.zoom)==="true");
    setScrollUpText(localStorage.getItem(LS.scrollUp)!=="false");
    clampInto();
    sync();
    rgUpdLast=getUpdLast();
    return {sync,setDetectDisabled};
};
// Traz o painel de volta: posição padrão, aberto e visível.
const rgRestorePanel=()=>{
    if(!rgAlive()) return;
    try{localStorage.setItem(LS.panelPos,JSON.stringify({x:24,y:90}));localStorage.setItem(LS.panelMin,"false")}catch{}
    document.getElementById("rg-floating-panel")?.remove();
    panelApi=null;
    ensureApp();
    setTimeout(()=>{if(rgAlive()) msgStatus(ptBr?"O painel foi restaurado.":"The panel has been restored.",3000)},250);
};
function rgInit(){
    globalThis.__rgActiveInstance=RG_INSTANCE;
    if(typeof GM_registerMenuCommand==="function"){
        try{rgMenuId=GM_registerMenuCommand(ptBr?"Restaurar painel":"Restore panel",rgRestorePanel);}catch(e){rgMenuId=null}
    }
    gmDel("rg_hot_bundle");
    // Anuncia a versão em execução; abas com versão anterior se atualizam ao ver uma mais nova.
    const live=gmGet(RG_LIVE_KEY,null);
    if(!live||compareVersion(VERSION,String(live.v||"0"))>=0) gmSet(RG_LIVE_KEY,{v:VERSION,at:Date.now()});
    else if(compareVersion(String(live.v||"0"),VERSION)>0&&!RG_HOSTED_FLAG&&Date.now()-(live.at||0)<6e5) setTimeout(()=>rgIdleReload("aba com versão "+live.v),1500);
    if(typeof GM_addValueChangeListener==="function"){
        try{rgLiveListener=GM_addValueChangeListener(RG_LIVE_KEY,(k,oldV,newV,remote)=>{
            if(!remote||!newV||!rgAlive()) return;
            if(compareVersion(String(newV.v||"0"),VERSION)>0) rgIdleReload("outra aba com versão "+newV.v);
        });}catch{rgLiveListener=null}
    }
    // Clique no link de instalação: ao voltar para a aba, recarrega para usar a versão instalada.
    document.addEventListener("click",e=>{
        const a=e.target instanceof Element&&e.target.closest("a[data-rg-install]");
        if(a&&rgAlive()) rgAwaitInstall=Date.now();
    },true);
    const onBack=()=>{
        if(!rgAlive()||document.visibilityState!=="visible") return;
        if(rgAwaitInstall&&Date.now()-rgAwaitInstall>2500&&Date.now()-rgAwaitInstall<15*60000){rgAwaitInstall=0;rgIdleReload("retorno após o link de instalação");}
    };
    document.addEventListener("visibilitychange",onBack);
    window.addEventListener("focus",onBack);
    ensureApp();
    esperaGatilho();
    rgMainObs=new MutationObserver(()=>{
        if(!rgAlive()||rgMutTimer) return;
        rgMutTimer=setTimeout(()=>{
            rgMutTimer=0;
            if(!rgAlive()) return;
            if(document.body&&!document.getElementById("rg-floating-panel")) ensureApp();
            ensureZoom();
            if(rgPendingSelf&&!rgIsBusy()) rgApplyNow(rgPendingSelf);
            if(rgReloadWanted&&!rgIsBusy()) rgIdleReload("tarefa concluída");
        },400);
    });
    rgMainObs.observe(document,{childList:true,subtree:true});
    // Verifica atualizações na frequência configurada (padrão: de hora em hora; a primeira, 5s depois de abrir).
    const updMs=()=>rgSettings().updHours*3600000;
    const checkSilentIfDue=()=>{
        if(!rgAlive()||!rgSettings().autoUpd) return;
        const UPD_INTERVAL=updMs();
        const now=Date.now();
        const last=getUpdLast();
        if(now-(last?.at||0)>=UPD_INTERVAL||(last?.remote&&compareVersion(last.remote,VERSION)>0)) checkUpdates(true);
        const upstream=getUpstreamState();
        if(now-(upstream?.at||0)>=UPD_INTERVAL) checkUpstreamUpdates(true);
    };
    setTimeout(checkSilentIfDue,5000);
    rgApplyUpdTimer=()=>{if(rgCheckInterval) clearInterval(rgCheckInterval);rgCheckInterval=setInterval(checkSilentIfDue,Math.min(updMs(),3600000));};
    rgApplyUpdTimer();
    const just=gmGet(RG_JUST_KEY,null);
    if(just&&just.to===VERSION){
        gmDel(RG_JUST_KEY);
        setTimeout(()=>{if(rgAlive()) showCascadeAlert(ptBr?`O script foi atualizado automaticamente para a versão <b>${rgEsc(VERSION)}</b>.<br>As alterações já estão em vigor.`:`The script was automatically updated to version <b>${rgEsc(VERSION)}</b>.<br>The changes are now in effect.`,"success")},300);
    }
    if(localStorage.getItem(LS.seguir)==="sim"&&inExplorePeople()){
        waitForElement('main img[src*="fna.fbcdn.net/v/"], main img[src*=".cdninstagram.com/v/"]',120000).then(img=>{
            if(!img||!rgAlive()) return;
            if(localStorage.getItem(LS.seguir)!=="sim") return;
            startFollowLoop();
            panelApi?.sync?.();
        });
    }
}
if(!rgBootStored()) rgInit();

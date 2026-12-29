// ==UserScript==
// @name         Instagram Doesn't follow you back
// @namespace    ruda.gabriel
// @version      8.4.2
// @description  insert the script created by @davidarroyo1234 / to check who doesn't follow you back
// @author       Ruda Gabriel
// @license      MIT
// @homepage     https://gist.github.com/RudaGabriel/50499db214cfdf871696c0b410c73e2c
// @updateURL    https://gist.github.com/RudaGabriel/50499db214cfdf871696c0b410c73e2c/raw/
// @downloadURL  https://gist.github.com/RudaGabriel/50499db214cfdf871696c0b410c73e2c/raw/instagram-dfyb.user.js
// @supportURL   https://gist.github.com/RudaGabriel/50499db214cfdf871696c0b410c73e2c#new_comment_field
// @icon         https://icons.duckduckgo.com/ip2/instagram.com.ico
// @noframes     true
// @grant        GM_xmlhttpRequest
// @grant        GM_info
// @grant        GM_openInTab
// @connect      davidarroyo1234.github.io
// @connect      gist.github.com
// @connect      gist.githubusercontent.com
// @connect      raw.githubusercontent.com
// @match        http*://www.instagram.com/*
// @match        http*://*.instagram.com/*
// @run-at       document-start
// ==/UserScript==
// Changelog v8.4.2:
// - Corrigido: o painel não aparecia quando a página ainda não tinha body no carregamento; agora é recriado se sumir.
// - Corrigido: o follow contínuo recarregava a página após 1s sem imagem e fora de /explore/people/; agora espera 15s e só ali.
// - Corrigido: o anti-ads escondia posts comuns com "promoção" na legenda; agora só pega o rótulo de patrocinado.
// - Corrigido: nomes vindos do Instagram eram inseridos como HTML nos alertas; agora são escapados.
// - Corrigido: arrastar o painel acumulava listeners e podia travar a rolagem se o arraste fosse cancelado.
// - Corrigido: leitura corrompida do localStorage, espaços no fim do bundle e falhas HTTP da checagem de versão quebravam a verificação.
// - Melhorado: Detectar Unfollowers avisa e oferece a atualização quando o código do projeto ainda não está instalado.
// - Melhorado: menos trabalho por mutação da página, diálogo fecha com Esc, botões com foco visível e estados Ligado/Desligado padronizados.
// Aplicativo original de src/main.tsx e componentes, empacotado pelo webpack para execução no navegador.
function GETFL() {
};
let Working=null,observer=null,initialButtonText,macro=null,rgScanObs=null,rgEnsuring=false,rgStatusLock=0,rgStatusMsg="",rgStatusTimer=null,panelApi=null,rgScanRunning=false,rgUpdLock=0,rgUpdLast=null,rgUpdBtn=null,rgUpdIcon=null;
const idioma=(navigator.languages&&navigator.languages[0])||navigator.language||"";
const ptBr=idioma.toLowerCase().startsWith("pt-br");
// Inicializa rgStatusMsg com o idioma correto (ptBr definido antes do let acima)
rgStatusMsg=ptBr?"Pronto":"Ready";
const rgEsc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LS={seguir:"SeguindoAsContas",zoom:"zoomoutpanel",panelPos:"rg_panel_pos",panelMin:"rg_panel_min",updLast:"rg_upd_last_check",scrollUp:"rg_scroll_up"};
const VERSION=GM_info?.script?.version||"0";
const GIST_RAW="https://gist.github.com/RudaGabriel/50499db214cfdf871696c0b410c73e2c/raw/instagram-dfyb.user.js";
const UPSTREAM_PAGE="https://davidarroyo1234.github.io/InstagramUnfollowers/";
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
const extractUpstreamCode=html=>{
    const startToken='const instagramScript = "';
    const endToken='";//__END_OF_SCRIPT__';
    const start=html.indexOf(startToken);
    const end=html.lastIndexOf(endToken);
    if(start<0||end<start+startToken.length) return "";
    return String(JSON.parse('"'+html.slice(start+startToken.length,end)+'"')).trim();
};
const checkUpstreamUpdates=(silent=true)=>{
    if(rgUpstreamLock) return;
    rgUpstreamLock=true;
    const finish=(ok,remote,error)=>{
        rgUpstreamLock=false;
        if(!ok){
            setUpstreamState({at:Date.now(),err:error||"network"});
            if(!silent) showCascadeAlert(ptBr?"❌ Não foi possível verificar o código original do Instagram Unfollowers.":"❌ Could not check the original Instagram Unfollowers code.");
            panelApi?.sync?.();
            return;
        }
        const local=getLocalUpstreamCode();
        if(!remote){
            setUpstreamState({at:Date.now(),err:"extract"});
            if(!silent) showCascadeAlert(ptBr?"❌ Não consegui extrair o código local ou remoto para comparar.":"❌ Could not extract the local or remote code for comparison.");
            panelApi?.sync?.();
            return;
        }
        const localHash=local?hashUpstreamCode(local):(ptBr?"vazio":"empty");
        const remoteHash=hashUpstreamCode(remote);
        const available=local!==remote;
        const previous=getUpstreamState();
        setUpstreamState({at:Date.now(),localHash,remoteHash,available,err:""});
        if(available){
            if(previous.remoteHash!==remoteHash||!silent){
                setUpstreamState({at:Date.now(),localHash,remoteHash,available,err:"",promptedHash:remoteHash});
                showNeonAlert(ptBr?`🚀 Uma atualização do projeto original foi detectada.<br><br>Código instalado: ${localHash}<br>Código publicado: ${remoteHash}<br><br>Deseja montar seu userscript com o novo código, preservando suas personalizações?`:`🚀 An update to the original project was detected.<br><br>Installed code: ${localHash}<br>Published code: ${remoteHash}<br><br>Build your userscript with the new code while preserving your customizations?`,{confirm:ptBr?"Atualizar meu script":"Update my script",cancel:ptBr?"Depois":"Later"},accepted=>{if(accepted) buildAndPublishUpstreamUpdate(remoteHash)});
            }else if(!silent){
                showCascadeAlert(ptBr?`⚠️ A atualização do projeto já foi detectada.<br>Código publicado: ${remoteHash}`:`⚠️ The project update was already detected.<br>Published code: ${remoteHash}`);
            }
        }else if(!silent){
            showCascadeAlert(ptBr?`✅ Seu código corresponde ao projeto publicado.<br>Identificador: ${localHash}`:`✅ Your code matches the published project.<br>Identifier: ${localHash}`);
        }
        panelApi?.sync?.();
    };
    const url=UPSTREAM_PAGE+(UPSTREAM_PAGE.includes("?")?"&":"?")+"rg_check="+Date.now();
    if(typeof GM_xmlhttpRequest==="function"){
        GM_xmlhttpRequest({
            method:"GET",
            url,
            timeout:20000,
            headers:{"Cache-Control":"no-cache","Pragma":"no-cache"},
            onload:r=>{
                if(r.status<200||r.status>=300) return finish(false,"","http-"+r.status);
                let remote="";
                try{remote=extractUpstreamCode(String(r.responseText||""))}catch(e){return finish(false,"","parse")}
                finish(!!remote,remote,remote?"":"markers");
            },
            onerror:()=>finish(false,"","network"),
            ontimeout:()=>finish(false,"","timeout")
        });
        return;
    }
    fetch(url,{cache:"no-store"}).then(r=>{if(!r.ok) throw new Error("http-"+r.status);return r.text()}).then(html=>finish(true,extractUpstreamCode(html),"")).catch(()=>finish(false,"","network"));
};

const GH_ACTIONS_RUN_URL="https://github.com/RudaGabriel/instagram-unfollowers-updater/actions/workflows/sync-upstream.yml";
const GH_ACTIONS_STATUS_URL="https://raw.githubusercontent.com/RudaGabriel/instagram-unfollowers-updater/main/status/latest.json";
let rgPublishLock=false;
const rgRequest=options=>new Promise(resolve=>{
    GM_xmlhttpRequest({...options,onload:r=>resolve({ok:r.status>=200&&r.status<300,status:r.status,response:r.response,responseText:String(r.responseText||""),headers:String(r.responseHeaders||"")}),onerror:()=>resolve({ok:false,status:0,response:null,responseText:"",headers:""}),ontimeout:()=>resolve({ok:false,status:0,response:null,responseText:"",headers:""})});
});
const openUpdatedUserscript=(url,label)=>{
    if(!/^https:\/\//i.test(url)) return false;
    if(typeof GM_openInTab==="function") GM_openInTab(url,{active:true,insert:true});
    else window.open(url,"_blank","noopener");
    showCascadeAlert(ptBr?`✅ Userscript atualizado publicado em ${label}.<br>Abrindo o instalador do Tampermonkey...`:`✅ Updated userscript published through ${label}.<br>Opening the Tampermonkey installer...`);
    return true;
};
const fallbackGitHubActions=async expectedHash=>{
    const configured=GH_ACTIONS_RUN_URL.includes("/RudaGabriel/instagram-unfollowers-updater/")&&GH_ACTIONS_STATUS_URL.includes("/RudaGabriel/instagram-unfollowers-updater/");
    if(!configured){
        showCascadeAlert(ptBr?"❌ A atualização via GitHub Actions ainda não está configurada.":"❌ The GitHub Actions update is not configured.");
        return;
    }
    const readStatus=async()=>{
        const r=await rgRequest({method:"GET",url:GH_ACTIONS_STATUS_URL+(GH_ACTIONS_STATUS_URL.includes("?")?"&":"?")+"t="+Date.now(),responseType:"json",timeout:20000});
        return r.ok&&r.response&&typeof r.response==="object"?r.response:null;
    };
    const openFromStatus=status=>{
        if(!status||status.upstream_hash!==expectedHash) return false;
        const url=status.temporary_raw_url||status.permanent_raw_url;
        return url?openUpdatedUserscript(url,"GitHub Actions"):false;
    };
    const openFromMainGist=async()=>{
        const r=await rgRequest({method:"GET",url:GIST_RAW+(GIST_RAW.includes("?")?"&":"?")+"rg_fallback="+Date.now(),timeout:20000});
        if(!r.ok) return false;
        const block=r.responseText.match(/function GETFL\s*\(\s*\)\s*\{\s*([\s\S]*?)\n\};(?=\s*\nlet Working)/);
        const version=r.responseText.match(/^\/\/ @version\s+([^\r\n]+)/m);
        if(!block||!version||hashUpstreamCode(block[1].trim())!==expectedHash||compareVersion(version[1].trim(),VERSION)<=0) return false;
        return openUpdatedUserscript(GIST_RAW,"Gist principal");
    };
    if(openFromStatus(await readStatus())||await openFromMainGist()) return;
    showNeonAlert(ptBr?`A atualização ainda não foi publicada no Gist.<br><br>Ela é montada pelo GitHub Actions. Na aba que será aberta, entre em <b>Actions</b> e clique em <b>Run workflow</b>. O token fica somente nos Secrets do GitHub; o userscript não recebe nem envia esse segredo.<br><br>Depois, esta página verificará o resultado automaticamente por até 10 minutos.`:`The update has not been published to the Gist yet.<br><br>It is built by GitHub Actions. In the tab that opens, go to <b>Actions</b> and click <b>Run workflow</b>. The token stays in GitHub Secrets; the userscript never receives or sends it.<br><br>This page will check for the result automatically for up to 10 minutes.`,{confirm:ptBr?"Abrir GitHub Actions":"Open GitHub Actions",cancel:ptBr?"Cancelar":"Cancel"},accepted=>{
        if(!accepted) return;
        if(typeof GM_openInTab==="function") GM_openInTab(GH_ACTIONS_RUN_URL,{active:true,insert:true});
        else window.open(GH_ACTIONS_RUN_URL,"_blank","noopener");
        const started=Date.now();
        const poll=async()=>{
            const status=await readStatus();
            if(openFromStatus(status)||await openFromMainGist()) return;
            if(Date.now()-started>=10*60*1000){
                showCascadeAlert(ptBr?"⏱️ Ainda não recebi o resultado do GitHub Actions. Confira se o workflow foi executado e se o GIST_TOKEN está configurado.":"⏱️ I haven't received the GitHub Actions result. Check that the workflow ran and GIST_TOKEN is configured.");
                return;
            }
            setTimeout(poll,12000);
        };
        setTimeout(poll,10000);
    });
};
const buildAndPublishUpstreamUpdate=async expectedHash=>{
    if(rgPublishLock) return;
    rgPublishLock=true;
    msgStatus(ptBr?"Preparando atualização...":"Preparing update...");
    const release=()=>{rgPublishLock=false;panelApi?.sync?.()};
    const source=await rgRequest({method:"GET",url:UPSTREAM_PAGE+(UPSTREAM_PAGE.includes("?")?"&":"?")+"rg_build="+Date.now(),timeout:30000});
    let upstream="";
    try{upstream=source.ok?extractUpstreamCode(source.responseText):""}catch(e){upstream=""}
    if(!upstream||hashUpstreamCode(upstream)!==expectedHash){
        release();
        showCascadeAlert(ptBr?"❌ O código original mudou durante a preparação. Verifique novamente.":"❌ The upstream code changed while preparing. Check again.");
        return;
    }
    release();
    await fallbackGitHubActions(expectedHash);
};
const css=`
#rg-floating-panel{z-index:2147483646;position:fixed;top:90px;left:24px;width:320px;max-width:calc(100vw - 32px);border-radius:14px;background:rgba(15,23,42,.86);backdrop-filter:blur(10px);border:1px solid rgba(0,255,255,.22);box-shadow:0 24px 60px rgba(0,0,0,.55),0 0 26px rgba(0,255,255,.15);font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;color:#e5e7eb;overflow:hidden;user-select:none}
#rg-floating-panel *{box-sizing:border-box}
#rg-floating-panel .rg-head{display:flex;align-items:center;gap:10px;padding:12px 12px;background:linear-gradient(135deg,rgba(0,255,255,.10),rgba(255,0,255,.06));border-bottom:1px solid rgba(255,255,255,.06);cursor:grab}
#rg-floating-panel .rg-head:active{cursor:grabbing}
#rg-floating-panel .rg-dot{width:10px;height:10px;border-radius:50%;background:#0ff;box-shadow:0 0 14px rgba(0,255,255,.55)}
#rg-floating-panel .rg-title{font-weight:700;letter-spacing:.2px;font-size:13px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
#rg-floating-panel .rg-mini{display:flex;gap:6px;flex:0 0 auto;margin-left:auto}
#rg-floating-panel .rg-iconbtn{width:30px;height:30px;border-radius:10px;border:1px solid rgba(255,255,255,.10);background:rgba(2,6,23,.55);display:grid;place-items:center;color:#e5e7eb;cursor:pointer;transition:transform .15s ease,background .15s ease,border-color .15s ease;flex:0 0 auto}
#rg-floating-panel .rg-iconbtn:hover{transform:translateY(-1px);background:rgba(2,6,23,.8);border-color:rgba(0,255,255,.35)}
#rg-floating-panel .rg-updicon{display:inline-block;line-height:1;transform-origin:50% 50%}
#rg-floating-panel .rg-updicon.rg-spin{animation:rgspin .85s linear infinite}
@keyframes rgspin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
#rg-floating-panel .rg-body{padding:12px;display:flex;flex-direction:column;gap:10px}
#rg-floating-panel.rg-min .rg-body{display:none}
#rg-floating-panel.rg-rowmin{width:84px}
#rg-floating-panel.rg-rowmin .rg-title{display:none}
#rg-floating-panel.rg-rowmin .rg-dot{display:none}
#rg-floating-panel .rg-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#rg-floating-panel .rg-btn{border-radius:12px;border:1px solid rgba(255,255,255,.10);background:rgba(2,6,23,.45);color:#e5e7eb;padding:10px 10px;font-size:12px;font-weight:650;cursor:pointer;transition:transform .15s ease,background .15s ease,border-color .15s ease,filter .15s ease}
#rg-floating-panel .rg-btn:hover{transform:translateY(-1px);background:rgba(2,6,23,.75);border-color:rgba(0,255,255,.28)}
#rg-floating-panel .rg-btn:active{transform:translateY(0);filter:brightness(.92)}
#rg-floating-panel .rg-btn.rg-danger{border-color:rgba(255,100,100,.22)}
#rg-floating-panel .rg-btn.rg-danger:hover{border-color:rgba(255,100,100,.42)}
#rg-floating-panel .rg-btn:disabled{opacity:.55;cursor:not-allowed;filter:saturate(.75)}
#rg-floating-panel .rg-btn:disabled:hover{transform:none;background:rgba(2,6,23,.45);border-color:rgba(255,255,255,.10)}
#rg-floating-panel .rg-row{display:flex;gap:8px;align-items:center}
#rg-floating-panel .rg-pill{flex:1;display:flex;gap:8px;align-items:center;border:1px solid rgba(255,255,255,.10);background:rgba(2,6,23,.35);padding:9px 10px;border-radius:12px}
#rg-floating-panel .rg-pill b{font-size:12px}
#rg-floating-panel .rg-pill span{font-size:11px;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#rg-floating-panel .rg-toggle{width:46px;height:28px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:rgba(2,6,23,.55);position:relative;cursor:pointer;flex:0 0 auto}
#rg-floating-panel .rg-toggle:before{content:"";position:absolute;top:50%;left:4px;transform:translateY(-50%);width:20px;height:20px;border-radius:50%;background:#94a3b8;transition:left .18s ease,background .18s ease,box-shadow .18s ease}
#rg-floating-panel .rg-toggle.rg-on{border-color:rgba(0,255,255,.30);background:rgba(0,255,255,.08)}
#rg-floating-panel .rg-toggle.rg-on:before{left:22px;background:#0ff;box-shadow:0 0 16px rgba(0,255,255,.55)}
#rg-floating-panel .rg-small{font-size:11px;opacity:.85;line-height:1.3}
.scrollRGup{position:fixed;bottom:20px;right:20px;width:50px;height:50px;background:linear-gradient(45deg,#282828,#444);border-radius:50%;display:flex;justify-content:center;align-items:center;cursor:pointer;opacity:0;transform:translateY(30px);transition:opacity .6s ease,transform .6s ease;box-shadow:0 5px 15px rgba(0,0,0,.4);z-index:2147483646}
.scrollRGup.show{opacity:1;transform:translateY(0)}
.scrollRGup.hide{opacity:0;transform:translateY(30px)}
.scrollRGup:hover{transform:scale(1.1);box-shadow:0 8px 20px rgba(255,255,255,.2)}
.scrollRGup:active{transform:scale(.95)}
.scrollRGup svg{width:24px;height:24px;stroke:#fff}
article.results-container .result-item.reduzed{zoom:70%;}
article[data-rg-adhide="1"]{display:none!important;}
#rg-floating-panel .rg-btn.rg-on{border-color:rgba(0,255,255,.28);background:rgba(0,255,255,.08)}
#rg-floating-panel .rg-btn.rg-on:hover{border-color:rgba(0,255,255,.45)}
#rg-floating-panel .rg-grid .rg-btn:last-child:nth-child(odd){grid-column:1/-1}
#rg-floating-panel .rg-btn:focus-visible,#rg-floating-panel .rg-iconbtn:focus-visible,#rg-floating-panel .rg-toggle:focus-visible,.scrollRGup:focus-visible{outline:2px solid #0ff;outline-offset:2px}
@media (prefers-reduced-motion:reduce){#rg-floating-panel *,.scrollRGup{transition:none!important}#rg-floating-panel .rg-updicon.rg-spin{animation:none;opacity:.5}}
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
const ensureScrollTop=()=>{let b=document.querySelector(".scrollRGup");if(!b){b=document.createElement("button");b.className="scrollRGup hide";b.type="button";b.setAttribute("aria-label",ptBr?"Voltar ao topo":"Back to top");b.innerHTML=`<svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>`;document.body.appendChild(b);}if(!b.dataset.rgInit){b.dataset.rgInit="1";b.dataset.rgvis="0";const update=()=>{const enabled=localStorage.getItem(LS.scrollUp)!=="false";if(!enabled){b.style.display="none";b.classList.add("hide");b.classList.remove("show");b.dataset.rgvis="0";return;}b.style.display="";const should=window.scrollY>200;const vis=b.dataset.rgvis==="1";if(should&&!vis){b.classList.add("show");b.classList.remove("hide");b.dataset.rgvis="1";}else if(!should&&vis){b.classList.add("hide");b.classList.remove("show");b.dataset.rgvis="0";}};b._rgUpdate=update;window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update,{passive:true});b.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));}b._rgUpdate?.();};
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
            await wwm(selCont);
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
function showCascadeAlert(message){
    const msg=String(message||"").trim();
    if(!msg||cascadeAlertCache.has(msg)) return;
    cascadeAlertCache.add(msg);
    if(!document.querySelector("#cascade-alert-style")){
        const style=document.createElement("style");
        style.id="cascade-alert-style";
        style.textContent=`
        .cascade-alert{position:fixed;left:20px;background:#111827;border:1px solid rgba(0,255,255,.35);box-shadow:0 0 18px rgba(0,255,255,.18),0 22px 55px rgba(0,0,0,.55);padding:12px 10px;text-align:left;border-radius:10px;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;color:#e5e7eb;z-index:2147483646;opacity:0;display:flex;align-items:center;animation:slide-in .35s forwards,fade-out .35s ease 14.65s forwards;word-wrap:break-word;max-width:min(520px, calc(100vw - 56px))}
        .cascade-alert .message-cascade{font-size:12px;line-height:1.25}
        .cascade-clear-btn{position:fixed;top:10px;left:50%;transform:translateX(-50%);background:#0ff;color:#000;border:1px solid rgba(0,0,0,.5);padding:9px 16px;font-weight:800;cursor:pointer;z-index:2147483646;border-radius:10px;box-shadow:0 0 18px rgba(0,255,255,.35)}
        .cascade-clear-btn:hover{filter:brightness(.95)}
        @keyframes slide-in{from{opacity:0;transform:translate(-120%,0)}to{opacity:1;transform:translate(0,0)}}
        @keyframes fade-out{from{opacity:1}to{opacity:0;transform:translate(-120%,0)}}
        `;
        (document.head||document.documentElement).appendChild(style);
    }
    if(!document.querySelector(".cascade-clear-btn")){
        const clearButton=document.createElement("button");
        clearButton.className="cascade-clear-btn";
        clearButton.textContent=ptBr?"Limpar":"Clear";
        clearButton.addEventListener("click",()=>{
            document.querySelectorAll(".cascade-alert").forEach(el=>el.remove());
            cascadeAlertCache.clear();
            clearButton.style.display="none";
        });
        document.body.appendChild(clearButton);
    }
    const alert=document.createElement("div");
    alert.className="cascade-alert";
    const formatted=msg.replace(/https?:\/\/[^\s<"']+/g,url=>`<a href="${url}" target="_blank" style="color:#0ff;text-decoration:underline">${url}</a>`);
    alert.innerHTML=`<div class="message-cascade">${formatted}</div>`;
    const position=()=>{
        let offset=20;
        document.querySelectorAll(".cascade-alert").forEach(el=>{el.style.top=`${offset}px`;offset+=el.offsetHeight+12;});
    };
    const toggle=()=>{const b=document.querySelector(".cascade-clear-btn");if(b) b.style.display=document.querySelectorAll(".cascade-alert").length?"block":"none";};
    document.body.appendChild(alert);
    setTimeout(()=>{alert.remove();cascadeAlertCache.delete(msg);position();toggle();},15000);
    position();
    toggle();
}
function showNeonAlert(message,buttonText={confirm:ptBr?"Continuar":"Continue",cancel:ptBr?"Cancelar":"Cancel"},callback){
    if(!document.getElementById("rg-neon-style")){
    const style=document.createElement("style");
    style.id="rg-neon-style";
    style.textContent=`
    .alert-overlay{display:flex;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.78);z-index:2147483646;justify-content:center;align-items:center}
    .alert-box{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#0b1220;border:1px solid rgba(0,255,255,.35);box-shadow:0 0 18px rgba(0,255,255,.22),0 25px 80px rgba(0,0,0,.65);padding:18px 16px;text-align:center;border-radius:14px;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;color:#e5e7eb;max-width:min(520px, calc(100vw - 40px))}
    .alert-box p{margin:0;font-size:13px;line-height:1.3}
    .alert-buttons{display:flex;justify-content:center;gap:12px;margin-top:16px}
    .alert-buttons button{background:#0ff;border:none;padding:9px 16px;color:#000;font-weight:900;border-radius:12px;cursor:pointer;transition:filter .15s ease,transform .15s ease}
    .alert-buttons button:hover{filter:brightness(.95);transform:translateY(-1px)}
    .alert-buttons .cancel-btn{background:transparent;color:#e5e7eb;border:1px solid rgba(255,255,255,.25)}
    .alert-buttons button:focus-visible{outline:2px solid #fff;outline-offset:2px}
    `;
    (document.head||document.documentElement).appendChild(style);
    }
    const overlay=document.createElement("div");
    overlay.className="alert-overlay";
    overlay.innerHTML=`
        <div class="alert-box">
            <p>${message}</p>
            <div class="alert-buttons">
                <button class="confirm-btn">${buttonText.confirm}</button>
                <button class="cancel-btn">${buttonText.cancel}</button>
            </div>
        </div>
    `;
    overlay.setAttribute("role","dialog");
    overlay.setAttribute("aria-modal","true");
    let fechado=false;
    const onKey=e=>{if(e.key==="Escape"){e.preventDefault();fechar(false);}};
    const fechar=ok=>{
        if(fechado) return;
        fechado=true;
        document.removeEventListener("keydown",onKey,true);
        overlay.remove();
        try{if(typeof callback==="function") callback(ok)}catch(e){console.error(e)}
    };
    overlay.querySelector(".confirm-btn").addEventListener("click",()=>fechar(true));
    overlay.querySelector(".cancel-btn").addEventListener("click",()=>fechar(false));
    overlay.addEventListener("click",e=>{if(e.target===overlay) fechar(false);});
    document.addEventListener("keydown",onKey,true);
    (document.body||document.documentElement).appendChild(overlay);
    overlay.querySelector(".confirm-btn").focus();
}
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
const startFollowLoop=()=>{
    if(!inExplorePeople()) return;
    if(localStorage.getItem(LS.seguir)!=="sim") return;
    const tick=()=>{
        if(!inExplorePeople()) return;
        const dialogoComOk = [...document.querySelectorAll('div[role="dialog"]')]
        .find(dialog => [...dialog.querySelectorAll('button')].some(btn => btn.textContent.includes('OK')));
        // GUARD: dialogoComOk pode ser undefined quando não há diálogo com OK visível
        const botoes = dialogoComOk ? [...dialogoComOk.querySelectorAll('button')] : [];
        const okButton = dialogoComOk ? (botoes.find(btn => btn.textContent.includes('OK')) || botoes[1]) : null;
        const img=document.querySelector('main img[src*="fna.fbcdn.net/v/"], main img[src*=".cdninstagram.com/v/"]');
        if(!img) return;
        const parentDiv=img.closest("div");
        const urlpessoa=parentDiv?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement?.querySelector("div span a")?.href;
        const divtoda=img.closest("div")?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement;
        const spans=divtoda?divtoda.querySelectorAll("span"):[];
        const primeiro=Array.from(spans).find(span=>{const t=span.textContent.trim();return t&&(!urlpessoa||!urlpessoa.includes(t));});
        const nome=(primeiro?.textContent||"").trim()||(ptBr?"(sem nome)":"(no name)");
        const buttonDiv=parentDiv?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement?.parentElement?.querySelector("button div[dir='auto']");
        if(!buttonDiv) return window.location.reload();
        if(initialButtonText===undefined) initialButtonText=buttonDiv.textContent;
        if (dialogoComOk){findLastOffsetParent(img)?.remove();okButton?.click();}
        if(buttonDiv.textContent!==initialButtonText){
            const rm=findLastOffsetParent(img);
            if(rm) rm.remove();
            initialButtonText=undefined;
            return;
        }
        buttonDiv.click();
        showCascadeAlert(ptBr?`Seguiu ou solicitou: ${rgEsc(nome)}<br>${rgEsc(urlpessoa||"")}`:`Followed or requested: ${rgEsc(nome)}<br>${rgEsc(urlpessoa||"")}`);
    };
    if(!Working){
        showCascadeAlert(ptBr
            ?"Função de follow habilitada... iniciando comandos<br>⏱️ Intervalo entre ações: <b>1 minuto</b>. Aguarde!"
            :"Follow function enabled... starting commands<br>⏱️ Interval between actions: <b>1 minute</b>. Please wait!");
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
            const img=document.querySelector('main img[src*="fna.fbcdn.net/v/"], main img[src*=".cdninstagram.com/v/"]');
            if(img){semImg=0;return;}
            if(++semImg>=15) window.location.reload();
        },1000);
    }
    if(!Working) Working=setInterval(tick,60000);
};
const stopFollowLoop=()=>{
    localStorage.setItem(LS.seguir,"nao");
    if(Working) clearInterval(Working);
    if(observer) clearInterval(observer);
    Working=null;
    observer=null;
    initialButtonText=undefined;
    showCascadeAlert(ptBr?"Função de follow desativada... parando comandos":"Follow function disabled... stopping the commands");
    panelApi?.sync?.();
};
const startMarkAll=()=>{
    if(macro) return;
    if(!document.querySelector(".result-item")) return msgStatus(ptBr?"Não há resultados.":"There are no results.");
    showCascadeAlert(ptBr?"A função marcar todos está rodando":"The mark all function is running");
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
            showCascadeAlert(ptBr?"Todos foram marcados e não há mais páginas.":"All users have been marked and there are no more pages.");
            clearInterval(macro);
            macro=null;
            panelApi?.sync?.();
        }
    },150);
};
const stopMarkAll=()=>{
    if(!macro) return msgStatus(ptBr?"O macro não está rodando.":"The macro is not running");
    showCascadeAlert(ptBr?"A função marcar todos foi parada pelo usuário":"The mark all function was stopped by the user");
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
    const done=(ok,remote,err)=>{
        rgUpdLock=0;
        setUpdSpin(false);
        rgUpdLast={ok:!!ok,remote:remote||"",at:Date.now(),err:err||""};
        setUpdLast(rgUpdLast);
        panelApi?.sync?.();
        if(silent){
            // Checagem silenciosa: notifica APENAS se houver nova versão disponível
            if(!err&&remote){
                const cmpSilent=compareVersion(remote,VERSION);
                if(cmpSilent>0) showCascadeAlert(ptBr?`🚀 Atualização disponível!<br>Local: ${VERSION}<br>Remota: ${remote}<br>${GIST_RAW}`:`🚀 Update available!<br>Local: ${VERSION}<br>Remote: ${remote}<br>${GIST_RAW}`);
            }
            return;
        }
        if(err) return showCascadeAlert(ptBr?"❌ Erro ao verificar atualização.":"❌ Error while checking updates.");
        if(!remote) return showCascadeAlert(ptBr?"❌ Não consegui detectar @version no Gist.":"❌ Couldn't detect @version in the Gist.");
        const cmp=compareVersion(remote,VERSION);
        if(cmp>0) showCascadeAlert(ptBr?`🚀 Atualização disponível!<br>Local: ${VERSION}<br>Remota: ${remote}<br>${GIST_RAW}`:`🚀 Update available!<br>Local: ${VERSION}<br>Remote: ${remote}<br>${GIST_RAW}`);
        else showCascadeAlert(ptBr?`✅ Você já está na última versão.<br>Local/Remota: ${VERSION}`:`✅ You're already on the latest version.<br>Local/Remote: ${VERSION}`);
    };
    if(typeof GM_xmlhttpRequest==="function"){
        GM_xmlhttpRequest({
            method:"GET",
            url:GIST_RAW+(GIST_RAW.includes("?")?"&":"?")+"t="+now,
            timeout:20000,
            onload:r=>{
                if(r.status<200||r.status>=300) return done(false,"","http-"+r.status);
                const txt=String(r.responseText||"");
                const m=txt.match(/@version\s+([0-9]+(?:\.[0-9]+)*)/i);
                done(true,m?m[1]:"",null);
            },
            onerror:()=>done(false,"","net"),
            ontimeout:()=>done(false,"","timeout")
        });
        return;
    }
    fetch(GIST_RAW+(GIST_RAW.includes("?")?"&":"?")+"t="+now,{cache:"no-store"}).then(r=>{if(!r.ok) throw new Error("http-"+r.status);return r.text()}).then(txt=>{
        const m=String(txt||"").match(/@version\s+([0-9]+(?:\.[0-9]+)*)/i);
        done(true,m?m[1]:"",null);
    }).catch(()=>done(false,"","net"));
};
const LS_ANTI_ADS="__rg_antiads__";
let rgAdsObs=null,rgAdsSched=false,rgAdsQ=[],rgAdsQI=0,rgAdsQSet=new Set(),rgAdsSeen=new WeakSet();
const rgAdsNorm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();
const rgAdsRe=/^(SPONSORED|PROMOTED|ADVERTISEMENT|ADS?|PATROCINAD[OA]|PUBLICIDADE|ANUNCIOS?|PARCERIA PAGA|PAID PARTNERSHIP|CONTEUDO PATROCINADO)$/;
const rgScanAdArticle=(a,on)=>{
    if(!a||rgAdsSeen.has(a)) return;
    rgAdsSeen.add(a);
    let isAd=false;
    const spans=a.querySelectorAll("span");
    const lim=Math.min(spans.length,90);
    for(let i=0;i<lim;i++){
        const t=spans[i].textContent;
        if(!t) continue;
        const n=rgAdsNorm(t.trim());
        if(!n||n.length>40) continue;
        if(rgAdsRe.test(n)){isAd=true;break;}
    }
    if(isAd){
        if(on) a.setAttribute("data-rg-adhide","1");
        else a.removeAttribute("data-rg-adhide");
        return;
    }
    if(a.hasAttribute("data-rg-adhide")) a.removeAttribute("data-rg-adhide");
};
const rgQueueAdArticle=a=>{
    if(!a||rgAdsSeen.has(a)||rgAdsQSet.has(a)) return;
    rgAdsQSet.add(a);
    rgAdsQ.push(a);
    if(rgAdsSched) return;
    rgAdsSched=true;
    requestAnimationFrame(rgRunAdsScan);
};
const rgRunAdsScan=()=>{
    rgAdsSched=false;
    const on=localStorage.getItem(LS_ANTI_ADS)==="true";
    if(!on){rgAdsQ=[];rgAdsQI=0;rgAdsQSet.clear();return;}
    const t0=(performance&&performance.now)?performance.now():Date.now();
    for(;rgAdsQI<rgAdsQ.length;rgAdsQI++){
        const a=rgAdsQ[rgAdsQI];
        rgAdsQSet.delete(a);
        rgScanAdArticle(a,true);
        const t1=(performance&&performance.now)?performance.now():Date.now();
        if(t1-t0>10) break;
    }
    if(rgAdsQI>=rgAdsQ.length){rgAdsQ=[];rgAdsQI=0;rgAdsQSet.clear();return;}
    rgAdsSched=true;
    requestAnimationFrame(rgRunAdsScan);
};
const rgScanAllAds=()=>{
    document.querySelectorAll("article").forEach(rgQueueAdArticle);
};
function ensureAntiAds(){
    const on=localStorage.getItem(LS_ANTI_ADS)==="true";
    const btn=document.querySelector('#rg-floating-panel [data-act="antiads"]');
    if(btn){
        btn.textContent=ptBr?("Anti-ads: "+(on?"Ligado":"Desligado")):("Anti-ads: "+(on?"On":"Off"));
        btn.classList.toggle("rg-on",on);
    }
    if(!on){
        if(rgAdsObs){rgAdsObs.disconnect();rgAdsObs=null;}
        document.querySelectorAll('article[data-rg-adhide="1"]').forEach(a=>a.removeAttribute("data-rg-adhide"));
        rgAdsSeen=new WeakSet();
        rgAdsQ=[];rgAdsQI=0;rgAdsQSet.clear();
        return;
    }
    if(!rgAdsObs){
        rgAdsObs=new MutationObserver(muts=>{
            for(const m of muts){
                for(const n of m.addedNodes){
                    if(!n||n.nodeType!==1) continue;
                    const el=n;
                    if(el.matches&&el.matches("article")) rgQueueAdArticle(el);
                    if(el.querySelectorAll) el.querySelectorAll("article").forEach(rgQueueAdArticle);
                }
            }
        });
        rgAdsObs.observe(document.documentElement,{childList:true,subtree:true});
    }
    rgScanAllAds();
}
const toggleAntiAds=()=>{
    const on=localStorage.getItem(LS_ANTI_ADS)==="true";
    localStorage.setItem(LS_ANTI_ADS,on?"false":"true");
    rgAdsSeen=new WeakSet();
    ensureAntiAds();
    showCascadeAlert(ptBr?("Anti-ads: "+(!on?"Ligado":"Desligado")):("Anti-ads: "+(!on?"On":"Off")));
    panelApi?.sync?.();
};
const ensureApp=()=>{
    if(rgEnsuring) return;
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
    head.innerHTML=`<div class="rg-dot"></div><div class="rg-title">RG Tools</div><div class="rg-mini"><button class="rg-iconbtn" data-act="upd" title="${ptBr?"Verificar atualização":"Check updates"}"><span class="rg-updicon">⟳</span></button><button class="rg-iconbtn" data-act="min" title="${ptBr?"Minimizar":"Minimize"}">—</button></div>`;
    const body=document.createElement("div");
    body.className="rg-body";
    const on=localStorage.getItem(LS.scrollUp)!=="false";
    const antiAdsOn=localStorage.getItem(LS_ANTI_ADS)==="true";
    body.innerHTML=`
        <div class="rg-row"><div class="rg-pill"><b>${ptBr?"Status":"Status"}</b><span class="rg-status">${ptBr?"Pronto":"Ready"}</span></div></div>
        <div class="rg-grid">
            <button class="rg-btn" data-act="detect">${ptBr?"Detectar Unfollowers":"Detect Unfollowers"}</button>
            <button class="rg-btn" data-act="mark">${ptBr?"Marcar todos":"Mark all"}</button>
            <button class="rg-btn" data-act="zoom">${ptBr?"Zoom out painel":"Zoom out panel"}</button>
            <button class="rg-btn" data-act="scrollup">${ptBr?("Scroll up: "+(on?"Ligado":"Desligado")):("Scroll up: "+(on?"On":"Off"))}</button>
            <button class="rg-btn" data-act="antiads">${ptBr?("Anti-ads: "+(antiAdsOn?"Ligado":"Desligado")):("Anti-ads: "+(antiAdsOn?"On":"Off"))}</button>
        </div>
        <div class="rg-row">
            <div class="rg-pill"><b>${ptBr?"Follow contínuo":"Continuous follow"}</b><span class="rg-followstate">${ptBr?"Desligado":"Off"}</span></div>
            <div class="rg-toggle" data-act="followtoggle" role="switch" tabindex="0" aria-checked="false" title="${ptBr?"Alternar follow":"Toggle follow"}"></div>
        </div>
        <div class="rg-row">
            <div class="rg-pill"><b>${ptBr?"Atualização":"Update"}</b><span class="rg-updstate">${ptBr?"Nunca verificado":"Never checked"}</span></div>
        </div>
        <div class="rg-small">${ptBr?"Arraste pelo topo.<br>O follow contínuo só roda em ":"Drag by the top. Continuous follow only runs in "}<b>/explore/people/</b>.</div>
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
            if(isMin){
                minBtn.textContent="⤢";
                minBtn.title=ptBr?"Restaurar":"Restore";
            }else{
                minBtn.textContent="—";
                minBtn.title=ptBr?"Minimizar":"Minimize";
            }
        }
        if(Date.now()<rgStatusLock){statusEl.textContent=rgStatusMsg;}else{
            const auto=on?(ptBr?"Follow rodando":"Follow running"):(macro?(ptBr?"Macro rodando":"Macro running"):(ptBr?"Pronto":"Ready"));
            rgStatusMsg=auto;
            rgStatusLock=0;
            statusEl.textContent=auto;
        }
        const markBtn=p.querySelector('[data-act="mark"]');
        if(markBtn){
            const running=!!macro;
            markBtn.textContent=running?(ptBr?"Parar macro":"Stop mark"):(ptBr?"Marcar todos":"Mark all");
            markBtn.classList.toggle("rg-danger",running);
        }
        const u=getUpdLast();
        if(!u?.at) updStateEl.textContent=ptBr?"Nunca verificado":"Never checked";
        else{
            if(u.err) updStateEl.textContent=ptBr?`Erro (${fmtDT(u.at)})`:`Error (${fmtDT(u.at)})`;
            else if(u.remote){
                const cmp=compareVersion(u.remote,VERSION);
                if(cmp>0){
                    const aTxt=ptBr?"Atualizar":"Update";
                    updStateEl.innerHTML=ptBr
                        ?`Nova ${u.remote} (${fmtDT(u.at)}) <a href="${GIST_RAW}" target="_blank" style="color:#0ff;font-weight:700;text-decoration:underline">${aTxt}</a>`
                        :`New ${u.remote} (${fmtDT(u.at)}) <a href="${GIST_RAW}" target="_blank" style="color:#0ff;font-weight:700;text-decoration:underline">${aTxt}</a>`;
                }else{
                    updStateEl.textContent=ptBr?`Ok (${fmtDT(u.at)})`:`Ok (${fmtDT(u.at)})`;
                }
            }else updStateEl.textContent=ptBr?`Sem versão (${fmtDT(u.at)})`:`No version (${fmtDT(u.at)})`;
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
        if(act==="upd") return (checkUpdates(false),checkUpstreamUpdates(false),sync());
        if(act==="zoom") return toggleZoomOut();if(act==="scrollup") return toggleScrollUp();if(act==="antiads") return (toggleAntiAds(),sync());
        if(act==="mark") return ((macro?stopMarkAll():startMarkAll()),sync());
        if(act==="detect"){
            if(b.disabled) return msgStatus(ptBr?"Detect Unfollowers desativado.":"Detect Unfollowers disabled.");
            if(typeof GETFL==="function"&&!getLocalUpstreamCode()){
                msgStatus(ptBr?"Código do projeto ainda não instalado.":"Project code not installed yet.",6000);
                checkUpstreamUpdates(false);
                return;
            }
            watchRunScan();
            if(typeof GETFL!=="function") return msgStatus(ptBr?"GETFL() não encontrado.":"GETFL() not found.");
            try{GETFL()}catch{}
            if(document.querySelector(".run-scan")){
                rgScanRunning=true;
                setDetectDisabled(true);
                msgStatus(ptBr?"Scan em andamento...":"Scan running...");
                ensureApp();
            }
            return;
        }
        if(act==="followtoggle"){
            if(localStorage.getItem(LS.seguir)==="sim"){stopFollowLoop();sync();return;}
            if(document.querySelector(".app-header-content .logo")) return msgStatus(ptBr?"Volte para o Instagram primeiro!":"Go back to instagram first!");
            showNeonAlert(ptBr?"Tem certeza que deseja continuar? O uso prolongado pode resultar em banimento temporário ou permanente!":"Are you sure you want to continue? Prolonged use of this command may result in a temporary or even permanent ban!",{confirm:ptBr?"SIM":"YES",cancel:ptBr?"NÃO":"NO"},c=>{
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
    setZoomText=on=>{const btn=p.querySelector('[data-act="zoom"]');if(!btn) return;btn.textContent=ptBr?("Zoom out: "+(on?"Ligado":"Desligado")):("Zoom out: "+(on?"On":"Off"));btn.classList.toggle("rg-on",!!on);};
    setScrollUpText=on=>{const btn=p.querySelector('[data-act="scrollup"]');if(!btn) return;btn.textContent=ptBr?("Scroll up: "+(on?"Ligado":"Desligado")):("Scroll up: "+(on?"On":"Off"));btn.classList.toggle("rg-on",!!on);};
    setZoomText(localStorage.getItem(LS.zoom)==="true");
    setScrollUpText(localStorage.getItem(LS.scrollUp)!=="false");
    clampInto();
    sync();
    rgUpdLast=getUpdLast();
    return {sync,setDetectDisabled};
};
ensureApp();
esperaGatilho();
let rgMutTimer=0;
new MutationObserver(()=>{
    if(rgMutTimer) return;
    rgMutTimer=setTimeout(()=>{
        rgMutTimer=0;
        if(document.body&&!document.getElementById("rg-floating-panel")) ensureApp();
        ensureZoom();
    },400);
}).observe(document,{childList:true,subtree:true});
// Verifica o Gist do userscript e o código publicado do projeto original a cada 1 hora.
// A comparação do projeto é feita pelo conteúdo integral do bundle, mesmo sem mudança de versão.
(()=>{
    const UPD_INTERVAL=60*60*1000;
    const checkSilentIfDue=()=>{
        const now=Date.now();
        const last=getUpdLast();
        if(now-(last?.at||0)>=UPD_INTERVAL) checkUpdates(true);
        const upstream=getUpstreamState();
        if(now-(upstream?.at||0)>=UPD_INTERVAL) checkUpstreamUpdates(true);
    };
    setTimeout(checkSilentIfDue,5000);
    setInterval(checkSilentIfDue,UPD_INTERVAL);
})();
if(localStorage.getItem(LS.seguir)==="sim"&&inExplorePeople()){
    waitForElement('main img[src*="fna.fbcdn.net/v/"], main img[src*=".cdninstagram.com/v/"]',120000).then(img=>{
        if(!img) return;
        if(localStorage.getItem(LS.seguir)!=="sim") return;
        // startFollowLoop já exibe o alerta com o aviso do intervalo de 1 minuto
        startFollowLoop();
        panelApi?.sync?.();
    });
}

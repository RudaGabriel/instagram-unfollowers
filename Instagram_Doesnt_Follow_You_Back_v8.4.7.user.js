// ==UserScript==
// @name         Instagram Doesn't follow you back
// @namespace    ruda.gabriel
// @version      8.4.7
// @description  Shows who doesn't follow you back on Instagram (InstagramUnfollowers)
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
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @connect      gist.github.com
// @connect      gist.githubusercontent.com
// @connect      raw.githubusercontent.com
// @match        http*://www.instagram.com/*
// @match        http*://*.instagram.com/*
// @run-at       document-start
// ==/UserScript==
// Changelog v8.4.7:
// - Atualização do código do projeto sem abrir aba: o painel baixa o código novo do Gist, confere a identificação e passa a usá-lo na hora, sem reinstalar.
// - Se o navegador não permitir carregar o código assim, o instalador abre em segundo plano, sem tirar você do Instagram.
// - Ícone do painel trocado por uma chave de ferramenta; com o painel minimizado, o botão de verificar atualização fica oculto.
// - O link de instalação passa a ser o release único "latest", substituído a cada versão.
// Aplicativo original de src/main.tsx e componentes, empacotado pelo webpack para execução no navegador.
function GETFL() {
};
let Working=null,observer=null,initialButtonText,macro=null,rgScanObs=null,rgEnsuring=false,rgStatusLock=0,rgStatusMsg="",rgStatusTimer=null,panelApi=null,rgScanRunning=false,rgUpdLock=0,rgUpdLast=null,rgUpdBtn=null,rgUpdIcon=null;
const idioma=(navigator.languages&&navigator.languages[0])||navigator.language||"";
const ptBr=idioma.toLowerCase().startsWith("pt-br");
// Inicializa rgStatusMsg com o idioma correto (ptBr definido antes do let acima)
rgStatusMsg=ptBr?"Pronto":"Ready";
const rgEsc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const RG_SVG={
    logo:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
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
const RG_HOT_KEY="rg_hot_bundle";
const rgGetHot=()=>{
    try{
        const o=typeof GM_getValue==="function"?GM_getValue(RG_HOT_KEY,null):null;
        return o&&typeof o.code==="string"&&rgValidHash(o.hash)&&hashUpstreamCode(o.code)===o.hash?o:null;
    }catch{return null}
};
const rgSetHot=o=>{try{if(typeof GM_setValue==="function") GM_setValue(RG_HOT_KEY,o)}catch{}};
const rgClearHot=()=>{try{if(typeof GM_deleteValue==="function") GM_deleteValue(RG_HOT_KEY)}catch{}};
// Código do projeto em uso: o baixado pelo painel (se for diferente do instalado) ou o instalado.
const getActiveUpstreamCode=()=>{
    const inst=getLocalUpstreamCode();
    const instHash=inst?hashUpstreamCode(inst):"";
    const hot=rgGetHot();
    if(!hot) return inst;
    const known=getUpstreamState().remoteHash;
    if(hot.hash===instHash||(instHash&&instHash===known)){rgClearHot();return inst;}
    return hot.code;
};
const rgRunBundle=()=>{
    const inst=getLocalUpstreamCode();
    const code=getActiveUpstreamCode();
    if(code&&code!==inst){
        try{(new Function(code))();return;}
        catch(e){console.error("[RG Tools] código baixado falhou; usando o instalado.",e);rgClearHot();}
    }
    GETFL();
};
// Baixa o código do projeto do Gist, confere a identificação e guarda para uso imediato.
const rgHotUpdate=async expectedHash=>{
    const r=await rgRequest({method:"GET",url:GIST_RAW+(GIST_RAW.includes("?")?"&":"?")+"rg_hot="+Date.now(),timeout:30000});
    if(!r.ok) return "unavailable";
    const m=r.responseText.match(/function GETFL\s*\(\s*\)\s*\{\s*([\s\S]*?)\n\};(?=\s*\nlet Working)/);
    const code=m?m[1].trim():"";
    if(!code||hashUpstreamCode(code)!==expectedHash) return "unavailable";
    try{new Function(code)}catch(e){return "blocked"}
    rgSetHot({hash:expectedHash,code,at:Date.now()});
    return "ok";
};
const rgHotApplied=()=>{
    showCascadeAlert(ptBr?"Código do projeto atualizado aqui mesmo, sem reinstalar.<br>Já vale no próximo <b>Detectar Unfollowers</b>.":"Project code updated in place, no reinstall needed.<br>It applies on the next <b>Detect Unfollowers</b>.","success");
    msgStatus(ptBr?"Código atualizado":"Code updated",4000);
    panelApi?.sync?.();
};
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
        const inst=getLocalUpstreamCode();
        if(inst&&hashUpstreamCode(inst)===remoteHash) rgClearHot();
        const local=getActiveUpstreamCode();
        const localHash=local?hashUpstreamCode(local):"";
        const localLabel=localHash||(ptBr?"vazio":"empty");
        const available=localHash!==remoteHash;
        const previous=getUpstreamState();
        setUpstreamState({at:Date.now(),localHash,remoteHash,available,err:""});
        if(available){
            if(previous.remoteHash!==remoteHash||!silent){
                setUpstreamState({at:Date.now(),localHash,remoteHash,available,err:"",promptedHash:remoteHash});
                showNeonAlert(ptBr?`Uma atualização do projeto InstagramUnfollowers foi detectada.<br><br>Código instalado: <b>${localLabel}</b><br>Código publicado: <b>${remoteHash}</b><br><br>Deseja montar seu userscript com o novo código, preservando suas personalizações?`:`An update to the InstagramUnfollowers project was detected.<br><br>Installed code: <b>${localLabel}</b><br>Published code: <b>${remoteHash}</b><br><br>Build your userscript with the new code while preserving your customizations?`,{variant:"update",confirm:ptBr?"Atualizar meu script":"Update my script",cancel:ptBr?"Depois":"Later"},accepted=>{if(accepted) buildAndPublishUpstreamUpdate(remoteHash)});
            }else if(!silent){
                showCascadeAlert(ptBr?`A atualização do projeto já foi detectada.<br>Código publicado: ${remoteHash}`:`The project update was already detected.<br>Published code: ${remoteHash}`,"warn");
            }
        }else if(!silent){
            showCascadeAlert(ptBr?`Seu código corresponde ao projeto publicado.<br>Identificador: ${localLabel}`:`Your code matches the published project.<br>Identifier: ${localLabel}`,"success");
        }
        panelApi?.sync?.();
    });
};

const GH_ACTIONS_RUN_URL=`https://github.com/${RG_REPO}/actions/workflows/sync-upstream.yml`;
let rgPublishLock=false;
const rgRequest=options=>new Promise(resolve=>{
    GM_xmlhttpRequest({...options,onload:r=>resolve({ok:r.status>=200&&r.status<300,status:r.status,response:r.response,responseText:String(r.responseText||""),headers:String(r.responseHeaders||"")}),onerror:()=>resolve({ok:false,status:0,response:null,responseText:"",headers:""}),ontimeout:()=>resolve({ok:false,status:0,response:null,responseText:"",headers:""})});
});
const openUpdatedUserscript=(url,label)=>{
    if(!/^https:\/\//i.test(url)) return false;
    if(typeof GM_openInTab==="function") GM_openInTab(url,{active:false,insert:true,setParent:true});
    else window.open(url,"_blank","noopener");
    showCascadeAlert(ptBr?`Nova versão pronta (${label}).<br>O instalador do Tampermonkey abriu em segundo plano; confirme a instalação quando puder.`:`New version ready (${label}).<br>The Tampermonkey installer opened in the background; confirm the install when you can.`,"update");
    return true;
};
const fallbackGitHubActions=async expectedHash=>{
    const configured=/^[\w.-]+\/[\w.-]+$/.test(RG_REPO);
    if(!configured){
        showCascadeAlert(ptBr?"A atualização via GitHub Actions ainda não está configurada.":"The GitHub Actions update is not configured.","error");
        return;
    }
    const readStatus=async()=>{
        const r=await rgRequest({method:"GET",url:GH_ACTIONS_STATUS_URL+(GH_ACTIONS_STATUS_URL.includes("?")?"&":"?")+"t="+Date.now(),responseType:"json",timeout:20000});
        return r.ok&&r.response&&typeof r.response==="object"?r.response:null;
    };
    const openFromStatus=status=>{
        if(!status||status.upstream_hash!==expectedHash) return false;
        const url=[status.install_url,status.permanent_raw_url].find(u=>typeof u==="string"&&/^https:\/\/(github\.com|gist\.githubusercontent\.com)\//.test(u));
        return url?openUpdatedUserscript(url,url===status.install_url?"release":"Gist"):false;
    };
    const openFromMainGist=async()=>{
        const r=await rgRequest({method:"GET",url:GIST_RAW+(GIST_RAW.includes("?")?"&":"?")+"rg_fallback="+Date.now(),timeout:20000});
        if(!r.ok) return false;
        const block=r.responseText.match(/function GETFL\s*\(\s*\)\s*\{\s*([\s\S]*?)\n\};(?=\s*\nlet Working)/);
        const version=r.responseText.match(/^\/\/ @version\s+([^\r\n]+)/m);
        if(!block||!version||hashUpstreamCode(block[1].trim())!==expectedHash||compareVersion(version[1].trim(),VERSION)<=0) return false;
        return openUpdatedUserscript(GIST_RAW,"Gist principal");
    };
    const tryApply=async status=>{
        const hot=await rgHotUpdate(expectedHash);
        if(hot==="ok"){rgHotApplied();return true;}
        return openFromStatus(status)||await openFromMainGist();
    };
    if(await tryApply(await readStatus())) return;
    showNeonAlert(ptBr?`A atualização ainda não foi publicada no Gist.<br><br>Ela é montada pelo GitHub Actions. Na aba que será aberta, entre em <b>Actions</b> e clique em <b>Run workflow</b>. O token fica somente nos Secrets do GitHub; o userscript não recebe nem envia esse segredo.<br><br>Depois, esta página verificará o resultado automaticamente por até 10 minutos.`:`The update has not been published to the Gist yet.<br><br>It is built by GitHub Actions. In the tab that opens, go to <b>Actions</b> and click <b>Run workflow</b>. The token stays in GitHub Secrets; the userscript never receives or sends it.<br><br>This page will check for the result automatically for up to 10 minutes.`,{variant:"info",confirm:ptBr?"Abrir GitHub Actions":"Open GitHub Actions",cancel:ptBr?"Cancelar":"Cancel"},accepted=>{
        if(!accepted) return;
        if(typeof GM_openInTab==="function") GM_openInTab(GH_ACTIONS_RUN_URL,{active:true,insert:true});
        else window.open(GH_ACTIONS_RUN_URL,"_blank","noopener");
        const started=Date.now();
        const poll=async()=>{
            const status=await readStatus();
            if(await tryApply(status)) return;
            if(Date.now()-started>=10*60*1000){
                showCascadeAlert(ptBr?"Ainda não recebi o resultado do GitHub Actions. Confira se o workflow foi executado e se o GIST_TOKEN está configurado.":"I haven't received the GitHub Actions result. Check that the workflow ran and GIST_TOKEN is configured.","warn");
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
    const status=await new Promise(r=>readUpstreamStatus(o=>r(o)));
    if(!status||status.upstream_hash!==expectedHash){
        release();
        showCascadeAlert(ptBr?"O código do projeto mudou durante a preparação. Verifique novamente.":"The project code changed while preparing. Check again.","error");
        return;
    }
    release();
    await fallbackGitHubActions(expectedHash);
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
#rg-floating-panel.rg-rowmin [data-act="upd"]{display:none}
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
#rg-floating-panel .rg-link{color:#c4b5fd;font-weight:600;text-decoration:none;margin-left:4px}
#rg-floating-panel .rg-link:hover{text-decoration:underline}
#rg-floating-panel .rg-toggle{width:38px;height:22px;border-radius:999px;background:rgba(255,255,255,.14);position:relative;cursor:pointer;flex:0 0 auto;transition:background .2s ease}
#rg-floating-panel .rg-toggle:before{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.35);transition:transform .2s cubic-bezier(.2,.8,.2,1)}
#rg-floating-panel .rg-toggle.rg-on{background:linear-gradient(135deg,var(--rg-a1),var(--rg-a2))}
#rg-floating-panel .rg-toggle.rg-on:before{transform:translateX(16px)}
#rg-floating-panel .rg-small{font-size:11px;color:var(--rg-muted);line-height:1.5;padding:0 2px}
#rg-floating-panel .rg-small code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:10.5px;padding:1px 5px;border-radius:5px;background:rgba(255,255,255,.07);color:var(--rg-text)}
#rg-floating-panel .rg-btn:focus-visible,#rg-floating-panel .rg-iconbtn:focus-visible,#rg-floating-panel .rg-toggle:focus-visible,.scrollRGup:focus-visible,.rg-toast-x:focus-visible,.rg-toasts-clear:focus-visible,.rg-modal button:focus-visible{outline:2px solid #a78bfa;outline-offset:2px}
.scrollRGup{position:fixed;bottom:22px;right:22px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:#fff;background:var(--rg-bg);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid var(--rg-line2);box-shadow:0 10px 26px rgba(0,0,0,.4);opacity:0;transform:translateY(16px);transition:opacity .3s ease,transform .3s ease,background .15s ease;z-index:2147483646}
.scrollRGup.show{opacity:1;transform:translateY(0)}
.scrollRGup.hide{opacity:0;transform:translateY(16px);pointer-events:none}
.scrollRGup:hover{background:linear-gradient(135deg,var(--rg-a1),var(--rg-a2))}
.scrollRGup:active{transform:scale(.94)}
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
.rg-modal-confirm{border:0;color:#fff;background:linear-gradient(135deg,var(--rg-a1),var(--rg-a2));box-shadow:0 8px 20px rgba(139,92,246,.3)}
.rg-modal-confirm:hover{filter:brightness(1.08)}
.rg-modal.rg-t-warn .rg-modal-confirm{background:linear-gradient(135deg,#f59e0b,#ef4444);box-shadow:0 8px 20px rgba(239,68,68,.28)}
article.results-container .result-item.reduzed{zoom:70%;}
article[data-rg-adhide="1"]{display:none!important;}
@media (prefers-reduced-motion:reduce){#rg-floating-panel *,.scrollRGup,.rg-toast,.rg-modal,.rg-modal-overlay{transition:none!important;animation-duration:.01ms!important}#rg-floating-panel .rg-updicon.rg-spin,#rg-floating-panel .rg-led.rg-busy{animation:none}.rg-toast-bar{display:none}}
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
const ensureScrollTop=()=>{let b=document.querySelector(".scrollRGup");if(!b){b=document.createElement("button");b.className="scrollRGup hide";b.type="button";b.setAttribute("aria-label",ptBr?"Voltar ao topo":"Back to top");b.innerHTML=rgSvg("arrowUp",20);document.body.appendChild(b);}if(!b.dataset.rgInit){b.dataset.rgInit="1";b.dataset.rgvis="0";const update=()=>{const enabled=localStorage.getItem(LS.scrollUp)!=="false";if(!enabled){b.style.display="none";b.classList.add("hide");b.classList.remove("show");b.dataset.rgvis="0";return;}b.style.display="";const should=window.scrollY>200;const vis=b.dataset.rgvis==="1";if(should&&!vis){b.classList.add("show");b.classList.remove("hide");b.dataset.rgvis="1";}else if(!should&&vis){b.classList.add("hide");b.classList.remove("show");b.dataset.rgvis="0";}};b._rgUpdate=update;window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update,{passive:true});b.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));}b._rgUpdate?.();};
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
    const formatted=msg.replace(/https?:\/\/[^\s<"']+/g,url=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`);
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
        showCascadeAlert(ptBr?`Seguiu ou solicitou: ${rgEsc(nome)}<br>${rgEsc(urlpessoa||"")}`:`Followed or requested: ${rgEsc(nome)}<br>${rgEsc(urlpessoa||"")}`,"success");
    };
    if(!Working){
        showCascadeAlert(ptBr
            ?"Função de follow habilitada... iniciando comandos<br>Intervalo entre ações: <b>1 minuto</b>. Aguarde!"
            :"Follow function enabled... starting commands<br>Interval between actions: <b>1 minute</b>. Please wait!","info");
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
            showCascadeAlert(ptBr?"Todos foram marcados e não há mais páginas.":"All users have been marked and there are no more pages.","success");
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
                if(cmpSilent>0) showCascadeAlert(ptBr?`Atualização disponível!<br>Local: ${VERSION}<br>Remota: ${remote}<br>${GIST_RAW}`:`Update available!<br>Local: ${VERSION}<br>Remote: ${remote}<br>${GIST_RAW}`,"update");
            }
            return;
        }
        if(err) return showCascadeAlert(ptBr?"Erro ao verificar atualização.":"Error while checking updates.","error");
        if(!remote) return showCascadeAlert(ptBr?"Não consegui detectar @version no Gist.":"Couldn't detect @version in the Gist.","error");
        const cmp=compareVersion(remote,VERSION);
        if(cmp>0) showCascadeAlert(ptBr?`Atualização disponível!<br>Local: ${VERSION}<br>Remota: ${remote}<br>${GIST_RAW}`:`Update available!<br>Local: ${VERSION}<br>Remote: ${remote}<br>${GIST_RAW}`,"update");
        else showCascadeAlert(ptBr?`Você já está na última versão.<br>Local/Remota: ${VERSION}`:`You're already on the latest version.<br>Local/Remote: ${VERSION}`,"success");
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
        rgSetToggle(btn,"Anti-ads",on);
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
    head.innerHTML=`<div class="rg-brand">${rgSvg("logo",17)}</div><div class="rg-titlewrap"><div class="rg-title">RG Tools</div><div class="rg-sub">Instagram</div></div><div class="rg-mini"><button type="button" class="rg-iconbtn" data-act="upd" title="${ptBr?"Verificar atualização":"Check updates"}" aria-label="${ptBr?"Verificar atualização":"Check updates"}"><span class="rg-updicon">${rgSvg("refresh")}</span></button><button type="button" class="rg-iconbtn" data-act="min" data-rg-icon="minus" title="${ptBr?"Minimizar":"Minimize"}" aria-label="${ptBr?"Minimizar":"Minimize"}">${rgSvg("minus")}</button></div>`;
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
            <div class="rg-toggle" data-act="followtoggle" role="switch" tabindex="0" aria-checked="false" title="${ptBr?"Alternar follow":"Toggle follow"}"></div>
        </div>
        <div class="rg-setting">
            <div class="rg-setting-ico">${rgSvg("download")}</div>
            <div class="rg-setting-txt"><b>${ptBr?"Atualização":"Update"}</b><span class="rg-updstate">${ptBr?"Nunca verificado":"Never checked"}</span></div>
        </div>
        <div class="rg-small">${ptBr?"Arraste pelo topo. O follow contínuo só roda em":"Drag by the top. Continuous follow only runs on"} <code>/explore/people/</code>.</div>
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
            const auto=on?(ptBr?"Follow rodando":"Follow running"):(macro?(ptBr?"Macro rodando":"Macro running"):(ptBr?"Pronto":"Ready"));
            rgStatusMsg=auto;
            rgStatusLock=0;
            statusEl.textContent=auto;
        }
        const led=p.querySelector(".rg-led");
        if(led) led.classList.toggle("rg-busy",on||!!macro||rgScanRunning);
        const markBtn=p.querySelector('[data-act="mark"]');
        if(markBtn){
            const running=!!macro;
            rgSetBtn(markBtn,running?(ptBr?"Parar macro":"Stop mark"):(ptBr?"Marcar todos":"Mark all"),running?"stop":"checkSquare");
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
                        ?`Nova ${u.remote} (${fmtDT(u.at)}) <a href="${GIST_RAW}" target="_blank" class="rg-link" rel="noopener noreferrer">${aTxt}</a>`
                        :`New ${u.remote} (${fmtDT(u.at)}) <a href="${GIST_RAW}" target="_blank" class="rg-link" rel="noopener noreferrer">${aTxt}</a>`;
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
            if(typeof GETFL==="function"&&!getActiveUpstreamCode()){
                msgStatus(ptBr?"Código do projeto ainda não instalado.":"Project code not installed yet.",6000);
                checkUpstreamUpdates(false);
                return;
            }
            watchRunScan();
            if(typeof GETFL!=="function") return msgStatus(ptBr?"GETFL() não encontrado.":"GETFL() not found.");
            try{rgRunBundle()}catch(e){console.error(e)}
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
            showNeonAlert(ptBr?"Tem certeza que deseja continuar? O uso prolongado pode resultar em banimento temporário ou permanente!":"Are you sure you want to continue? Prolonged use of this command may result in a temporary or even permanent ban!",{variant:"warn",confirm:ptBr?"SIM":"YES",cancel:ptBr?"NÃO":"NO"},c=>{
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

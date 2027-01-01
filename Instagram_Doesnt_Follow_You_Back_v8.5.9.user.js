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
// @icon         https://raw.githubusercontent.com/RudaGabriel/instagram-unfollowers-rgtools/main/assets/icon-128.png
// @noframes     true
// @grant        GM_xmlhttpRequest
// @grant        GM_info
// @grant        GM_deleteValue
// @grant        GM_registerMenuCommand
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
let Working=null,observer=null,macro=null,rgEnsuring=false,rgStatusLock=0,rgStatusMsg="",rgStatusTimer=null,panelApi=null,rgScanRunning=false,rgUpdLock=0,rgUpdIcon=null;
const idioma=String((navigator.languages&&navigator.languages[0])||navigator.language||"en-US");
// Idiomas do script e do aplicativo, na ordem dos textos de rgT(). O português é sempre pt-BR.
const RG_LANGS=["pt","en","es","tr"];
const RG_LOCALES={pt:"pt-BR",en:"en-US",es:"es-ES",tr:"tr-TR"};
// O aplicativo guarda nesta chave o idioma escolhido no menu dele.
const RG_LANG_KEY="iu_language";
const rgLangDoNavegador=()=>{const c=idioma.toLowerCase().split(/[-_]/)[0];return RG_LANGS.includes(c)?c:"en"};
const rgLangSalvo=()=>{try{const c=localStorage.getItem(RG_LANG_KEY);return RG_LANGS.includes(c)?c:""}catch{return ""}};
let rgLang=rgLangSalvo()||rgLangDoNavegador();
const rgT=(...textos)=>textos[RG_LANGS.indexOf(rgLang)];
// Datas e horas seguem o navegador, a não ser que o idioma escolhido seja outro.
const rgLocale=()=>rgLang===rgLangDoNavegador()?idioma:RG_LOCALES[rgLang];
rgStatusMsg=rgT("Pronto","Ready","Listo","Hazır");
const rgEsc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const RG_SVG={
    logo:'<path d="M3 9a2.5 2.5 0 0 1 2.5-2.5h2l1.5-2.5h4l1.5 2.5h2A2.5 2.5 0 0 1 19 9v2.5"/><path d="M12 19.5H5.5A2.5 2.5 0 0 1 3 17V9"/><circle cx="11" cy="12.5" r="3.2"/><path d="M21.3 15.6a2.4 2.4 0 0 1-3.1 3.1l-2.7 2.7a1.05 1.05 0 0 1-1.5-1.5l2.7-2.7a2.4 2.4 0 0 1 3.1-3.1l-1.5 1.5.15 1.35 1.35.15z"/>',
    refresh:'<path d="M20.5 12a8.5 8.5 0 1 1-2.5-6"/><path d="M20.5 4v5h-5"/>',
    userX:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 9l4.5 4.5"/><path d="M21.5 9L17 13.5"/>',
    userPlus:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M19 8v6"/><path d="M16 11h6"/>',
    checkSquare:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 12.2l2.8 2.8L16 9.5"/>',
    stop:'<rect x="6" y="6" width="12" height="12" rx="2.5"/>',
    square:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/>',
    zoomOut:'<circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5l-4.8-4.8"/><path d="M8.2 11h5.6"/>',
    zoomIn:'<circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5l-4.8-4.8"/><path d="M8.2 11h5.6"/><path d="M11 8.2v5.6"/>',
    arrowUp:'<path d="M12 19V5"/><path d="M5.5 11.5L12 5l6.5 6.5"/>',
    shield:'<path d="M12 3l7.5 3v5.6c0 4.6-3.2 7.9-7.5 9.4-4.3-1.5-7.5-4.8-7.5-9.4V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    download:'<path d="M12 4v11"/><path d="M7 10.5l5 5 5-5"/><path d="M5 20h14"/>',
    checkCircle:'<circle cx="12" cy="12" r="9"/><path d="M8.2 12.4l2.6 2.6 5-5.2"/>',
    xCircle:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9.2l5.6 5.6"/><path d="M14.8 9.2l-5.6 5.6"/>',
    alert:'<path d="M10.3 4.2L2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4"/><path d="M12 17h.01"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    close:'<path d="M6.5 6.5l11 11"/><path d="M17.5 6.5l-11 11"/>',
    sliders:'<path d="M4 7h9"/><path d="M17 7h3"/><circle cx="15" cy="7" r="2"/><path d="M4 17h3"/><path d="M11 17h9"/><circle cx="9" cy="17" r="2"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/>',
    recycle:'<path d="M17 3.5l3 3-3 3"/><path d="M4 11.5v-1a4 4 0 0 1 4-4h12"/><path d="M7 20.5l-3-3 3-3"/><path d="M20 12.5v1a4 4 0 0 1-4 4H4"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.4 2"/>',
    star:'<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
    chevronLeft:'<path d="M14.5 5.5L8 12l6.5 6.5"/>',
    chevronRight:'<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
    chevronDown:'<path d="M5.5 9.5L12 16l6.5-6.5"/>',
    check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    upload:'<path d="M12 15.5V4"/><path d="M7 9l5-5 5 5"/><path d="M5 20h14"/>',
    clipboard:'<rect x="5" y="5" width="14" height="16" rx="2.5"/><path d="M9 5V3.5h6V5"/><path d="M9 11h6"/><path d="M9 15h4"/>',
    plus:'<path d="M12 5v14"/><path d="M5 12h14"/>',
    bulb:'<path d="M9 17.5h6"/><path d="M10 20.5h4"/><path d="M8.7 14.6a6 6 0 1 1 6.6 0c-.5.4-.8 1-.8 1.6v1.3h-5v-1.3c0-.6-.3-1.2-.8-1.6z"/>',
    userCheck:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16.5 11l2 2 3.5-4"/>',
    trash:'<path d="M4 7h16"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M6 7l1 12.5a1.5 1.5 0 0 0 1.5 1.5h7a1.5 1.5 0 0 0 1.5-1.5L18 7"/><path d="M9 7V4.5h6V7"/>'
};
const rgSvg=(name,size=16)=>`<svg class="rg-svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${RG_SVG[name]||RG_SVG.info}</svg>`;
// Faixa com a identidade do projeto, desenhada em SVG (nada é baixado). "id" evita gradientes repetidos na página; "etiquetas" só entram na versão ampla.
const rgBanner=(id,frase,etiquetas)=>{
    const amplo=!!etiquetas;
    const m=amplo?{alt:116,x:28,lado:60,raio:17,ico:36,tx:106,nome:30,ny:46,sub:14.5,sy:69,grade:32}:{alt:60,x:13,lado:34,raio:10,ico:20,tx:58,nome:15.5,ny:27,sub:11,sy:44,grade:20};
    const topo=(m.alt-m.lado)/2,ico=(m.lado-m.ico)/2;
    let x=m.tx;
    const pilulas=amplo?etiquetas.map(t=>{const w=Math.round(t.length*6.1+22),g=`<g transform="translate(${x} 80)"><rect width="${w}" height="22" rx="11" fill="#fff" fill-opacity=".06" stroke="#fff" stroke-opacity=".14"/><text x="${w/2}" y="15" text-anchor="middle" font-size="11" font-weight="600" fill="#e6e9ef">${rgEsc(t)}</text></g>`;x+=w+8;return g;}).join(""):"";
    const linha=(y,cor,a,b)=>`<g transform="translate(16 ${y})"><rect width="296" height="30" rx="8" fill="#fff" fill-opacity=".05"/><circle cx="17" cy="15" r="9" fill="${cor}"/><rect x="34" y="8" width="${a}" height="6" rx="3" fill="#f7f7f8" fill-opacity=".85"/><rect x="34" y="18" width="${b}" height="4" rx="2" fill="#b4bcc9" fill-opacity=".5"/><rect x="270" y="8" width="14" height="14" rx="4" fill="none" stroke="#a78bfa" stroke-width="1.8"/></g>`;
    const lista=amplo?`<svg class="rg-banner-lista" x="100%" width="1" height="${m.alt}" overflow="visible"><g transform="translate(-326 22) rotate(-4)"><rect width="330" height="170" rx="14" fill="#15151f" stroke="#fff" stroke-opacity=".14"/>${linha(14,"#6366f1",110,70)}${linha(50,"#a78bfa",86,96)}${linha(86,"#8b5cf6",124,60)}</g></svg>`:"";
    return `<svg class="rg-banner-svg" width="100%" height="${m.alt}" role="img" aria-label="Instagram Unfollowers. ${rgEsc(frase)}" font-family="Inter,ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif"><defs><linearGradient id="${id}-m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient><radialGradient id="${id}-b"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".5"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/></radialGradient><pattern id="${id}-g" width="${m.grade}" height="${m.grade}" patternUnits="userSpaceOnUse"><path d="M${m.grade} 0H0V${m.grade}" fill="none" stroke="#fff" stroke-opacity=".05"/></pattern></defs><rect width="100%" height="100%" fill="#0f0f1a"/><ellipse cx="8%" cy="0" rx="34%" ry="95%" fill="url(#${id}-b)"/><ellipse cx="94%" cy="100%" rx="30%" ry="95%" fill="url(#${id}-b)"/><rect width="100%" height="100%" fill="url(#${id}-g)"/>${lista}<g transform="translate(${m.x} ${topo})"><rect width="${m.lado}" height="${m.lado}" rx="${m.raio}" fill="url(#${id}-m)"/><svg x="${ico}" y="${ico}" width="${m.ico}" height="${m.ico}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${RG_SVG.logo}</svg></g><text x="${m.tx}" y="${m.ny}" font-size="${m.nome}" font-weight="800" letter-spacing="-.03em" fill="#f7f7f8">Instagram <tspan fill="#a78bfa">Unfollowers</tspan></text><text x="${m.tx}" y="${m.sy}" font-size="${m.sub}" font-weight="500" fill="#b4bcc9">${rgEsc(frase)}</text>${pilulas}</svg>`;
};
const rgSetToggle=(btn,label,on,dica="")=>{
    if(!btn) return;
    rgSetBtn(btn,label);
    btn.classList.toggle("rg-on",!!on);
    btn.setAttribute("aria-pressed",on?"true":"false");
    btn.title=`${label}: ${on?RG_TXT.on:RG_TXT.off}${dica?`. ${dica}`:""}`;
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
// Nomes e dicas dos botões do painel, usados também nos avisos.
const rgTextos=()=>({
    ads:rgT("Ocultar anúncios","Hide ads","Ocultar anuncios","Reklamları gizle"),adsDica:rgT("Oculta as publicações patrocinadas do Instagram","Hides sponsored posts on Instagram","Oculta las publicaciones patrocinadas de Instagram","Instagram'daki sponsorlu gönderileri gizler"),
    reduzir:rgT("Reduzir lista","Reduce list","Reducir lista","Listeyi küçült"),reduzirDica:rgT(
        "Exibe a lista do aplicativo com 70% do tamanho; a página do Instagram não é alterada",
        "Displays the app list at 70% of its size; the Instagram page is not changed",
        "Muestra la lista de la aplicación al 70% del tamaño; la página de Instagram no se modifica",
        "Uygulama listesini %70 boyutunda gösterir; Instagram sayfası değiştirilmez"
    ),
    aumentar:rgT("Aumentar lista","Enlarge list","Ampliar lista","Listeyi büyüt"),aumentarDica:rgT("Exibe a lista do aplicativo com 100% do tamanho","Displays the app list at 100% of its size","Muestra la lista de la aplicación al 100% del tamaño","Uygulama listesini %100 boyutunda gösterir"),
    topo:rgT("Voltar ao topo","Back to top","Volver arriba","Başa dön"),topoDica:rgT(
        "Exibe um botão no rodapé da tela para retornar ao início da página",
        "Displays a button at the bottom of the screen to return to the top of the page",
        "Muestra un botón en la parte inferior de la pantalla para volver al inicio de la página",
        "Sayfanın başına dönmek için ekranın altında bir düğme gösterir"
    ),
    detect:rgT("Detectar quem não segue de volta","Detect who does not follow back","Detectar quién no le sigue","Geri takip etmeyenleri bul"),detectDica:rgT("Abre o aplicativo de verificação","Opens the scan app","Abre la aplicación de escaneo","Tarama uygulamasını açar"),
    denovo:rgT("Verificar novamente","Scan again","Escanear de nuevo","Yeniden tara"),denovoDica:rgT("Descarta a lista atual e inicia uma nova verificação","Discards the current list and starts a new scan","Descarta la lista actual e inicia un nuevo escaneo","Geçerli listeyi siler ve yeni bir tarama başlatır"),
    seguir:rgT("Seguir continuamente","Continuous following","Seguir continuamente","Sürekli takip"),parou:rgT("Função interrompida","Function stopped","Función detenida","İşlev durduruldu"),
    frase:rgT("Identifique quem não segue de volta","Identify who does not follow you back","Identifique quién no le sigue","Geri takip etmeyenleri belirleyin"),on:rgT("Ativado","Enabled","Activado","Etkin"),off:rgT("Desativado","Disabled","Desactivado","Devre dışı"),
    pronto:rgT("Pronto","Ready","Listo","Hazır"),upd:rgT("Verificar atualizações","Check for updates","Buscar actualizaciones","Güncellemeleri denetle"),cfg:rgT("Configurações","Settings","Ajustes","Ayarlar"),
    recolher:rgT("Recolher para a borda","Collapse to the edge","Contraer hacia el borde","Kenara daralt"),abrir:rgT("Abrir o painel","Open the panel","Abrir el panel","Paneli aç")});
let RG_TXT=rgTextos();
// O aplicativo avisa quando o usuário escolhe um idioma nele: o painel é refeito no idioma novo, aberto ou recolhido como estava.
const rgMudaIdioma=cod=>{
    if(!RG_LANGS.includes(cod)||cod===rgLang) return;
    rgLang=cod;
    RG_TXT=rgTextos();
    rgStatusLock=0;
    document.querySelector(".scrollRGup")?.setAttribute("aria-label",RG_TXT.topo);
    panelApi?.refaz?.();
};
const LS={seguir:"SeguindoAsContas",zoom:"zoomoutpanel",panelMin:"rg_panel_min",updLast:"rg_upd_last_check",updAviso:"rg_upd_notice",scrollUp:"rg_scroll_up"};
// Armazenamento do site sem exceções: cheio ou bloqueado, a leitura devolve null e a gravação devolve false.
const lsGet=k=>{try{return localStorage.getItem(k)}catch{return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v);return localStorage.getItem(k)===String(v)}catch{return false}};
const lsDel=k=>{try{localStorage.removeItem(k)}catch{}};
// Lê JSON e só aceita o mesmo formato de "vazio" (objeto ou lista); corrompido vira "vazio".
const lsJson=(k,vazio={})=>{try{const o=JSON.parse(lsGet(k));return o&&typeof o==="object"&&Array.isArray(o)===Array.isArray(vazio)?o:vazio}catch{return vazio}};
const VERSION=GM_info?.script?.version||"0";
const GIST_RAW="https://gist.github.com/RudaGabriel/50499db214cfdf871696c0b410c73e2c/raw/instagram-dfyb.user.js";
const UPSTREAM_CHECK_KEY="rg_upstream_code_check";
let rgUpstreamLock=false;
const getUpstreamState=()=>lsJson(UPSTREAM_CHECK_KEY);
const setUpstreamState=o=>lsSet(UPSTREAM_CHECK_KEY,JSON.stringify(o||{}));
const hashUpstreamCode=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(16).padStart(8,"0")};
const getLocalUpstreamCode=()=>{
    const source=Function.prototype.toString.call(GETFL);
    const match=source.match(/^function GETFL\s*\(\s*\)\s*\{\s*([\s\S]*?)\s*\}\s*$/);
    return match?match[1].trim():"";
};
const RG_REPO="RudaGabriel/instagram-unfollowers-rgtools";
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
const checkUpstreamUpdates=(silent=true)=>{
    if(rgUpstreamLock) return;
    rgUpstreamLock=true;
    readUpstreamStatus((status,error)=>{
        rgUpstreamLock=false;
        const remoteHash=status?.upstream_hash;
        if(!status||!rgValidHash(remoteHash)){
            setUpstreamState({at:Date.now(),err:error||"status"});
            if(!silent) showCascadeAlert(rgT(
                "Não foi possível verificar o código do projeto InstagramUnfollowers.",
                "The InstagramUnfollowers project code could not be checked.",
                "No se pudo comprobar el código del proyecto InstagramUnfollowers.",
                "InstagramUnfollowers projesinin kodu denetlenemedi."
            ),"error");
            panelApi?.sync?.();
            return;
        }
        const local=getLocalUpstreamCode();
        const localHash=local?hashUpstreamCode(local):"";
        const available=localHash!==remoteHash;
        setUpstreamState({at:Date.now(),localHash,remoteHash,available,err:""});
        if(available){
            // Se a versão completa já foi publicada, a checagem de versão avisa e mostra o link de instalação.
            if(status.version&&compareVersion(String(status.version),VERSION)>0) checkUpdates(silent);
            else if(!silent) showCascadeAlert(rgT(
                "O projeto original publicou um novo código, e a versão atualizada está em preparação.<br>O painel informará quando ela estiver disponível para instalação.",
                "The original project published new code, and the updated version is being prepared.<br>The panel will indicate when it is available for installation.",
                "El proyecto original publicó un nuevo código y la versión actualizada está en preparación.<br>El panel indicará cuándo está disponible para instalarla.",
                "Özgün proje yeni bir kod yayımladı ve güncel sürüm hazırlanıyor.<br>Yüklemeye hazır olduğunda panelde bildirilecektir."
            ),"info");
        }else if(!silent){
            showCascadeAlert(rgT("O código do projeto está atualizado.","The project code is up to date.","El código del proyecto está actualizado.","Proje kodu güncel."),"success");
        }
        panelApi?.sync?.();
    });
};

// ---------- Atualização ----------
// O script só confere a versão publicada; a instalação é sempre feita pelo Tampermonkey.
const rgInstallLink=v=>`<a class="rg-updlink" href="${RG_INSTALL_URL}" target="_blank" rel="noopener noreferrer">${rgT("Instalar a versão "+rgEsc(v||""),"Install version "+rgEsc(v||""),"Instalar la versión "+rgEsc(v||""),rgEsc(v||"")+" sürümünü yükle")}</a>`;
const gmDel=k=>{try{if(typeof GM_deleteValue==="function") GM_deleteValue(k)}catch{}};
let rgMainObs=null,rgCheckInterval=null,rgMutTimer=0,rgPanelAbort=null,rgTopoAbort=null;
const css=`
/* Zera o que a página aplica por nome de elemento (button, label, *). As regras abaixo valem por cima. */
[id="rg-floating-panel"],[id="rg-aba"],[id="rg-toasts"],.rg-modal-overlay,.scrollRGup,[id="rg-floating-panel"] :not(:where(svg,svg *)),[id="rg-aba"] :not(:where(svg,svg *)),[id="rg-toasts"] :not(:where(svg,svg *)),.rg-modal-overlay :not(:where(svg,svg *)){all:revert;box-sizing:border-box}
#rg-floating-panel,#rg-toasts,.rg-modal-overlay{letter-spacing:normal;word-spacing:normal;text-transform:none;text-align:left;text-indent:0;white-space:normal;font-style:normal;font-weight:400;line-height:1.35;color-scheme:dark}
#rg-floating-panel,#rg-aba,#rg-toasts,.rg-modal-overlay,.scrollRGup{--rg-a1:#6366f1;--rg-a2:#8b5cf6;--rg-b1:#4f46e5;--rg-b2:#7c3aed;--rg-bg:rgba(17,17,23,.9);--rg-card:rgba(255,255,255,.035);--rg-line:rgba(255,255,255,.08);--rg-line2:rgba(255,255,255,.14);--rg-text:#ececf1;--rg-muted:#9a9aa8;--rg-font:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif}
.rg-svg{display:block;flex:0 0 auto}
.rg-banner-svg{display:block}
#rg-floating-panel .rg-banner{display:none;flex:0 0 auto;border-bottom:1px solid var(--rg-line)}
/* A faixa só aparece com altura de sobra: some em tela baixa e com o painel encolhido por um aviso. */
@media (min-height:600px){#rg-floating-panel:not([style*="max-height"]) .rg-banner{display:block}#rg-floating-panel:not([style*="max-height"]) .rg-brand{display:none}}
.rg-t-success{--t-fg:#34d399;--t-bg:rgba(52,211,153,.14)}
.rg-t-error{--t-fg:#f87171;--t-bg:rgba(248,113,113,.14)}
.rg-t-warn{--t-fg:#fbbf24;--t-bg:rgba(251,191,36,.14)}
.rg-t-info{--t-fg:#818cf8;--t-bg:rgba(129,140,248,.14)}
.rg-t-update{--t-fg:#c4b5fd;--t-bg:rgba(139,92,246,.18)}
#rg-floating-panel{z-index:2147483646;position:fixed;display:flex;flex-direction:column;left:16px;top:0;bottom:0;margin-block:auto;width:300px;height:fit-content;max-width:calc(100vw - 32px);max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);animation:rgabre .22s cubic-bezier(.2,.8,.2,1);border-radius:18px;background:var(--rg-bg);-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);border:1px solid var(--rg-line);box-shadow:0 22px 50px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.05);font-family:var(--rg-font);font-size:13px;color:var(--rg-text);overflow:hidden;user-select:none;-webkit-font-smoothing:antialiased}
@keyframes rgabre{from{opacity:0;transform:translateX(-24px)}}
#rg-floating-panel[hidden],#rg-aba[hidden]{display:none}
/* Recolhido, o painel é só esta aba presa à borda esquerda. */
#rg-aba{position:fixed;left:0;top:0;bottom:0;margin-block:auto;z-index:2147483646;width:32px;height:64px;padding:0;display:grid;place-items:center;border:1px solid var(--rg-line2);border-left:0;border-radius:0 14px 14px 0;background:var(--rg-bg);-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);box-shadow:0 10px 26px rgba(0,0,0,.45);cursor:pointer;transition:width .15s ease,background .15s ease}
#rg-aba:hover{width:38px;background:#1d1d27}
#rg-aba::after{content:"";position:absolute;inset:0 -8px 0 0}
#rg-aba .rg-aba-marca{width:26px;height:26px;border-radius:9px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--rg-a1),var(--rg-a2))}
#rg-floating-panel button{font-family:inherit}
#rg-floating-panel .rg-head{display:flex;align-items:center;gap:10px;padding:8px 8px 8px 12px;border-bottom:1px solid var(--rg-line);flex:0 0 auto}
#rg-floating-panel .rg-brand{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--rg-a1),var(--rg-a2));box-shadow:0 4px 14px rgba(139,92,246,.35);flex:0 0 auto}
#rg-floating-panel .rg-titlewrap{flex:1;min-width:0;line-height:1.2}
#rg-floating-panel .rg-title{font-weight:650;font-size:13.5px;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#rg-floating-panel .rg-sub{font-size:11px;color:var(--rg-muted)}
#rg-floating-panel .rg-mini{display:flex;gap:2px;flex:0 0 auto;margin-left:auto}
#rg-floating-panel .rg-iconbtn{width:40px;height:40px;padding:0;border-radius:10px;border:0;background:transparent;color:var(--rg-muted);display:grid;place-items:center;cursor:pointer;transition:background .15s ease,color .15s ease}
#rg-floating-panel .rg-iconbtn:hover{background:rgba(255,255,255,.07);color:var(--rg-text)}
#rg-floating-panel .rg-updicon{display:grid;place-items:center;transform-origin:50% 50%}
#rg-floating-panel .rg-updicon.rg-spin{animation:rgspin .9s linear infinite}
@keyframes rgspin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
#rg-floating-panel .rg-body{padding:12px;display:flex;flex-direction:column;gap:10px;flex:0 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
html.rg-app-open:has(.iu .backdrop) :is(#rg-aba,#rg-floating-panel){visibility:hidden}
html.rg-app-open .iu .results-container,html.rg-app-open .iu .unfollow-log-container{padding-bottom:5rem}
/* Ícones e faixa do app: o mesmo padrão do painel no lugar dos símbolos e SVGs originais. */
.iu .rg-ico,.toast .rg-ico{display:inline-flex;align-items:center;vertical-align:-.2em;flex:0 0 auto;margin-right:.45em}
.iu .rg-ico.rg-solo,.toast .rg-ico.rg-solo{margin-right:0}
.iu .rg-ico svg.rg-svg,.toast .rg-ico svg.rg-svg{width:auto;height:auto;fill:none;filter:none}
html .iu .app-header .logo svg.rg-svg{width:20px;height:20px;filter:none}
html .iu .app-header .logo svg.rg-svg *{fill:none}
.iu .rg-marca{width:40px;height:40px;flex:0 0 auto;border-radius:12px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#6366f1,#8b5cf6);box-shadow:0 4px 14px rgba(139,92,246,.35)}
.iu button.copy-list:has(.rg-ico){white-space:nowrap}
@media (max-width:480px){html .iu button.copy-list .rg-ico{display:none}}
.iu .icon-button .rg-ico{color:var(--cyan)}
html .iu .results-container .result-item .verified-badge{min-width:0;width:16px;height:16px;padding:0;background:none!important;color:var(--cyan)}
.iu .avatar-icon-overlay-container .rg-ico{width:36px;height:36px;justify-content:center;border-radius:50%;background:rgba(15,15,26,.82);color:#fff}
html .iu .pagination-controls a{display:inline-flex;align-items:center;justify-content:center;min-width:28px;min-height:28px;border-radius:6px;cursor:pointer}
html .iu .pagination-controls span{text-align:center}
html.rg-app-open .iu .sidebar-footer-controls .sidebar-pagination .pagination-controls{padding:.1rem .3rem}
html.rg-app-open .iu .sidebar-footer-controls .sidebar-pagination .pagination-controls a .rg-ico{min-width:0}
.iu .pagination-controls a:focus-visible{outline:2px solid #a78bfa;outline-offset:1px}
html.rg-app-open .toast{align-items:center;box-sizing:border-box;max-width:min(24rem,calc(100vw - 2rem));overflow:hidden;animation:rgtoastin .3s ease both}
html.rg-app-open .toast.rg-sai{animation:rgtoastout .24s ease forwards}
.toast .rg-toast-tempo{position:absolute;left:0;bottom:0;width:100%;height:3px;background:currentColor;opacity:.65;transform-origin:left;animation:rgtoastbar 6s linear forwards}
.toast.rg-pausa .rg-toast-tempo{animation-play-state:paused}
@media (max-width:899px){html.rg-app-open:has(.toast) .scrollRGup{visibility:hidden}}
.toast .toast__message{align-items:flex-start;min-width:0;overflow-wrap:anywhere}
.toast .toast__message .rg-ico{margin-top:.1em}
.toast .toast__close-button{display:grid;place-items:center;min-width:32px;min-height:32px;padding:0;flex:0 0 auto}
.toast .toast__close-button:focus-visible{outline:2px solid currentColor;outline-offset:-2px}
/* Em tela muito estreita, a barra do app cede espaço ao botão de idiomas. */
@media (max-width:359px){html .iu .toolbar-actions{gap:.25rem}html .iu .toolbar-actions .copy-list{margin-inline:0;padding-inline:.45rem}}
/* Menu de idiomas do app. */
.iu .rg-idioma{position:relative;display:inline-flex}
.iu .rg-idioma>button{display:inline-flex;align-items:center;justify-content:center}
.iu .rg-idioma .rg-seta{display:inline-flex;margin-left:.35em;transition:transform .15s ease}
.iu .rg-idioma .rg-svg{width:auto;height:auto;fill:none;filter:none}
.iu .rg-idioma [aria-expanded="true"] .rg-seta{transform:rotate(180deg)}
.iu .rg-idioma-menu{position:absolute;top:calc(100% + 6px);right:0;z-index:20;box-sizing:border-box;width:232px;padding:6px;overflow-y:auto;overscroll-behavior:contain;border:1px solid var(--line);border-radius:8px;background:#1c1a17;box-shadow:0 18px 45px rgba(0,0,0,.5)}
html .iu .rg-idioma-menu button{display:flex;align-items:center;gap:10px;width:100%;min-height:40px;margin:0;padding:0 10px;border:0;border-radius:6px;background:none;color:var(--text);font:600 .88rem system-ui,sans-serif;text-align:left;cursor:pointer}
html .iu .rg-idioma-menu button:hover{background:rgba(224,163,58,.14)}
html .iu .rg-idioma-menu button[aria-checked="true"]{background:rgba(98,214,208,.1);color:var(--cyan)}
.iu .rg-idioma-menu .rg-idioma-nome{flex:1;white-space:nowrap}
.iu .rg-idioma-menu button[aria-checked="false"] .rg-ico{visibility:hidden}
html .iu .rg-idioma-menu .rg-ico{display:inline-flex}
.iu .rg-idioma-menu .rg-bandeira{display:inline-flex;flex:0 0 auto;border-radius:3px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.18)}
.iu .rg-idioma button:focus-visible{outline:2px solid #a78bfa;outline-offset:1px}
.iu .rg-appbanner{display:none;grid-column:1/-1;min-width:0;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.1)}
.iu .rg-appbanner-amplo{display:none}
@media (min-height:600px){
html.rg-app-open .iu .launch-screen{grid-template-rows:auto 1fr;row-gap:1.5rem;padding-top:6rem;padding-bottom:6rem}
html.rg-app-open .iu .rg-appbanner{display:block}
html.rg-app-open .iu .launch-copy h1{font-size:clamp(2.2rem,4.4vw,4.2rem);line-height:1.04}
html.rg-app-open .iu .launch-panel{min-height:26rem}
}
@media (min-height:600px) and (min-width:760px){html.rg-app-open .iu .rg-appbanner-amplo{display:block}html.rg-app-open .iu .rg-appbanner-compacto{display:none}}
@media (max-width:1079px){.rg-banner-lista{display:none}}
/* Na tela inicial estreita, o cabeçalho cresce com as duas linhas de botões, para não cobrir a faixa, e o texto encolhe para o botão de início caber. */
@media (min-height:600px) and (max-width:980px){html.rg-app-open .iu:has(.launch-screen) .app-header-content{height:auto}html.rg-app-open .iu .launch-screen{padding-top:9rem}}
@media (min-height:600px) and (max-width:620px){html.rg-app-open .iu .launch-screen{padding:1rem 1rem 6rem;row-gap:1rem}html.rg-app-open .iu .launch-copy .eyebrow{display:none}html.rg-app-open .iu .launch-copy h1{font-size:1.9rem}html.rg-app-open .iu .launch-copy p{margin-top:.8rem;font-size:.95rem;line-height:1.5}html.rg-app-open .iu .launch-actions{margin-top:1.2rem}}
#rg-floating-panel .rg-statusbar{display:flex;align-items:center;gap:9px;padding:9px 12px;border-radius:12px;background:var(--rg-card);border:1px solid var(--rg-line);font-size:12px}
#rg-floating-panel .rg-led{width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 0 3px rgba(52,211,153,.16);flex:0 0 auto}
#rg-floating-panel .rg-led.rg-busy{background:#fbbf24;box-shadow:0 0 0 3px rgba(251,191,36,.18);animation:rgpulse 1.4s ease-in-out infinite}
#rg-floating-panel .rg-led.rg-wait{background:#fbbf24;box-shadow:0 0 0 3px rgba(251,191,36,.18)}
#rg-floating-panel .rg-led.rg-err{background:#f87171;box-shadow:0 0 0 3px rgba(248,113,113,.2)}
@keyframes rgpulse{50%{opacity:.45}}
#rg-floating-panel .rg-status{font-weight:550;overflow-wrap:anywhere;min-width:0;font-variant-numeric:tabular-nums}
#rg-floating-panel .rg-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
#rg-floating-panel .rg-grid>*,#rg-floating-panel .rg-body>*{min-width:0}
#rg-floating-panel .rg-body>*{flex:0 0 auto}
#rg-floating-panel .rg-btn{display:flex;align-items:center;gap:8px;min-height:40px;padding:9px 11px;border-radius:12px;border:1px solid var(--rg-line);background:rgba(255,255,255,.04);color:var(--rg-text);font-size:12px;font-weight:550;text-align:left;cursor:pointer;transition:background .15s ease,border-color .15s ease,transform .12s ease,filter .15s ease}
#rg-floating-panel .rg-btn .rg-svg{color:var(--rg-muted);transition:color .15s ease}
#rg-floating-panel .rg-btn:hover{background:rgba(255,255,255,.07);border-color:var(--rg-line2)}
#rg-floating-panel .rg-btn:hover .rg-svg{color:var(--rg-text)}
#rg-floating-panel .rg-btn:active{transform:scale(.98)}
#rg-floating-panel .rg-lbl{flex:1 1 auto;min-width:0;line-height:1.25;overflow-wrap:break-word}
#rg-floating-panel .rg-btn.rg-primary .rg-lbl{flex:0 1 auto}
#rg-floating-panel .rg-btn[aria-pressed]::after{content:"";flex:0 0 auto;width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.5);transition:background .15s ease,box-shadow .15s ease}
#rg-floating-panel .rg-btn[aria-pressed="true"]::after{background:#a78bfa;box-shadow:0 0 0 3px rgba(167,139,250,.2)}
#rg-floating-panel .rg-btn.rg-primary{grid-column:1/-1;justify-content:center;font-weight:600;font-size:12.5px;color:#fff;border-color:transparent;background:linear-gradient(135deg,var(--rg-b1),var(--rg-b2));box-shadow:0 8px 20px rgba(139,92,246,.28)}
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
#rg-floating-panel .rg-setting-txt span{font-size:11px;color:var(--rg-muted);overflow-wrap:anywhere;line-height:1.4}
#rg-floating-panel .rg-updlink,.rg-toast .rg-updlink{color:#c4b5fd;font-weight:600;text-decoration:underline;text-underline-offset:2px;pointer-events:auto;display:inline-block;padding:5px 0}
#rg-floating-panel .rg-updlink:hover,.rg-toast .rg-updlink:hover{color:#fff}
#rg-floating-panel .rg-toggle{width:38px;height:22px;margin:0 3px;border-radius:999px;background:#7c7c8c;position:relative;cursor:pointer;flex:0 0 auto;transition:background .2s ease}
#rg-floating-panel .rg-toggle:before{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.35);transition:transform .2s cubic-bezier(.2,.8,.2,1)}
#rg-floating-panel .rg-toggle:after{content:"";position:absolute;inset:-9px -4px}
#rg-floating-panel .rg-toggle.rg-on{background:linear-gradient(135deg,var(--rg-a1),var(--rg-a2))}
#rg-floating-panel .rg-toggle.rg-on:before{transform:translateX(16px)}
#rg-aba:focus-visible,#rg-floating-panel .rg-body:focus-visible,#rg-floating-panel .rg-btn:focus-visible,#rg-floating-panel .rg-iconbtn:focus-visible,#rg-floating-panel .rg-toggle:focus-visible,#rg-floating-panel .rg-updlink:focus-visible,.scrollRGup:focus-visible,.rg-toast a:focus-visible,.rg-toast-x:focus-visible,.rg-toasts-clear:focus-visible,.rg-modal button:focus-visible{outline:2px solid #a78bfa;outline-offset:2px}
#rg-floating-panel .rg-body:focus-visible,#rg-floating-panel .rg-btn:focus-visible,#rg-floating-panel .rg-iconbtn:focus-visible,#rg-aba:focus-visible{outline-offset:-2px}
#rg-floating-panel .rg-btn.rg-primary:focus-visible,.rg-modal .rg-modal-confirm:focus-visible{outline-color:#fff}
.scrollRGup{padding:0;position:fixed;bottom:22px;left:50%;margin-left:-22px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:#fff;background:var(--rg-bg);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid rgba(167,139,250,.55);box-shadow:0 10px 26px rgba(0,0,0,.45),0 0 0 3px rgba(139,92,246,.14),0 0 18px rgba(139,92,246,.35);opacity:0;transform:translateY(16px);transition:opacity .3s ease,transform .3s ease,background .15s ease,visibility 0s;z-index:2147483645}
.scrollRGup.show{opacity:1;transform:translateY(0)}
.scrollRGup.rg-in{animation:rgUpIn .55s cubic-bezier(.2,.9,.3,1.25) backwards,rgUpPulse 1.1s ease-out .55s 2}
.scrollRGup.rg-out{animation:rgUpOut .32s cubic-bezier(.4,0,.8,.4) both}
@keyframes rgUpIn{0%{opacity:0;transform:translateY(28px) scale(.6)}60%{opacity:1;transform:translateY(-6px) scale(1.08)}100%{opacity:1;transform:translateY(0) scale(1)}}
@keyframes rgUpOut{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(22px) scale(.7)}}
@keyframes rgUpPulse{0%{box-shadow:0 10px 26px rgba(0,0,0,.45),0 0 0 0 rgba(139,92,246,.55),0 0 18px rgba(139,92,246,.35)}100%{box-shadow:0 10px 26px rgba(0,0,0,.45),0 0 0 14px rgba(139,92,246,0),0 0 18px rgba(139,92,246,.35)}}
.scrollRGup.hide{opacity:0;transform:translateY(16px);pointer-events:none;visibility:hidden;transition-delay:0s,0s,0s,.32s}
.scrollRGup:hover{background:linear-gradient(135deg,var(--rg-a1),var(--rg-a2));border-color:transparent}
.scrollRGup.show:active{transform:scale(.94)}
#rg-toasts{position:fixed;top:16px;right:16px;z-index:2147483647;display:flex;flex-direction:column;gap:10px;width:min(370px,calc(100vw - 32px));max-height:calc(100vh - 32px);scrollbar-width:thin;pointer-events:none;font-family:var(--rg-font)}
#rg-toasts>*{flex:0 0 auto}
.rg-toasts-clear{align-self:flex-end;pointer-events:auto;display:none;gap:6px;align-items:center;min-height:36px;padding:6px 13px;border-radius:999px;border:1px solid var(--rg-line2);background:var(--rg-bg);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:#c7c7d1;font:600 12px var(--rg-font);cursor:pointer;transition:color .15s ease,border-color .15s ease}
.rg-toasts-clear:hover{color:#fff;border-color:rgba(255,255,255,.24)}
.rg-toast{pointer-events:auto;position:relative;display:flex;gap:11px;align-items:flex-start;padding:10px 8px 12px 12px;border-radius:14px;background:rgba(20,20,27,.94);-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);border:1px solid var(--rg-line);box-shadow:0 14px 34px rgba(0,0,0,.38),inset 0 1px 0 rgba(255,255,255,.04);color:var(--rg-text);font-size:12.5px;line-height:1.5;overflow:hidden;animation:rgtoastin .32s cubic-bezier(.2,.8,.2,1);-webkit-font-smoothing:antialiased}
.rg-toast.rg-out{animation:rgtoastout .24s ease forwards}
@keyframes rgtoastin{from{opacity:0;transform:translateX(24px) scale(.98)}to{opacity:1;transform:none}}
@keyframes rgtoastout{to{opacity:0;transform:translateX(24px) scale(.98)}}
.rg-toast-ico{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:var(--t-bg);color:var(--t-fg);flex:0 0 auto}
.rg-toast-msg{flex:1;min-width:0;padding-top:6px;overflow-wrap:anywhere}
.rg-toast-msg b{font-weight:650;color:#fff}
.rg-toast-msg a{color:#a5b4fc;text-decoration:underline;text-underline-offset:2px}
.rg-toast-x{width:36px;height:36px;padding:0;border-radius:9px;border:0;background:transparent;color:#8b8b98;display:grid;place-items:center;cursor:pointer;flex:0 0 auto;transition:background .15s ease,color .15s ease}
.rg-toast-x:hover{background:rgba(255,255,255,.07);color:#fff}
.rg-toast-bar{position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--t-fg);opacity:.6;transform-origin:left center;animation:rgtoastbar linear forwards}
@keyframes rgtoastbar{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.rg-modal-overlay{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:min(20px,3vmin);background:rgba(8,8,12,.58);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);font-family:var(--rg-font);animation:rgfade .2s ease}
@keyframes rgfade{from{opacity:0}}
.rg-modal{width:min(440px,100%);max-height:100%;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;border-radius:18px;background:#15151c;border:1px solid var(--rg-line);box-shadow:0 30px 80px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.05);padding:22px 22px 0;color:var(--rg-text);text-align:left;animation:rgpop .26s cubic-bezier(.2,.8,.2,1);-webkit-font-smoothing:antialiased}
@keyframes rgpop{from{opacity:0;transform:translateY(8px) scale(.97)}}
.rg-modal-ico{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--t-bg);color:var(--t-fg);margin-bottom:14px}
.rg-modal-msg{font-size:13.5px;line-height:1.6;color:#d4d4dc!important;overflow-wrap:anywhere}
.rg-modal-actions{display:flex;justify-content:flex-end;align-items:center;gap:8px;margin-top:10px;padding:12px 0 18px;flex-wrap:wrap;position:sticky;bottom:0;background:#15151c}
.rg-modal-actions button{min-height:40px;padding:0 16px;border-radius:11px;font:600 13px var(--rg-font);cursor:pointer;transition:background .15s ease,filter .15s ease,border-color .15s ease}
.rg-modal-cancel{background:transparent;color:#c7c7d1;border:1px solid var(--rg-line2)}
.rg-modal-cancel:hover{background:rgba(255,255,255,.06);color:#fff}
.rg-cfg-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid var(--rg-line)}
.rg-cfg-row label{font-size:13px;color:#e4e4ea!important;line-height:1.35;flex:1;min-width:0}
.rg-cfg-row small{display:block;font-size:11px;color:var(--rg-muted)}
.rg-cfg-row .rg-cfg-err{display:block;margin-top:3px;font-size:12px;color:#fca5a5}
.rg-cfg-row .rg-cfg-err:empty{display:none}
.rg-cfg-row input[aria-invalid="true"]{border-color:#f87171}
.rg-cfg-row input:disabled{opacity:.5}
.rg-cfg-note{flex:1 0 100%;font-size:12px;line-height:1.4;color:#fbbf24}
.rg-cfg-note:empty{display:none}
.rg-cfg-row input[type=number]{width:84px;flex:0 0 auto;min-height:40px;padding:0 10px;border-radius:9px;border:1px solid #7c7c8c;background:rgba(255,255,255,.04);color:#fff;font:500 13px var(--rg-font);text-align:right}
.rg-cfg-row input[type=number]:focus{outline:2px solid #a78bfa;outline-offset:1px}
.rg-cfg-row input[type=checkbox]{width:24px;height:24px;flex:0 0 auto;margin:8px 0;accent-color:#8b5cf6}
.rg-cfg-row input[type=checkbox]:focus-visible{outline:2px solid #a78bfa;outline-offset:2px}
.rg-cfg-title{font-size:15px;font-weight:650;color:#fff!important;margin-bottom:6px;overflow-wrap:anywhere}
.rg-cfg-reset{margin-right:auto;background:transparent;color:#c7c7d1;border:1px solid var(--rg-line2)}
.rg-modal-confirm{border:0;color:#fff;background:linear-gradient(135deg,var(--rg-b1),var(--rg-b2));box-shadow:0 8px 20px rgba(139,92,246,.3)}
.rg-modal-confirm:hover{filter:brightness(1.08)}
.rg-modal.rg-t-warn .rg-modal-confirm{background:linear-gradient(135deg,#b45309,#b91c1c);box-shadow:0 8px 20px rgba(239,68,68,.28)}
.rg-modal.rg-t-warn .rg-modal-confirm:hover{filter:brightness(.92)}
@media (max-width:400px){.rg-modal-actions{gap:6px}.rg-modal-actions button{padding:0 8px}}
@media (max-height:420px){.rg-modal{padding:14px 16px 0}.rg-modal-ico{display:none}.rg-modal-actions{margin-top:6px;padding:8px 0 10px}}
@media (max-height:340px){.rg-modal.rg-cfg .rg-modal-actions{position:static}}
article.results-container .result-item.reduzed{zoom:70%;}
html.rg-antiads main,html.rg-antiads main *{overflow-anchor:none!important}
html.rg-antiads article[data-rg-adhide="1"]{display:block!important;height:1px!important;min-height:0!important;max-height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important;margin:0!important;padding:0!important;border:0!important}
@media (prefers-reduced-motion:reduce){.scrollRGup.rg-in,.scrollRGup.rg-out,html.rg-app-open .toast,html.rg-app-open .toast.rg-sai{animation:none!important}#rg-aba{transition:none}#rg-floating-panel *,.scrollRGup,.rg-toast,.rg-modal,.rg-modal-overlay{transition:none!important;animation-duration:.01ms!important}#rg-floating-panel .rg-updicon.rg-spin,#rg-floating-panel .rg-led.rg-busy{animation:none}.rg-toast-bar,.toast .rg-toast-tempo{display:none}}
`;
// O que está em andamento; se mudar, a mensagem temporária do painel dá lugar ao status real.
let rgStatusFase="";
const rgAtividade=()=>macro?"marcando":rgFase();
const msgStatus=(msg,holdMs=3000)=>{
    const el=document.querySelector("#rg-floating-panel .rg-status");
    const m=String(msg||"").trim()||RG_TXT.pronto;
    rgStatusMsg=m;
    rgStatusLock=Date.now()+Math.max(0,holdMs);
    rgStatusFase=rgAtividade();
    if(el) el.textContent=m;
    if(rgStatusTimer) clearTimeout(rgStatusTimer);
    rgStatusTimer=setTimeout(()=>{rgStatusLock=0;panelApi?.sync?.();},Math.max(0,holdMs));
    return true;
};
const ensureStyle=()=>{if(document.querySelector("#rg-style")) return;const s=document.createElement("style");s.id="rg-style";s.textContent=css;(document.head||document.documentElement).appendChild(s);};
const ensureZoom=()=>{const on=lsGet(LS.zoom)==="true";const resultados = document.querySelectorAll("article.results-container .result-item");resultados.forEach(e=>{e.classList.toggle("reduzed",on)});};
const ensureScrollTop=()=>{let b=document.querySelector(".scrollRGup");if(!b){b=document.createElement("button");b.className="scrollRGup hide";b.type="button";b.setAttribute("aria-label",RG_TXT.topo);b.innerHTML=rgSvg("arrowUp",20);document.body.appendChild(b);}if(!b.dataset.rgInit){b.dataset.rgInit="1";rgTopoAbort?.abort();rgTopoAbort=new AbortController();const signal=rgTopoAbort.signal;b.dataset.rgvis="0";const update=()=>{const enabled=lsGet(LS.scrollUp)!=="false";if(!enabled){b.style.display="none";b.classList.add("hide");b.classList.remove("show","rg-in","rg-out");b.dataset.rgvis="0";return;}b.style.display="";const should=window.scrollY>200;const vis=b.dataset.rgvis==="1";if(should&&!vis){b.classList.remove("hide","rg-out");void b.offsetWidth;b.classList.add("show","rg-in");b.dataset.rgvis="1";}else if(!should&&vis){b.classList.remove("show","rg-in");void b.offsetWidth;b.classList.add("hide","rg-out");b.dataset.rgvis="0";}};b._rgUpdate=update;window.addEventListener("scroll",update,{passive:true,signal});window.addEventListener("resize",update,{passive:true,signal});b.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));}b._rgUpdate?.();};
// Espera até a condição valer, conferindo a cada mudança da página.
const rgEspera=cond=>new Promise(pronto=>{
    if(cond()) return pronto();
    const o=new MutationObserver(()=>{
        if(!cond()) return;
        o.disconnect();
        pronto();
    });
    o.observe(document,{childList:true,subtree:true});
});
// Acompanha o log de unfollow rolando até o último item; a espera termina quando ele conclui ou sai da tela.
async function esperaGatilho(){
    for(;;){
        let cont=null,ultimo=null;
        await rgEspera(()=>cont=document.querySelector("article.unfollow-log-container"));
        const fim=()=>!cont.isConnected||!!cont.querySelector(".p-medium.clr-green");
        await rgEspera(()=>{
            const els=cont.querySelectorAll(".p-medium");
            const novo=els[els.length-1];
            if(novo&&novo!==ultimo){ultimo=novo;novo.scrollIntoView({behavior:"smooth",block:"center"});}
            return fim();
        });
        await rgEspera(()=>!fim()||!cont.isConnected);
    }
}
const cascadeAlertCache=new Set();
// Escolhe onde os avisos cabem sem cobrir o painel nem o botão Parar do app e quantos ficam na tela: até 3, ou 1 em espaço curto.
const rgAjustaAvisos=()=>{
    const wrap=document.getElementById("rg-toasts"),painel=document.getElementById("rg-floating-panel");
    if(!wrap){painel?.removeAttribute("style");return;}
    const vw=window.innerWidth,vh=window.innerHeight,m=vw<480?8:16;
    const topo=document.querySelector(".iu")&&vh>=500?(vw<900?104:80):m;
    // Em tela estreita, a coluna dos avisos deixa livre a aba do painel recolhido.
    const cheia=Math.min(370,vw-2*m-(painel?.hidden?32:0));
    let r=painel?.getBoundingClientRect();
    let w=cheia,x=vw-m-cheia,y0=topo,y1=vh-m,embaixo=false;
    // O Parar fica fixo no topo: na coluna dele, os avisos só começam abaixo do botão.
    const parar=document.querySelector(".rg-parar")?.getBoundingClientRect();
    const sob=()=>parar?.width&&parar.right+8>x&&parar.left-8<x+w?Math.ceil(parar.bottom)+8:0;
    if(r&&r.width&&r.right+8>x){
        const dir=vw-m-r.right-8,esq=r.left-8-m;
        if(dir>=240) w=Math.min(370,dir),x=vw-m-w;
        else if(esq>=240) w=Math.min(370,esq),x=r.left-8-w;
        else{
            // Sem espaço para o aviso mais novo, o painel encolhe e rola por dentro até os avisos saírem.
            wrap.style.width=`${w}px`;
            const min=Math.max(8,sob()),teto=Math.max(m,min);
            const falta=Math.min(wrap.querySelector(".rg-toast:not(.rg-out)")?.offsetHeight||0,vh/2);
            if(Math.max(r.top-8-teto,vh-m-r.bottom-8)<falta||painel.style.maxHeight&&r.top<min){
                const topoPainel=r.top<min||r.top+138+falta+m>vh?min:r.top;
                Object.assign(painel.style,{maxHeight:`${Math.max(96,vh-m-falta-8-topoPainel)}px`,top:`${topoPainel}px`,bottom:"auto",marginBlock:"0"});
                r=painel.getBoundingClientRect();
            }
            if(vh-m-r.bottom>=r.top-teto) y0=r.bottom+8;
            // Em tela baixa e larga os avisos ficam junto do painel, para não cobrir o topo do app.
            else y1=r.top-8,embaixo=vh<500&&vw>=480;
        }
    }
    y0=Math.max(y0,sob());
    const h=y1-y0;
    Object.assign(wrap.style,{left:`${x}px`,right:"auto",width:`${w}px`,top:embaixo?"auto":`${y0}px`,bottom:embaixo?`${vh-y1}px`:"auto",maxHeight:`${h}px`});
    const vivos=[...wrap.querySelectorAll(".rg-toast:not(.rg-out)")];
    const max=h<200?1:3;
    let soma=vivos.reduce((t,e)=>t+e.offsetHeight+10,vivos.length>1?46:0);
    // Sai primeiro o mais antigo que não seja erro ou alerta; o mais novo sempre fica.
    while(vivos.length>1&&(vivos.length>max||soma>h)){
        let i=vivos.length-1;
        while(i>0&&vivos[i].matches(".rg-t-error,.rg-t-warn")) i--;
        const [sai]=vivos.splice(i||vivos.length-1,1);
        soma-=sai.offsetHeight+10;
        sai._rgClose();
    }
    wrap.style.overflowY=soma>h+10?"auto":"visible";
};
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
        wrap.addEventListener("focusin",e=>{if(e.relatedTarget&&!wrap.contains(e.relatedTarget)) wrap._rgVolta=e.relatedTarget;});
        document.body.appendChild(wrap);
    }
    let clear=wrap.querySelector(".rg-toasts-clear");
    if(!clear){
        clear=document.createElement("button");
        clear.type="button";
        clear.className="rg-toasts-clear";
        clear.innerHTML=`${rgSvg("trash",14)}<span>${rgT("Limpar tudo","Clear all","Borrar todo","Tümünü temizle")}</span>`;
        clear.addEventListener("click",()=>wrap.querySelectorAll(".rg-toast").forEach(t=>t._rgClose?.()));
        wrap.appendChild(clear);
    }
    const DUR=15000;
    const t=document.createElement("div");
    t.className=`rg-toast rg-t-${kind}`;
    t.setAttribute("role",kind==="error"?"alert":"status");
    const formatted=/<a\s/i.test(msg)?msg:msg.replace(/https?:\/\/[^\s<"']+/g,url=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`);
    t.innerHTML=`<div class="rg-toast-ico">${rgSvg(RG_KIND_ICON[kind],16)}</div><div class="rg-toast-msg">${formatted}</div><button type="button" class="rg-toast-x" aria-label="${rgT("Fechar","Close","Cerrar","Kapat")}">${rgSvg("close",14)}</button><div class="rg-toast-bar"></div>`;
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
        // Fechado pelo teclado: o foco vai para o próximo aviso ou volta para onde estava.
        if(t.contains(document.activeElement)||clear===document.activeElement&&clear.style.display==="none") (wrap.querySelector(".rg-toast:not(.rg-out) .rg-toast-x")||wrap._rgVolta)?.focus?.();
        setTimeout(()=>{t.remove();if(!wrap.querySelector(".rg-toast")){wrap.remove();rgAjustaAvisos();}},240);
    };
    const run=()=>{if(closed||t.matches(":hover")||t.contains(document.activeElement)) return;started=Date.now();clearTimeout(timer);timer=setTimeout(close,remaining);bar.style.animationPlayState="running";};
    const pause=()=>{if(closed||!started) return;clearTimeout(timer);remaining=Math.max(0,remaining-(Date.now()-started));started=0;bar.style.animationPlayState="paused";};
    t._rgClose=close;
    t.addEventListener("mouseenter",pause);
    t.addEventListener("mouseleave",run);
    t.addEventListener("focusin",pause);
    t.addEventListener("focusout",()=>setTimeout(run));
    t.querySelector(".rg-toast-x").addEventListener("click",close);
    wrap.insertBefore(t,clear.nextSibling);
    run();
    syncClear();
    rgAjustaAvisos();
}
// Janela do script: prende o foco, fecha com Esc e devolve o foco a quem a abriu. "aoFechar" recebe true só no botão principal.
const rgJanela=(classe,papel,html,aoFechar)=>{
    ensureStyle();
    const antes=document.activeElement;
    const overlay=document.createElement("div");
    overlay.className="rg-modal-overlay";
    overlay.setAttribute("role",papel);
    overlay.setAttribute("aria-modal","true");
    overlay.setAttribute("aria-labelledby","rg-modal-titulo");
    if(html.includes('id="rg-modal-texto"')) overlay.setAttribute("aria-describedby","rg-modal-texto");
    overlay.innerHTML=`<div class="rg-modal ${classe}">${html}</div>`;
    let fechado=false;
    const doTopo=()=>[...document.querySelectorAll(".rg-modal-overlay")].pop()===overlay;
    const onKey=e=>{
        if(!doTopo()) return;
        if(e.key==="Escape"){e.preventDefault();e.stopPropagation();fechar(false);return;}
        if(e.key!=="Tab") return;
        const itens=[...overlay.querySelectorAll("button,input,a[href]")].filter(i=>!i.disabled);
        const i=itens.indexOf(document.activeElement);
        if(i<0||(e.shiftKey?i===0:i===itens.length-1)){e.preventDefault();itens[e.shiftKey?itens.length-1:0].focus();}
    };
    // A página não pode puxar o foco para trás da janela.
    let ultimo=null;
    const onFoco=e=>{
        if(!doTopo()||!(e.target instanceof Element)) return;
        if(overlay.contains(e.target)) ultimo=e.target;
        else (ultimo||overlay.querySelector("button")).focus({preventScroll:true});
    };
    const fechar=ok=>{
        if(fechado) return;
        fechado=true;
        document.removeEventListener("keydown",onKey,true);
        document.removeEventListener("focusin",onFoco,true);
        overlay.remove();
        if(antes?.isConnected&&antes!==document.body) antes.focus({preventScroll:true});
        try{aoFechar?.(ok)}catch(e){console.error(e)}
    };
    overlay.querySelector(".rg-modal-cancel")?.addEventListener("click",()=>fechar(false));
    overlay.addEventListener("click",e=>{if(e.target===overlay) fechar(false);});
    document.addEventListener("keydown",onKey,true);
    document.addEventListener("focusin",onFoco,true);
    (document.body||document.documentElement).appendChild(overlay);
    return {overlay,fechar};
};
// Com callback, pede confirmação e o foco começa em Cancelar; sem callback, é só um aviso com "Fechar".
function showNeonAlert(message,buttonText,callback){
    const pergunta=typeof callback==="function";
    const opts={title:pergunta?rgT("Confirmação","Confirmation","Confirmación","Onay"):rgT("Aviso","Notice","Aviso","Bildirim"),confirm:pergunta?rgT("Continuar","Continue","Continuar","Devam et"):rgT("Fechar","Close","Cerrar","Kapat"),cancel:rgT("Cancelar","Cancel","Cancelar","İptal"),variant:"info",...(buttonText||{})};
    const kind=RG_KIND_ICON[opts.variant]?opts.variant:"info";
    const {overlay,fechar}=rgJanela(`rg-t-${kind}`,"alertdialog",`<div class="rg-modal-ico">${rgSvg(RG_KIND_ICON[kind],20)}</div><div class="rg-cfg-title" id="rg-modal-titulo">${rgEsc(opts.title)}</div><div class="rg-modal-msg" id="rg-modal-texto">${message}</div><div class="rg-modal-actions">${pergunta?`<button type="button" class="rg-modal-cancel">${rgEsc(opts.cancel)}</button>`:""}<button type="button" class="rg-modal-confirm">${rgEsc(opts.confirm)}</button></div>`,callback);
    overlay.querySelector(".rg-modal-confirm").addEventListener("click",()=>fechar(true));
    overlay.querySelector(pergunta?".rg-modal-cancel":".rg-modal-confirm").focus({preventScroll:true});
}
function openSettings(){
    if(document.querySelector(".rg-modal-overlay")) return;
    ensureStyle();
    const c=rgSettings();
    const T=rgT(
        {t:"Configurações",fm:"Intervalo da função Seguir continuamente",fmh:"Minutos entre cada ação (1 a 60)",fh:"Limite de contas seguidas por hora",fhh:"Entre 1 e 30",fd:"Limite de contas seguidas a cada 24 horas",fdh:"Entre 1 e 200",au:"Verificar atualizações automaticamente",auh:"Quando esta opção está desativada, a verificação ocorre somente pelo botão do painel",uh:"Frequência da verificação de atualizações",uhh:"Horas entre verificações (1 a 24)",def:"Restaurar padrões",defNota:"Os valores padrão foram preenchidos, mas ainda não estão em vigor. Selecione Salvar para aplicá-los.",vazio:"O preenchimento deste campo é obrigatório.",faixa:(mi,ma)=>`Informe um número inteiro de ${mi} a ${ma}.`,horaDia:d=>`O valor não pode exceder o limite de 24 horas (${d}).`,save:"Salvar",cancel:"Cancelar",ok:"As configurações foram salvas.",warn:"Valores acima de 20 contas seguidas por hora ou 100 por dia aumentam o risco de bloqueio da conta."},
        {t:"Settings",fm:"Continuous following interval",fmh:"Minutes between actions (1 to 60)",fh:"Limit of accounts followed per hour",fhh:"Between 1 and 30",fd:"Limit of accounts followed every 24 hours",fdh:"Between 1 and 200",au:"Check for updates automatically",auh:"When this option is disabled, checks occur only through the panel button",uh:"Update check frequency",uhh:"Hours between checks (1 to 24)",def:"Restore defaults",defNota:"The default values were filled in but are not in effect yet. Select Save to apply them.",vazio:"This field is required.",faixa:(mi,ma)=>`Enter a whole number from ${mi} to ${ma}.`,horaDia:d=>`The value cannot exceed the 24-hour limit (${d}).`,save:"Save",cancel:"Cancel",ok:"The settings have been saved.",warn:"Values above 20 accounts followed per hour or 100 per day increase the risk of an account block."},
        {t:"Ajustes",fm:"Intervalo de la función Seguir continuamente",fmh:"Minutos entre cada acción (1 a 60)",fh:"Límite de cuentas seguidas por hora",fhh:"Entre 1 y 30",fd:"Límite de cuentas seguidas cada 24 horas",fdh:"Entre 1 y 200",au:"Buscar actualizaciones automáticamente",auh:"Cuando esta opción está desactivada, la comprobación se realiza solo con el botón del panel",uh:"Frecuencia de la búsqueda de actualizaciones",uhh:"Horas entre comprobaciones (1 a 24)",def:"Restaurar valores",defNota:"Los valores predeterminados se rellenaron, pero aún no están en vigor. Seleccione Guardar para aplicarlos.",vazio:"Este campo es obligatorio.",faixa:(mi,ma)=>`Introduzca un número entero de ${mi} a ${ma}.`,horaDia:d=>`El valor no puede superar el límite de 24 horas (${d}).`,save:"Guardar",cancel:"Cancelar",ok:"Los ajustes se guardaron.",warn:"Los valores superiores a 20 cuentas seguidas por hora o 100 por día aumentan el riesgo de bloqueo de la cuenta."},
        {t:"Ayarlar",fm:"Sürekli takip aralığı",fmh:"İşlemler arasındaki dakika (1-60)",fh:"Saatte takip edilecek hesap sınırı",fhh:"1 ile 30 arasında",fd:"24 saatte takip edilecek hesap sınırı",fdh:"1 ile 200 arasında",au:"Güncellemeleri otomatik denetle",auh:"Bu seçenek kapalıyken denetim yalnızca paneldeki düğmeyle yapılır",uh:"Güncelleme denetleme sıklığı",uhh:"Denetimler arasındaki saat (1-24)",def:"Varsayılanları yükle",defNota:"Varsayılan değerler dolduruldu ancak henüz geçerli değil. Uygulamak için Kaydet düğmesini seçin.",vazio:"Bu alan zorunludur.",faixa:(mi,ma)=>`${mi} ile ${ma} arasında bir tam sayı girin.`,horaDia:d=>`Değer, 24 saatlik sınırı (${d}) aşamaz.`,save:"Kaydet",cancel:"İptal",ok:"Ayarlar kaydedildi.",warn:"Saatte 20 veya günde 100 hesabın üzerindeki değerler, hesabın engellenme riskini artırır."}
    );
    const num=(id,v,l,h,[mi,ma])=>`<div class="rg-cfg-row"><label for="rg-cfg-${id}">${l}<small>${h}</small><span class="rg-cfg-err" id="rg-cfg-${id}-err"></span></label><input type="number" inputmode="numeric" id="rg-cfg-${id}" aria-describedby="rg-cfg-${id}-err" min="${mi}" max="${ma}" step="1" value="${v}"></div>`;
    const {overlay,fechar}=rgJanela("rg-t-info rg-cfg","dialog",`<div class="rg-modal-ico">${rgSvg("sliders",20)}</div><div class="rg-cfg-title" id="rg-modal-titulo">${T.t}</div>
        ${num("followMin",c.followMin,T.fm,T.fmh,RG_SET_LIM.followMin)}
        ${num("followHour",c.followHour,T.fh,T.fhh,RG_SET_LIM.followHour)}
        ${num("followDay",c.followDay,T.fd,T.fdh,RG_SET_LIM.followDay)}
        <div class="rg-cfg-row"><label for="rg-cfg-autoUpd">${T.au}<small>${T.auh}</small></label><input type="checkbox" id="rg-cfg-autoUpd" ${c.autoUpd?"checked":""}></div>
        ${num("updHours",c.updHours,T.uh,T.uhh,RG_SET_LIM.updHours)}
        <div class="rg-modal-actions"><div class="rg-cfg-note" role="status"></div><button type="button" class="rg-cfg-reset">${T.def}</button><button type="button" class="rg-modal-cancel">${T.cancel}</button><button type="button" class="rg-modal-confirm">${T.save}</button></div>`);
    const q=id=>overlay.querySelector("#rg-cfg-"+id);
    const nota=overlay.querySelector(".rg-cfg-note");
    const setErro=(k,msg)=>{
        overlay.querySelector(`#rg-cfg-${k}-err`).textContent=msg;
        if(msg) q(k).setAttribute("aria-invalid","true"); else q(k).removeAttribute("aria-invalid");
    };
    const syncUpd=()=>{q("updHours").disabled=!q("autoUpd").checked;if(q("updHours").disabled) setErro("updHours","");};
    q("autoUpd").addEventListener("change",syncUpd);syncUpd();
    overlay.querySelector(".rg-cfg-reset").addEventListener("click",()=>{
        for(const k of Object.keys(RG_SET_LIM)){q(k).value=RG_SET_DEF[k];setErro(k,"");}
        q("autoUpd").checked=RG_SET_DEF.autoUpd;syncUpd();
        nota.textContent=T.defNota;
    });
    for(const k of Object.keys(RG_SET_LIM)) q(k).addEventListener("input",()=>setErro(k,""));
    overlay.querySelector(".rg-modal-confirm").addEventListener("click",()=>{
        const o={autoUpd:!!q("autoUpd").checked};
        // Valor inválido não é corrigido em silêncio: a janela avisa, leva o foco ao campo e não salva.
        let ruim=null;
        for(const k of Object.keys(RG_SET_LIM)){
            const campo=q(k),[mi,ma]=RG_SET_LIM[k],n=Number(campo.value);
            if(campo.disabled){o[k]=c[k];continue;}
            const erro=!campo.value.trim()?T.vazio:Number.isInteger(n)&&n>=mi&&n<=ma?"":T.faixa(mi,ma);
            setErro(k,erro);
            if(erro) ruim=ruim||campo;
            else o[k]=n;
        }
        if(o.followHour>o.followDay){setErro("followHour",T.horaDia(o.followDay));ruim=ruim||q("followHour");}
        if(ruim) return ruim.focus();
        const salvou=rgSaveSettings(o);
        fechar(true);
        if(Working){clearInterval(Working);Working=null;startFollowLoop();}
        rgApplyUpdTimer?.();
        if(!salvou) return showCascadeAlert(rgT(
            "Não foi possível salvar as configurações, porque o navegador não permitiu gravar os dados do script.",
            "The settings could not be saved, because the browser did not allow the script to save its data.",
            "No se pudieron guardar los ajustes, porque el navegador no permitió guardar los datos del script.",
            "Tarayıcı betik verilerinin kaydedilmesine izin vermediği için ayarlar kaydedilemedi."
        ),"error");
        const alto=o.followHour>20||o.followDay>100;
        showCascadeAlert(alto?`${T.ok}<br>${T.warn}`:T.ok,alto?"warn":"success");
    });
    q("followMin").focus({preventScroll:true});
}
let rgApplyUpdTimer=null;
document.addEventListener("click",e=>{
    if(e.target instanceof Element&&e.target.closest(".pagination-controls a")) window.scrollTo({top:0,left:0,behavior:"smooth"});
},true);
const inExplorePeople=()=>window.location.pathname.includes("/explore/people/");
const RG_FOLLOW_KEY="__rg_follow_log__";
const RG_SET_KEY="__rg_settings__";
const RG_SET_DEF={followMin:2,followHour:20,followDay:100,autoUpd:true,updHours:1};
const RG_SET_LIM={followMin:[1,60],followHour:[1,30],followDay:[1,200],updHours:[1,24]};
const rgSettings=()=>{
    const o=lsJson(RG_SET_KEY);
    const r={...RG_SET_DEF};
    for(const k of Object.keys(RG_SET_LIM)){const n=Math.round(Number(o[k]??NaN));const [mi,ma]=RG_SET_LIM[k];if(Number.isFinite(n)) r[k]=Math.min(ma,Math.max(mi,n));}
    if(typeof o.autoUpd==="boolean") r.autoUpd=o.autoUpd;
    if(r.followHour>r.followDay) r.followHour=r.followDay;
    return r;
};
const rgSaveSettings=o=>lsSet(RG_SET_KEY,JSON.stringify(o));
// Limites salvos por versões anteriores, acima dos máximos atuais, são reduzidos e o usuário é avisado.
const rgAjustaLimites=()=>{
    const o=lsJson(RG_SET_KEY);
    if(!(o.followHour>RG_SET_LIM.followHour[1]||o.followDay>RG_SET_LIM.followDay[1])) return;
    const r=rgSettings();
    if(rgSaveSettings(r)) showCascadeAlert(rgT(
        `Os limites da função Seguir continuamente foram reduzidos para ${r.followHour} contas por hora e ${r.followDay} a cada 24 horas, de acordo com os novos valores máximos do script.`,
        `The continuous following limits were reduced to ${r.followHour} accounts per hour and ${r.followDay} every 24 hours, in accordance with the new maximum values of the script.`,
        `Los límites de la función Seguir continuamente se redujeron a ${r.followHour} cuentas por hora y ${r.followDay} cada 24 horas, de acuerdo con los nuevos valores máximos del script.`,
        `Sürekli takip sınırları, betiğin yeni azami değerlerine göre saatte ${r.followHour} ve 24 saatte ${r.followDay} hesaba düşürüldü.`
    ),"info");
};
const rgFollowLog=()=>{
    const arr=lsJson(RG_FOLLOW_KEY,[]);
    const lim=Date.now()-86400000;
    return arr.filter(t=>typeof t==="number"&&t>lim&&t<=Date.now()+60000);
};
const rgHora=t=>new Date(t).toLocaleTimeString(rgLocale(),{hour:"2-digit",minute:"2-digit"});
const rgFollowSave=arr=>lsSet(RG_FOLLOW_KEY,JSON.stringify(arr.slice(-500)));
const rgFollowWait=()=>{
    const arr=rgFollowLog(),now=Date.now(),cfg=rgSettings();
    const hour=arr.filter(t=>t>now-3600000);
    if(arr.length>=cfg.followDay) return {kind:"day",until:arr[arr.length-cfg.followDay]+86400000};
    if(hour.length>=cfg.followHour) return {kind:"hour",until:hour[hour.length-cfg.followHour]+3600000};
    return null;
};
let rgFollowNoticeAt=0;
// Motivo da última parada por erro: fica no painel depois que o aviso some, até a função ser ativada de novo.
let rgFollowParou="";
const rgFollowMotivo=()=>({
    lista:rgT("Interrompida: a lista de sugestões não foi carregada.","Stopped: the suggestions list did not load.","Detenida: la lista de sugerencias no se cargó.","Durduruldu: öneri listesi yüklenmedi."),
    registro:rgT("Interrompida: o navegador não permitiu gravar o registro das contas seguidas.","Stopped: the browser did not allow the log of followed accounts to be saved.","Detenida: el navegador no permitió guardar el registro de las cuentas seguidas.","Durduruldu: tarayıcı, takip edilen hesapların kaydının saklanmasına izin vermedi."),
    botoes:rgT("Interrompida: nenhum botão Seguir conhecido foi encontrado na lista.","Stopped: no known Follow button was found in the list.","Detenida: no se encontró en la lista ningún botón Seguir conocido.","Durduruldu: listede bilinen bir Takip Et düğmesi bulunamadı.")
})[rgFollowParou]||"";
const rgFollowInterrompe=(motivo,msg)=>{
    rgFollowParou=motivo;
    stopFollowLoop(true);
    showCascadeAlert(`<b>${RG_TXT.parou}</b><br>${msg}`,"error");
};
const RG_FOLLOW_RELOADS="__rg_follow_reloads__";
const rgFollowReload=()=>{
    const now=Date.now();
    const arr=lsJson(RG_FOLLOW_RELOADS,[]).filter(t=>typeof t==="number"&&now-t<600000);
    arr.push(now);
    // Sem conseguir contar as recargas, também para: a página recarregaria sem fim.
    if(arr.length>3||!lsSet(RG_FOLLOW_RELOADS,JSON.stringify(arr))){
        lsDel(RG_FOLLOW_RELOADS);
        rgFollowInterrompe("lista",rgT(
            "A função Seguir continuamente foi interrompida porque a lista de sugestões não foi carregada, mesmo após o recarregamento da página.<br>Verifique se a página /explore/people/ é carregada normalmente e ative a função novamente.",
            "Continuous following was stopped because the suggestions list did not load, even after the page was reloaded.<br>Verify that /explore/people/ loads normally and enable the function again.",
            "La función Seguir continuamente se detuvo porque la lista de sugerencias no se cargó, incluso después de recargar la página.<br>Compruebe que la página /explore/people/ se carga con normalidad y active la función de nuevo.",
            "Sayfa yenilendikten sonra da öneri listesi yüklenmediği için sürekli takip durduruldu.<br>/explore/people/ sayfasının normal yüklendiğini doğrulayın ve işlevi yeniden etkinleştirin."
        ));
        return;
    }
    window.location.reload();
};
// ---------- Diálogos do Instagram ----------
const RG_BLOQUEIO_RE=/tente novamente mais tarde|try again later|limitamos|we limit|restringimos|we restrict|a[çc][ãa]o (foi )?bloqueada|action blocked|atividade incomum|unusual activity|suspicious|suspeit|int[ée]ntalo de nuevo m[áa]s tarde|vuelve a intentarlo m[áa]s tarde|r[ée]essayer plus tard|versuche? es sp[äa]ter|riprova pi[ùu] tardi/i;
// Único diálogo conhecido que não impede o follow contínuo; mesmo nele, o script não clica em nada.
const RG_DIALOGO_SEGURO_RE=/^(?:ativar (?:as )?notifica[çc][õo]es|turn on notifications)/i;
const rgDialogosDoInstagram=()=>[...document.querySelectorAll('[role="dialog"],[role="alertdialog"],[aria-modal="true"],dialog[open]')].filter(d=>
    !d.closest('.rg-modal-overlay,#rg-floating-panel,.iu,[aria-hidden="true"]')&&d.getClientRects().length>0&&getComputedStyle(d).visibility!=="hidden");
// Verdadeiro quando um diálogo interrompeu o follow contínuo. O que não é reconhecido como seguro também interrompe.
const rgFollowBarrado=()=>{
    const abertos=rgDialogosDoInstagram();
    const bloqueio=abertos.some(d=>RG_BLOQUEIO_RE.test(d.textContent||""));
    if(!bloqueio&&abertos.every(d=>RG_DIALOGO_SEGURO_RE.test((d.textContent||"").trim()))) return false;
    stopFollowLoop(true);
    showNeonAlert(bloqueio?rgT(
        "O Instagram exibiu um aviso de limite ou bloqueio de ações. A função Seguir continuamente foi interrompida.<br>Recomenda-se aguardar de 24 a 48 horas, no mínimo, antes de utilizá-la novamente.",
        "Instagram displayed an action limit or block warning. Continuous following has been stopped.<br>It is recommended to wait at least 24 to 48 hours before using it again.",
        "Instagram mostró un aviso de límite o bloqueo de acciones. La función Seguir continuamente se detuvo.<br>Se recomienda esperar al menos de 24 a 48 horas antes de utilizarla de nuevo.",
        "Instagram bir işlem sınırı veya engel uyarısı gösterdi. Sürekli takip durduruldu.<br>Yeniden kullanmadan önce en az 24 ila 48 saat beklenmesi önerilir."
    ):rgT(
            "O Instagram abriu uma janela que o script não reconhece. A função Seguir continuamente foi interrompida, e nenhum botão da janela foi acionado.<br>Leia o conteúdo da janela antes de continuar. Se for um aviso de limite ou bloqueio, aguarde de 24 a 48 horas, no mínimo.",
            "Instagram opened a dialog that the script does not recognize. Continuous following has been stopped, and no button in the dialog was selected.<br>Read the dialog before continuing. If it is a limit or block warning, wait at least 24 to 48 hours.",
            "Instagram abrió una ventana que el script no reconoce. La función Seguir continuamente se detuvo y no se pulsó ningún botón de la ventana.<br>Lea el contenido de la ventana antes de continuar. Si es un aviso de límite o bloqueo, espere al menos de 24 a 48 horas.",
            "Instagram, betiğin tanımadığı bir pencere açtı. Sürekli takip durduruldu ve penceredeki hiçbir düğmeye basılmadı.<br>Devam etmeden önce pencerenin içeriğini okuyun. Bir sınır veya engel uyarısıysa en az 24 ila 48 saat bekleyin."
        ),{variant:"warn",title:RG_TXT.parou});
    return true;
};
// ---------- Botões e cartões da lista de sugestões ----------
// Textos exatos, sem acento e em maiúsculas (ver rgAdsNorm). Só os de RG_SEGUIR podem ser clicados.
const RG_SEGUIR=new Set(["SEGUIR","SEGUIR DE VOLTA","FOLLOW","FOLLOW BACK","SEGUIR TAMBIEN","SUIVRE","S'ABONNER","SUIVRE EN RETOUR","FOLGEN","AUCH FOLGEN","ZURUCKFOLGEN","SEGUI","SEGUI ANCHE TU"]);
const RG_JA_SEGUE=new Set(["SEGUINDO","SOLICITADO","FOLLOWING","REQUESTED","SIGUIENDO","PENDIENTE","ABONNE(E)","SUIVI(E)","DEMANDE","GEFOLGT","ABONNIERT","ANGEFRAGT","SEGUI GIA","RICHIESTA INVIATA"]);
const RG_BOTAO_SEL='main button,main [role="button"]';
const RG_PERFIL_RE=/^(?:https?:\/\/(?:www\.)?instagram\.com)?\/([\w.]+)\/?(?:\?.*)?$/i;
const rgTextoBotao=b=>rgAdsNorm(b.textContent).replace(/’/g,"'");
const rgBotoesDePessoa=()=>[...document.querySelectorAll(RG_BOTAO_SEL)].filter(b=>{
    if(b.closest(".iu")) return false;
    const t=rgTextoBotao(b);
    return RG_SEGUIR.has(t)||RG_JA_SEGUE.has(t);
});
const rgLinkDePerfil=el=>[...el.querySelectorAll("a[href]")].find(a=>RG_PERFIL_RE.test(a.getAttribute("href")));
// Cartão da pessoa: sobe a partir do botão enquanto não houver outra pessoa dentro, sem nunca chegar ao <main>.
const rgCartaoDe=(botao,botoes)=>{
    let menor=null,maior=null;
    for(let el=botao.parentElement;el&&!el.matches('main,[role="main"],body,html')&&!el.querySelector("main");el=el.parentElement){
        if(botoes.some(b=>b!==botao&&!botao.contains(b)&&!b.contains(botao)&&el.contains(b))) return menor&&maior;
        if(!menor&&rgLinkDePerfil(el)) menor=el;
        maior=el;
    }
    // Pessoa única na lista: não dá para separar o cartão da lista, então fica só o trecho com link e botão.
    return menor;
};
const rgFollowFeitos=new Map();
// Próxima pessoa a seguir: botão "Seguir" conhecido, visível, com link de perfil e ainda não clicado.
const rgFollowProximo=()=>{
    const botoes=rgBotoesDePessoa();
    for(const botao of botoes){
        if(!RG_SEGUIR.has(rgTextoBotao(botao))||rgFollowFeitos.has(botao)||botao.disabled||botao.getAttribute("aria-disabled")==="true"||!botao.getClientRects().length) continue;
        const cartao=rgCartaoDe(botao,botoes);
        if(cartao) return {botao,cartao};
    }
    return null;
};
// Tira da tela os cartões já seguidos. Só esconde: remover o elemento quebraria a página do Instagram.
const rgFollowLimpa=()=>{
    for(const [botao,cartao] of rgFollowFeitos){
        if(!botao.isConnected) rgFollowFeitos.delete(botao);
        else cartao.style.setProperty("display","none","important");
    }
};
const startFollowLoop=()=>{
    if(Working||!inExplorePeople()||lsGet(LS.seguir)!=="sim") return;
    // Pausado fora da página de sugestões, com o app aberto ou com um modal do script na tela.
    const emPausa=()=>!inExplorePeople()||!!document.querySelector(".iu,.rg-modal-overlay");
    const tick=()=>{
        if(lsGet(LS.seguir)!=="sim"||emPausa()||rgFollowBarrado()) return;
        const cfg=rgSettings();
        const espera=rgFollowWait();
        if(espera){
            if(Date.now()-rgFollowNoticeAt>600000){
                rgFollowNoticeAt=Date.now();
                const quando=rgHora(espera.until);
                showCascadeAlert(rgT(
                    espera.kind==="day"?`O limite de ${cfg.followDay} contas seguidas em 24 horas foi atingido. A função Seguir continuamente será retomada às ${quando}.`:`O limite de ${cfg.followHour} contas seguidas por hora foi atingido. A função Seguir continuamente será retomada às ${quando}.`,
                    espera.kind==="day"?`The limit of ${cfg.followDay} accounts followed in 24 hours was reached. Continuous following will resume at ${quando}.`:`The limit of ${cfg.followHour} accounts followed per hour was reached. Continuous following will resume at ${quando}.`,
                    espera.kind==="day"?`Se alcanzó el límite de ${cfg.followDay} cuentas seguidas en 24 horas. La función Seguir continuamente se reanudará a las ${quando}.`:`Se alcanzó el límite de ${cfg.followHour} cuentas seguidas por hora. La función Seguir continuamente se reanudará a las ${quando}.`,
                    espera.kind==="day"?`24 saatte ${cfg.followDay} hesap takip etme sınırına ulaşıldı. Sürekli takibin devam edeceği zaman: ${quando}.`:`Saatte ${cfg.followHour} hesap takip etme sınırına ulaşıldı. Sürekli takibin devam edeceği zaman: ${quando}.`
                ),"warn");
            }
            return;
        }
        // O intervalo vale também entre abas e depois de recarregar (2 s de folga para o atraso do timer).
        const log=rgFollowLog();
        if(log.length&&Date.now()-log[log.length-1]<cfg.followMin*60000-2000) return;
        rgFollowLimpa();
        const alvo=rgFollowProximo();
        if(!alvo) return;
        // Registra antes de clicar: sem o registro, os limites por hora e por dia deixariam de valer.
        log.push(Date.now());
        if(!rgFollowSave(log)){
            rgFollowInterrompe("registro",rgT(
                "A função Seguir continuamente foi interrompida porque o navegador não permitiu gravar o registro das contas seguidas. Sem esse registro, os limites por hora e por dia não podem ser respeitados.<br>Libere espaço nos dados do site e ative a função novamente.",
                "Continuous following was stopped because the browser did not allow the log of followed accounts to be saved. Without this log, the hourly and daily limits cannot be respected.<br>Free up space in the site data and enable the function again.",
                "La función Seguir continuamente se detuvo porque el navegador no permitió guardar el registro de las cuentas seguidas. Sin ese registro no se pueden respetar los límites por hora y por día.<br>Libere espacio en los datos del sitio y active la función de nuevo.",
                "Tarayıcı, takip edilen hesapların kaydının saklanmasına izin vermediği için sürekli takip durduruldu. Bu kayıt olmadan saatlik ve günlük sınırlara uyulamaz.<br>Site verilerinde yer açın ve işlevi yeniden etkinleştirin."
            ));
            return;
        }
        const {botao,cartao}=alvo;
        const perfil=rgLinkDePerfil(cartao);
        const usuario=perfil.getAttribute("href").match(RG_PERFIL_RE)[1];
        const nome=[...cartao.querySelectorAll("span")].map(s=>s.textContent.trim()).find(t=>t&&t!==usuario&&!RG_SEGUIR.has(rgAdsNorm(t)))||usuario;
        rgFollowFeitos.set(botao,cartao);
        botao.click();
        lsDel(RG_FOLLOW_RELOADS);
        showCascadeAlert(rgT(
            `Solicitação para seguir enviada: ${rgEsc(nome)}.<br>${rgEsc(perfil.href)}<br>Últimas 24 horas: ${log.length} de ${cfg.followDay}.`,
            `Follow request sent: ${rgEsc(nome)}.<br>${rgEsc(perfil.href)}<br>Last 24 hours: ${log.length} of ${cfg.followDay}.`,
            `Solicitud de seguimiento enviada: ${rgEsc(nome)}.<br>${rgEsc(perfil.href)}<br>Últimas 24 horas: ${log.length} de ${cfg.followDay}.`,
            `Takip isteği gönderildi: ${rgEsc(nome)}.<br>${rgEsc(perfil.href)}<br>Son 24 saat: ${log.length} / ${cfg.followDay}.`
        ),"success");
    };
    showCascadeAlert(rgT(
        `A função Seguir continuamente foi ativada.<br>Intervalo entre ações: <b>${rgSettings().followMin} min</b>. Limites: <b>${rgSettings().followHour} contas por hora</b> e <b>${rgSettings().followDay} a cada 24 horas</b>.`,
        `Continuous following has been enabled.<br>Interval between actions: <b>${rgSettings().followMin} min</b>. Limits: <b>${rgSettings().followHour} accounts per hour</b> and <b>${rgSettings().followDay} every 24 hours</b>.`,
        `La función Seguir continuamente se activó.<br>Intervalo entre acciones: <b>${rgSettings().followMin} min</b>. Límites: <b>${rgSettings().followHour} cuentas por hora</b> y <b>${rgSettings().followDay} cada 24 horas</b>.`,
        `Sürekli takip etkinleştirildi.<br>İşlemler arasındaki süre: <b>${rgSettings().followMin} dk</b>. Sınırlar: <b>saatte ${rgSettings().followHour} hesap</b> ve <b>24 saatte ${rgSettings().followDay} hesap</b>.`
    ),"info");
    if(!observer){
        let semLista=0;
        observer=setInterval(()=>{
            if(lsGet(LS.seguir)!=="sim"){
                clearInterval(observer);observer=null;
                if(Working){clearInterval(Working);Working=null;}
                panelApi?.sync?.();
                return;
            }
            if(emPausa()){semLista=0;return;}
            if(rgFollowBarrado()) return;
            if(rgFollowWait()||rgFollowProximo()){semLista=0;return;}
            if(++semLista<15) return;
            semLista=0;
            // Há uma lista com botões, mas nenhum texto conhecido: recarregar não resolve.
            if(!rgBotoesDePessoa().length&&document.querySelectorAll("main img").length>2&&document.querySelectorAll(RG_BOTAO_SEL).length>2){
                rgFollowInterrompe("botoes",rgT(
                    "A função Seguir continuamente foi interrompida porque nenhum botão Seguir conhecido foi encontrado na lista. O idioma do Instagram pode não ser compatível.<br>Altere o idioma do Instagram para português ou inglês e ative a função novamente.",
                    "Continuous following was stopped because no known Follow button was found in the list. The Instagram language may not be supported.<br>Change the Instagram language to English or Portuguese and enable the function again.",
                    "La función Seguir continuamente se detuvo porque no se encontró en la lista ningún botón Seguir conocido. Es posible que el idioma de Instagram no sea compatible.<br>Cambie el idioma de Instagram a inglés o portugués y active la función de nuevo.",
                    "Listede bilinen bir Takip Et düğmesi bulunamadığı için sürekli takip durduruldu. Instagram dili desteklenmiyor olabilir.<br>Instagram dilini İngilizce veya Portekizce olarak değiştirin ve işlevi yeniden etkinleştirin."
                ));
                return;
            }
            rgFollowReload();
        },1000);
    }
    Working=setInterval(()=>{tick();panelApi?.sync?.();},rgSettings().followMin*60000);
    panelApi?.sync?.();
};
const rgFollowSeLigado=()=>{if(!Working&&inExplorePeople()) startFollowLoop();};
const stopFollowLoop=(quiet)=>{
    if(!lsSet(LS.seguir,"nao")) lsDel(LS.seguir);
    if(Working) clearInterval(Working);
    if(observer) clearInterval(observer);
    Working=null;
    observer=null;
    if(quiet!==true) showCascadeAlert(rgT("A função Seguir continuamente foi desativada.","Continuous following has been disabled.","La función Seguir continuamente se desactivó.","Sürekli takip devre dışı bırakıldı."));
    panelApi?.sync?.();
};
// ---------- Marcar todos ----------
// Progresso lido pela interface: itens marcados, total da lista e página atual.
const rgMarcacao={marcados:0,total:0,pagina:0,paginas:0};
const rgMarcaTexto=()=>{
    const {marcados,total,pagina,paginas}=rgMarcacao;
    const pag=paginas>1?rgT(` (página ${pagina} de ${paginas})`,` (page ${pagina} of ${paginas})`,` (página ${pagina} de ${paginas})`,` (sayfa ${pagina} / ${paginas})`):"";
    return rgT(`Marcando ${marcados} de ${total}${pag}`,`Selecting ${marcados} of ${total}${pag}`,`Marcando ${marcados} de ${total}${pag}`,`Seçiliyor: ${marcados} / ${total}${pag}`);
};
const rgPaginacao=()=>{
    const c=document.querySelector(".iu .pagination-controls");
    const m=(c?.textContent||"").match(/(\d+)\s*\/\s*(\d+)/);
    const links=c?[...c.querySelectorAll("a,button")]:[];
    return {atual:m?parseInt(m[1],10):1,total:m?parseInt(m[2],10):1,anterior:links[0]||null,proxima:links[links.length-1]||null};
};
// Total de contas na lista filtrada, que o app mostra na lateral ("Exibidos").
const rgTotalExibido=()=>parseInt(document.querySelector(".iu .sidebar-stats p strong")?.textContent||"",10)||0;
const rgEncerraMarcacao=(msg,tipo)=>{
    clearInterval(macro);
    macro=null;
    showCascadeAlert(msg,tipo);
    panelApi?.sync?.();
};
// Contas marcadas em todas as páginas: o app mostra a quantidade no botão de deixar de seguir.
const rgMarcadas=()=>parseInt((document.querySelector(".iu button.unfollow:not(.rg-parar)")?.textContent||"").match(/\((\d+)\)/)?.[1]||"0",10);
// Caixa "Todos" do app quando a lista inteira está marcada; do contrário, null.
const rgTodosMarcados=()=>{
    const c=[...document.querySelectorAll(".iu .toggle-all-checkbox")].pop();
    return c?.checked&&!c.disabled?c:null;
};
const unmarkAll=()=>{
    rgTodosMarcados()?.click();
    showCascadeAlert(rgT("Todos os itens foram desmarcados.","All items have been cleared.","Se desmarcaron todos los elementos.","Tüm öğelerin seçimi kaldırıldı."),"success");
    setTimeout(()=>panelApi?.sync?.(),60);
};
const startMarkAll=()=>{
    if(macro) return;
    if(!document.querySelector(".iu .result-item")) return msgStatus(rgT("Não há resultados disponíveis.","No results are available.","No hay resultados disponibles.","Kullanılabilir sonuç yok."));
    if(rgFase()==="scanning") return msgStatus(rgT("Aguarde o término da verificação.","Wait until the scan finishes.","Espere a que termine el escaneo.","Taramanın bitmesini bekleyin."));
    const vistos=new Map(),tentativas=new Map();
    let naPrimeira=false,trocas=0,passada=1;
    Object.assign(rgMarcacao,{marcados:0,total:rgTotalExibido(),pagina:0,paginas:0});
    showCascadeAlert(rgT("A função Marcar todos está em execução.","The Select all function is running.","La función Marcar todos está en ejecución.","Tümünü seç işlevi çalışıyor."));
    macro=setInterval(()=>{
        const itens=[...document.querySelectorAll(".iu .result-item")];
        const pg=rgPaginacao();
        if(!itens.length){
            rgEncerraMarcacao(rgT(
                `A marcação foi interrompida porque a lista deixou de ser exibida. Itens marcados: ${rgMarcacao.marcados} de ${rgMarcacao.total}.`,
                `The selection was stopped because the list is no longer displayed. Items selected: ${rgMarcacao.marcados} of ${rgMarcacao.total}.`,
                `La selección se detuvo porque la lista dejó de mostrarse. Elementos marcados: ${rgMarcacao.marcados} de ${rgMarcacao.total}.`,
                `Liste artık görüntülenmediği için seçim durduruldu. Seçilen öğeler: ${rgMarcacao.marcados} / ${rgMarcacao.total}.`
            ),"warn");
            return;
        }
        // "trocas" conta os cliques seguidos em página sem marcar nada, para não girar sem fim se a página não mudar.
        const podeTrocar=trocas<pg.total+5;
        if(!naPrimeira){
            if(pg.atual>1&&pg.anterior&&podeTrocar){trocas++;pg.anterior.click();return;}
            naPrimeira=true;
            trocas=0;
        }
        let falta=null,faltaId="";
        for(const item of itens){
            const caixa=item.querySelector('input[type="checkbox"]');
            if(!caixa) continue;
            const id=item.querySelector("a[href]")?.getAttribute("href")||item.textContent;
            vistos.set(id,caixa.checked);
            if(!falta&&!caixa.checked&&!caixa.disabled&&(tentativas.get(id)||0)<3){falta=caixa;faltaId=id;}
        }
        let marcados=0;
        for(const v of vistos.values()) if(v) marcados++;
        const total=rgTotalExibido()||vistos.size;
        Object.assign(rgMarcacao,{marcados:Math.min(marcados,total),total,pagina:pg.atual,paginas:pg.total});
        panelApi?.sync?.();
        if(falta){
            trocas=0;
            tentativas.set(faltaId,(tentativas.get(faltaId)||0)+1);
            if(falta.scrollIntoViewIfNeeded) falta.scrollIntoViewIfNeeded();
            else falta.scrollIntoView({behavior:"smooth",block:"center"});
            falta.click();
            return;
        }
        if(pg.atual<pg.total&&pg.proxima&&podeTrocar){trocas++;pg.proxima.click();return;}
        // Confirma com a caixa "selecionar todos" do próprio app, quando ela existe.
        const caixas=document.querySelectorAll(".iu .toggle-all-checkbox");
        const appConfirma=caixas.length>1?caixas[caixas.length-1].checked:null;
        const completo=pg.atual>=pg.total&&marcados>=total;
        if(completo&&appConfirma===false&&passada<2){
            passada++;naPrimeira=false;trocas=0;vistos.clear();tentativas.clear();
            return;
        }
        if(completo&&appConfirma!==false) rgEncerraMarcacao(rgT(`Todos os ${total} itens foram marcados.`,`All ${total} items have been selected.`,`Se marcaron los ${total} elementos.`,`${total} öğenin tümü seçildi.`),"success");
        else rgEncerraMarcacao(rgT(
            `Foram marcados ${rgMarcacao.marcados} de ${total} itens. Verifique a lista antes de continuar.`,
            `${rgMarcacao.marcados} of ${total} items were selected. Review the list before continuing.`,
            `Se marcaron ${rgMarcacao.marcados} de ${total} elementos. Revise la lista antes de continuar.`,
            `Seçilen öğeler: ${rgMarcacao.marcados} / ${total}. Devam etmeden önce listeyi gözden geçirin.`
        ),"warn");
    },150);
};
const stopMarkAll=()=>{
    if(!macro) return msgStatus(rgT("A marcação não está em execução.","The selection is not running.","La selección no está en ejecución.","Seçim çalışmıyor."));
    rgEncerraMarcacao(rgT(
        `A função Marcar todos foi interrompida pelo usuário. Itens marcados: ${rgMarcacao.marcados} de ${rgMarcacao.total}.`,
        `The Select all function was stopped by the user. Items selected: ${rgMarcacao.marcados} of ${rgMarcacao.total}.`,
        `El usuario detuvo la función Marcar todos. Elementos marcados: ${rgMarcacao.marcados} de ${rgMarcacao.total}.`,
        `Tümünü seç işlevi kullanıcı tarafından durduruldu. Seçilen öğeler: ${rgMarcacao.marcados} / ${rgMarcacao.total}.`
    ),"info");
};
let setZoomText=()=>{},setScrollUpText=()=>{};
const toggleZoomOut=()=>{
    lsSet(LS.zoom,lsGet(LS.zoom)==="true"?"false":"true");
    const on=lsGet(LS.zoom)==="true";
    showCascadeAlert(`${rgT(`A lista é exibida com ${on?70:100}% do tamanho.`,`The list is displayed at ${on?70:100}% of its size.`,`La lista se muestra al ${on?70:100}% del tamaño.`,`Liste %${on?70:100} boyutunda gösteriliyor.`)}<br>${rgT("A opção se aplica somente à lista do aplicativo; a página do Instagram não é alterada.","This option applies only to the app list; the Instagram page is not changed.","La opción se aplica solo a la lista de la aplicación; la página de Instagram no se modifica.","Bu seçenek yalnızca uygulama listesi için geçerlidir; Instagram sayfası değiştirilmez.")}`);
    ensureZoom();
    setZoomText(on);
    panelApi?.sync?.();
};
const toggleScrollUp=()=>{
    lsSet(LS.scrollUp,lsGet(LS.scrollUp)!=="false"?"false":"true");
    const on=lsGet(LS.scrollUp)!=="false";
    showCascadeAlert(`${RG_TXT.topo}: ${on?RG_TXT.on:RG_TXT.off}.`);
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
const setUpdLast=o=>lsSet(LS.updLast,JSON.stringify(o||{}));
const getUpdLast=()=>{
    const o=lsJson(LS.updLast);
    return Number.isFinite(o.at)?o:{};
};
const RG_DATA_HORA={day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"};
const fmtDT=ts=>{
    try{return new Date(ts).toLocaleString(rgLocale(),RG_DATA_HORA)}
    catch{return new Date(ts).toLocaleString(undefined,RG_DATA_HORA)}
};
const setUpdSpin=on=>{
    if(!rgUpdIcon) return;
    rgUpdIcon.classList.toggle("rg-spin",!!on);
};
// Só verifica e avisa: quem instala a versão nova é o Tampermonkey.
const checkUpdates=(silent=false)=>{
    const now=Date.now();
    if(now<rgUpdLock) return;
    rgUpdLock=now+20000;
    setUpdSpin(true);
    const done=(remote,err)=>{
        rgUpdLock=0;
        setUpdSpin(false);
        setUpdLast({ok:!err,remote:remote||"",at:Date.now(),err:err||""});
        panelApi?.sync?.();
        if(!err&&remote&&compareVersion(remote,VERSION)>0){
            // A verificação automática avisa uma vez por versão; o link continua no painel.
            if(silent&&lsGet(LS.updAviso)===remote) return;
            lsSet(LS.updAviso,remote);
            showCascadeAlert(rgT(
                `A versão <b>${rgEsc(remote)}</b> está disponível. O Tampermonkey realizará a atualização na próxima verificação. Para instalar imediatamente, utilize o link abaixo e recarregue a página.<br>${rgInstallLink(remote)}`,
                `Version <b>${rgEsc(remote)}</b> is available. Tampermonkey will update it at its next check. To install it immediately, use the link below and reload the page.<br>${rgInstallLink(remote)}`,
                `La versión <b>${rgEsc(remote)}</b> está disponible. Tampermonkey la actualizará en la próxima comprobación. Para instalarla de inmediato, utilice el enlace siguiente y recargue la página.<br>${rgInstallLink(remote)}`,
                `<b>${rgEsc(remote)}</b> sürümü kullanılabilir. Tampermonkey bir sonraki denetimde güncelleyecektir. Hemen yüklemek için aşağıdaki bağlantıyı kullanın ve sayfayı yenileyin.<br>${rgInstallLink(remote)}`
            ),"update");
            return;
        }
        if(silent) return;
        if(err) return showCascadeAlert(rgT("Ocorreu um erro ao verificar atualizações.","An error occurred while checking for updates.","Se produjo un error al buscar actualizaciones.","Güncellemeler denetlenirken bir hata oluştu."),"error");
        if(!remote) return showCascadeAlert(rgT("Não foi possível ler a versão publicada.","The published version could not be read.","No se pudo leer la versión publicada.","Yayımlanan sürüm okunamadı."),"error");
        showCascadeAlert(rgT(
            `O script já está na versão mais recente.<br>Versão: ${VERSION}.`,
            `The script is already on the latest version.<br>Version: ${VERSION}.`,
            `El script ya está en la versión más reciente.<br>Versión: ${VERSION}.`,
            `Betik zaten en son sürümde.<br>Sürüm: ${VERSION}.`
        ),"success");
    };
    const ler=txt=>done(String(txt||"").match(/^\/\/ @version\s+([0-9]+(?:\.[0-9]+)*)/m)?.[1]);
    const url=GIST_RAW+"?t="+now;
    if(typeof GM_xmlhttpRequest==="function"){
        GM_xmlhttpRequest({
            method:"GET",
            url,
            timeout:20000,
            onload:r=>r.status<200||r.status>=300?done("","http-"+r.status):ler(r.responseText),
            onerror:()=>done("","net"),
            ontimeout:()=>done("","timeout")
        });
        return;
    }
    fetch(url,{cache:"no-store"}).then(r=>{if(!r.ok) throw new Error("http-"+r.status);return r.text()}).then(ler).catch(()=>done("","net"));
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
// O app (.iu), o painel, os avisos e os modais nunca passam pelo anti-ads.
const rgFeedItemOf=el=>{
    if(el&&el.nodeType!==1) el=el.parentElement;
    if(!el||!el.closest) return null;
    if(el.closest(".iu,#rg-floating-panel,#rg-toasts,.rg-modal-overlay")) return null;
    return el.closest("article");
};
// Link do próprio Instagram (perfil, local, áudio); o texto dele é nome, não rótulo de anúncio.
const rgLinkInterno=el=>{
    const h=el.closest("a[href]")?.getAttribute("href")||"";
    return /^(?:https?:\/\/(?:www\.)?instagram\.com)?\//i.test(h)&&!/\/ads\/[^/?#]/i.test(h);
};
const rgFotoDePerfil=img=>{
    if(/foto d[eo]l? perfil|profile (?:pic|photo)|photo de profil|profilbild|immagine del profilo/i.test(img.alt||"")||rgLinkInterno(img)) return true;
    const w=img.getBoundingClientRect().width;
    return w>0&&w<=64;
};
// Elementos do cabeçalho do post: o <header>, ou tudo que vem antes da mídia. Sem esse limite, devolve vazio.
const rgCabecalhoDe=item=>{
    const h=item.querySelector("header");
    if(h) return [h,...h.querySelectorAll("*")];
    const antes=[];
    for(const el of item.querySelectorAll("*")){
        if(el.matches("video,section,ul,ol,h1,form,textarea")||el.tagName==="IMG"&&!rgFotoDePerfil(el)) return antes.filter(a=>!a.contains(el));
        antes.push(el);
    }
    return [];
};
const rgScanAdItem=item=>{
    if(!item||!item.isConnected) return;
    if(item.getAttribute("data-rg-adhide")==="1") return;
    const tries=(rgAdsTries.get(item)||0)+1;
    rgAdsTries.set(item,tries);
    if(tries>RG_ADS_MAX_TRIES) return;
    const isAd=rgCabecalhoDe(item).some(el=>{
        if(el.matches('a[href*="facebook.com/ads"]')) return true;
        if(rgLinkInterno(el)) return false;
        if(rgIsAdLabel(el.getAttribute("aria-label"))) return true;
        const v=el.textContent;
        return !!v&&v.length<=60&&!el.querySelector("a")&&rgIsAdLabel(v);
    });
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
    if(lsGet(LS_ANTI_ADS)!=="true"){rgAdsQ.clear();return;}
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
    document.querySelectorAll("article").forEach(a=>rgQueueAdItem(rgFeedItemOf(a)));
};
function ensureAntiAds(){
    const on=lsGet(LS_ANTI_ADS)==="true";
    const btn=document.querySelector('#rg-floating-panel [data-act="antiads"]');
    if(btn){
        rgSetToggle(btn,RG_TXT.ads,on,RG_TXT.adsDica);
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
    const on=lsGet(LS_ANTI_ADS)==="true";
    lsSet(LS_ANTI_ADS,on?"false":"true");
    rgAdsTries=new WeakMap();
    ensureAntiAds();
    showCascadeAlert(`${RG_TXT.ads}: ${on?RG_TXT.off:RG_TXT.on}.`);
    panelApi?.sync?.();
};
const ensureApp=()=>{
    if(rgEnsuring) return;
    rgEnsuring=true;
    requestAnimationFrame(()=>{
        try{
            ensureStyle();
            if(document.body){
                if(!document.querySelector("#rg-floating-panel")) panelApi=buildPanel();
                else panelApi?.sync?.();
                ensureScrollTop();
                ensureAntiAds();
            }
            ensureZoom();
        }catch(e){console.error("[RG Tools] falha ao montar o painel:",e)}
        finally{rgEnsuring=false;}
    });
};
// Fase do app: usa a que ele publica em window.__RG_APP_STATE; sem ela, deduz pela tela.
const RG_FASES=["idle","scanning","ready","unfollowing","stopped","error"];
const rgFase=()=>{
    const app=document.querySelector(".iu");
    if(!app) return "idle";
    const fase=window.__RG_APP_STATE?.phase;
    if(RG_FASES.includes(fase)) return fase;
    const log=app.querySelector(".unfollow-log-container");
    if(log) return log.querySelector('[role="alert"]')?"stopped":log.querySelector(".clr-green")?"ready":"unfollowing";
    if(!app.querySelector(".results-container")) return "idle";
    return app.querySelector(".toggle-all-checkbox:disabled")?"scanning":"ready";
};
// Tela do app com o resultado de uma verificação ou com a fila dela; a tela de solicitações pendentes não conta.
const rgTemResultado=()=>!!document.querySelector(".iu :is(.results-container,.unfollow-log-container)")&&!document.querySelector(".iu .cr-scan-controls");
const buildPanel=()=>{
    if(!document.body||document.querySelector("#rg-floating-panel")) return panelApi;
    // Os ouvintes do painel anterior, já fora da tela, são desligados aqui.
    rgPanelAbort?.abort();
    rgPanelAbort=new AbortController();
    const signal=rgPanelAbort.signal;
    document.getElementById("rg-aba")?.remove();
    const aba=document.createElement("button");
    aba.type="button";
    aba.id="rg-aba";
    aba.title=RG_TXT.abrir;
    aba.setAttribute("aria-expanded","false");
    aba.setAttribute("aria-controls","rg-floating-panel");
    aba.innerHTML=`<span class="rg-aba-marca">${rgSvg("logo")}</span>`;
    const p=document.createElement("div");
    p.id="rg-floating-panel";
    p.lang=aba.lang=RG_LOCALES[rgLang];
    p.setAttribute("role","region");
    p.setAttribute("aria-label","RG Tools");
    const bt=(act,ic,rotulo,extra="")=>`<button type="button" class="rg-btn" data-act="${act}" data-rg-icon="${ic}"${extra}>${rgSvg(ic)}<span class="rg-lbl">${rotulo}</span></button>`;
    const btTopo=(act,ic,rotulo)=>`<button type="button" class="rg-iconbtn" data-act="${act}" title="${rotulo}" aria-label="${rotulo}">${ic}</button>`;
    p.innerHTML=`
        <div class="rg-banner">${rgBanner("rg-bn-painel",RG_TXT.frase)}</div>
        <div class="rg-head"><div class="rg-brand">${rgSvg("logo",17)}</div><div class="rg-titlewrap"><div class="rg-title">RG Tools</div><div class="rg-sub">Instagram</div></div><div class="rg-mini">${btTopo("upd",`<span class="rg-updicon">${rgSvg("refresh")}</span>`,RG_TXT.upd)}${btTopo("cfg",rgSvg("sliders"),RG_TXT.cfg)}${btTopo("min",rgSvg("chevronLeft"),RG_TXT.recolher)}</div></div>
        <div class="rg-body">
            <div class="rg-statusbar"><span class="rg-led"></span><span class="rg-status">${RG_TXT.pronto}</span></div>
            <div class="rg-grid">
                ${bt("detect","userX",RG_TXT.detect).replace("rg-btn","rg-btn rg-primary")}
                ${bt("mark","checkSquare",rgT("Marcar todos","Select all","Marcar todos","Tümünü seç"))}
                ${bt("zoom","zoomOut",RG_TXT.reduzir)}
                ${bt("scrollup","arrowUp",RG_TXT.topo)}
                ${bt("antiads","shield",RG_TXT.ads)}
            </div>
            <div class="rg-setting">
                <div class="rg-setting-ico">${rgSvg("userPlus")}</div>
                <div class="rg-setting-txt"><b id="rg-follow-nome">${RG_TXT.seguir}</b><span class="rg-followstate" id="rg-follow-estado">${RG_TXT.off}</span></div>
                <div class="rg-toggle" data-act="followtoggle" role="switch" tabindex="0" aria-checked="false" aria-labelledby="rg-follow-nome" aria-describedby="rg-follow-estado" title="${rgT("Ativar ou desativar a função Seguir continuamente, que opera somente em /explore/people/","Enable or disable continuous following, which operates only on /explore/people/","Activar o desactivar la función Seguir continuamente, que opera solo en /explore/people/","Yalnızca /explore/people/ sayfasında çalışan sürekli takibi etkinleştirin veya devre dışı bırakın")}"></div>
            </div>
            <div class="rg-setting">
                <div class="rg-setting-ico">${rgSvg("download")}</div>
                <div class="rg-setting-txt"><b>${rgT("Atualização","Update","Actualización","Güncelleme")}</b><span class="rg-updstate"></span></div>
            </div>
        </div>`;
    document.body.append(aba,p);
    rgUpdIcon=p.querySelector(".rg-updicon");
    const minBtn=p.querySelector('[data-act="min"]');
    const detectBtn=p.querySelector('[data-act="detect"]');
    const markBtn=p.querySelector('[data-act="mark"]');
    const statusEl=p.querySelector(".rg-status");
    const followStateEl=p.querySelector(".rg-followstate");
    const followToggleEl=p.querySelector('[data-act="followtoggle"]');
    const updStateEl=p.querySelector(".rg-updstate");
    let app=null;
    const abre=(on,foco=true)=>{
        p.hidden=!on;
        aba.hidden=on;
        rgAjustaAvisos();
        if(foco) (on?minBtn:aba).focus({preventScroll:true});
    };
    // Ação do usuário. Com o app aberto, a escolha vale só até ele ser fechado.
    const alterna=on=>{
        if(!app) lsSet(LS.panelMin,on?"false":"true");
        abre(on);
        sync();
    };
    // O app ocupa a tela toda: ao abrir, o painel fica recolhido; ao fechar, volta ao que o usuário deixou.
    const ajustaAoApp=()=>{
        const aberto=!!document.querySelector(".iu");
        if(aberto===app) return;
        app=aberto;
        document.documentElement.classList.toggle("rg-app-open",aberto);
        abre(!aberto&&lsGet(LS.panelMin)==="false",false);
    };
    const sync=()=>{
        ajustaAoApp();
        const on=lsGet(LS.seguir)==="sim";
        if(on) rgFollowParou="";
        const espera=on?rgFollowWait():null;
        const seguindo=on&&!!Working&&!app&&inExplorePeople()&&!espera;
        followStateEl.textContent=!on?rgFollowMotivo()||RG_TXT.off
            :app?rgT("Ativado. Em pausa enquanto o aplicativo está aberto.","Enabled. Paused while the app is open.","Activado. En pausa mientras la aplicación está abierta.","Etkin. Uygulama açıkken duraklatılır.")
            :!inExplorePeople()?rgT("Ativado. Aguardando a página /explore/people/.","Enabled. Waiting for the /explore/people/ page.","Activado. Esperando la página /explore/people/.","Etkin. /explore/people/ sayfası bekleniyor.")
            :espera?rgT(
                `Ativado. Limite atingido; retomada às ${rgHora(espera.until)}.`,
                `Enabled. Limit reached; resumes at ${rgHora(espera.until)}.`,
                `Activado. Límite alcanzado; se reanuda a las ${rgHora(espera.until)}.`,
                `Etkin. Sınıra ulaşıldı; devam saati: ${rgHora(espera.until)}.`
            )
            :RG_TXT.on;
        followToggleEl.classList.toggle("rg-on",on);
        followToggleEl.setAttribute("aria-checked",on?"true":"false");
        const fase=rgFase();
        rgScanRunning=fase==="scanning"||fase==="unfollowing";
        const denovo=rgTemResultado();
        detectBtn.disabled=rgScanRunning;
        rgSetBtn(detectBtn,denovo?RG_TXT.denovo:RG_TXT.detect);
        detectBtn.title=denovo?RG_TXT.denovoDica:RG_TXT.detectDica;
        const log=!!document.querySelector(".iu .unfollow-log-container");
        statusEl.setAttribute("aria-live",macro?"off":"polite");
        if(Date.now()<rgStatusLock&&rgStatusFase===rgAtividade()){if(statusEl.textContent!==rgStatusMsg) statusEl.textContent=rgStatusMsg;}else{
            const total=rgTotalExibido(),marcadas=rgMarcadas();
            const auto=macro?rgMarcaTexto()
                :rgScanRunning&&window.__RG_APP_STATE?.pausa?window.__RG_APP_STATE.pausa
                :fase==="scanning"?rgT("Verificação em andamento","Scan in progress","Escaneo en curso","Tarama sürüyor")
                :fase==="unfollowing"?rgT("Fila para deixar de seguir em andamento","Unfollow queue in progress","Cola para dejar de seguir en curso","Takipten çıkarma kuyruğu sürüyor")
                :fase==="error"?(log?rgT("Fila interrompida por um erro","Queue stopped by an error","Cola detenida por un error","Kuyruk bir hata nedeniyle durduruldu"):rgT("Verificação incompleta","Incomplete scan","Escaneo incompleto","Eksik tarama"))
                :fase==="stopped"?rgT("Fila interrompida","Queue stopped","Cola detenida","Kuyruk durduruldu")
                :app?(fase!=="ready"?rgT("Aguardando início","Waiting to start","Esperando el inicio","Başlatılması bekleniyor")
                    :log?rgT("Fila concluída","Queue finished","Cola finalizada","Kuyruk tamamlandı")
                    :!total?rgT("Lista pronta","List ready","Lista preparada","Liste hazır")
                    :marcadas>total?rgT(`Lista pronta. Marcadas: ${marcadas}`,`List ready. Selected: ${marcadas}`,`Lista preparada. Marcadas: ${marcadas}`,`Liste hazır. Seçilen: ${marcadas}`)
                    :rgT(`Lista pronta. ${marcadas} de ${total} marcadas`,`List ready. ${marcadas} of ${total} selected`,`Lista preparada. ${marcadas} de ${total} marcadas`,`Liste hazır. Seçilen: ${marcadas} / ${total}`))
                :seguindo?rgT("Seguir continuamente em execução","Continuous following in progress","Seguir continuamente en ejecución","Sürekli takip çalışıyor")
                :on?(espera&&inExplorePeople()?rgT("Aguardando: limite de contas seguidas atingido","Waiting: limit of followed accounts reached","En espera: límite de cuentas seguidas alcanzado","Bekleniyor: takip edilen hesap sınırına ulaşıldı"):rgT("Aguardando","Waiting","En espera","Bekleniyor"))
                :rgFollowParou?rgT("Seguir continuamente: função interrompida","Continuous following: function stopped","Seguir continuamente: función detenida","Sürekli takip: işlev durduruldu")
                :RG_TXT.pronto;
            rgStatusMsg=auto;
            rgStatusLock=0;
            if(statusEl.textContent!==auto) statusEl.textContent=auto;
        }
        aba.setAttribute("aria-label",`${RG_TXT.abrir}. ${statusEl.textContent}`);
        const led=p.querySelector(".rg-led");
        const ativo=seguindo||!!macro||rgScanRunning;
        led.classList.toggle("rg-busy",ativo);
        led.classList.toggle("rg-err",!ativo&&(fase==="error"||!app&&!!rgFollowParou));
        led.classList.toggle("rg-wait",!ativo&&(fase==="stopped"||on&&!app));
        // Um botão só: para a marcação em andamento, desmarca a lista toda marcada ou marca todos.
        const todos=!macro&&!!rgTodosMarcados();
        rgSetBtn(markBtn,macro?rgT("Parar","Stop","Detener","Durdur"):todos?rgT("Desmarcar todos","Clear all","Desmarcar todos","Seçimi kaldır"):rgT("Marcar todos","Select all","Marcar todos","Tümünü seç"),macro?"stop":todos?"square":"checkSquare");
        markBtn.title=macro?rgT("Parar a marcação","Stop the selection","Detener la selección","Seçimi durdur"):todos?rgT("Desmarcar todos os itens da lista do aplicativo","Clear every item in the app list","Desmarcar todos los elementos de la lista de la aplicación","Uygulama listesindeki tüm öğelerin seçimini kaldır"):rgT("Marcar todos os itens da lista do aplicativo","Select every item in the app list","Marcar todos los elementos de la lista de la aplicación","Uygulama listesindeki tüm öğeleri seç");
        markBtn.classList.toggle("rg-danger",!!macro);
        const u=getUpdLast();
        if(!u?.at) updStateEl.textContent=rgT("Ainda não verificada","Not checked yet","Aún no comprobada","Henüz denetlenmedi");
        else{
            if(u.err) updStateEl.textContent=rgT(`Falha na verificação (${fmtDT(u.at)})`,`Check failed (${fmtDT(u.at)})`,`Error en la comprobación (${fmtDT(u.at)})`,`Denetim başarısız (${fmtDT(u.at)})`);
            else if(u.remote){
                if(compareVersion(u.remote,VERSION)>0) updStateEl.innerHTML=`${rgT(`Versão ${rgEsc(u.remote)} disponível.`,`Version ${rgEsc(u.remote)} available.`,`Versión ${rgEsc(u.remote)} disponible.`,`${rgEsc(u.remote)} sürümü kullanılabilir.`)} ${rgInstallLink(u.remote)}`;
                else updStateEl.textContent=rgT(`Atualizado. Versão ${VERSION} (${fmtDT(u.at)})`,`Up to date. Version ${VERSION} (${fmtDT(u.at)})`,`Actualizado. Versión ${VERSION} (${fmtDT(u.at)})`,`Güncel. Sürüm ${VERSION} (${fmtDT(u.at)})`);
            }else updStateEl.textContent=rgT(`Versão indisponível (${fmtDT(u.at)})`,`Version unavailable (${fmtDT(u.at)})`,`Versión no disponible (${fmtDT(u.at)})`,`Sürüm bilgisi alınamadı (${fmtDT(u.at)})`);
        }
        setUpdSpin(Date.now()<rgUpdLock);
    };
    window.addEventListener("resize",()=>{rgAjustaAvisos();sync();},{passive:true,signal});
    aba.addEventListener("click",()=>alterna(true));
    // Esc recolhe o painel. Fora do app, só com o foco nele, para não reagir ao Esc usado nas janelas do Instagram.
    document.addEventListener("keydown",e=>{
        if(e.key!=="Escape"||e.defaultPrevented||p.hidden||!app&&!p.contains(document.activeElement)||document.querySelector(".rg-modal-overlay,.iu .backdrop")) return;
        alterna(false);
    },{signal});
    // Marcar uma conta no app muda a contagem e o texto do botão Marcar todos.
    document.addEventListener("click",e=>{if(e.target instanceof Element&&e.target.closest(".iu")) setTimeout(sync,60);},{signal});
    p.addEventListener("keydown",e=>{
        const t=e.target instanceof Element?e.target.closest(".rg-toggle"):null;
        if(t&&(e.key==="Enter"||e.key===" ")){e.preventDefault();t.click();}
    });
    p.addEventListener("click",e=>{
        const b=e.target.closest("button,.rg-toggle");
        if(!b) return;
        const act=b.getAttribute("data-act");
        if(!act) return;
        if(act==="min") return alterna(false);
        if(act==="cfg") return openSettings();
        if(act==="upd") return (checkUpdates(false),checkUpstreamUpdates(false),sync());
        if(act==="zoom") return toggleZoomOut();
        if(act==="scrollup") return toggleScrollUp();
        if(act==="antiads") return (toggleAntiAds(),sync());
        if(act==="mark") return ((macro?stopMarkAll:rgTodosMarcados()?unmarkAll:startMarkAll)(),sync());
        if(act==="detect"){
            if(lsGet(LS.seguir)==="sim") return showCascadeAlert(`<b>${rgT("Desative a função Seguir continuamente","Disable continuous following","Desactive la función Seguir continuamente","Sürekli takibi devre dışı bırakın")}</b><br>${rgT(
                "A função Seguir continuamente está ativada. Para verificar quem não segue de volta, desative-a antes no painel e repita a operação.",
                "Continuous following is enabled. To check who does not follow you back, disable it in the panel first and repeat the operation.",
                "La función Seguir continuamente está activada. Para comprobar quién no le sigue, desactívela antes en el panel y repita la operación.",
                "Sürekli takip etkin. Sizi kimlerin geri takip etmediğini denetlemek için önce panelden devre dışı bırakın ve işlemi yineleyin."
            )}`,"warn");
            if(!getLocalUpstreamCode()){
                msgStatus(rgT("O código do projeto ainda não foi instalado.","The project code has not been installed yet.","El código del proyecto aún no se ha instalado.","Proje kodu henüz yüklenmedi."),6000);
                checkUpstreamUpdates(false);
                return;
            }
            const jaAberto=document.querySelector(".iu"),denovo=rgTemResultado();
            // Com o app já aberto, volta para a tela inicial dele em vez de executar o código de novo por cima.
            if(!jaAberto){try{GETFL()}catch(e){console.error(e)}}
            else if(!jaAberto.querySelector(".run-scan")) jaAberto.querySelector(".app-header-content .logo")?.click();
            ensureApp();
            setTimeout(()=>{
                const run=document.querySelector(".iu .run-scan");
                if(!run) return;
                if(denovo) return run.click();
                run.focus();
                msgStatus(rgT(`Selecione ${run.textContent} para iniciar.`,`Select ${run.textContent} to start.`,`Seleccione ${run.textContent} para iniciar.`,`Başlatmak için ${run.textContent} düğmesini seçin.`));
            },100);
            return;
        }
        if(act==="followtoggle"){
            if(lsGet(LS.seguir)==="sim"){stopFollowLoop();sync();return;}
            if(document.querySelector(".app-header-content .logo")) return msgStatus(rgT("Retorne ao Instagram antes de continuar.","Return to Instagram before continuing.","Vuelva a Instagram antes de continuar.","Devam etmeden önce Instagram'a dönün."));
            showNeonAlert(rgT(
                "Seguir contas de forma automática viola os Termos de Uso do Instagram e pode resultar em bloqueio temporário de ações ou na suspensão da conta. O script respeita os limites por hora e por dia e é interrompido ao primeiro aviso do Instagram. Deseja continuar?",
                "Following accounts automatically violates the Instagram Terms of Use and may result in a temporary action block or account suspension. The script respects the hourly and daily limits and stops at the first warning from Instagram. Do you want to continue?",
                "Seguir cuentas de forma automática infringe las Condiciones de uso de Instagram y puede provocar un bloqueo temporal de acciones o la suspensión de la cuenta. El script respeta los límites por hora y por día y se detiene ante el primer aviso de Instagram. ¿Desea continuar?",
                "Hesapları otomatik olarak takip etmek Instagram Kullanım Koşulları'nı ihlal eder ve geçici işlem engeline veya hesabın askıya alınmasına yol açabilir. Betik saatlik ve günlük sınırlara uyar ve Instagram'ın ilk uyarısında durur. Devam etmek istiyor musunuz?"
            ),{variant:"warn",title:rgT("Ativar a função Seguir continuamente?","Enable continuous following?","¿Activar la función Seguir continuamente?","Sürekli takip etkinleştirilsin mi?")},c=>{
                if(!c) return;
                if(!lsSet(LS.seguir,"sim")) return showCascadeAlert(rgT(
                    "O navegador não permitiu gravar os dados do script. A função Seguir continuamente não foi ativada, porque, sem esses dados, os limites não podem ser respeitados.",
                    "The browser did not allow the script to save its data. Continuous following was not enabled, because the limits cannot be respected without this data.",
                    "El navegador no permitió guardar los datos del script. La función Seguir continuamente no se activó, porque sin esos datos no se pueden respetar los límites.",
                    "Tarayıcı betik verilerinin kaydedilmesine izin vermedi. Bu veriler olmadan sınırlara uyulamayacağı için sürekli takip etkinleştirilmedi."
                ),"error");
                if(inExplorePeople()) startFollowLoop();
                else window.location.href="https://www.instagram.com/explore/people/";
                sync();
            });
        }
    });
    setZoomText=on=>{rgSetBtn(p.querySelector('[data-act="zoom"]'),on?RG_TXT.aumentar:RG_TXT.reduzir,on?"zoomIn":"zoomOut");p.querySelector('[data-act="zoom"]').title=on?RG_TXT.aumentarDica:RG_TXT.reduzirDica;};
    setScrollUpText=on=>rgSetToggle(p.querySelector('[data-act="scrollup"]'),RG_TXT.topo,on,RG_TXT.topoDica);
    setZoomText(lsGet(LS.zoom)==="true");
    setScrollUpText(lsGet(LS.scrollUp)!=="false");
    ensureAntiAds();
    sync();
    // Mudou de tamanho (status em duas linhas, versão nova disponível): confere de novo onde os avisos cabem.
    const tamanho=new ResizeObserver(rgAjustaAvisos);
    tamanho.observe(p);
    signal.addEventListener("abort",()=>tamanho.disconnect());
    const refaz=()=>{
        const aberto=!p.hidden;
        p.remove();
        panelApi=buildPanel();
        panelApi.abre(aberto,false);
    };
    return {sync,abre,refaz};
};
// Comando do menu do Tampermonkey: refaz o painel e o deixa aberto.
const rgRestorePanel=()=>{
    lsSet(LS.panelMin,"false");
    document.getElementById("rg-floating-panel")?.remove();
    panelApi=buildPanel();
    panelApi?.abre(true);
    msgStatus(rgT("O painel foi restaurado.","The panel has been restored.","El panel se restauró.","Panel geri yüklendi."),3000);
};
function rgInit(){
    if(typeof GM_registerMenuCommand==="function"){
        try{GM_registerMenuCommand(rgT("Restaurar painel","Restore panel","Restaurar panel","Paneli geri yükle"),rgRestorePanel);}catch{}
    }
    // Versões até a 8.5.9 guardavam aqui código baixado e avisos entre abas; nada disso é mais usado.
    // Se este script foi iniciado por uma versão antiga (RG_HOSTED), a limpeza fica para quando ele estiver instalado.
    if(typeof RG_HOSTED==="undefined") ["rg_self_script","rg_just_updated","rg_self_blocked","rg_live_version","rg_hot_bundle"].forEach(gmDel);
    lsDel("__rg_reload_guard__");
    rgAjustaLimites();
    ensureApp();
    esperaGatilho();
    // O Parar pode surgir com um aviso já aberto: a cada fase do app os avisos são reposicionados.
    window.addEventListener("rg-app-state",()=>{panelApi?.sync?.();rgAjustaAvisos();});
    window.addEventListener("rg-app-idioma",e=>rgMudaIdioma(e.detail));
    let visto="";
    rgMainObs=new MutationObserver(()=>{
        if(rgMutTimer) return;
        rgMutTimer=setTimeout(()=>{
            rgMutTimer=0;
            if(document.body&&!document.getElementById("rg-floating-panel")) ensureApp();
            ensureZoom();
            // O Instagram troca de página sem recarregar: o follow contínuo começa ao chegar em /explore/people/.
            rgFollowSeLigado();
            const agora=rgFase()+!!document.querySelector(".iu")+location.pathname;
            if(agora!==visto){visto=agora;panelApi?.sync?.();}
        },400);
    });
    rgMainObs.observe(document,{childList:true,subtree:true});
    // Verifica atualizações na frequência configurada (padrão: de hora em hora; a primeira, 5s depois de abrir).
    const updMs=()=>rgSettings().updHours*3600000;
    const checkSilentIfDue=()=>{
        if(!rgSettings().autoUpd) return;
        const UPD_INTERVAL=updMs();
        const now=Date.now();
        if(now-(getUpdLast().at||0)>=UPD_INTERVAL) checkUpdates(true);
        const upstream=getUpstreamState();
        if(now-(upstream?.at||0)>=UPD_INTERVAL) checkUpstreamUpdates(true);
    };
    setTimeout(checkSilentIfDue,5000);
    rgApplyUpdTimer=()=>{if(rgCheckInterval) clearInterval(rgCheckInterval);rgCheckInterval=setInterval(checkSilentIfDue,Math.min(updMs(),3600000));};
    rgApplyUpdTimer();
    rgFollowSeLigado();
}
rgInit();

(()=>{"use strict";
const icons={
home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
play:'<path d="m8 5 12 7-12 7z"/>',
book:'<path d="M12 5c-3-3-6-3-10-2v16c4-1 7-1 10 2 3-3 6-3 10-2V3c-4-1-7-1-10 2Zm0 0v16"/>',
profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
shop:'<path d="M3 9h18l-2-5H5L3 9Zm0 0c0 3 4 3 4 0 0 3 5 3 5 0 0 3 5 3 5 0 0 3 4 3 4 0M5 12v9h14v-9M9 21v-6h6v6"/>',
bag:'<path d="M4 8h16l-1 13H5L4 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
study:'<path d="m2 8 10-5 10 5-10 5zM6 10v6c4 3 8 3 12 0v-6M22 8v7"/>',
award:'<circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9"/>',
map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',
settings:'<circle cx="12" cy="12" r="3"/><path d="M10 2h4l1 3 3 1 3-1 2 4-2 2v3l2 2-2 4-3-1-3 1-1 3h-4l-1-3-3-1-3 1-2-4 2-2v-3L1 9l2-4 3 1 3-1z" transform="translate(1 1) scale(.92)"/>',
shield:'<path d="M12 2 3 6v6c0 5 5 8 9 10 4-2 9-5 9-10V6zM8 12l3 3 5-6"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
print:'<path d="M6 8V3h12v5M6 17H3v-6h18v6h-3M6 14h12v8H6z"/>',
flag:'<path d="M5 22V3m0 1c5-4 10 4 15 0v11c-5 4-10-4-15 0"/>',
coin:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="7" fill="none"/><path d="M9 9h6m-3 0v6m-3 0h6" fill="none"/>',
download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
help:'<circle cx="12" cy="12" r="10"/><path d="M9 8a3 3 0 1 1 5 2c-2 1-2 2-2 4m0 3h.01"/>'
};
const make=(key)=>{const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","ku-standard-icon"+(key==="coin"?" ku-coin-icon":""));s.setAttribute("viewBox","0 0 24 24");s.setAttribute("aria-hidden","true");s.innerHTML=icons[key];return s};
const normalize=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
function keyFor(el){const t=normalize((el.getAttribute("aria-label")||el.textContent||"").replace(/\s+/g," "));if(/monedas/.test(t))return"coin";if(t==="tienda"||/^tienda de/.test(t))return"shop";if(/inventario/.test(t))return"bag";if(/^(inicio|home)$/.test(t))return"home";if(/^(jugar|practicar|practica|desafio diario)$/.test(t))return"play";if(/perfil|progreso/.test(t))return"profile";if(/biblioteca|explorar|lectura|hemeroteca|conceptos/.test(t))return"book";if(/estudio|aprender|curso/.test(t))return"study";if(/misiones|logros|emblemas/.test(t))return"award";if(/expediciones|atlas|cronologia|pasaporte|mapa/.test(t))return"map";if(/ajustes/.test(t))return"settings";if(/informacion|privacidad/.test(t))return"shield";if(/ayuda/.test(t))return"help";if(/codex/.test(t))return"grid";if(/scriptorium|imprimible/.test(t))return"print";if(/banderas/.test(t))return"flag";if(/instalar/.test(t))return"download";return""}
function applyIcon(el,key){if(el.dataset.kuIcon===key&&el.querySelector(".ku-standard-icon"))return;let old=el.querySelector("svg,.hamburger,.coin");if(key==="coin"&&!old&&el.querySelector("span")&&!el.querySelector("span[id]")===false){old=el.querySelector("span:not([id])")}const svg=make(key);if(old)old.replaceWith(svg);else el.prepend(svg);el.dataset.kuIcon=key}
const root=document.querySelector("#site-header,header.site-header,body>header");if(!root)return;
const isHisto=/histokuest/i.test(document.title);let pendingInstall=null;if(isHisto)window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();pendingInstall=e});
function install(){if(matchMedia("(display-mode: standalone)").matches||navigator.standalone){alert("HistoKuest ya está instalado.");return}if(pendingInstall){const p=pendingInstall;pendingInstall=null;p.prompt().catch(()=>guide());return}guide()}
function guide(){let d=document.querySelector(".ku-install-dialog");if(!d){d=document.createElement("dialog");d.className="ku-install-dialog";d.innerHTML='<h2>Instalar HistoKuest</h2><p><strong>Android (Chrome):</strong> abre el menú ⋮ del navegador y elige «Instalar aplicación» o «Añadir a pantalla de inicio».</p><p><strong>iPhone / iPad (Safari):</strong> pulsa Compartir y después «Añadir a pantalla de inicio».</p><p>Si estás dentro del navegador de otra aplicación, abre histokuest.pages.dev directamente en Chrome o Safari. No necesitas descargar un APK.</p><button type="button">Entendido</button>';d.querySelector("button").onclick=()=>d.close();document.body.append(d)}if(!d.open)d.showModal()}
function sync(){
 const shop=root.querySelector('.header-shop,.head-shop,.stat[aria-label="Tienda"],button[title^="Tienda"]');if(shop){shop.classList.add("ku-shop-control");applyIcon(shop,"shop")}
 const coins=root.querySelector('.header-coins[href="#tienda"]:not(.header-shop),#headerstats a[href="#tienda"]:not(.head-shop),#topstats button[aria-label*="monedas"],#site-header button[title^="Tus monedas"]');if(coins){coins.classList.add("ku-coin-control");let old=coins.querySelector(".coin");if(!old&&coins.querySelector("#header-coins"))old=coins.querySelector("span:not([id])");if(old&&!old.classList.contains("ku-standard-icon"))old.replaceWith(make("coin"));if(!coins.querySelector(".ku-coin-icon"))coins.prepend(make("coin"))}
 root.querySelectorAll("details>summary").forEach(el=>{applyIcon(el,"menu");if(isHisto)el.querySelectorAll("span").forEach(x=>x.hidden=true)});
 root.querySelectorAll("#menuNav a,#menuNav button,#menunav a,#menunav button,#menuItems a,#menuItems button,.grouped-menu a,.grouped-menu button").forEach(el=>{const key=keyFor(el);if(key)applyIcon(el,key)});
 if(isHisto){const menu=root.querySelector("#menuNav,#menunav,.menupanel");if(menu&&!menu.querySelector("[data-ku-install]")){let b=document.createElement("button");b.type="button";b.className="ku-install-control";b.dataset.kuInstall="1";b.append(make("download"),document.createTextNode("Instalar aplicación"));b.onclick=install;menu.append(b)}
 const app=(document.getElementById("app")||document.getElementById("main"));if(location.hash==="#ajustes"&&app&&!app.querySelector("[data-ku-install]")){let section=document.createElement("section");section.className="panel section";section.innerHTML='<h2>Aplicación</h2><p>Instala HistoKuest en tu pantalla de inicio para acceder como a una aplicación.</p>';let b=document.createElement("button");b.className="ku-install-control";b.type="button";b.dataset.kuInstall="1";b.append(make("download"),document.createTextNode("Instalar HistoKuest"));b.onclick=install;section.append(b);app.prepend(section)}}
}
let scheduled=false;const queue=()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;sync()})};sync();new MutationObserver(queue).observe(root,{childList:true,subtree:true});if(isHisto){const app=(document.getElementById("app")||document.getElementById("main"));if(app)new MutationObserver(queue).observe(app,{childList:true,subtree:false});addEventListener("hashchange",queue)}
})();
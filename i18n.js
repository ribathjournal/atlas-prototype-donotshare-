/* Atlas language runtime: picks the language, translates the interface and lays the chosen language over the data. */
(function(){
"use strict";
const LANGS=["id","en","ar","tr"], NAMES={id:"Bahasa Indonesia",en:"English",ar:"العربية",tr:"Türkçe"};
let L=null;
try{const u=new URLSearchParams(location.search).get("lang");if(LANGS.includes(u))L=u;}catch(e){}
if(!L){try{const s=localStorage.getItem("atlasLang");if(LANGS.includes(s))L=s;}catch(e){}}
if(!L)L="id";
try{localStorage.setItem("atlasLang",L);}catch(e){}
const LI=LANGS.indexOf(L);
window.LANG=L;window.LANGS=LANGS;window.LANG_NAMES=NAMES;
const de=document.documentElement;de.lang=L;de.dir=L==="ar"?"rtl":"ltr";de.dataset.lang=L;

/* T(key, ...args): interface string in the current language */
window.T=function(k){
  const e=window.UI_STR&&window.UI_STR[k];if(!e)return k;
  let s=e[LI]!=null?e[LI]:e[0];const a=Array.prototype.slice.call(arguments,1);
  if(typeof s==="function")return s.apply(null,a);
  return a.length?String(s).replace(/\{(\d)\}/g,(m,i)=>a[+i]!=null?a[+i]:""):s;
};
window.UP=s=>L==="tr"?String(s).toLocaleUpperCase("tr"):L==="ar"?String(s):String(s).toUpperCase();
window.LOW=s=>L==="tr"?String(s).toLocaleLowerCase("tr"):String(s).toLowerCase();
/* *italic* in the doc text */
const escH=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
window.mdHTML=s=>escH(s).replace(/\*([^*]+)\*/g,"<i>$1</i>");
window.mdText=s=>String(s==null?"":s).replace(/\*([^*]+)\*/g,"$1");
/* raw polity names that are stored in Indonesian in the data */
window.srcName=n=>{if(L==="id")return n;const P=window.LC&&window.LC.pol;const k=String(n).toLowerCase();
  if(P&&(k==="palestina (wilayah pendudukan)"||k==="negara madinah (perkiraan)"))return P[k]||n;return n;};

/* Arabic is cursive: letter-spacing on canvas breaks the joins, so it is ignored */
if(L==="ar"){try{const d=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,"letterSpacing");
  if(d&&d.set)Object.defineProperty(CanvasRenderingContext2D.prototype,"letterSpacing",{get:d.get,set(v){d.set.call(this,"0px");},configurable:true});}catch(e){}}

/* switch language: reload with the same view (story or year kept in the hash) */
window.setLang=function(nl){if(!LANGS.includes(nl)||nl===L)return;try{localStorage.setItem("atlasLang",nl);}catch(e){}
  const u=new URL(location.href);u.searchParams.set("lang",nl);location.href=u.pathname+"?"+u.searchParams.toString()+location.hash;};

/* translate the static page: data-i18n (text), data-i18n-h (html), data-i18n-t (title), data-i18n-a (aria-label), data-i18n-p (placeholder); data-i18n-arg is passed to T */
window.i18nDOM=function(root){
  root=root||document;
  const arg=el=>el.dataset.i18nArg!=null?[el.dataset.i18nArg]:[];
  root.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=T.apply(null,[el.dataset.i18n].concat(arg(el)));});
  root.querySelectorAll("[data-i18n-h]").forEach(el=>{el.innerHTML=T(el.dataset.i18nH);});
  root.querySelectorAll("[data-i18n-t]").forEach(el=>{el.title=T(el.dataset.i18nT);});
  root.querySelectorAll("[data-i18n-a]").forEach(el=>{el.setAttribute("aria-label",T(el.dataset.i18nA));});
  root.querySelectorAll("[data-i18n-p]").forEach(el=>{el.placeholder=T(el.dataset.i18nP);});
  document.title=T("docTitle");
  const cur=document.getElementById("langCur");if(cur)cur.textContent=L.toUpperCase();
  const pop=document.getElementById("popLang");
  if(pop&&!pop._built){pop._built=true;pop.innerHTML='<h5>'+T("langMenu")+'</h5><div class="tlist">'+LANGS.map(c=>'<button data-lang="'+c+'" class="'+(c===L?"on":"")+'"'+(c==="ar"?' dir="rtl"':'')+'>'+NAMES[c]+'<i>'+c.toUpperCase()+'</i></button>').join("")+'</div>';
    pop.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>setLang(b.dataset.lang));}
  if(L==="en"){const sn=document.getElementById("segNames");if(sn)sn.style.display="none";}
};

/* lay the content of the chosen language over the data files */
window.i18nApply=function(){
  const C=window.LC,ODS=window.ODYSSEYS,EX=window.EXTRAS;if(!C||!ODS)return;
  for(const o of ODS){
    const oc=C.odysseys&&C.odysseys[o.id];
    if(oc){if(oc.title)o.title=oc.title;if(oc.subtitle)o.subtitle=oc.subtitle;if(oc.eras&&o.eras)o.eras=o.eras.map((e,i)=>[e[0],oc.eras[i]||e[1]]);}
    for(const s of o.stories){
      s.k0=s.kicker;s.d0=s.date;
      const c=C.stories&&C.stories[s.id];if(!c)continue;
      ["title","date","place","people","summary","what","why","sources","kicker","hijri","cert","arabicRef"].forEach(k=>{if(c[k]!=null)s[k]=c[k];});
      if(c.sultan&&s.sultan)Object.assign(s.sultan,c.sultan);
    }
  }
  if(EX){
    if(C.ask)EX.ask=Object.assign({},C.ask);
    if(C.note)EX.note=Object.assign({},C.note);
    (EX.routes||[]).forEach(r=>{const rc=C.routes&&C.routes[r.id];if(rc){r.name=rc.name||r.name;r.desc=rc.desc||r.desc;r.note=rc.note||null;r.src=rc.src||null;}
      if(C.stops)r.pts.forEach(p=>{if(p[2]&&C.stops[p[2]])p[2]=C.stops[p[2]];});});
  }
  if(L==="id"&&window.loc&&C.pol){const base=window.loc,P=C.pol;
    window.loc=n=>{const k=String(n).toLowerCase();return P[k]!=null?P[k]:base(n);};window.loc_id=base;}
  if(L!=="id"&&window.loc){
    const base=window.loc,P=C.pol||{};
    const tr=n=>{let m=n.match(/^Sultanate of (.+)$/);if(m)return m[1]+" Sultanlığı";m=n.match(/^(.+) Sultanate$/);if(m)return m[1]+" Sultanlığı";
      m=n.match(/^Kingdom of (.+)$/);if(m)return m[1]+" Krallığı";m=n.match(/^(.+) Kingdom$/);if(m)return m[1]+" Krallığı";
      m=n.match(/^Emirate of (.+)$/);if(m)return m[1]+" Emirliği";m=n.match(/^Khanate of (.+)$/);if(m)return m[1]+" Hanlığı";m=n.match(/^(.+) Khanate$/);if(m)return m[1]+" Hanlığı";
      m=n.match(/^(.+) Empire$/);if(m)return m[1]+" İmparatorluğu";m=n.match(/^(.+) Dynasty$/i);if(m)return m[1]+" Hanedanı";return n;};
    window.loc=n=>{const k=String(n).toLowerCase();if(P[k]!=null)return P[k];if(L==="tr")return tr(n);return n;};
    window.loc_id=base;
    if(EX&&EX.shadows)EX.shadows.forEach(s=>{s[1]=window.loc(s[0]);});
  }
};
})();

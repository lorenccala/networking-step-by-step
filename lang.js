// Language. English is the text in index.html and in the lesson scripts. sq.js holds the Albanian, looked up by the English text.
// A text without a translation stays in English and is listed in MISSING.
const LANG=(()=>{let l='';try{l=localStorage.getItem('net-course-lang')}catch{}
 l=l||(window.name.match(/^lang:(\w+)/)||[])[1]||[...(navigator.languages||[navigator.language])].map(x=>x.slice(0,2)).find(x=>x=='sq'||x=='en');return l=='sq'?'sq':'en'})();
const WORDS={},MISSING=new Set();
if(LANG=='sq'){document.documentElement.lang='sq';document.write(`<script src="${document.currentScript.dataset.sq}"><\/script>`)}
// one text; {0}, {1} … are filled in. A note after ¦ separates two meanings of the same English words and is never shown
const tr=(s,...v)=>{let w=s.split('¦')[0];if(LANG=='sq'){const m=s.trim();if(m in WORDS)w=s.replace(m,()=>WORDS[m]);else if(/[a-z]{2}/i.test(s)&&!/^(var\(|<svg|#)/.test(s))MISSING.add(m)}return v.length?w.replace(/\{(\d)\}/g,(_,i)=>v[i]):w};
// a name in the middle of an English sentence; in Albanian these stand at the start
const low=s=>LANG=='sq'?s:s.toLowerCase();
// every text inside lists and objects
const trs=x=>typeof x=='string'?tr(x):Array.isArray(x)?x.map(trs):x&&typeof x=='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,trs(v)])):x;
// the texts written directly in index.html
function translatePage(){
 if(LANG!='sq')return;
 document.title=tr(document.title);
 document.querySelectorAll('[data-t]').forEach(e=>e.dataset.t=tr(e.dataset.t));
 document.querySelectorAll('[aria-label]').forEach(e=>e.setAttribute('aria-label',tr(e.getAttribute('aria-label'))));
 document.querySelectorAll('h1,h2,h3,p,li,label,option,button,a,dt,dd,.hops i,header b,.swap span,.swap em,.vs strong,.three b,.three span').forEach(e=>{
  if(!e.isConnected)return;const svg=e.querySelector(':scope>svg'),k=(svg?e.innerHTML.replace(svg.outerHTML,''):e.innerHTML).trim();
  if(!k||e.querySelector('p,li,h3,div'))return;
  if(k in WORDS)e.innerHTML=(svg?svg.outerHTML:'')+WORDS[k];else if(![...e.children].some(c=>c.matches('a,button,b')&&c.innerHTML==k))tr(k)})}
// A label in a picture that is wider than max goes on two lines. up: how far the first line moves up (.55 keeps it centred, 1.1 lets it grow upwards)
function twoLines(t,max,up=.55){
 const w=t.textContent.split(' ');if(w.length<2||t.getComputedTextLength()<=max)return;
 const c=w.slice(1).map((_,i)=>[w.slice(0,i+1).join(' '),w.slice(i+1).join(' ')]).sort((a,b)=>Math.max(a[0].length,a[1].length)-Math.max(b[0].length,b[1].length))[0],x=t.getAttribute('x');
 t.innerHTML=`<tspan x="${x}" dy="${-up}em">${c[0]}</tspan><tspan x="${x}" dy="1.1em">${c[1]}</tspan>`}
// Switching loads the page again, at the same place. Lessons keep their progress, because it is saved without any text.
const places=()=>[...document.querySelectorAll('main:not([hidden]) section,main:not([hidden])>.band,main:not([hidden]) #stops>li')];
function switchLang(l){
 const y=innerHeight/2,i=places().findIndex(e=>{const r=e.getBoundingClientRect();return r.top<=y&&r.bottom>=y}),r=places()[i]?.getBoundingClientRect();
 try{localStorage.setItem('net-course-lang',l)}catch{window.name='lang:'+l}
 try{if(r)sessionStorage.setItem('net-course-place',JSON.stringify([i,(y-r.top)/r.height]))}catch{}
 history.scrollRestoration='manual';location.reload()}
function startLang(){
 $('lang').innerHTML=['en','sq'].map(l=>`<button data-l="${l}" lang="${l}" aria-pressed="${l==LANG}" aria-label="${l=='en'?'English':'Shqip'}">${l.toUpperCase()}</button>`).join('');
 $('lang').onclick=e=>{const l=e.target.closest('button')?.dataset.l;if(l&&l!=LANG)switchLang(l)};
 try{const p=JSON.parse(sessionStorage.getItem('net-course-place'));sessionStorage.removeItem('net-course-place');if(!p)return;
  // the page still grows while pictures and fonts arrive, so go back to the place a few times, unless the reader has moved on
  let own=true;const back=()=>{const r=places()[p[0]]?.getBoundingClientRect();if(own&&r)scrollBy({top:r.top+r.height*p[1]-innerHeight/2,behavior:'instant'})};
  ['wheel','touchstart','keydown','pointerdown'].forEach(x=>addEventListener(x,()=>own=false,{once:true,passive:true}));
  [0,120,400].forEach(ms=>setTimeout(back,ms));document.fonts?.ready.then(back);setTimeout(()=>{own=false;history.scrollRestoration='auto'},900)}catch{}}

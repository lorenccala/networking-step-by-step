// Shared by every lesson: drawing helpers, step player, quiz, course map and lesson switching.
const $=i=>document.getElementById(i),col=n=>`var(--l${n})`;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const lessons={}; // each lesson file adds {done(),stop()}
const INK='#1b1a1d',OFF='#cfcbc3';
const flat=(x,y,w,h,f,r=6,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
const icon=(x,y,k,s)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
// Flat icon set. laptop 156x95, server 110x95, phone 56x95, tv 130x95; router, home router and cloud are placed by their centre.
const laptop=(x,y,k)=>icon(x,y,k,flat(20,2,116,76,INK,9)+flat(29,11,98,58,'var(--sun)',3)+flat(40,23,42,8,INK,4)+flat(40,38,66,8,INK,4)+flat(40,53,28,8,INK,4)+`<path d="M2 84h58q3 5 8 5h20q5 0 8-5h58q0 11-11 11H13Q2 95 2 84z" fill="${INK}"/>`);
const server=(x,y,k)=>icon(x,y,k,[0,1,2].map(i=>flat(4,2+i*27,102,23,INK,7)+`<path d="M16 ${13.500+i*27}h34" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="78" cy="${13.500+i*27}" r="4.500" fill="${i==1?'var(--l7)':'#fff'}"/><circle cx="93" cy="${13.500+i*27}" r="4.500" fill="#fff"/>`).join('')+`<path d="M55 82v9M20 92h70" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`);
const phone=(x,y,k)=>icon(x,y,k,flat(2,0,52,95,INK,11)+flat(8,11,40,62,'var(--l1)',3)+`<path d="M21 30v24l18-12z" fill="${INK}"/><circle cx="28" cy="84" r="4.500" fill="#fff"/>`);
const tv=(x,y,k)=>icon(x,y,k,flat(0,4,130,74,INK,9)+flat(9,13,112,56,'var(--l7)',3)+`<path d="M54 28v26l22-13z" fill="${INK}"/><path d="M42 91h46" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`);
const router=(cx,cy,k)=>icon(cx,cy,k,`<circle r="21" fill="${INK}" stroke="var(--bg)" stroke-width="4"/><path d="M-11-5H9M4-10l6 5-6 5M11 6H-9M-4 1l-6 5 6 5" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>`);
const homeRouter=(cx,cy,k)=>icon(cx,cy,k,`<path d="M-22 6V-22M22 6V-22" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M-9-10q9-9 18 0M-15-18q15-14 30 0" fill="none" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/>`+flat(-36,2,72,24,INK,9)+`<circle cx="-22" cy="14" r="4" fill="var(--l4)"/><circle cx="-9" cy="14" r="4" fill="#fff"/><path d="M6 14h18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`);
const cloud=(cx,cy,k)=>icon(cx,cy,k,`<path d="M-34 26a19 19 0 0 1-4-37 25 25 0 0 1 46-13 20 20 0 0 1 29 17 17 17 0 0 1-1 33z" fill="${INK}"/>`);

// DNS address book (90x84) and resolver (76x76), both placed by their centre
const book=(cx,cy,k,c)=>icon(cx,cy,k,flat(-45,-42,90,84,INK,10)+flat(-33,-32,68,64,c,4)+flat(-45,-24,20,8,INK,4)+flat(-45,16,20,8,INK,4)+[-18,0,18].map(y=>`<path d="M-20 ${y}h20M12 ${y}h13" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`).join(''));
const resolver=(cx,cy,k)=>icon(cx,cy,k,flat(-38,-38,76,76,INK,18)+`<circle cx="-5" cy="-5" r="16" fill="none" stroke="var(--sun)" stroke-width="7"/><path d="M8 8l14 14" stroke="var(--sun)" stroke-width="9" stroke-linecap="round"/>`);

// position at fraction u of a list of points
const along=(p,u)=>{const l=p.slice(1).map((q,i)=>Math.hypot(q[0]-p[i][0],q[1]-p[i][1]));let d=u*l.reduce((a,b)=>a+b,0),i=0;while(i<l.length-1&&d>l[i])d-=l[i++];const r=l[i]?Math.min(1,d/l[i]):1;return[p[i][0]+(p[i+1][0]-p[i][0])*r,p[i][1]+(p[i+1][1]-p[i][1])*r]};

// Step player. Element ids are prefix + cap, scrub, back, play, next, speed.
function player(p,max,get,cap,go){
 let timer=0;const e=n=>$(p+n);
 const say=()=>{const s=get(),c=cap(s);e('cap').innerHTML=`<small>${c[0]}</small><h3>${c[1]}</h3><p>${c[2]}</p>`;e('scrub').value=s;e('scrub').setAttribute('aria-valuetext',c[1]);e('back').disabled=s==0;e('next').disabled=s==max};
 const stop=()=>{clearTimeout(timer);timer=0;e('play').textContent=get()==max?'Replay':'Play'};
 const to=s=>{go(s);say()},user=s=>{to(s);stop()};
 const tick=()=>{timer=setTimeout(()=>{to(get()+1);get()<max?tick():stop()},+e('speed').value)};
 e('play').onclick=()=>{if(timer)return stop();if(get()==max)to(0);e('play').textContent='Pause';to(get()+1);get()<max?tick():stop()};
 e('next').onclick=()=>user(get()+1);e('back').onclick=()=>user(get()-1);e('scrub').oninput=x=>user(+x.target.value);
 e('speed').onchange=()=>{if(timer){clearTimeout(timer);tick()}};
 return{say,stop,user}}

// Quiz: Q = [{q,o:[[option,why]],a}], answers are kept in st.ans
function makeQuiz(el,Q,st,save){
 const draw=()=>{el.innerHTML=Q.map((q,i)=>{const p=st.ans[i],ok=p===q.a;return `<div><h3>${q.q}</h3>${q.o.map((o,k)=>`<button id="${el.id}${i}-${k}" data-i="${i}" data-k="${k}" class="${p===k?ok?'yes':'bad':''}" ${ok?'disabled':''}>${o[0]}</button>`).join('')}<p aria-live="polite">${p==null?'':q.o[p][1]}</p></div>`}).join('')};
 el.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;st.ans[b.dataset.i]=+b.dataset.k;save();draw();$(b.id).focus({preventScroll:true})};
 draw()}

// Course map: 20 lessons in one fixed order. This list decides lesson numbers, "next lesson" links and the start page.
// Each lesson: name, short explanation, id of its <main> once it is built.
const PATH=[['OSI model','Which steps does a message go through?','osi'],['Packets','Why is it cut into small pieces?','packets'],['IP addresses','How do machines find each other?','ip'],['Router','Which way to the website?','router'],['DNS','How does a name become an address?','dns'],
['Ports','Which program should get it?','ports'],['NAT','How do many devices share one address?','nat'],['Subnetting','How do I split a big network?','subnet'],['DHCP','Who gives my laptop its address?','dhcp'],['MAC addresses','How do nearby devices know each other?'],
['ARP','Who has this address?'],['Switch','How does it reach only one device?'],['TCP','What if something gets lost?'],['UDP','What if speed matters more?'],['HTTP and HTTPS','How do I ask for a page?'],
['TLS','How does it stay private?'],['Firewalls','Who may come in?'],['VPN','How do I work safely from outside?'],['Proxies','Who can speak on my behalf?'],['Load balancers','How do many servers share the work?']].map((l,i)=>({name:l[0],about:l[1],id:l[2],no:i+1}));
const BUILT=PATH.filter(l=>l.id);
let here=BUILT[0].id;
function start(){
 const menu=$('menu'),mains=[...document.querySelectorAll('main')],nav=document.querySelector('header nav');
 const halt=()=>Object.values(lessons).forEach(l=>l.stop());
 // in every lesson: where it sits on the path, and what comes next
 BUILT.forEach((l,i)=>{const m=$(l.id),n=BUILT[i+1],b=m.querySelector('.end').lastElementChild;
  m.querySelector('h1').insertAdjacentHTML('beforebegin',`<p class="crumb"><b>Lesson ${l.no} of ${PATH.length}</b></p>`);
  b.outerHTML=n?`<a class="go" href="#${n.id}">Next: lesson ${n.no}, ${n.name}</a>`:'<button class="go openmap">Open the course map</button>'});
 const lines=()=>{const next=BUILT.find(l=>!lessons[l.id].done()),done=BUILT.filter(l=>lessons[l.id].done()).length;
  $('go-on').innerHTML=next?`<a class="go" href="#${next.id}">${done?'Continue with':'Start with'} lesson ${next.no}: ${next.name}</a><span>${done} of ${BUILT.length} open lessons done</span>`:`<span>You have finished all ${BUILT.length} open lessons. More are coming.</span>`;
  $('lines').innerHTML=PATH.map(l=>{const ok=l.id&&lessons[l.id].done(),at=l.id&&l.id==here,tags=[at&&'You are here',ok&&'Done',!l.id&&'Coming soon'].filter(Boolean),t=l.id?'a':'div';
   return `<li class="${l.id?'open':'soon'}${at?' now':''}"><${t} class="stop"${l.id?` href="#${l.id}"`:''}><i>${l.no}</i><span><b>${l.name}</b> ${tags.map(x=>`<em>${x}</em>`).join(' ')}<small>${l.about}</small></span></${t}></li>`}).join('')};
 document.querySelectorAll('.openmap').forEach(b=>b.onclick=()=>{halt();lines();menu.showModal()});
 $('close').onclick=()=>menu.close();
 const show=()=>{const t=$(location.hash.slice(1)),m=t?.closest('main')||$(BUILT[0].id);halt();here=m.id;
  mains.forEach(x=>x.hidden=x!==m);
  nav.innerHTML=[...m.querySelectorAll('section')].map(s=>`<a href="#${s.id}">${s.dataset.t}</a>`).join('');
  t&&t!==m?t.scrollIntoView():scrollTo({top:0,behavior:'instant'})};
 menu.onclick=e=>{const a=e.target.closest('a');if(a){menu.close();if(a.hash==location.hash)show()}};
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)nav.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.hash=='#'+x.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
 document.querySelectorAll('main section').forEach(s=>io.observe(s));
 addEventListener('hashchange',show);show()}

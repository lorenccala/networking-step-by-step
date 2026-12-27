// Shared by every lesson: drawing helpers, step player, quiz, course map and lesson switching.
translatePage();
const $=i=>document.getElementById(i),col=n=>`var(--l${n})`;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
// Width a picture is drawn for. Phones narrower than this get the same picture, slightly smaller, instead of a squeezed one.
const drawWidth=e=>{const w=Math.round(e.clientWidth);return w&&Math.max(343,w)};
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

// printer, 120x95
const printer=(x,y,k)=>icon(x,y,k,flat(28,2,64,34,INK,6)+flat(36,9,48,27,'#fff',2)+flat(4,30,112,44,INK,10)+`<circle cx="98" cy="43" r="5" fill="var(--l4)"/>`+flat(24,58,72,8,'#fff',4)+flat(28,66,64,27,INK,5));
// Padlock, placed by its centre
const lock=(x,y,k,c)=>icon(x,y,k,`<path d="M-7-2V-8a7 7 0 0 1 14 0V-2" fill="none" stroke="${c}" stroke-width="4"/>`+flat(-11,-3,22,17,c,4));

// DNS address book (90x84) and resolver (76x76), both placed by their centre
const book=(cx,cy,k,c)=>icon(cx,cy,k,flat(-45,-42,90,84,INK,10)+flat(-33,-32,68,64,c,4)+flat(-45,-24,20,8,INK,4)+flat(-45,16,20,8,INK,4)+[-18,0,18].map(y=>`<path d="M-20 ${y}h20M12 ${y}h13" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`).join(''));
const resolver=(cx,cy,k)=>icon(cx,cy,k,flat(-38,-38,76,76,INK,18)+`<circle cx="-5" cy="-5" r="16" fill="none" stroke="var(--sun)" stroke-width="7"/><path d="M8 8l14 14" stroke="var(--sun)" stroke-width="9" stroke-linecap="round"/>`);

// position at fraction u of a list of points
const along=(p,u)=>{const l=p.slice(1).map((q,i)=>Math.hypot(q[0]-p[i][0],q[1]-p[i][1]));let d=u*l.reduce((a,b)=>a+b,0),i=0;while(i<l.length-1&&d>l[i])d-=l[i++];const r=l[i]?Math.min(1,d/l[i]):1;return[p[i][0]+(p[i+1][0]-p[i][0])*r,p[i][1]+(p[i+1][1]-p[i][1])*r]};

// Step player. Element ids are prefix + cap, scrub, back, play, next, speed.
function player(p,max,get,cap,go){
 let timer=0;const e=n=>$(p+n);
 const say=()=>{const s=get(),c=cap(s);e('cap').innerHTML=`<small>${c[0]}</small><h3>${c[1]}</h3><p>${c[2]}</p>`;e('scrub').value=s;e('scrub').setAttribute('aria-valuetext',c[1]);e('back').disabled=s==0;e('next').disabled=s==max};
 const stop=()=>{clearTimeout(timer);timer=0;e('play').textContent=tr(get()==max?'Replay':'Play')};
 const to=s=>{go(s);say()},user=s=>{to(s);stop()};
 const tick=()=>{timer=setTimeout(()=>{to(get()+1);get()<max?tick():stop()},+e('speed').value)};
 e('play').onclick=()=>{if(timer)return stop();if(get()==max)to(0);e('play').textContent=tr('Pause');to(get()+1);get()<max?tick():stop()};
 e('next').onclick=()=>user(get()+1);e('back').onclick=()=>user(get()-1);e('scrub').oninput=x=>user(+x.target.value);
 e('speed').onchange=()=>{if(timer){clearTimeout(timer);tick()}};
 return{say,stop,user}}

// Quiz: Q = [{q,o:[[option,why]],a}], answers are kept in st.ans
function makeQuiz(el,Q,st,save){
 const draw=()=>{el.innerHTML=Q.map((q,i)=>{const p=st.ans[i],ok=p===q.a;return `<div><h3>${q.q}</h3>${q.o.map((o,k)=>`<button id="${el.id}${i}-${k}" data-i="${i}" data-k="${k}" class="${p===k?ok?'yes':'bad':''}" ${ok?'disabled':''}>${o[0]}</button>`).join('')}<p aria-live="polite">${p==null?'':q.o[p][1]}</p></div>`}).join('')};
 el.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;st.ans[b.dataset.i]=+b.dataset.k;save();draw();$(b.id).focus({preventScroll:true})};
 draw()}

// The course: 20 lessons in one fixed order. This list decides lesson numbers, "next lesson" links and the road on the map (map.js).
// Each lesson: name, short explanation, id of its <main> once it is built.
const PATH=[['OSI model','Which steps does a message go through?','osi'],['Packets','Why is it cut into small pieces?','packets'],['IP addresses','How do machines find each other?','ip'],['Router','Which way to the website?','router'],['DNS','How does a name become an address?','dns'],
['Ports','Which program should get it?','ports'],['NAT','How do many devices share one address?','nat'],['Subnetting','How do I split a big network?','subnet'],['DHCP','Who gives my laptop its address?','dhcp'],['MAC addresses','How do nearby devices know each other?','mac'],
['ARP','Who has this address?','arp'],['Switch','How does it reach only one device?','switch'],['TCP','What if something gets lost?','tcp'],['UDP','What if speed matters more?','udp'],['HTTP and HTTPS','How do I ask for a page?','http'],
['TLS','How does it stay private?','tls'],['Firewalls','Who may come in?','firewall'],['VPN','How do I work safely from outside?','vpn'],['Proxies','Who can speak on my behalf?','proxy'],['Load balancers','How do many servers share the work?','balance']].map((l,i)=>({key:l[0],name:tr(l[0]),about:tr(l[1]),id:l[2],no:i+1}));
// What the letters stand for, shown under the topic on the map.
const FULL={'OSI model':'Open Systems Interconnection','IP addresses':'Internet Protocol','DNS':'Domain Name System','NAT':'Network Address Translation','DHCP':'Dynamic Host Configuration Protocol','MAC addresses':'Media Access Control','ARP':'Address Resolution Protocol','TCP':'Transmission Control Protocol','UDP':'User Datagram Protocol','HTTP and HTTPS':'Hypertext Transfer Protocol, and Secure','TLS':'Transport Layer Security','VPN':'Virtual Private Network'};
const BUILT=PATH.filter(l=>l.id);
function start(){
 const mains=[...document.querySelectorAll('main')],nav=document.querySelector('header nav');
 let here='';
 const halt=()=>Object.values(lessons).forEach(l=>l.stop());
 // in every lesson: where it sits on the road, and what comes next
 BUILT.forEach((l,i)=>{const m=$(l.id),n=BUILT[i+1],b=m.querySelector('.end').lastElementChild;
  m.querySelector('h1').insertAdjacentHTML('beforebegin',`<p class="crumb"><b>${tr('Lesson {0} of {1}',l.no,PATH.length)}</b></p>`+(LANG=='sq'&&!SQ_READY.includes(l.id)?'<p class="note-sq">Ky mësim është ende vetëm në anglisht.</p>':''));
  b.outerHTML=n?`<a class="go" href="#${n.id}">${tr('Next: lesson {0}, {1}',n.no,n.name)}</a>`:`<a class="go" href="#final">${tr('Take the final challenge')}</a>`});
 atlas.build();startLang();
 // The page opens on the map. Coming back from a lesson, the map opens at that lesson's stop.
 const show=()=>{const t=$(location.hash.slice(1)),m=t?.closest('main')||$('home'),home=m.id=='home';halt();
  mains.forEach(x=>x.hidden=x!==m);document.body.classList.toggle('on-map',home);
  nav.innerHTML=[...m.querySelectorAll('section')].map(s=>`<a href="#${s.id}">${s.dataset.t}</a>`).join('');
  if(home)atlas.update(here);else here=m.id;
  if(home&&(here=='final'||t?.id=='finish'))$('finish').scrollIntoView({block:'center',behavior:'instant'});
  else if(home&&here)atlas.see(PATH.find(l=>l.id==here).no,'instant');
  else t&&t!==m?t.scrollIntoView():scrollTo({top:0,behavior:'instant'})};
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)nav.querySelectorAll('a').forEach(a=>{const on=a.hash=='#'+x.target.id;a.classList.toggle('on',on);if(on&&nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:a.offsetLeft-nav.offsetLeft-10,behavior:calm.matches?'instant':'smooth'})})}),{rootMargin:'-40% 0px -55% 0px'});
 document.querySelectorAll('main section').forEach(s=>io.observe(s));
 document.querySelectorAll('.home-link').forEach(a=>a.onclick=()=>{if(!$('home').hidden)scrollTo({top:0,behavior:calm.matches?'instant':'smooth'})});
 // Turning a phone changes the height of everything. Remember what is in the middle of the screen and go back to it.
 if(matchMedia('(pointer:coarse)').matches){
  let w=innerWidth,wait=0,spot=null,part=0;
  const note=()=>{if(innerWidth!=w)return;const y=innerHeight/2;let best=1e9;spot=null;
   document.querySelectorAll('main:not([hidden]) .in>*,main:not([hidden]) #stops>li').forEach(e=>{const r=e.getBoundingClientRect(),d=Math.max(r.top-y,y-r.bottom,0);if(r.height&&d<best){best=d;spot=e;part=Math.max(0,Math.min(1,(y-r.top)/r.height))}})};
  const back=()=>{if(spot?.isConnected){const r=spot.getBoundingClientRect();scrollBy({top:r.top+r.height*part-innerHeight/2,behavior:'instant'})}};
  addEventListener('scroll',()=>{clearTimeout(wait);wait=setTimeout(note,120)},{passive:true});
  addEventListener('resize',()=>{if(innerWidth==w)return;clearTimeout(wait);requestAnimationFrame(()=>requestAnimationFrame(()=>{back();setTimeout(()=>{back();w=innerWidth},150)}))})}
 addEventListener('hashchange',show);show()}

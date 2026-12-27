// Home page: the course as a map. One road runs through all 20 topics of PATH, in order.
// STOPS adds what only the map needs: layers, linked lesson numbers, a map comparison and a picture (150x130).
const LAYERS={
 a:['Addresses','var(--l3)','How machines find each other.'],
 d:['Devices','var(--l7)','The boxes that pass data along or watch over it.'],
 c:['Conversation','var(--l2)','How a message is packed, sent and answered.'],
 p:['Protection','var(--l4)','What keeps data and networks safe.']};
const pen=(d,c=INK,w=8)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const STOPS=[
['c',[2,3,10,13,15],'Like the layers of a map: each one has its own job.',flat(28,14,94,102,INK,12)+[7,6,5,4,3,2,1].map((n,i)=>flat(37,22+i*12.6,76,9.500,col(n),3)).join('')],
['c',[1,4,13,14],'Like map tiles: one big picture, sent in small squares.',[[14,14],[54,34],[94,54]].map(p=>flat(p[0],p[1],44,58,INK,7)+flat(p[0]+5,p[1]+5,34,14,'var(--l3)',2)+flat(p[0]+5,p[1]+23,34,30,'#fff',2)).join('')],
['a',[1,4,5,7,8,9,11],'Like coordinates: they say exactly where something is.',`<path d="M75 122C48 88 35 72 35 51a40 40 0 0 1 80 0c0 21-13 37-40 71z" fill="${INK}"/><circle cx="75" cy="51" r="21" fill="var(--sun)"/><circle cx="75" cy="51" r="7" fill="${INK}"/>`],
['d',[2,3,7,8,12],'Like route finding, one junction at a time.',router(75,65,2.3)],
['a',[3,9,14],'Like geocoding: a name becomes a location.',book(75,65,1.12,'var(--l6)')],
['c',[7,13,14,17],'Like the room number inside a building.',flat(34,8,82,112,INK,8)+[0,1,2].map(r=>[0,1,2].map(c=>flat(44+c*22,18+r*24,16,16,r==1&&c==2?'var(--sun)':'#fff',2)).join('')).join('')+flat(63,92,24,28,'var(--sun)',3)],
['a',[3,4,6],'Like one shared entrance for many homes.',homeRouter(75,48,1.35)+pen('M32 102h34M56 93l10 9-10 9','var(--l4)',0)+pen('M30 104H64M54 94l10 10-10 10M120 104H86M96 94L86 104l10 10')],
['a',[3,4,9],'Like dividing a big parcel into smaller plots.',flat(20,14,110,102,INK,8)+flat(28,22,44,86,'var(--sun)',2)+flat(80,22,42,38,'#fff',2)+flat(80,68,42,40,'var(--l1)',2)],
['a',[3,5,8],'Like a town office that gives out house numbers.',`<path d="M27 88a48 48 0 0 1 96 0z" fill="${INK}"/>`+flat(16,94,118,18,INK,9)+flat(67,22,16,18,INK,4)+flat(58,16,34,10,INK,5)+pen('M44 76q5-19 23-24','var(--sun)',7)],
['a',[1,11,12],'Like a parcel ID: it stays the same when the address changes.',flat(18,28,114,82,INK,11)+flat(61,16,28,18,INK,5)+flat(28,42,38,54,'var(--sun)',4)+`<circle cx="47" cy="60" r="9" fill="${INK}"/><path d="M33 90a14 15 0 0 1 28 0z" fill="${INK}"/>`+pen('M80 54h38M80 70h38M80 86h22','#fff',7)],
['a',[3,10],'Like asking on the street: who lives at number 10?',`<path d="M28 14h94a12 12 0 0 1 12 12v56a12 12 0 0 1-12 12H76l-26 26V94H28a12 12 0 0 1-12-12V26a12 12 0 0 1 12-12z" fill="${INK}"/>`+pen('M61 41q2-14 15-14 15 1 14 15-1 8-14 14v4','var(--sun)',9)+`<circle cx="76" cy="79" r="6" fill="var(--sun)"/>`],
['d',[4,10],'Like a local postal worker who knows every door.',flat(10,40,130,54,INK,10)+[0,1,2,3].map(i=>flat(21+i*28,60,20,22,i==2?'var(--sun)':'#fff',3)+`<circle cx="${31+i*28}" cy="50" r="3.500" fill="var(--l4)"/>`).join('')+pen('M30 100v14M116 100v14')],
['c',[1,2,6,14,15],'Like registered mail: every letter is confirmed.',flat(14,28,104,72,INK,8)+flat(22,36,88,56,'#fff',3)+pen('M26 40l40 30 40-30',INK,7)+`<circle cx="112" cy="94" r="24" fill="${INK}"/>`+pen('M101 95l8 8 14-17','var(--l4)',7)],
['c',[2,5,6,13],'Like live GPS positions: if one is lost, the next is already coming.',`<path d="M50 62L138 20 108 112 84 82z" fill="${INK}"/><path d="M84 82L122 38 92 92z" fill="var(--sun)"/>`+pen('M12 56h26M22 78h32M12 100h52')],
['c',[1,13,16,19,20],'Like asking a map service for a map and getting it back.',flat(14,18,122,94,INK,10)+flat(22,42,106,62,'#fff',3)+[0,1,2].map(i=>`<circle cx="${28+i*13}" cy="30" r="4" fill="${['var(--l7)','var(--l6)','var(--l4)'][i]}"/>`).join('')+flat(30,50,40,46,'var(--sun)',2)+pen('M82 56h36M82 72h36M82 88h20',INK,6)],
['cp',[15,18,19],'Like a sealed envelope, handed over after an ID check.',pen('M50 60V42a25 25 0 0 1 50 0v18',INK,12)+flat(30,56,90,64,INK,11)+`<circle cx="75" cy="82" r="10" fill="var(--sun)"/>`+flat(71,84,8,22,'var(--sun)',3)],
['dp',[6,18],'Like a border crossing with clear rules.',flat(14,16,122,100,INK,6)+[0,1,2,3].map(r=>(r%2?[[20,26],[52,46],[104,26]]:[[20,52],[78,52]]).map(b=>flat(b[0],22+r*23,b[1],17,r==1&&b[0]==52?'var(--sun)':'var(--l7)',2)).join('')).join('')],
['p',[16,17],'Like a private tunnel under a public road.',`<path d="M12 116V72a63 58 0 0 1 126 0v44z" fill="${INK}"/><path d="M34 116V76a41 40 0 0 1 82 0v40z" fill="#fff"/><path d="M62 116l8-46h10l8 46z" fill="var(--sun)"/>`],
['dp',[15,16,20],'Like sending someone else to the archive for you.',`<circle cx="75" cy="38" r="24" fill="${INK}"/><path d="M33 116a42 44 0 0 1 84 0z" fill="${INK}"/>`+flat(55,31,40,12,'var(--sun)',6)+pen('M8 62h22M22 53l9 9-9 9M118 62h22M132 53l9 9-9 9',INK,7)],
['d',[15,19],'Like traffic control: cars are sent to the free lanes.',pen('M75 34V60M75 58L28 88M75 58V88M75 58l47 30')+`<circle cx="75" cy="28" r="19" fill="${INK}"/><circle cx="75" cy="28" r="8" fill="var(--sun)"/>`+[8,55,102].map(x=>flat(x,82,40,36,INK,6)+flat(x+8,92,24,6,'#fff',3)+flat(x+8,104,14,6,'var(--l4)',3)).join('')]
].map(s=>({layers:[...s[0]],links:s[1],like:s[2],art:s[3]}));

const atlas=(()=>{
 const on=new Set();let pin=0,peek=0,pts=[],road=[],end=0,wait=0;
 const spot=n=>$('stop-'+n),list=n=>STOPS[n-1].links;
 const pinIcon='<svg viewBox="0 0 16 20" aria-hidden="true"><path d="M8 20C3 13 1 11 1 7.500a7 7 0 0 1 14 0C15 11 13 13 8 20z" fill="currentColor"/><circle cx="8" cy="7.500" r="2.600" fill="#fff"/></svg>';

 // Basemap: blocks, buildings, parks and a river. Always the same map, because the random numbers start from a fixed seed.
 function base(W,H){
  let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,A=-.22,c=Math.cos(A),s=Math.sin(A);
  const box=(u,v,w,h)=>'M'+[[u,v],[u+w,v],[u+w,v+h],[u,v+h]].map(p=>(p[0]*c-p[1]*s).toFixed(1)+' '+(p[0]*s+p[1]*c).toFixed(1)).join('L')+'z';
  let land='',house='',park='',cross='';
  for(let v=-60;v<H*c+W*.3;){const h=90+rnd()*70;for(let u=-H*.24;u<W+60;){const w=100+rnd()*120,x=(u+w/2)*c-(v+h/2)*s,y=(u+w/2)*s+(v+h/2)*c,k=rnd();
   if(x>-170&&x<W+170&&y>-150&&y<H+150){if(k<.11)park+=box(u,v,w,h);else{land+=box(u,v,w,h);
    for(let i=0,n=2+(rnd()*3|0),bw=(w-14)/n;i<n;i++){const bh=(h-24)*(.3+rnd()*.25);if(rnd()<.8)house+=box(u+9+i*bw,v+9,bw-6,bh);if(rnd()<.7)house+=box(u+9+i*bw,v+h-9-bh*.8,bw-6,bh*.8)}}}
   else for(let i=0;i<7;i++)rnd();
   u+=w+12}v+=h+12}
  for(let y=100;y<H;y+=200)for(let x=W/2%200;x<W;x+=200)cross+=`M${x-7} ${y}h14M${x} ${y-7}v14`;
  let river=`M${-60} ${H*.03}`;for(let i=1;i<=6;i++){const x=i%2?W+80:-80,y=H*(.03+i*.16),y0=H*(.03+(i-1)*.16);river+=`C${W*.5} ${y0+H*.01} ${W*.5} ${y-H*.03} ${x} ${y}`}
  return `<path d="${land}" fill="#e9e6df"/><path d="${house}" fill="#dedad1"/><path d="${park}" fill="#d9e5cf"/><path d="${river}" fill="none" stroke="#cfe0ee" stroke-width="${W<900?30:54}"/><path d="${cross}" stroke="#aaa59b" stroke-width="1.500"/>`}

 // Line between two stops: out to one shared line in the free space (middle of the map, or right of the road on small screens), along it, and in
 const link=(a,b)=>{const p=pts[a-1],q=pts[b-1],x=W()<900?spot(1).querySelector('.card').offsetLeft-9:mid(),v=q.y>p.y?1:-1,R=u=>Math.min(18,Math.abs(x-u));
  return `M${p.x} ${p.y}H${x+Math.sign(p.x-x)*R(p.x)}Q${x} ${p.y} ${x} ${p.y+v*R(p.x)}V${q.y-v*R(q.x)}Q${x} ${q.y} ${x+Math.sign(q.x-x)*R(q.x)} ${q.y}H${q.x}`};
 const W=()=>$('town').clientWidth,mid=()=>W()/2;

 function draw(){
  const w=W(),H=$('town').offsetHeight;if(!w)return;const top=$('town').getBoundingClientRect().top,left=$('town').getBoundingClientRect().left;
  pts=PATH.map(l=>{const r=spot(l.no).querySelector('.dot').getBoundingClientRect();return{x:r.left-left+r.width/2,y:r.top-top+r.height/2}});
  const small=w<900,rw=small?34:58,last=pts[19],go=pts.slice(1).map((q,i)=>{const p=pts[i],d=(q.y-p.y)*.5;return`C${p.x} ${p.y+d} ${q.x} ${q.y-d} ${q.x} ${q.y}`}).join('');
  const d=`M${pts[0].x} -20V${pts[0].y}${go}V${H-42}`,f=H-48;
  $('land').setAttribute('viewBox',`0 0 ${w} ${H}`);
  $('land').innerHTML=base(w,H)
   +`<path id="way" d="${d}" fill="none" stroke="${INK}" stroke-width="${rw}" stroke-dasharray="13 11"/><path d="${d}" fill="none" stroke="#f7f6f3" stroke-width="${rw-7}"/><g id="open-road"></g><g id="ties"></g>`
   +pts.map((p,i)=>{const e=spot(i+1).querySelector('.card').getBoundingClientRect(),x=e.left-left>p.x?e.left-left+4:e.right-left-4;return`<path class="lead-${i+1}" d="M${p.x} ${p.y}H${x}" stroke="${INK}" stroke-width="4"/>`}).join('')
   +`<g id="barrier"></g><g id="rider"><g transform="scale(${small?.72:1})">${flat(-22,-17,44,34,INK,7)}${flat(-17,-12,34,24,'#fff',3)}${pen('M-15-10L0 3 15-10',INK,5)}</g></g>`
   +`<g transform="translate(${last.x} ${f})">${pen('M0 8V-62',INK,7)}${[0,1,2].map(r=>[0,1,2,3].map(c=>flat(3+c*13,-62+r*12,13,12,(r+c)%2?'#fff':INK,0)).join('')).join('')}<rect x="3" y="-62" width="52" height="36" fill="none" stroke="${INK}" stroke-width="3"/></g>`;
  const way=$('way'),L=way.getTotalLength();road=[];for(let i=0;i<=600;i++){const p=way.getPointAtLength(L*i/600);road.push([p.x,p.y,L*i/600])}
  const b=PATH.findIndex(l=>!l.id);end=b<0?f:pts[b-1].y+(pts[b].y-pts[b-1].y)*.5;
  const e=at(end);$('open-road').innerHTML=[[INK,rw+2],['var(--sun)',rw-7]].map(k=>`<path d="${d}" fill="none" stroke="${k[0]}" stroke-width="${k[1]}" stroke-dasharray="${e[2]} ${L}"/>`).join('');
  if(b>=0){const m=(rw+26)/2;$('barrier').innerHTML=`<g transform="translate(${e[0]} ${e[1]})">${pen(`M${-m+10} 0V22M${m-10} 0V22`,INK,6)}${flat(-m,-9,m*2,18,INK,4)}${[0,1,2].map(i=>`<path d="M${-m+7+i*(m*2/3.1)} 5l7-10h8l-7 10z" fill="var(--sun)"/>`).join('')}</g>`}
  ride();mark()}
 // Point of the road at height y
 const at=y=>{let a=0,b=road.length-1;while(b-a>1){const m=a+b>>1;road[m][1]<y?a=m:b=m}return road[b]};
 // The packet follows the reader down the road and waits where the road is still closed
 const ride=()=>{if(!road.length||$('home').hidden)return;const y=innerHeight*.55-$('town').getBoundingClientRect().top,p=at(Math.max(16,Math.min(y,end-26)));$('rider').setAttribute('transform',`translate(${p[0]} ${p[1]})`)};

 // Layers and connections
 function mark(){
  const n=pin||peek,near=n?[n,...list(n)]:[];
  PATH.forEach(l=>{const s=STOPS[l.no-1],hide=pin?!near.includes(l.no):!peek&&on.size&&!s.layers.some(k=>on.has(k));
   spot(l.no).classList.toggle('dim',!!hide);const lead=document.querySelector('.lead-'+l.no);if(lead)lead.style.opacity=hide||n&&!near.includes(l.no)?0:1;spot(l.no).classList.toggle('tied',near.includes(l.no));
   const b=spot(l.no).querySelector('button');b.setAttribute('aria-pressed',pin==l.no);b.textContent=pin==l.no?'Hide connections':'Show connections'});
  if($('ties'))$('ties').innerHTML=n?['tie halo2','tie'].map(c=>list(n).map(m=>`<path class="${c}" d="${link(n,m)}" pathLength="1"/>`).join('')).join(''):'';
  document.querySelectorAll('#layers-on button').forEach(b=>b.setAttribute('aria-pressed',on.has(b.dataset.k)));
  const go=m=>`<a href="#stop-${m}" data-stop="${m}">${PATH[m-1].name}</a>`;
  $('map-say').innerHTML=pin?`<b>${PATH[pin-1].name}</b> connects to ${list(pin).map(go).join(', ')}.`
   :on.size?[...on].map(k=>`<b>${LAYERS[k][0]}:</b> ${LAYERS[k][2]}`).join(' ')
   :'Switch on a layer to see which topics belong together.'}

 function build(){
  $('layers-on').innerHTML=Object.entries(LAYERS).map(([k,l])=>`<button data-k="${k}" style="--c:${l[1]}"><i></i>${l[0]}</button>`).join('');
  $('stops').innerHTML=PATH.map((l,i)=>{const s=STOPS[i];
   return `<li id="stop-${l.no}" class="${i%2?'right':'left'} ${l.id?'open':'soon'}" style="--c:${LAYERS[s.layers[0]][1]};--d:${LAYERS[s.layers.at(-1)][1]}"><div class="dot" aria-hidden="true">${l.no}</div>
<div class="card"><h2>${l.id?`<a href="#${l.id}">${l.name}</a>`:l.name}</h2><p class="tags"></p><p>${l.about}</p><p class="like">${pinIcon}<span>${s.like}</span></p><button data-n="${l.no}" aria-pressed="false">Show connections</button></div>
<svg class="art" viewBox="0 0 150 130" aria-hidden="true">${s.art}</svg></li>`}).join('');
  $('layers-on').onclick=e=>{const b=e.target.closest('button');if(!b)return;pin=0;const k=b.dataset.k;on.has(k)?on.delete(k):on.add(k);mark()};
  $('stops').onclick=e=>{const b=e.target.closest('button');if(!b)return;pin=pin==b.dataset.n?0:+b.dataset.n;on.clear();peek=0;mark()};
  // pointing at a card with a mouse draws its lines
  $('stops').onpointerover=e=>{if(e.pointerType!='mouse'||pin)return;const c=e.target.closest('.card,.dot'),n=c?+c.closest('li').id.slice(5):0;clearTimeout(wait);wait=setTimeout(()=>{if(n!=peek&&!pin){peek=n;mark()}},n?180:80)};
  $('stops').onpointerleave=()=>{clearTimeout(wait);if(peek){peek=0;mark()}};
  $('map-say').onclick=e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();see(a.dataset.stop,'smooth')};
  addEventListener('scroll',ride,{passive:true});
  new ResizeObserver(()=>draw()).observe($('town'));document.fonts?.ready.then(draw)}

 const see=(n,how)=>spot(n).scrollIntoView({block:'center',behavior:calm.matches?'instant':how});
 // Refresh what the learner has done. "last" is the lesson they came from.
 function update(last){
  const done=BUILT.filter(l=>lessons[l.id].done()),next=BUILT.find(l=>!done.includes(l));
  $('go-on').innerHTML=next?`<a class="go" href="#${next.id}">${done.length?'Continue with':'Start with'} lesson ${next.no}: ${next.name}</a><span>${done.length} of ${BUILT.length} open lessons done</span>`:`<span>You have finished all ${BUILT.length} open lessons. More are coming.</span>`;
  PATH.forEach(l=>{const li=spot(l.no),ok=done.includes(l),at=l.id&&l.id==last;li.classList.toggle('done',ok);
   li.querySelector('.tags').innerHTML=[at&&'You are here',ok&&'Done',!l.id&&'Coming soon'].filter(Boolean).map(x=>`<em>${x}</em>`).join(' ')});
  draw()}
 return{build,update,see}})();

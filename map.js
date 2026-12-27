// Home page: the course as a map. One line runs through all 20 topics of PATH, in order.
// STOPS adds what only the map needs: layers, linked lesson numbers, a map comparison and a line emblem (drawn around 0,0 within -66..66).
const L='#eadfce',C='#c98b66',R='#f34345',BG='#11171b';
const LAYERS={
 a:[tr('Addresses'),'#e5a866',tr('How machines find each other.')],
 d:[tr('Devices'),'#f34345',tr('The boxes that pass data along or watch over it.')],
 c:[tr('Conversation'),'#eadfce',tr('How a message is packed, sent and answered.')],
 p:[tr('Protection'),'#7fb5ab',tr('What keeps data and networks safe.')]};
const ln=(d,c=L,w=2,k='')=>`<path class="${k}" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ci=(x,y,r,c=L,w=2,k='',f='none')=>`<circle class="${k}" cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
const di=(x,y,r,c=L,f='none',k='')=>`<path class="${k}" d="M${x} ${y-r}L${x+r} ${y} ${x} ${y+r} ${x-r} ${y}z" fill="${f}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
const sq=(x,y,w,c=L,f='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="${f}" stroke="${c}" stroke-width="2"/>`;
const STOPS=[
['c',[2,3,10,13,15],tr('Like the layers of a map: each one has its own job.'),ln('M0-62V62',C,1)+[22,36,50,58,50,36,22].map((w,i)=>ln(`M${-w} ${-48+i*16}H${w}`,i==3?R:L,i==3?3:2)).join('')+`<g class="drop">${di(0,-48,6,R,R)}</g>`],
['c',[1,4,13,14],tr('Like map tiles: one big picture, sent in small squares.'),[0,1,2].map(r=>[0,1,2].map(c=>`<g class="seq" style="--i:${r*3+c}">${sq(-46+c*33,-46+r*33,26,r==1&&c==2?R:L)}${r==1&&c==2?sq(-38+c*33,-38+r*33,10,R,R):ln(`M${-46+c*33} ${-38+r*33}h26`,C,1)}</g>`).join('')).join('')],
['a',[1,4,5,7,8,9,11],tr('Like coordinates: they say exactly where something is.'),ci(0,0,44,C,1)+ci(0,0,24,L)+ln('M0-64V-24M0 24V64M-64 0H-24M24 0H64',L)+ci(0,0,24,R,1.5,'ping')+ci(0,0,7,R,0,'',R)],
['d',[2,3,7,8,12],tr('Like route finding, one junction at a time.'),ln('M0-14V-46M14 0H46M0 14V46M-14 0H-46',C)+ln('M14 0H46',R,3,'flow')+di(0,0,16,L)+[[0,-54],[0,54],[-54,0]].map(p=>di(p[0],p[1],8,C)).join('')+di(54,0,8,R,R)],
['a',[3,9,14],tr('Like geocoding: a name becomes a location.'),ln('M0-42L-34 0M-34 0L-50 40M-34 0L-18 40M34 0L18 40',C,1.5)+ln('M0-42L34 0 50 40',R,2.5,'flow')+di(0,-48,11,L)+di(-34,0,8,C)+di(34,0,8,L)+[-50,-18,18].map(x=>ci(x,46,5,C)).join('')+ci(50,46,6,R,0,'',R)],
['c',[7,13,14,17],tr('Like the room number inside a building.'),ln('M-60 34H60M-52-32H52',C,1.5)+[-44,-20,4,28].map((x,i)=>`<path d="M${x} 34V-10a8 10 0 0 1 16 0V34" fill="${i==2?R:'none'}" stroke="${i==2?R:L}" stroke-width="2"/>`).join('')+ln('M0-64V-44M-6-50L0-44 6-50',R)+di(0,54,5,C)],
['a',[3,4,6],tr('Like one shared entrance for many homes.'),ln('M-50-40L0 0M-50 0H0M-50 40L0 0',C,1.5,'flow')+ln('M0 0H52',R,3,'flow')+[-40,0,40].map(y=>ci(-54,y,7,L,2,'',BG)).join('')+di(0,0,20,L,BG)+di(0,0,9,R)+ci(56,0,7,R,0,'',R)],
['a',[3,4,9],tr('Like dividing a big parcel into smaller plots.'),sq(-50,-50,100,L)+ln('M0-50V50M0 0H50M25 0V50M25 25H50',L,1.5)+`<path class="beat" d="M4 4h17v42H4z" fill="${R}"/>`+ln('M-50-14H0M-50 18H0',C,1)],
['a',[3,5,8],tr('Like a town office that gives out house numbers.'),ci(0,0,46,C,1)+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return ci(46*Math.sin(a),-46*Math.cos(a),7,L,1.5,'',i%3==1?L:BG)}).join('')+`<g class="hand">${ln('M0-14V-34',R,2.5)}${ci(0,-46,7,R,0,'',R)}</g>`+di(0,0,14,L)],
['a',[1,11,12],tr('Like a parcel ID: it stays the same when the address changes.'),sq(-32,-32,64,L)+[-20,-7,7,20].map(k=>ln(`M${k}-32V-48M${k} 32V48M-32 ${k}H-48M32 ${k}H48`,C,1.5)).join('')+di(0,0,20,C)+di(0,0,10,R,R,'beat')],
['a',[3,10],tr('Like asking on the street: who lives at number 10?'),[18,34,50].map((r,i)=>ci(0,0,r,i%2?C:L,1.5,'ping p'+i)).join('')+ci(0,0,5,L,0,'',L)+[[-38,-38],[-46,26],[8,-56]].map(p=>di(p[0],p[1],6,C,BG)).join('')+ln('M36 36L6 6',R,2,'flow')+di(40,40,9,R,R)],
['d',[4,10],tr('Like a local postal worker who knows every door.'),ln('M-56 0H56',L)+[-40,0,40].map(x=>ln(`M${x} 0V-34M${x} 0V34`,C,1.5)+di(x,-42,8,C)+(x==40?'':di(x,42,8,C))).join('')+ln('M-40-34V0H40V34',R,3,'flow')+di(40,42,8,R,R)],
['c',[1,2,6,14,15],tr('Like registered mail: every letter is confirmed.'),ln('M-44-56V56M44-56V56',L)+[[-44,44,-36],[44,-44,0],[-44,44,36]].map((a,i)=>`<g class="seq" style="--i:${i*3}">${ln(`M${a[0]} ${a[2]-8}L${a[1]} ${a[2]+8}`,i==1?R:C,2)}${di(a[1],a[2]+8,6,i==1?R:C,i==1?R:C)}</g>`).join('')],
['c',[2,5,6,13],tr('Like live GPS positions: if one is lost, the next is already coming.'),[-36,-12,12,36].map((y,i)=>ln(`M-56 ${y}H${[30,52,18,44][i]}`,i==1?R:C,i==1?3:1.5,'flow')+ln(`M${[24,46,12,38][i]} ${y-7}l8 7-8 7`,i==1?R:L)).join('')],
['c',[1,13,16,19,20],tr('Like asking a map service for a map and getting it back.'),ln('M-40-50H-56V50H-40M40-50H56V50H40',L)+ln('M-34-18H30',C,2,'flow')+ln('M22-27L32-18 22-9',C)+ln('M34 18H-30',R,3,'flow')+ln('M-22 9L-32 18-22 27',R)],
['cp',[15,18,19],tr('Like a sealed envelope, handed over after an ID check.'),ln('M-22-12V-30a22 22 0 0 1 44 0V-12',L)+di(0,16,42,L,BG)+di(0,16,30,C,'none')+ci(0,10,6,R,0,'beat',R)+ln('M0 14V32',R,3)],
['dp',[6,18],tr('Like a border crossing with clear rules.'),ln('M-6-56V-14M6-56V-14M-6 14V56M6 14V56',L)+[-46,-32,-18,18,32,46].map(y=>ln(`M-6 ${y}H6`,C,1)).join('')+ln('M-58 0H50',R,3,'flow')+ln('M42-8L52 0 42 8',R)+[-34,34].map(y=>ln(`M-56 ${y}H-18M-24 ${y-6}l10 12M-14 ${y-6}l-10 12`,C,1.5)).join('')],
['p',[16,17],tr('Like a private tunnel under a public road.'),[56,42,29,17].map((r,i)=>di(0,0,r,i%2?C:L,'none')).join('')+ln('M-56 0H-17M56 0H17M0-56V-17M0 56V17',C,1)+ci(0,0,7,R,0,'beat',R)+ci(0,0,64,R,1,'spin2')],
['dp',[15,16,20],tr('Like sending someone else to the archive for you.'),ln('M-54 0H-22',C,2,'flow')+ln('M22 0H54',R,2.5,'flow')+ci(-58,0,6,C,2,'',BG)+ci(58,0,6,R,0,'',R)+ci(0,0,22,L)+`<path d="M0-22a22 22 0 0 1 0 44z" fill="${R}"/>`+ln('M0-56V-22M0 22V56',L,1)],
['d',[15,19],tr('Like traffic control: cars are sent to the free lanes.'),[-44,0,44].map((x,i)=>ln(`M0-30L${x} 26`,C,1.5)+`<g class="seq" style="--i:${i*3}">${ln(`M0-30L${x} 26`,R,2.5)}${ci(x,38,10,L,2,'',BG)}${ci(x,38,4,R,0,'',R)}</g>`).join('')+di(0,-40,13,L,BG)+ln('M0-66V-54',L)]
].map(s=>({layers:[...s[0]],links:s[1],like:s[2],art:s[3]}));

// Living background: contour lines of a slowly changing terrain, with dust along the route. It scrolls with the page.
const sky=(()=>{
 let g,W,H,k,tiles,sparks,then=0,off=0;
 const touch=matchMedia('(pointer:coarse)').matches; // while a finger scrolls, a background that follows the page would lag behind it
 const height=(x,y,t)=>Math.sin(x*.0034+Math.sin(y*.0026+t)*1.7)+Math.sin(y*.0044-t*.7+Math.sin(x*.0029)*1.9)+.5*Math.sin((x+y)*.0058+t*.5);
 function tile(h,seed){
  const c=document.createElement('canvas'),w=1000,q=c.getContext('2d');c.width=w;c.height=h;
  const rnd=()=>(seed=seed*16807%2147483647)/2147483647,bell=()=>(rnd()+rnd()+rnd()+rnd()-2)/2;
  for(let i=0;i<9;i++){const x=500+bell()*640,y=rnd()*h,r=90+rnd()*150,red=rnd()<.55;
   for(const o of[-h,0,h]){const s=q.createRadialGradient(x,y+o,0,x,y+o,r*1.5);s.addColorStop(0,red?'rgba(190,48,42,.13)':'rgba(190,120,80,.10)');s.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=s;q.fillRect(0,0,w,h)}
   for(let j=0;j<420;j++){q.fillStyle=`rgba(${red?'235,82,66':'214,150,108'},${.12+rnd()*.5})`;const z=rnd()<.06?2.4:1.1;q.fillRect(x+bell()*r*2.6,((y+bell()*r*2.6)%h+h)%h,z,z)}}
  q.lineWidth=1;for(let i=0;i<14;i++){const x=rnd()*w,y=60+rnd()*(h-220),a=rnd()*6.3,l=30+rnd()*110;q.strokeStyle=`rgba(234,223,206,${.05+rnd()*.12})`;q.beginPath();q.moveTo(x,y);q.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l*.8);q.stroke()}
  // fade out at both sides, so the picture has no edge
  const m=q.createLinearGradient(0,0,w,0);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(.28,'#000');m.addColorStop(.72,'#000');m.addColorStop(1,'rgba(0,0,0,0)');q.globalCompositeOperation='destination-in';q.fillStyle=m;q.fillRect(0,0,w,h);
  return c}
 function size(){const c=$('sky');W=innerWidth;H=innerHeight;k=Math.min(1.5,devicePixelRatio||1);c.width=W*k;c.height=H*k;g=c.getContext('2d');
  tiles=tiles||[tile(1100,11),tile(1430,77)];sparks=sparks||Array.from({length:46},(_,i)=>({x:Math.random()-.5,y:Math.random(),v:.012+Math.random()*.03,r:.7+Math.random()*1.3,p:i}))}
 function paint(now){
  const t=calm.matches?0:now*.00005,y0=scrollY*(touch?.12:1),cx=W/2,step=W<700?14:17;
  g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);
  tiles.forEach((c,i)=>{const h=c.height,s=Math.max(1,W/1000),o=-((y0*(i?.85:.6))%(h*s));for(let y=o;y<H;y+=h*s)g.drawImage(c,cx-500*s,y,1000*s,h*s)});
  // contour lines: every fourth one is stronger, as on a topographic map
  const nx=Math.ceil(W/step)+1,ny=Math.ceil(H/step)+2,sy=y0*.8,top=Math.floor(sy/step)*step,v=new Float32Array(nx*ny);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)v[j*nx+i]=height(i*step,top+j*step,t)*3.2;
  const thin=new Path2D,bold=new Path2D;
  for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=v[j*nx+i],b=v[j*nx+i+1],c=v[(j+1)*nx+i+1],d=v[(j+1)*nx+i],lo=Math.min(a,b,c,d),hi=Math.max(a,b,c,d);
   for(let l=Math.ceil(lo);l<=hi;l++){const x=i*step,y=top-sy+j*step,p=[];
    if(a<l!=b<l)p.push(x+(l-a)/(b-a)*step,y);if(b<l!=c<l)p.push(x+step,y+(l-b)/(c-b)*step);if(d<l!=c<l)p.push(x+(l-d)/(c-d)*step,y+step);if(a<l!=d<l)p.push(x,y+(l-a)/(d-a)*step);
    const u=l%4?thin:bold;for(let m=0;m+3<p.length;m+=4){u.moveTo(p[m],p[m+1]);u.lineTo(p[m+2],p[m+3])}}}
  g.lineWidth=1;g.strokeStyle='rgba(201,139,102,.19)';g.stroke(thin);g.strokeStyle='rgba(226,110,84,.36)';g.stroke(bold);
  if(!calm.matches)for(const s of sparks){const y=((s.y-now*.00001*s.v*60-y0*.0007)%1+1)%1;g.globalAlpha=(.25+.55*Math.abs(Math.sin(now*.0008+s.p)))*Math.min(1,y*5,(1-y)*5);g.fillStyle=s.p%3?'#e88a62':'#f34345';g.beginPath();g.arc(cx+s.x*Math.min(W,760)+Math.sin(now*.0003+s.p)*14,y*H,s.r,0,7);g.fill()}
  g.globalAlpha=1}
 const loop=now=>{off=0;if($('home').hidden||document.hidden)return;if(now-then>32){then=now;paint(now)}if(!calm.matches)off=requestAnimationFrame(loop)};
 const wake=()=>{if(g&&!off)off=requestAnimationFrame(loop)};
 return{start(){size();addEventListener('resize',()=>{size();paint(performance.now())});document.addEventListener('visibilitychange',wake);if(calm.matches)addEventListener('scroll',wake,{passive:true})},wake}})();

const atlas=(()=>{
 const on=new Set();let pin=0,peek=0,pts=[],end=0,fin=0,wait=0;
 const spot=n=>$('stop-'+n),list=n=>STOPS[n-1].links,W=()=>$('town').clientWidth;

 // Line between two stops: out to one shared line beside the emblems, along it, and in
 const link=(a,b)=>{const p=pts[a-1],q=pts[b-1],x=p.x+p.r+(W()<900?7:26),v=q.y>p.y?1:-1,e=6;
  return `M${p.x} ${p.y}H${x-e}L${x} ${p.y+v*e}V${q.y-v*e}L${x-e} ${q.y}H${q.x}`};

 function draw(){
  const w=W(),box=$('town').getBoundingClientRect(),H=box.height;if(!w)return;
  pts=PATH.map(l=>{const r=spot(l.no).querySelector('.dot').getBoundingClientRect();return{x:r.left-box.left+r.width/2,y:r.top-box.top+r.height/2,r:r.width*.39}});
  const x=pts[0].x,b=PATH.findIndex(l=>!l.id);fin=H-70;end=b<0?fin:(pts[b-1].y+pts[b].y)/2;
  const tick=[];for(let i=0;i<19;i++){const y=(pts[i].y+pts[i+1].y)/2;if(i!=b-1)tick.push(di(x,y,4,C,BG))}
  $('land').setAttribute('viewBox',`0 0 ${w} ${H}`);
  $('land').innerHTML=`${b<0?'':`<path d="M${x} ${end}V${fin-30}" stroke="${C}" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round"/>`}
<path d="M${x-4} 0V${end}M${x+4} 0V${end}" stroke="${C}" stroke-width="1" opacity=".7"/><path d="M${x} 0V${end}" stroke="${R}" stroke-width="2"/><path class="pulse" d="M${x} 0V${end}" stroke="#ffd9c4" stroke-width="3" stroke-linecap="round"/>${tick.join('')}<g id="ties"></g>`
   +pts.map((p,i)=>{const e=spot(i+1).querySelector('.card').getBoundingClientRect(),right=e.left-box.left>p.x,to=right?e.left-box.left-12:e.right-box.left+12;return`<g class="lead-${i+1}">${ln(`M${p.x+(right?p.r:-p.r)} ${p.y}H${to}`,C,1)}${ci(to,p.y,3,R,0,'',R)}</g>`}).join('')
   +(b>=0?`<g transform="translate(${x} ${end}) scale(${w<641?.72:1})">${ln('M-46 0H46',R)}${di(0,0,13,R,BG)}${di(0,0,5,R,R)}<path d="M-66-5h14l-7 10zM52-5h14l-7 10z" fill="${R}"/></g>`:'')
   +`<g transform="translate(${x} ${fin})">${ci(0,0,30,R)}${ci(0,0,24,C,1)}${ci(0,0,18,R,1)}${ci(0,0,5,L,0,'',L)}</g><g id="rider"><circle class="glow" r="20" fill="url(#heat)"/><circle r="7" fill="${R}"/><circle r="2.500" fill="#fff"/></g>
<defs><radialGradient id="heat"><stop stop-color="${R}" stop-opacity=".7"/><stop offset="1" stop-color="${R}" stop-opacity="0"/></radialGradient></defs>`;
  ride();mark()}
 // The signal follows the reader down the line and waits where the line is not open yet
 const ride=()=>{if(!pts.length||$('home').hidden)return;const y=innerHeight*.55-$('town').getBoundingClientRect().top;$('rider').setAttribute('transform',`translate(${pts[0].x} ${Math.max(16,Math.min(y,end-30))})`)};

 // Layers and connections
 function mark(){
  const n=pin||peek,near=n?[n,...list(n)]:[];
  PATH.forEach(l=>{const s=STOPS[l.no-1],hide=pin?!near.includes(l.no):!peek&&on.size&&!s.layers.some(k=>on.has(k));
   spot(l.no).classList.toggle('dim',!!hide);const lead=document.querySelector('.lead-'+l.no);if(lead)lead.style.opacity=hide||n&&!near.includes(l.no)?0:1;spot(l.no).classList.toggle('tied',near.includes(l.no));
   const b=spot(l.no).querySelector('button');b.setAttribute('aria-pressed',pin==l.no);b.textContent=tr(pin==l.no?'Hide connections':'Show connections')});
  if($('ties'))$('ties').innerHTML=n?list(n).map(m=>`<path class="tie" d="${link(n,m)}" pathLength="1"/><path class="tie run" d="${link(n,m)}"/>`).join(''):'';
  document.querySelectorAll('#layers-on button').forEach(b=>b.setAttribute('aria-pressed',on.has(b.dataset.k)));
  const go=m=>`<a href="#stop-${m}" data-stop="${m}">${PATH[m-1].name}</a>`;
  $('map-say').innerHTML=pin?tr('{0} connects to {1}.',`<b>${PATH[pin-1].name}</b>`,list(pin).map(go).join(', '))
   :on.size?[...on].map(k=>`<b>${LAYERS[k][0]}:</b> ${LAYERS[k][2]}`).join(' ')
   :tr('Switch on a layer to see which topics belong together.')}

 function build(){
  $('layers-on').innerHTML=Object.entries(LAYERS).map(([k,l])=>`<button data-k="${k}" style="--c:${l[1]}"><i></i>${l[0]}</button>`).join('');
  $('stops').innerHTML=PATH.map((l,i)=>{const s=STOPS[i];
   return `<li id="stop-${l.no}" class="${i%2?'right':'left'} ${l.id?'open':'soon'}" style="--c:${LAYERS[s.layers[0]][1]}">
<${l.id?`a href="#${l.id}" tabindex="-1"`:'span'} class="dot" aria-hidden="true"><svg viewBox="-100 -100 200 200"><circle r="78" fill="${BG}"/><circle class="spin" r="90" fill="none" stroke="var(--c)" stroke-width="5" stroke-dasharray="1.500 12.637"/><circle class="ring" r="78"/>${s.art}<g class="ok"><circle cy="78" r="14" fill="${R}"/><path d="M-6 78l4 5 8-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></svg></${l.id?'a':'span'}>
<b class="num" aria-hidden="true">${String(l.no).padStart(2,'0')}</b>
<div class="card"><h2>${l.id?`<a href="#${l.id}">${l.name}</a>`:l.name}</h2><p class="tags"></p>${FULL[l.key]?`<p class="full" lang="en">${FULL[l.key]}</p>`:''}<p class="about">${l.about}</p><p class="like">${s.like}</p><button data-n="${l.no}" aria-pressed="false">${tr('Show connections')}</button></div></li>`}).join('');
  // emblems only move while they are on screen
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('live',e.isIntersecting)));document.querySelectorAll('#stops li').forEach(l=>io.observe(l));sky.start();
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
  $('go-on').innerHTML=next?`<a class="go" href="#${next.id}">${tr(done.length?'Continue with lesson {0}: {1}':'Start with lesson {0}: {1}',next.no,next.name)}</a><span>${tr('{0} of {1} lessons done',done.length,BUILT.length)}</span>`:`<span>${tr('You have finished all {0} lessons. Well done!',BUILT.length)}</span>`+(lessons.final.done()?'':`<a class="go" href="#final">${tr('Take the final challenge')}</a>`);
  $('finish-tags').innerHTML=[last=='final'&&'You are here',lessons.final.done()&&'Done'].filter(Boolean).map(x=>`<em>${tr(x)}</em>`).join(' ');
  PATH.forEach(l=>{const li=spot(l.no),ok=done.includes(l),at=l.id&&l.id==last;li.classList.toggle('done',ok);
   li.querySelector('.tags').innerHTML=[at&&'You are here',ok&&'Done',!l.id&&'Coming soon'].filter(Boolean).map(x=>`<em>${tr(x)}</em>`).join(' ')});
  draw();sky.wake()}
 return{build,update,see}})();

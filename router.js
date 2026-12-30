{ // Lesson 8: routers. Every road goes through a router; the list under the map is the one the packet is reading. Drawn from one number, t = 0..6.
const TO='203.0.113.10',NETW='203.0.113.x';
const CAP=trs([['At home','The website is not in your home','Your laptop sees that 203.0.113.10 does not start with 192.168.1. So it hands the packet to the exit door: your home router.'],
['Router 1','Your home router','The address is not at home, so the line “everything else” fits. That road leads to your internet provider.'],
['Router 2','Your provider’s router','It knows many networks. The line 203.0.113.x fits, and it points to the north router.'],
['Router 3','The north router','It reads the same address again and checks its own list. The next stop is the website’s router.'],
['Router 4','The website’s router','This time the signpost says “right here”. The network 203.0.113.x is connected to this router.'],
['Arrived','Delivered to the website','Four routers, four small decisions. The address on the packet was the same at every stop, and nobody needed to know the whole route.'],
['Road closed','The north router is down','The routers notice, and the provider’s list is updated. Now 203.0.113.x goes south, and the packet still arrives.']]);
const DUR=[0,1400,1500,1700,1700,1400,5200];
// signpost at each stop: title, lines [where to, next stop, does it fit]
const SG=trs([['Your laptop',[['192.168.1.x','Send it directly'],['Everything else','Home router',1]]],
['Signpost at your home router',[['192.168.1.x','Right here, at home'],['Everything else','Your provider',1]]],
['Signpost at your provider',[['198.51.100.x','Homes in your area'],[NETW,'North router',1],['Everything else','Other providers']]],
['Signpost at the north router',[['198.51.100.x','Your provider'],[NETW,'The website’s router',1],['Everything else','Other providers']]],
['Signpost at the website’s router',[[NETW,'Right here',1],['Everything else','North router']]],
['Signpost at the website’s router',[[NETW,'Right here',1],['Everything else','North router']]],
['Your provider’s new signpost',[['198.51.100.x','Homes in your area'],[NETW,'South router',1],['Everything else','Other providers']]]]);
let st={step:0,n:0,pick:0,ans:[null,null,null]},G,t=0,raf=0,shown=-1;
const save=()=>{try{localStorage.setItem('net-course-router',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-router')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,6),n:r(o.n,5),pick:r(o.pick,3),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2;

function draw(){
 const e=$('router-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,H=sm?232:mid?270:300,k=sm?.44:mid?.62:.76,rk=sm?.8:mid?1:1.15,my=H/2+(sm?4:6),dy=sm?66:mid?74:84,f=sm?13:16;
 const X=u=>u*W,N={l:[X(sm?.115:.1),my],a:[X(.3),my],b:[X(.49),my],n:[X(.655),my-dy],s:[X(.655),my+dy],c:[X(sm?.8:.8),my],w:[X(sm?.925:.93),my]};
 const T=(p,dx,dy,s,a='middle',z=f)=>`<text x="${p[0]+dx}" y="${p[1]+dy}" font-size="${z}" text-anchor="${a}">${s}</text>`;
 // road points, used both for drawing and for moving the packet
 const north=[N.b,[X(.55),my],[X(.61),my-dy],N.n],nc=[N.n,[X(.7),my-dy],[X(.755),my],N.c],south=[N.b,[X(.55),my],[X(.61),my+dy],N.s],sc=[N.s,[X(.7),my+dy],[X(.755),my],N.c];
 const pl=p=>'M'+p.map(q=>q.join(' ')).join('L'),r=21*rk+(sm?13:17);
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${flat(0,0,X(.3),H,'#d6eee2',12)}${flat(X(.8),0,W-X(.8),H,'#d9e7fd',12)}${T([sm?6:12,0],0,sm?18:26,tr('Your home'),'start',sm?13:17)}${sm?T([W-5,0],0,18,tr('Website'),'end',13):T([W-10,0],0,26,tr('Website’s network'),'end',mid?13:15)}
 <g fill="none" stroke="${INK}" stroke-width="${sm?4:6}" stroke-linejoin="round"><path d="${pl([N.l,N.a,N.b])}M${N.c}L${N.w}"/><g id="router-n"><path d="${pl(north)}${pl(nc)}"/></g><path d="${pl(south)}${pl(sc)}"/></g>
 ${flat(N.l[0]-70*k,my-48*k,140*k,94*k,'#d6eee2',0)}${laptop(N.l[0]-78*k,my-50*k,k)}${flat(N.w[0]-50*k,my-48*k,100*k,94*k,'#d9e7fd',0)}${server(N.w[0]-55*k,my-50*k,k)}
 ${['a','b','n','s','c'].map(q=>`<g class="rt" data-q="${q}"><circle cx="${N[q][0]}" cy="${N[q][1]}" r="${21*rk+5}" fill="none"/>${router(...N[q],rk)}</g>`).join('')}
 ${T(N.a,0,r+(sm?2:4),sm?tr('Home'):tr('Home router'))}${T(N.b,0,r+(sm?2:4),sm?tr('Provider'):tr('Provider'))}${T(N.n,0,r+(sm?2:4),tr('North'))}${T(N.s,0,r+(sm?2:4),tr('South'))}${sm?'':T(N.c,0,r+4,mid?tr('Router 4'):tr('Its router'))}
 <path id="router-x" d="M${N.n[0]-24*rk} ${N.n[1]-24*rk}l${48*rk} ${48*rk}m0-${48*rk}l-${48*rk} ${48*rk}" stroke="var(--l7)" stroke-width="${sm?6:9}" stroke-linecap="round"/>
 <g id="router-pk">${flat(-16,-11,32,22,'var(--sun)',4,`stroke="${INK}" stroke-width="3"`)}<path d="M-15-9L0 3 15-9" fill="none" stroke="${INK}" stroke-width="3"/></g>`;
 const up=p=>[p[0],p[1]-(21*rk+(sm?13:17))],end=[N.w[0],my-50*k-(sm?12:17)],start=[N.l[0],my-50*k-(sm?12:17)];
 G={W,ps:sm?.8:1.05,leg:[null,[start,N.l,N.a,up(N.a)],[up(N.a),N.a,N.b,up(N.b)],[up(N.b),...north,up(N.n)],[up(N.n),...nc,up(N.c)],[up(N.c),N.c,N.w,end]],start,end,round:[start,N.l,N.a,...south,...sc.slice(1),N.w,end],rt:[...e.querySelectorAll('.rt')]};
 t=st.step;render();
}
const sign=i=>{if(i==shown)return;shown=i;const g=SG[i];$('router-sign').innerHTML=`<h3>${g[0]}<span>${tr('Packet to {0}',TO)}</span></h3><div class="hd"><span>${tr('Packets to')}</span><span>${tr('Next stop')}</span></div>${g[1].map(l=>`<div class="${l[2]?'hit':''}"><b>${l[0]}</b><b>${l[1]}</b></div>`).join('')}`};
function render(){
 const s=Math.max(1,Math.ceil(t)),u=t===0?0:t-s+1;let p,at=t;
 if(t==0)p=G.start;else if(s<6)p=along(G.leg[s],ez(u));else p=along(G.round,ez(cl((u-.18)/.82)));
 $('router-pk').setAttribute('transform',`translate(${p[0]} ${p[1]}) scale(${G.ps})`);
 sign(s==6&&u>0?6:u>=.97?s:t==0?0:s-1);
 const down=t>5;$('router-x').style.display=down?'':'none';$('router-n').setAttribute('opacity',down?.18:1);
 const cur=['','a','b','n','c','',''][t==Math.round(t)?t:0];
 G.rt.forEach(g=>{g.firstChild.style.fill=g.dataset.q==cur?'var(--sun)':'none';g.style.opacity=down&&g.dataset.q=='n'?.35:1});
}
function go(s){s=Math.max(0,Math.min(6,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('router-',6,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const town=flat(-34,-6,20,32,INK,3)+flat(-11,-26,22,52,INK,3)+flat(14,-14,20,40,INK,3)+[-18,-6,6].map(y=>flat(-6,y,12,6,'#fff',2)).join('')+flat(-28,2,8,6,'#fff',2)+flat(20,-6,8,6,'#fff',2),
 post=`${flat(-4,-32,8,64,INK,3)}<path d="M-26-26H20l10 9-10 9H-26zM26-2H-20l-10 9 10 9H26z" fill="${INK}"/><path d="M-18-17H14M18 7H-14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
 hop=`<circle cx="-24" cy="12" r="9" fill="${INK}"/><circle cx="24" cy="12" r="9" fill="${INK}"/><path d="M-22-2C-12-28 10-28 19-9" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M24-16L21-2 8-8z" fill="${INK}"/>`;
$('router-cast').innerHTML=trs([['var(--l4)',see('-38 -30 76 60',town),'Network¦word','A town','A group of devices that belong together.','Your home, or an office'],['var(--bg)',see('-24 -24 48 48',router(0,0,1)),'Router','The junction','Connects networks and sends each packet towards the right one.','The box in your home'],['var(--sun)',see('-34 -34 68 68',post),'Routing table','The signpost','The router’s list: which addresses go which way.',tr('{0} goes north',NETW)],['var(--l3)',see('-36 -28 72 56',hop),'Hop','One step of the trip','The move from one router to the next.','Often 10 to 20 for a website']]).map(x=>`<div style="--c:${x[0]}">${x[1]}<h3>${x[2]}</h3><b>${x[3]}</b><p>${x[4]}</p><p class="by"><b>${tr('Example:')}</b> ${x[5]}</p></div>`).join('');

// ---------- two networks, one router ----------
const DUO=trs([['Laptop to phone','Both addresses start with 192.168.1, so they are in the same network. The packet goes straight to the phone. The router is not needed.'],['Laptop to the TV upstairs','192.168.2.12 starts differently, so it is in another network. The laptop hands the packet to the router, and the router passes it on to the second floor.']]);
let two=0,D,raf2=0;
function drawDuo(){
 const e=$('router-pair'),W=drawWidth(e);if(!W||D&&D.W===W)return;
 const sm=W<560,H=sm?276:330,k=sm?.5:.78,z=W*(sm?.4:.385),bx=z-(sm?14:44),my=H/2+(sm?8:10),y1=sm?74:96,y2=sm?196:238,dx=sm?52:z*.36,f=sm?13:16,tw=sm?98:122,th=sm?21:25;
 const T=(x,y,s,a='middle',q=f)=>`<text x="${x}" y="${y}" font-size="${q}" text-anchor="${a}">${s}</text>`,R=x=>W-x;
 const dev=(fn,w,x,y,ip,bg,c)=>`${flat(x-w*k*.45,y-48*k,w*k*.9,94*k,bg,0)}${fn(x-w*k/2,y-50*k,k)}${flat(x-tw/2,y+50*k+(sm?5:7),tw,th,c,13)}${T(x,y+50*k+(sm?20:25),ip,'middle',sm?13:15)}`;
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${flat(0,0,z,H,'#d6eee2',14)}${flat(R(z),0,z,H,'#fbe6b4',14)}${T(sm?8:16,sm?19:28,tr('First floor'),'start',sm?14:18)}${T(R(z)+(sm?8:16),sm?19:28,tr('Second floor'),'start',sm?14:18)}${sm?'':T(z-14,28,'192.168.1.x','end')+T(W-14,28,'192.168.2.x','end')}
 <path d="M${dx} ${y1}H${bx}V${y2}H${dx}M${bx} ${my}H${R(bx)}M${R(dx)} ${y1}H${R(bx)}V${y2}H${R(dx)}" fill="none" stroke="${INK}" stroke-width="${sm?4:6}" stroke-linejoin="round"/>
 ${dev(laptop,156,dx,y1,'192.168.1.10','#d6eee2','var(--l4)')}${dev(phone,56,dx,y2,'192.168.1.11','#d6eee2','var(--l4)')}${dev(laptop,156,R(dx),y1,'192.168.2.10','#fbe6b4','var(--l6)')}${dev(tv,130,R(dx),y2,'192.168.2.12','#fbe6b4','var(--l6)')}
 ${router(W/2,my,sm?1.1:1.6)}${T(W/2,my+(sm?42:58),tr('Router'))}
 <g id="router-e">${flat(-16,-11,32,22,'var(--sun)',4,`stroke="${INK}" stroke-width="3"`)}<path d="M-15-9L0 3 15-9" fill="none" stroke="${INK}" stroke-width="3"/></g>`;
 const s=[dx+78*k+(sm?10:20),y1],off=sm?26:44;
 D={W,ps:sm?.75:1.1,path:[[s,[bx,y1],[bx,y2],[dx+28*k+(sm?14:26),y2]],[s,[bx,y1],[bx,my],[W/2,my],[R(bx),my],[R(bx),y2],[R(dx+65*k+(sm?12:24)),y2]]]};
 put(1);
}
const put=u=>{const p=along(D.path[two],ez(u));$('router-e').setAttribute('transform',`translate(${p[0]} ${p[1]}) scale(${D.ps})`)};
const duo=(i,move)=>{two=i;$('router-duo').innerHTML=DUO.map((d,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${d[0]}</button>`).join('');$('router-why').textContent=DUO[i][1];cancelAnimationFrame(raf2);if(!D)return;
 if(!move||calm.matches)return put(1);const t0=performance.now(),f=n=>{const u=cl((n-t0)/(i?2600:1700));put(u);if(u<1)raf2=requestAnimationFrame(f)};raf2=requestAnimationFrame(f)};
$('router-duo').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.i;duo(i,true);$('router-duo').children[i].focus({preventScroll:true})}};duo(0);
const ro2=new ResizeObserver(drawDuo);ro2.observe($('router-pair'));

// ---------- read a signpost ----------
const LN=trs([['198.51.100.x','Homes in your area'],[NETW,'North router'],['8.8.8.x','West router'],['Everything else','Other providers']]);
const DS=trs([[TO,1,'It starts with 203.0.113, so the second line fits. The packet goes to the north router.'],['8.8.8.8',2,'It starts with 8.8.8, so the third line fits. The packet goes to the west router.'],['198.51.100.7',0,'It starts with 198.51.100, so the first line fits. This is your own home’s public address, seen from the provider.'],['192.0.2.80',3,'None of the first three lines fit. So the packet takes the road for everything else. This line is called the <b>default route</b>.']]);
const pick=i=>{$('router-pick').innerHTML=DS.map((d,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${tr('To {0}',d[0])}</button>`).join('');
 $('router-lines').innerHTML=`<h3>${tr('Signpost at your provider')}</h3><div class="hd"><span>${tr('Packets to')}</span><span>${tr('Next stop')}</span></div>${LN.map((l,k)=>`<div class="${k==DS[i][1]?'hit':''}"><b>${l[0]}</b><b>${l[1]}</b></div>`).join('')}`;$('router-exp').innerHTML=DS[i][2]};
$('router-pick').onclick=e=>{const b=e.target.closest('button');if(b){st.pick=+b.dataset.i;save();pick(st.pick);$('router-pick').children[st.pick].focus({preventScroll:true})}};pick(st.pick);

// ---------- practice: be the router ----------
const RD=trs(['North road','East road','South road','West road']);
const JOB=trs([{q:'To 198.51.100.7',a:3,ok:'Correct. It starts with 198.51.100.'},{q:'To 203.0.113.99',a:0,ok:'Correct. Only the start has to fit, so the 99 at the end does not matter here.'},{q:'To 8.8.8.8',a:1,ok:'Correct. No line fits, so it takes the road for everything else.'},{q:'To 203.0.114.5',a:1,ok:'Correct. It looks similar, but 114 is not 113. So it is “everything else”.'},{q:'The north road is closed. Your list was updated. To 203.0.113.10',a:2,ok:'Correct. The list changed, and the packet simply takes another road.'}]);
function game(){const n=st.n,end=n==5;
 $('router-q').textContent=end?tr('Every packet is on its way'):JOB[n].q;
 $('router-opt').innerHTML=end?'':RD.map((r,i)=>`<button data-i="${i}">${r}</button>`).join('');
 $('router-list').innerHTML=`<h3>${tr('Your signpost (routing table)')}</h3><div class="hd"><span>${tr('Packets to')}</span><span>${tr('Road')}</span></div>${[['192.0.2.x',2],[NETW,n<4?0:2,n>3],['198.51.100.x',3],[tr('Everything else'),1]].map(l=>`<div class="${l[2]?'new':''}"><b>${l[0]}</b><b>${RD[l[1]]}</b></div>`).join('')}`;
 $('router-hint').textContent=n?JOB[n-1].ok:tr('Compare the first three numbers with each line.')}
$('router-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,n=st.n;
 if(i==JOB[n].a){st.n++;save();game();($('router-opt').children[0]||$('router-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('router-hint').textContent=n==4&&i==0?tr('That road is closed. Look at the new line in your list.'):n==3&&i==0?tr('Look closely at the third number.'):n==2||n==3?tr('Does the start really match that line? What do you do when nothing fits?'):tr('Compare the first three numbers with each line again.')}};
$('router-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'What does a router look at to choose the next stop?',o:[['Where the packet came from','The way forward depends on where the packet is going.'],['The destination address','Yes. It compares the address with its list.'],['What is inside the packet','The router does not need the payload to deliver it.']],a:1},
{q:'Does each router know the whole route to the website?',o:[['Yes, from start to finish','That would be a huge amount to know, and it changes all the time.'],['Only your home router does','Your home router knows least of all. It sends almost everything to your provider.'],['No, only the next stop','Yes. Each router makes one small decision.']],a:2},
{q:'An address does not fit any special line in the list. What happens?',o:[['The packet takes the road for everything else','Yes. That is the default route.'],['The packet goes back to your laptop','The router first tries the line for everything else.'],['The router asks DNS','DNS finds addresses for names. Here the address is already known.']],a:0}]);
makeQuiz($('router-quiz'),Q,st,save);
lessons.router={stop:pl.stop,done:()=>st.n==5&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();sign(st.step);game();
const ro=new ResizeObserver(draw);ro.observe($('router-scene'));
}

{ // Lesson 12: the switch. It learns which device is at which socket and then sends each frame to one socket only. Drawn from one number, t = 0..6.
// Devices are numbered like their sockets: laptop 1, TV 2, server 3, printer 4 (index 0..3).
const MAC=['0C:4E:1B:72:30:A7','94:1F:60:3A:B5:D8','3C:A9:62:17:D4:0E','74:2E:5D:A1:08:6B'],NAME=trs(['Laptop','TV','File server','Printer']);
const CAP=trs([['Just switched on','The list is still empty','Four devices are plugged in, one in each socket. But the switch does not know yet who they are.'],
['Look at the sender','“Aha, the laptop is at socket 1”','Your laptop sends an envelope to the printer. The switch reads who sent it and writes that down first.'],
['Unknown receiver','Where is the printer?','It is not in the list yet. So the switch sends a copy to every other socket. This is called <b>flooding</b>.'],
['Only one keeps it','The others ignore it','Every device reads the MAC address on the envelope. The TV and the server throw their copy away. The printer keeps it.'],
['The printer answers','Now the switch knows socket 4 too','The answer comes in at socket 4, so the printer goes on the list. The laptop is already there: straight to socket 1.'],
['From now on','Straight to the printer','The next envelope goes only to socket 4. The TV and the server do not notice anything.'],
['Everyone has spoken','Two conversations at once','The list is full. The laptop writes to the printer while the server writes to the TV, and nobody gets in the way.']]);
const DUR=[0,1900,2100,1200,2800,2600,2800];
let st={step:0,n:0,to:2,ans:[null,null,null]},G,t=0,raf=0,shown='';
const save=()=>{try{localStorage.setItem('net-course-switch',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-switch')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,6),n:r(o.n,5),to:r(o.to,2),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2,ROOM='#fbe6b4';

function draw(){
 const e=$('switch-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,k=sm?.46:mid?.64:.8,s=sm?42:mid?54:64,bh=sm?50:mid?60:68,th=sm?37:25,y1=sm?74:mid?62:70,top=y1+50*k+th+(sm?20:26),ym=top+bh/2,y2=top+bh+(sm?16:22)+50*k,H=y2+50*k+th+(sm?16:20),cx=W/2,f=sm?13:16;
 const X=[.17,.17,.83,.83].map(u=>u*W),Y=[y1,y2,y1,y2],S=[0,1,2,3].map(i=>cx+(i-1.5)*s),hw=[78,65,51,60].map(w=>w*k+(sm?5:9)),fn=[laptop,tv,server,printer],fw=[156,130,110,120];
 const T=(x,y,a,z=f,m='middle')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${m}">${a}</text>`,edge=i=>X[i]+(i<2?hw[i]:-hw[i]),q=sm?28:mid?36:42;
 const tag=(x,y,a)=>sm?flat(x-39,y,78,37,'var(--l2)',9)+T(x,y+16,a.slice(0,9),13)+T(x,y+31,a.slice(9),13):flat(x-76,y,152,25,'var(--l2)',12)+T(x,y+18,a,15);
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${flat(0,0,W,H,ROOM,14)}${T(cx,sm?21:30,tr('A small office'),sm?14:18)}
 ${S.map((x,i)=>`<path class="wire" d="M${edge(i)} ${Y[i]}H${x}V${ym}" fill="none" stroke="${INK}" stroke-width="${sm?4:6}" stroke-linejoin="round"/>`).join('')}
 ${flat(cx-2*s-(sm?6:10),top,4*s+(sm?12:20),bh,INK,sm?10:14)}${S.map((x,i)=>`<g class="sk">${flat(x-q/2,ym-q/2,q,q,'#fff',5)}${T(x,ym+(sm?5:7),i+1,sm?15:20)}</g>`).join('')}
 ${T(cx+2*s+(sm?12:20),ym+(sm?5:7),tr('Switch'),sm?14:18,'start')}
 ${X.map((x,i)=>`<g class="dv">${fn[i](x-fw[i]*k/2,Y[i]-50*k,k)}</g>${tag(x,Y[i]+50*k+(sm?4:6),MAC[i])}`).join('')}
 ${[0,1,2].map(()=>`<g class="fr3"><g class="en">${flat(-23,-16,46,32,'var(--l2)',5,`stroke="${INK}" stroke-width="3"`)}<path d="M-21-13L0 4 21-13" fill="none" stroke="${INK}" stroke-width="3"/></g><g class="lb"><rect y="${sm?-12:-14}" height="${sm?24:28}" rx="7" stroke="${INK}" stroke-width="2.500"/><text y="5" font-size="${sm?13:15}" text-anchor="middle"></text></g></g>`).join('')}`;
 const g=c=>[...e.querySelectorAll(c)],rest=i=>{const d=23*(sm?.72:mid?.9:1.1)+3;return i<2?Math.min(S[i],edge(i)+d):Math.max(S[i],edge(i)-d)},inn=i=>[[rest(i),Y[i]],[S[i],Y[i]],[S[i],ym]];
 G={W,sm,sc:sm?.72:mid?.9:1.1,fr:g('.fr3'),sk:g('.sk'),dv:g('.dv'),wire:g('.wire'),inn,way:(a,b,d=0)=>[...inn(a).slice(0,2),[S[a],ym+d],[S[b],ym+d],...inn(b).slice(0,2).reverse()],fan:b=>[[S[0],ym],[S[b],ym],...inn(b).slice(0,2).reverse()]};
 t=st.step;render()}
// one frame: position, small label and its colour
function put(i,p,s,c='#fff',o=1){const g=G.fr[i];g.style.display=p?'':'none';if(!p)return;g.setAttribute('transform',`translate(${p[0]} ${p[1]})`);g.style.opacity=o;
 const l=g.querySelector('.lb'),w=s?s.length*(G.sm?6.8:8)+(G.sm?14:20):0;g.querySelector('.en').setAttribute('transform',`scale(${G.sc})`);l.style.display=s?'':'none';if(!s)return;
 const x=Math.max(w/2+3,Math.min(G.W-w/2-3,p[0]))-p[0];l.setAttribute('transform',`translate(${x} ${-(G.sm?25:36)})`);l.firstChild.setAttribute('x',-w/2);l.firstChild.setAttribute('width',w);l.firstChild.style.fill=c;l.lastChild.textContent=s}
function render(){
 const s=Math.max(1,Math.ceil(t)),u=t==0?0:t-s+1,P=tr('To printer'),hot=[0,0,0,0],dull=[0,0,0,0];[0,1,2].forEach(i=>put(i,null));
 if(t>0){
  if(s==1){put(0,along(G.inn(0),ez(u)),P);hot[0]=u>.9}
  if(s==2){[1,2,3].forEach((d,i)=>put(i,along(G.fan(d),ez(cl((u-.2)/.8))),u<.2&&i?'':P));hot[1]=hot[2]=hot[3]=1}
  if(s==3)[1,2,3].forEach((d,i)=>{const no=i<2;put(i,along(G.fan(d),1),no?tr('Not for me'):tr('For me!'),no?OFF:'var(--sun)',no?1-.3*u:1);dull[d]=no?u:0})
  if(s==4){put(0,along(G.way(3,0),ez(u)),tr('To laptop'));hot[3]=u>.2;hot[0]=u>.5}
  if(s==5){put(0,along(G.way(0,3),ez(u)),P);hot[0]=u>.2;hot[3]=u>.5;dull[1]=dull[2]=1}
  if(s==6){put(0,along(G.way(0,3,G.sm?-6:-9),ez(u)),P);put(1,along(G.way(2,1,G.sm?6:9),ez(u)),tr('To TV'));hot[0]=hot[1]=hot[2]=hot[3]=1}}
 G.sk.forEach((k,i)=>k.firstChild.style.fill=hot[i]?'var(--sun)':'#fff');G.dv.forEach((d,i)=>d.style.opacity=1-.55*dull[i]);G.wire.forEach((w,i)=>w.style.opacity=s==5&&dull[i]?.3:1);
 const know=[t>=.97,t>5.02,t>5.02,t>=3.45],hit=t>=.97&&t<=1?0:t>=3.45&&t<=5?3:-1,key=know.join()+hit;if(key!=shown){shown=key;list(know,hit)}}
const list=(know,hit)=>$('switch-list').innerHTML=`<h3>${tr('The switch’s list (MAC address table)')}</h3><div class="hd"><span>${tr('Socket')}</span><span>${tr('MAC address')}</span></div>${MAC.map((m,i)=>`<div class="${i==hit?'hit':''}"><b>${i+1}</b><b>${know[i]?`${m} <em>${NAME[i]}</em>`:tr('Unknown')}</b></div>`).join('')}`;
function go(s){s=Math.max(0,Math.min(6,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('switch-',6,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const box=flat(-42,-18,84,36,INK,8)+[0,1,2,3].map(i=>`${flat(-34+i*18,-5,13,15,i==2?'var(--sun)':'#fff',2)}<circle cx="${-27.500+i*18}" cy="-11" r="2" fill="var(--l4)"/>`).join(''),
 plug=`${flat(-24,-24,48,48,INK,8)}<path d="M-14 14V-6h6v-8H8v8h6V14z" fill="#fff"/><path d="M-7 14V6M0 14V6M7 14V6" stroke="${INK}" stroke-width="3"/>`,
 mail=`${flat(-36,-25,72,50,INK,7)}<path d="M-27-13L0 7 27-13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
$('switch-cast').innerHTML=trs([['var(--l7)',see('-44 -34 88 68',box),'Switch','The postal worker','Takes envelopes in and brings each one to the right door.','The box under the desk'],['var(--bg)',see('-32 -32 64 64',plug),'Socket','A door','The hole for the cable. One device is plugged into each socket.','Socket 4: the printer'],['var(--sun)',see('-48 -44 96 88',book(0,0,1,'#fff')),'MAC address table','The postal worker’s list','Says which name is behind which door.',tr('Socket 1 is {0}',MAC[0])],['var(--l2)',see('-38 -28 76 56',mail),'Frame','The envelope','Carries two names: who sent it, and who should get it.','From laptop, to printer']]).map(c=>`<div style="--c:${c[0]}">${c[1]}<h3>${c[2]}</h3><b>${c[3]}</b><p>${c[4]}</p><p class="by"><b>${tr('Example:')}</b> ${c[5]}</p></div>`).join('');

// ---------- switch or hub ----------
const TG=[1,2,3];
const hub=i=>{$('switch-to').innerHTML=TG.map((d,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${trs(['','To the TV','To the file server','To the printer'])[d]}</button>`).join('');
 const row=(d,on,s)=>`<li class="${on?'':'no2'}">${see(d==1?'0 0 130 96':d==2?'0 0 110 96':'0 0 120 96',[,tv,server,printer][d](0,0,1))}<b>${NAME[d]}</b><span>${s}</span></li>`;
 $('switch-both').innerHTML=`<div style="--c:var(--l4)"><h3>${tr('With a switch')}</h3><p>${tr('One envelope, one door.')}</p><ul>${TG.map((d,k)=>row(d,k==i,k==i?tr('Gets the envelope'):tr('Hears nothing'))).join('')}</ul></div><div style="--c:var(--l1)"><h3>${tr('With an old hub')}</h3><p>${tr('The same envelope at every door.')}</p><ul>${TG.map((d,k)=>row(d,1,k==i?tr('Gets the envelope'):tr('Gets it too, must ignore it'))).join('')}</ul></div>`};
$('switch-to').onclick=e=>{const b=e.target.closest('button');if(b){st.to=+b.dataset.i;save();hub(st.to);$('switch-to').children[st.to].focus({preventScroll:true})}};hub(st.to);

// ---------- where it lives in the OSI model ----------
$('switch-osi').innerHTML=trs(['Application','Presentation','Session','Transport','Network','Data link','Physical']).map((n,i)=>{const l=7-i,w=l==2?`${see('-44 -20 88 40',box)}<b>${tr('Switch')}</b><span>${tr('reads MAC addresses')}</span>`:l==3?`${see('-24 -24 48 48',router(0,0,1))}<b>${tr('Router')}</b><span>${tr('reads IP addresses')}</span>`:'';return`<li class="${w?'is':''}" style="--c:var(--l${l})"><i>${l}</i><strong>${n}</strong><div>${w}</div></li>`}).join('');

// ---------- practice: be the switch ----------
const NEW='58:6B:D4:09:5E:C2',JOB=trs([{q:tr('An envelope from the laptop, to {0}. Where does it go?',MAC[3]),o:['Socket 2','Socket 4','Every other socket'],a:1,h:['Compare the address with your list again.','','You only do that when you do not know the receiver.'],ok:'Correct. The printer is at socket 4, and nobody else is disturbed.'},
{q:tr('An envelope comes in at socket 3. The sender is {0}. What do you write down?',MAC[2]),o:['Nothing, only the receiver matters',tr('Socket 1 is {0}',MAC[2]),tr('Socket 3 is {0}',MAC[2])],a:2,h:['You learn from the sender. That is how your list grows.','Look at where the envelope came in.',''],ok:'Correct. Whoever writes from socket 3 must be at socket 3.'},
{q:tr('From the laptop, to {0}. This name is not in your list. What now?',NEW),o:['Send a copy to every other socket','Throw the envelope away','Send it back to the laptop'],a:0,h:['','Then the message would be lost. Somebody could be waiting for it.','The laptop cannot help. It does not know your sockets.'],ok:'Correct. If the device is there, it answers, and then you know its socket.'},
{q:'The TV at socket 2 asks everybody: “Who has 192.168.1.10?” Where does this go?',o:['Only to socket 1','To every socket except 2','Also back to socket 2'],a:1,h:['You read MAC addresses, not IP addresses. And this one is for everybody.','','The TV asked the question. It does not need to hear it again.'],ok:'Correct. You know this from ARP: a broadcast goes to everyone.'},
{q:'Somebody moves the printer’s cable to socket 5. The printer sends an envelope. What do you do?',o:['Keep the old note: socket 4','Ask the router for help','Change the note: socket 5'],a:2,h:['Then everything for the printer would go to an empty socket.','You do not need it. You can see where the envelope came in.',''],ok:'Correct. The newest envelope is always right, so your list repairs itself.'}]);
function game(){const n=st.n,end=n==5,j=JOB[n];
 $('switch-q').textContent=end?tr('Every envelope found its door'):j.q;
 $('switch-opt').innerHTML=end?'':j.o.map((o,i)=>`<button data-i="${i}">${o}</button>`).join('');
 const L=[['1',MAC[0]],['2',MAC[1]],['3',n>1?MAC[2]:tr('Unknown'),n==2],['4',end?tr('Unknown'):MAC[3]],...(end?[['5',MAC[3],1]]:[])];
 $('switch-tab').innerHTML=`<h3>${tr('Your list')}</h3><div class="hd"><span>${tr('Socket')}</span><span>${tr('MAC address')}</span></div>${L.map(r=>`<div class="${r[2]?'new':''}"><b>${r[0]}</b><b>${r[1]}</b></div>`).join('')}`;
 $('switch-hint').textContent=n?JOB[n-1].ok:tr('Look for the address in your list.')}
$('switch-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,j=JOB[st.n];
 if(i==j.a){st.n++;save();game();($('switch-opt').children[0]||$('switch-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('switch-hint').textContent=j.h[i]}};
$('switch-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'What does a switch read to choose the right socket?',o:[['The MAC address on the envelope','Yes. It compares it with its list.'],['The name of the website','Only DNS works with names of websites.'],['The size of the packet','The size does not say where it should go.']],a:0},
{q:'How does the switch fill its list?',o:[['Somebody types it in','That is not needed. It works as soon as you plug it in.'],['It gets the list from the internet','The internet does not know your sockets.'],['It looks at who sends, and from which socket','Yes. Every envelope teaches it something.']],a:2},
{q:'What is the difference between a switch and a router?',o:[['A switch is just a faster router','They do different jobs.'],['A switch works inside one network, a router connects networks','Yes. That is why you usually need both.'],['A switch is for Wi-Fi, a router is for cables','Many router boxes have cable sockets too. What matters is the job: inside one network, or between networks.']],a:1}]);
makeQuiz($('switch-quiz'),Q,st,save);
lessons.switch={stop:pl.stop,done:()=>st.n==5&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();if(!shown)list([0,0,0,0],-1);
const ro=new ResizeObserver(draw);ro.observe($('switch-scene'));
}

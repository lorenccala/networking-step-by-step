{ // Lesson 3: IP addresses. Like packets, the scene is drawn from one number, t = 0..6.
const CAP=trs([['The problem','Who is it for?','Your laptop has a packet to send across the internet. Three servers could take it, and so far nothing tells them apart.'],
['The answer','Give each one an address','Now the header can say where to go. Your laptop has one too. It is green because it is private: it only works inside your home. The blue ones are public.'],
['On the way','Routers read the address','Your home router passes the packet to the internet, where more routers send it on to 203.0.113.10. The other servers never see it.'],
['Look closer','Four numbers with dots','This style is called <b>IPv4</b>. Each number can be anything from 0 to 255.'],
['Look closer','Underneath, 32 bits','Each number is really eight tiny on or off switches, called <b>bits</b>. Four times eight makes 32.'],
['The limit','IPv4 is too small','32 bits give about 4.3 billion addresses. That is not even one for each person on Earth.'],
['The solution','IPv6 has far more room','128 bits is four times as long, but every extra bit doubles the number of addresses. The total is enormous.']]);
const DUR=[0,900,2400,1300,1500,1500,1900],A4=[203,0,113,10],A6='2001:db8:4a2c:7:91ff:3e0b:52d8:10';
const B4=A4.map(n=>n.toString(2).padStart(8,'0')).join(''),B6=A6.split(':').map(h=>parseInt(h,16).toString(2).padStart(16,'0')).join('');
let st={step:0,bits:10,n:0,v:2,ans:[null,null,null]},G,t=0,raf=0;
const save=()=>{try{localStorage.setItem('net-course-ip',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-ip')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,6),bits:r(o.bits,255),n:r(o.n,10),v:2,ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])&&(i!=1||o.v==2)?o.ans[i]:null)}}catch{}
const lerp=(a,b,u)=>a+(b-a)*u,cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2,ph=s=>ez(cl(t-s+1)); // ph(s): 0 to 1 while step s arrives

function draw(){
 const e=$('ip-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,H=sm?394:W<760?400:460,k=sm?.55:W<760?.66:.82,T=(x,y,s,c=INK,f=sm?13:16)=>`<text x="${x}" y="${y}" font-size="${f}" text-anchor="middle" fill="${c}">${s}</text>`;
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const y=H/2,L=sm?[W*.25,76]:[W*.115,y],R=sm?[W*.74,76]:[W*.335,y],C=sm?[W/2,228]:[W*.555,y],S=[0,1,2].map(i=>sm?[W*(.17+.33*i),322]:[W*.86,H*(.17+.31*i)]);
 const line=(p,q)=>`<path d="M${p}L${q}" stroke="${INK}" stroke-width="${sm?4:6}"/>`,names=['203.0.113.25','203.0.113.11','203.0.113.10'];
 const bend=q=>sm?`M${C}L${q[0]} ${lerp(C[1],q[1],.6)}V${q[1]}`:`M${C}L${lerp(C[0],q[0],.55)} ${q[1]}H${q[0]}`;
 const tag=(x,y,s,c)=>`<g class="tag">${flat(x-(sm?47:58),y,sm?94:116,sm?22:26,c,13)}${T(x,y+(sm?16:19),s,INK,sm?14:16)}</g>`,ty=50*k+(sm?6:8);
 // big address: four blocks, eight bits under each, same cell size for the IPv6 rows
 const gap=sm?9:16,bw=Math.min((W-3*gap-8)/4,150),x0=(W-4*bw-3*gap)/2,bh=sm?52:74,c=bw/8,bx=i=>x0+(i>>3)*(bw+gap)+(i%8)*c;
 const cell=(b,i,y,col)=>`<rect class="bit" x="${bx(i)}" y="${y}" width="${c-2}" height="${c-2}" rx="${sm?1.5:3}" fill="${b=='1'?col:OFF}"/>`;
 const yb=bh+14,y6=sm?208:W<760?218:252,bar=(y,w,n,l)=>`<g>${T(x0,y-8,l).replace('middle','start')}<rect class="bar" data-w="${w}" x="${x0}" y="${y}" height="${sm?30:38}" rx="6" fill="${n}"/></g>`,full=W-2*x0;
 e.innerHTML=`<g id="ip-net">${sm?`<rect x="4" y="6" width="${W-8}" height="180" rx="14"`:`<path d="M6 ${y-(W<760?88:104)}L${(R[0]+66)/2} ${y-(W<760?168:205)}L${R[0]+62} ${y-(W<760?88:104)}V${y+(W<760?132:150)}H6z" stroke-linejoin="round"`} fill="#fff" stroke="${INK}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>${sm?'':T((R[0]+66)/2,y-(W<760?112:136),tr('Your home'))}
  ${line(L,R)}${line(R,C)}<g fill="none" stroke="${INK}" stroke-width="${sm?4:6}" stroke-linejoin="round">${S.map(s=>`<path d="${bend(s)}"/>`).join('')}</g>
  ${flat(R[0]-30*k-8,R[1]-26*k,60*k+16,50*k,'#fff',0)}${homeRouter(R[0],R[1],sm?.75:k)}${T(R[0],R[1]-(sm?34:50*k+9),W<760&&!sm?tr('Router'):tr('Home router'))}${cloud(...C,sm?.85:1.25)}${T(C[0]-(sm?66:0),C[1]+(sm?0:58),tr('Internet'))}
  ${flat(L[0]-70*k,L[1]-48*k,140*k,96*k,'#fff',0)}${laptop(L[0]-78*k,L[1]-50*k,k)}${T(L[0],L[1]-50*k-(sm?7:9),tr('Your laptop'))}
  ${S.map((s,i)=>flat(s[0]-50*k,s[1]-50*k,100*k,96*k,'var(--bg)',0)+server(s[0]-55*k,s[1]-50*k,k)+tag(s[0],s[1]+ty,names[i],'var(--l3)')).join('')}${tag(L[0],L[1]+ty,'192.168.1.10','var(--l4)')}${tag(R[0],R[1]+ty,'198.51.100.7','var(--l3)')}
  <g id="ip-pk">${flat(-62,-21,124,42,'#fff',7,`stroke="${INK}" stroke-width="3"`)}<path d="M-62 5V-14q0-7 7-7H55q7 0 7 7V5z" fill="var(--sun)" stroke="${INK}" stroke-width="3"/><path d="M-50 13h60" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><text id="ip-to" y="-2" font-size="15" text-anchor="middle"></text></g></g>
 <g id="ip-v4">${A4.map((n,i)=>flat(x0+i*(bw+gap),0,bw-2,bh,'var(--l6)',sm?9:14)+T(x0+i*(bw+gap)+(bw-2)/2,bh/2+(sm?9:14),n,INK,sm?27:42)+(i<3?`<circle cx="${x0+(i+1)*(bw+gap)-gap/2}" cy="${bh-5}" r="${sm?2.5:4}" fill="${INK}"/>`:'')).join('')}<g id="ip-b4">${[...B4].map((b,i)=>cell(b,i,yb,'var(--l6)')).join('')}${T(W/2,yb+c+(sm?18:22),tr('IPv4: 32 bits'))}</g></g>
 <g id="ip-bars">${bar(y6+10,full*4.3/8.2,'var(--l6)',tr('IPv4 addresses: about 4.3 billion'))}${bar(y6+(sm?84:102),full,'var(--l2)',tr('People on Earth: more than 8 billion'))}</g>
 <g id="ip-v6">${T(W/2,y6,A6,INK,sm?18:W<760?26:32)}${[...B6].map((b,i)=>cell(b,i%32,y6+16+(i>>5)*(c+2),'var(--l3)')).join('')}${T(W/2,y6+16+4*(c+2)+(sm?20:24),tr('IPv6: 128 bits'))}</g>`;
 const q=S[2];
 G={W,H,pts:sm?[[L[0],162],[R[0],R[1]],C,[Math.min(q[0],W-66),q[1]-50*k-26]]:[[Math.max(68,L[0]),L[1]+ty+62],R,C,[q[0]-55*k-72,q[1]]],
  y4:[(H-bh)/2,(H-bh-c-40)/2,sm?20:26],b4:$('ip-b4').querySelectorAll('.bit'),b6:$('ip-v6').querySelectorAll('.bit'),tags:e.querySelectorAll('.tag'),bars:e.querySelectorAll('.bar')};
 t=st.step;render();
}
const op=(id,v)=>{const s=$(id).style;s.opacity=v;s.display=v?'':'none'};
function render(){
 op('ip-net',lerp(1,0,ph(3)));op('ip-v4',ph(3));op('ip-b4',t>3?1:0);op('ip-bars',Math.min(ph(5),cl(1-(t-5)*2.5)));op('ip-v6',cl((t-5)*3-.6));
 G.tags.forEach((g,i)=>{g.style.opacity=cl(t*5-i);if(i==2){const on=t>=1.95;g.firstChild.style.fill=on?INK:'var(--l3)';g.lastChild.style.fill=on?'#fff':INK}});
 $('ip-to').textContent=t>.7?tr('To 203.0.113.10'):tr('To ?');
 const u=ph(2)*3,i=Math.min(2,u|0),a=G.pts[i],b=G.pts[i+1];$('ip-pk').setAttribute('transform',`translate(${lerp(a[0],b[0],u-i)} ${lerp(a[1],b[1],u-i)})`);
 $('ip-v4').setAttribute('transform',`translate(0 ${lerp(lerp(G.y4[0],G.y4[1],ph(4)),G.y4[2],ph(5))})`);
 G.b4.forEach((r,i)=>r.style.opacity=cl((t-3)*42-i));G.b6.forEach((r,i)=>r.style.opacity=cl((t-5.3)*230-i));
 G.bars.forEach(r=>r.setAttribute('width',r.dataset.w*ph(5)));
}
function go(s){s=Math.max(0,Math.min(6,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+u:s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('ip-',6,()=>st.step,s=>CAP[s],go);

// ---------- eight switches ----------
const V=[128,64,32,16,8,4,2,1];
$('ip-sw').innerHTML=V.map(v=>`<button data-v="${v}" aria-label="${tr('Switch worth {0}',v)}"><i></i>${v}<small></small></button>`).join('');
const bits=()=>{document.querySelectorAll('#ip-sw button').forEach(b=>{const on=!!(st.bits&b.dataset.v);b.className=on?'on':'';b.setAttribute('aria-pressed',on);b.lastChild.textContent=on?tr('on, 1'):tr('off, 0')});
 const on=V.filter(v=>st.bits&v);$('ip-sum').innerHTML=`${on.length>1?on.join(' + ')+' = ':on.length?tr('Only one switch is on: '):tr('Nothing is on: ')}<b>${st.bits}</b>`;$('ip-addr').innerHTML=`203.0.113.<mark>${st.bits}</mark>`};
const set=v=>{st.bits=v;save();bits()};
$('ip-sw').onclick=e=>{const b=e.target.closest('button');if(b)set(st.bits^b.dataset.v)};$('ip-off').onclick=()=>set(0);$('ip-on').onclick=()=>set(255);

// ---------- private and public ----------
const pic=(f,w)=>`<svg viewBox="0 0 ${w} 96" aria-hidden="true">${f(0,0,1)}</svg>`,hr=`<svg viewBox="-40 -30 80 60" aria-hidden="true">${homeRouter(0,0,1)}</svg>`;
const li=(p,n,a,c,same)=>`<li class="${c?'pubrow':'prirow'} ${same?'same':''}">${p}<span>${n}</span><b class="tag2 ${c?'pub':''}">${a}</b></li>`;
const house=(n,a,tvs)=>`<div class="home"><h3>${n}</h3><ul>${li(pic(laptop,156),tr('Laptop'),'192.168.1.10',0,1)}${li(pic(phone,56),tr('Phone'),'192.168.1.11')}${tvs?li(pic(tv,130),'TV','192.168.1.12'):li(pic(laptop,156),tr('Second laptop'),'192.168.1.12')}${li(hr,tr('Router, facing the internet'),a,1)}</ul></div>`;
$('ip-homes').innerHTML=`${house(tr('Your home'),'198.51.100.7',1)}<div class="home net"><h3>${tr('The internet sees')}</h3><ul>${li(hr,tr('Your home'),'198.51.100.7',1)}${li(hr,tr('Next door'),'198.51.100.8',1)}${li(pic(server,110),tr('A web server'),'203.0.113.10',1)}</ul></div>${house(tr('Next door'),'198.51.100.8',0)}`;
const VC=trs(['Your router hands these out. They only work inside your home, so a server on the internet cannot send anything straight to 192.168.1.10.','Your internet provider hands these out, and no two are the same. To a website, every device in your home appears to come from 198.51.100.7.','Both homes have a 192.168.1.10, and that is fine. Each one only counts inside its own home, like room 10 in two different hotels.']);
const view=v=>{$('ip-homes').dataset.v=v;$('ip-vcap').textContent=VC[v];document.querySelectorAll('#ip-view button').forEach((b,i)=>b.setAttribute('aria-pressed',i==v))};
$('ip-view').onclick=e=>{const b=e.target.closest('button');if(b)view(+b.dataset.v)};view(0);

// ---------- practice: sort the addresses, then private or public ----------
const IT=trs([['192.168.1.10',0,'Four numbers from 0 to 255, with dots: IPv4.','Count the numbers and look at what separates them.'],
['2001:db8::8a2e',1,'Colons, and letters from a to f: IPv6.','Dots or colons? That is the quickest clue.'],
['300.12.4.9',2,'300 is too high. Eight switches can only reach 255.','It has four numbers with dots, but check how big each one is.'],
['8.8.8.8',0,'Short, but complete: four numbers from 0 to 255.','It looks odd, but check the IPv4 rules one by one.'],
['192.168.1',2,'Only three numbers. A full IPv4 address has four.','Count the numbers.'],
['fe80::1',1,'The double colon stands for a row of zeros, so this is a full IPv6 address.','Remember what a double colon stands for.'],
['192.168.1.10',0,'Addresses that start with 192.168 are private.','Look at how it starts: 192.168.'],
['203.0.113.10',1,'It is not in a private range, so the whole internet can use it.','Does it start with 10, 172.16 to 172.31, or 192.168?'],
['10.0.0.5',0,'Everything that starts with 10 is private. Many offices use these.','Look at the first number.'],
['198.51.100.7',1,'This is the address your home shows to the internet.','Does it start with 10, 172.16 to 172.31, or 192.168?']]);
const RD=trs([{from:0,to:6,b:['IPv4','IPv6','Not an address'],c:['var(--l6)','var(--l3)','var(--l7)'],q:'Round 1: IPv4, IPv6, or not a real address at all?'},{from:6,to:10,b:['Private','Public'],c:['var(--l4)','var(--l3)'],q:'Round 2: private or public?'}]);
function game(){const n=st.n,end=n==10,r=RD[n<6?0:1];
 $('ip-round').textContent=end?tr('Both rounds done.'):r.q;$('ip-card').textContent=end?tr('All sorted'):IT[n][0];
 $('ip-pick').innerHTML=end?'':r.b.map((b,i)=>`<button data-b="${i}">${b}</button>`).join('');
 $('ip-bins').innerHTML=r.b.map((b,i)=>`<div style="--c:${r.c[i]}"><h3>${b}</h3>${IT.slice(r.from,n).filter(x=>x[1]==i).map(x=>`<span>${x[0]}</span>`).join('')}</div>`).join('');
 $('ip-hint').textContent=n?tr('Correct. {0}',IT[n-1][2]):tr('Start with what separates the parts: dots or colons?')}
$('ip-pick').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(+b.dataset.b===IT[st.n][1]){const i=b.dataset.b;st.n++;save();game();($('ip-pick').children[i]||$('ip-pick').children[0]||$('ip-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('ip-hint').textContent=tr('Not quite. {0}',IT[st.n][3])}};
$('ip-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'What is an IP address for?',o:[['Choosing which app gets the data','That is the port number, from a later lesson.'],['Telling the network where to deliver a packet','Yes. Routers read it to move the packet closer to its destination.'],['Keeping the data secret','An address does not hide anything. Encryption does that.']],a:1},
{q:'Your laptop and your neighbour’s are both 192.168.1.10. Is that a problem?',o:[['Yes, their packets will get mixed up','They never meet. Each address is only used inside its own home.'],['Yes, one of them must switch to IPv6','There is no need. Millions of homes use the same private addresses.'],['No, private addresses only count inside each home','Yes. Only the public address has to be unique.']],a:2},
{q:'Why was IPv6 created?',o:[['To make addresses easier to read','They are actually longer and harder to read.'],['To make every connection faster','Speed was not the main reason.'],['To provide many more addresses','Yes. IPv4’s 4.3 billion are not enough for today’s internet.']],a:2}]);
makeQuiz($('ip-quiz'),Q,st,save);
lessons.ip={stop:pl.stop,done:()=>st.n==10&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();bits();game();
const ro=new ResizeObserver(draw);ro.observe($('ip-scene'));
}

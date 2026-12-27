{ // Lesson 11: ARP. The laptop knows the printer's IP address and asks everybody at home for the MAC address. Drawn from one number, t = 0..6.
const M={laptop:'0C:4E:1B:72:30:A7',phone:'58:6B:D4:09:5E:C2',tv:'94:1F:60:3A:B5:D8',print:'74:2E:5D:A1:08:6B',home:'E0:7A:2C:81:46:F1'},IP='192.168.1.13';
const CAP=[['You press Print','One address is missing','Your laptop knows the printer’s IP address, 192.168.1.13. But the envelope needs a MAC address, and it does not know that one yet.'],
['First: look in the notebook','Nothing about 192.168.1.13','Your laptop keeps a small list of addresses it already knows. The router is on it, the printer is not.'],
['Ask everyone','“Who has 192.168.1.13?”','So it asks the whole network. This is the ARP request. The router box passes the question on to every device.'],
['Everyone checks','Two stay quiet, one knows','Each device compares the question with its own IP address. The phone and the TV ignore it. The printer sees its own address.'],
['One answer','“That’s me. Here is my MAC address”','The printer answers. This is the ARP reply. It goes only to your laptop, because the others do not need it.'],
['Write it down','Now it is in the notebook','Your laptop saves the pair: this IP address belongs to this MAC address. Next time it does not have to ask.'],
['Send','The page is on its way','Now the envelope has the right MAC address on it, and it goes straight to the printer. All of this took less than a blink.']];
const DUR=[0,900,3000,1400,2200,900,2600];
let st={step:0,n:0,pick:0,ans:[null,null,null]},G,t=0,raf=0,shown=-1;
const save=()=>{try{localStorage.setItem('net-course-arp',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-arp')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,6),n:r(o.n,5),pick:r(o.pick,3),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2,HOME='#d6eee2';
// printer, 120x95
const printer=(x,y,k)=>icon(x,y,k,flat(28,2,64,34,INK,6)+flat(36,9,48,27,'#fff',2)+flat(4,30,112,44,INK,10)+`<circle cx="98" cy="43" r="5" fill="var(--l4)"/>`+flat(24,58,72,8,'#fff',4)+flat(28,66,64,27,INK,5));

function draw(){
 const e=$('arp-scene'),W=Math.round(e.clientWidth);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,k=sm?.44:mid?.62:.76,row=sm?100:mid?112:128,H=row*3+(sm?26:30),f=sm?13:16,pw=sm?100:122,ph=sm?21:25,rk=sm?.85:mid?1.15:1.4;
 const Y=[0,1,2].map(i=>(sm?52:62)+i*row),lx=W*(sm?.165:.14),hx=W*(sm?.43:.41),tx=W*(sm?.555:.51),dx=W-(sm?52:mid?84:104),ym=Y[1],dev=[[phone,56],[tv,130],[printer,120]];
 const T=(x,y,s,a='middle',z=f)=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}">${s}</text>`,pill=(x,y,s)=>flat(x-pw/2,y,pw,ph,'var(--l4)',12)+T(x,y+ph/2+5,s,'middle',sm?13:15);
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);e.style.height=H+'px';
 e.innerHTML=`${flat(0,0,W,H,HOME,14)}${T(sm?10:18,sm?22:30,'Your home','start',sm?14:18)}
 <path d="M${lx} ${ym}H${tx}M${dx-26*k} ${Y[0]}H${tx}V${Y[2]}H${dx-54*k}M${tx} ${ym}H${dx-62*k}" fill="none" stroke="${INK}" stroke-width="${sm?4:6}" stroke-linejoin="round"/>
 ${flat(lx-70*k,ym-48*k,140*k,94*k,HOME,0)}${laptop(lx-78*k,ym-50*k,k)}${pill(lx,ym+50*k+6,'192.168.1.10')}
 ${homeRouter(hx,ym-14*rk,rk)}${T(hx,ym+(sm?31:40),'Router')}
 ${dev.map((d,i)=>`<g class="dv"><rect class="hl" x="${dx-pw/2-(sm?0:8)}" y="${Y[i]-50*k-(sm?4:8)}" width="${pw+(sm?0:16)}" height="${100*k+ph+(sm?12:22)}" rx="12" fill="var(--sun)"/><g class="pt">${d[0](dx-d[1]*k/2,Y[i]-50*k,k)}</g>${pill(dx,Y[i]+50*k+6,'192.168.1.1'+(i+1))}</g>`).join('')}
 ${flat(dx-20*k,Y[2]+17*k,40*k,20*k,'#fff',2,'id="arp-page"')}
 ${[0,1,2].map(()=>`<g class="ck"><rect y="${sm?-13:-16}" height="${sm?26:32}" rx="8" stroke="${INK}" stroke-width="3"/><text y="5" font-size="${sm?13:mid?14:16}" text-anchor="middle"></text></g>`).join('')}
 <g id="arp-env">${flat(-25,-18,50,36,'var(--l2)',5,`stroke="${INK}" stroke-width="3"`)}<path d="M-23-15L0 4 23-15" fill="none" stroke="${INK}" stroke-width="3"/></g>`;
 const q=s=>[...e.querySelectorAll(s)],cx=sm?dx-79:(tx+dx-65*k)/2,top=[lx,ym-50*k-(sm?42:24)];
 G={W,sm,mid,top,hub:[hx,ym],out:Y.map(y=>[[tx,ym],[tx,y],[cx,y]]),back:[[cx,Y[2]],[tx,Y[2]],[tx,ym],[hx,ym],[lx,ym],top],send:[top,[lx,ym],[tx,ym],[tx,Y[2]],[dx,Y[2]]],w:sm?88:mid?176:204,mw:sm?132:mid?150:172,sc:sm?.7:1,ck:q('.ck'),hl:q('.hl'),pt:q('.dv'),k,Y};
 t=st.step;render()}
function card(i,p,s,w,c,o=1){const g=G.ck[i];g.style.display=p&&o>0?'':'none';if(!p)return;const x=Math.max(w/2+3,Math.min(G.W-w/2-3,p[0]));
 g.setAttribute('transform',`translate(${x} ${p[1]})`);g.style.opacity=o;const r=g.firstChild;r.setAttribute('x',-w/2);r.setAttribute('width',w);r.style.fill=c;g.lastChild.textContent=s}
function render(){
 const s=Math.max(1,Math.ceil(t)),u=t==0?0:t-s+1,ask=G.sm?'Who has .13?':'Who has '+IP+'?';
 [0,1,2].forEach(i=>card(i,null));let env=null,me=0,page=0,quiet=0;
 if(s==2&&t>1){if(u<.34)card(0,along([G.top,[G.top[0],G.hub[1]],G.out[0][0]],ez(u/.34)),ask,G.w,'#fff');else[0,1,2].forEach(i=>card(i,along(G.out[i],ez((u-.34)/.66)),ask,G.w,'#fff'))}
 if(s==3){quiet=me=cl(u*2);[0,1,2].forEach(i=>card(i,G.out[i].at(-1),u<.35?ask:i==2?'That’s me!':'Not me',u<.35?G.w:G.sm?88:110,u<.35?'#fff':i==2?'var(--sun)':OFF))}
 if(s==4){me=1;quiet=1-cl(u*3);card(0,along(G.back,ez(cl((u-.1)/.9))),M.print,G.mw,'var(--l2)')}
 if(s==5){card(0,G.top,M.print,G.mw,'var(--l2)',1-ez(u))}
 if(s==6){env=along(G.send,ez(cl(u/.8)));page=cl((u-.82)/.18)}
 G.hl.forEach((h,i)=>h.style.opacity=i==2?me:0);G.pt.forEach((g,i)=>g.style.opacity=i<2?1-.5*quiet:1);
 const v=$('arp-env');v.style.display=env&&u<.82?'':'none';if(env)v.setAttribute('transform',`translate(${env[0]} ${env[1]}) scale(${G.sc})`);
 $('arp-page').setAttribute('transform',`translate(0 ${page*22*G.k})`);$('arp-page').style.opacity=page;
 const k=t>=5?2:t>=1?1:0;if(k!=shown){shown=k;note(k)}}
const line=(a,b,c='')=>`<div class="${c}"><b>${a}</b><b>${b}</b></div>`;
const note=k=>$('arp-note').innerHTML='<h3>Your laptop’s notebook (ARP cache)</h3><div class="hd"><span>IP address</span><span>MAC address</span></div>'+line('192.168.1.1',M.home)+line(IP,k==2?M.print:k?'Not found':'?',k?'hit':'');
function go(s){s=Math.max(0,Math.min(6,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('arp-',6,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const say=(c,s,tail)=>`<path d="M-26-30H26a8 8 0 0 1 8 8V8a8 8 0 0 1-8 8H${tail<0?-6:22}L${tail*18} 32V16H-26a8 8 0 0 1-8-8V-22a8 8 0 0 1 8-8z" fill="${INK}"/>${s}`,
 qm=say(0,`<path d="M-9-14q1-9 9-9 9 0 9 8 0 5-8 9v3" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1" cy="8" r="3.500" fill="#fff"/>`,-1),
 ok=say(0,`<path d="M-14-7L-4 3 15-17" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,1),
 horn=`<path d="M-34-9H-18L10-28V28L-18 9H-34z" fill="${INK}"/><path d="M19-12q8 12 0 24M28-21q14 21 0 42" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
$('arp-cast').innerHTML=[['var(--bg)',see('-38 -34 76 70',qm),'ARP request','Your question','“Who has this IP address? Please tell me your MAC address.”','Who has 192.168.1.13?'],['var(--l1)',see('-38 -34 76 68',horn),'Broadcast','Calling down the street','A message for every device in the network, not just for one.','The ARP request'],['var(--l2)',see('-38 -34 76 70',ok),'ARP reply','One neighbour answers','Only the device with that address replies, and only to you.',M.print],['var(--sun)',see('-48 -44 96 88',book(0,0,1,'#fff')),'ARP cache','Your notebook','A short list of answers, so you do not ask the same thing again.','192.168.1.1 is '+M.home]].map(c=>`<div style="--c:${c[0]}">${c[1]}<h3>${c[2]}</h3><b>${c[3]}</b><p>${c[4]}</p><p class="by"><b>Example:</b> ${c[5]}</p></div>`).join('');

// ---------- the notebook ----------
const PK=[['Print again',IP,'No question needed. The answer from last time is still in the notebook, so the envelope leaves at once.',[[ '192.168.1.1',M.home],[IP,M.print,1]]],
['Print tomorrow',IP,'Notes are only kept for a short time, often a few minutes. By tomorrow this one is gone, so your laptop asks again.',[['192.168.1.1',M.home],[IP,'Not found',1]]],
['Buy a new printer',IP,'The new printer may get the same IP address, but it has its own MAC address. Your laptop asks again and writes down the new one.',[['192.168.1.1',M.home],[IP,'74:2E:5D:C4:77:19',1]]],
['Open a website','203.0.113.10','The website is not in your home, so asking “who has 203.0.113.10?” would not help. Your laptop looks up the router instead, because that is the next stop.',[['192.168.1.1',M.home,1],[IP,M.print]]]];
const pick=i=>{$('arp-pick').innerHTML=PK.map((d,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${d[0]}</button>`).join('');const d=PK[i];
 $('arp-book').innerHTML=`<h3>Notebook (ARP cache)<span>Packet to ${d[1]}</span></h3><div class="hd"><span>IP address</span><span>MAC address</span></div>`+d[3].map(l=>line(l[0],l[1],l[2]?'hit':'')).join('');$('arp-exp').textContent=d[2]};
$('arp-pick').onclick=e=>{const b=e.target.closest('button');if(b){st.pick=+b.dataset.i;save();pick(st.pick);$('arp-pick').children[st.pick].focus({preventScroll:true})}};pick(st.pick);

// ---------- practice ----------
const TV=['You are the TV',[['192.168.1.12',M.tv]]],LAP=['Your laptop’s notebook',[['192.168.1.1',M.home],['192.168.1.11',M.phone]]];
const JOB=[{w:TV,q:'You are the TV. You hear: “Who has 192.168.1.11?” What do you do?',o:['Answer with my MAC address','Stay quiet','Pass the question to the internet'],a:1,h:['Compare the number with your own IP address.','','ARP questions never leave the local network.'],ok:'Correct. That is not your address, so you ignore the question.'},
{w:TV,q:'You are still the TV. Now you hear: “Who has 192.168.1.12?”',o:['Stay quiet','Answer everyone in the network','Answer only the one who asked'],a:2,h:['Look at your own IP address again.','The others did not ask. They do not need the answer.',''],ok:'Correct. You send your MAC address to the device that asked.'},
{w:LAP,q:'Now you are the laptop. You want to send something to the phone, 192.168.1.11. What first?',o:['Use the MAC address from the notebook','Ask everyone who has 192.168.1.11','Ask DNS'],a:0,h:['','You could, but look in your notebook first.','DNS finds IP addresses for names. You already have the IP address.'],ok:'Correct. The phone is already in the notebook, so there is no need to ask.'},
{w:LAP,q:'You want to open a website, 203.0.113.10. Whose MAC address goes on the envelope?',o:['The website’s','The phone’s','The home router’s'],a:2,h:['The website is far away. ARP only works inside your own network.','The phone cannot bring your packet to the internet.',''],ok:'Correct. The next stop is the router, and it is already in your notebook.'},
{w:LAP,q:'You ask “Who has 192.168.1.40?” and nobody answers. What does that tell you?',o:['The internet is down','That device is switched off or not here','You need a new MAC address'],a:1,h:['The question stays at home. The internet has nothing to do with it.','','Your own MAC address is fine. It is the other side that is silent.'],ok:'Correct. Without an answer, your laptop cannot send the envelope.'}];
function game(){const n=st.n,end=n==5,j=JOB[Math.min(n,4)];
 $('arp-q').textContent=end?'Everybody found everybody':j.q;
 $('arp-opt').innerHTML=end?'':j.o.map((o,i)=>`<button data-i="${i}">${o}</button>`).join('');
 $('arp-list').innerHTML=`<h3>${j.w[0]}</h3><div class="hd"><span>IP address</span><span>MAC address</span></div>`+j.w[1].map(l=>line(...l)).join('');
 $('arp-hint').textContent=n?JOB[n-1].ok:'Look at the card with your own address.'}
$('arp-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,j=JOB[st.n];
 if(i==j.a){st.n++;save();game();($('arp-opt').children[0]||$('arp-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('arp-hint').textContent=j.h[i]}};
$('arp-again').onclick=()=>{st.n=0;save();game()};

const Q=[{q:'What does ARP find out?',o:[['The IP address for a website name','That is DNS. It also answers a question, but a different one.'],['The MAC address for an IP address','Yes. It works inside your local network.'],['The fastest way through the internet','Routers choose the way.']],a:1},
{q:'Who hears an ARP request?',o:[['Every device in the local network','Yes. It is a broadcast. But only one device answers.'],['Only the device you are looking for','You do not know its MAC address yet, so you cannot write to it alone.'],['Every device on the internet','The question stays in your own network.']],a:0},
{q:'Why does your laptop keep an ARP cache?',o:[['To save websites for later','That is another cache, in your browser.'],['To hide its own MAC address','The cache holds the addresses of other devices.'],['So it does not have to ask before every packet','Yes. One answer is enough for a while.']],a:2}];
makeQuiz($('arp-quiz'),Q,st,save);
lessons.arp={stop:pl.stop,done:()=>st.n==5&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();note(st.step>=5?2:st.step?1:0);
const ro=new ResizeObserver(draw);ro.observe($('arp-scene'));
}

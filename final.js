{ // The final challenge: the journey in order, five faults and five attacks. Not a lesson, so it is not in PATH; the map ends here.
const WAY=trs([['Your laptop joins the Wi-Fi and gets an address', 'You have just opened your laptop. What does it need before it can talk to anybody?'], ['You press Enter, and your laptop asks which address belongs to example.com', 'Your laptop has its own address now, but it knows only the name of the website.'], ['Your laptop hands the first packet for the website to your home router', 'The address of the website is known now. Where does the packet go first, still inside your home?'], ['Your home router swaps the address, and other routers pass the packet on', 'The packet is at your home router. How does it get to the other side of the internet?'], ['At the website, a firewall checks if the packet may come in', 'The packet has crossed the internet. Who stands at the gate of the website?'], ['Both sides greet each other and agree on a secret key', 'The packet was allowed in. What do both sides do before they exchange anything secret?'], ['Your browser asks for the page', 'The connection is open and locked. Now somebody has to say what they want.'], ['A load balancer chooses a server, and the page comes back', 'The question has arrived at the website. Who decides which server answers it?']]);
const ORDER=[4,1,6,3,0,7,2,5]; // how the steps are mixed
const FAULTS=trs([{q:'The Wi-Fi is connected, but nothing opens',c:[['Laptop','Address 169.254.10.5'],['Phone','Same problem since this morning'],['Router','Is switched on']],o:['DNS','DHCP','TLS','Load balancer'],a:1,id:'dhcp',h:'Look at the address. Does it look like the ones that your router gives out?',w:'Nobody gave the laptop an address, so it made one up. Addresses that start with 169.254 are a typical sign that no DHCP server answers.'},
{q:'No website opens by its name',c:[['example.com','Not found'],['203.0.113.10','Opens'],['Other names','Not found']],o:['Switch','NAT','Firewall','DNS'],a:3,id:'dns',h:'The address works, but the name does not. Who turns names into addresses?',w:'The way to the website is fine. Only the translation from name to address is missing.'},
{q:'The website opens, but you cannot manage the server from home',c:[['Port 443','Answers from everywhere'],['Port 22, office','Answers'],['Port 22, home','No answer']],o:['Firewall','DHCP','UDP','ARP'],a:0,id:'firewall',h:'The same port is open for one place and closed for another. Who decides that?',w:'Nothing is broken. A rule allows port 22 only from the office, probably on purpose. So ask before you change it.'},
{q:'Some visitors see the page, others see an error',c:[['Reload','Sometimes it works, sometimes not'],['Server A and C','Work'],['Server B','Sends errors, but is still on the list']],o:['MAC address','DNS','Load balancer','VPN'],a:2,id:'balance',h:'There are three servers. Who should stop sending visitors to the broken one?',w:'Server B needs a repair. But visitors only notice it because the load balancer still sends them there: its health check does not see the errors.'},
{q:'You work from home, and the company files do not open',c:[['Websites','Open'],['Files, in the office','Open'],['Tunnel','Not connected¦tunnel']],o:['TLS','VPN','Load balancer','DHCP'],a:1,id:'vpn',h:'The files are only for people inside. How do you get inside from home?',w:'Without the tunnel, you are outside the company network, so its files stay closed.'}]);
const ATTACKS=trs([{q:'In a café, your router suddenly has another MAC address',c:[['Router, before','9C:3D:CF:10:22:5E'],['Router, now','0C:4E:1B:99:01:D4'],['Same MAC address','An unknown laptop next to you']],o:['Port scan','DDoS attack','ARP spoofing','Expired certificate'],a:2,id:'arp',h:'Somebody says “I am the router”. Which question do they answer falsely?',w:'The unknown laptop says that it is the router, so your traffic goes to it first. Leave this Wi-Fi and use your mobile connection.'},
{q:'One unknown address knocks on your server again and again',c:[['Ports','21, 22, 23, 24, 25 and so on'],['Time','All within two seconds'],['Answers','Only port 443']],o:['Port scan','DNS spoofing','Rogue DHCP server','ARP spoofing'],a:0,id:'ports',h:'Look at the ports. What does somebody want to know who tries them all?',w:'Somebody is looking for open doors. Check that only the ports you need are open, and that the programs behind them are up to date.'},
{q:'Every night, a laptop in the office contacts a strange website',c:[['Time','Every 60 seconds, also at 3 a.m.'],['Website','Nobody in the office knows it'],['User','Went home at 5 p.m.']],o:['SYN flood','MAC spoofing','Port scan','Command and control'],a:3,id:'proxy',h:'Nobody sits at this laptop. So who is talking, and to whom?',w:'A harmful program is probably asking for its orders. Take the laptop off the network, do not delete anything, and tell your security team.'},
{q:'Your website is very slow, and there is no sale today',c:[['Visitors','40,000 addresses at the same time'],['They open','Always the same page'],['Servers','All three are full']],o:['DNS spoofing','DDoS attack','ARP spoofing','DHCP snooping'],a:1,id:'balance',h:'Real visitors do not all do the same thing. Who controls so many computers?',w:'Many infected computers send requests at once. Slow them down with rate limiting, and call the provider who can filter the flood.'},
{q:'The name is right, but the website looks wrong',c:[['You typed','example.com'],['Answer today','192.0.2.66'],['Correct address','203.0.113.10'],['Browser','Warns about the certificate']],o:['SYN flood','Port scan','DNS spoofing','DDoS attack'],a:2,id:'dns',h:'The name is correct, but it leads to a wrong address. Who gave this answer?',w:'Somebody changed the DNS answer. Do not click the warning away, do not type a password, and report it.'}]);
let st={n:0,f:0,s:0,missF:[],missS:[]},G,raf=0,pos=0,right={f:false,s:false};
const save=()=>{try{localStorage.setItem('net-course-final',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-final')),r=(v,m)=>Math.min(m,Math.max(0,v|0)),l=x=>Array.isArray(x)?[...new Set(x.filter(i=>[0,1,2,3,4].includes(i)))]:[];if(o)st={n:r(o.n,8),f:r(o.f,5),s:r(o.s,5),missF:l(o.missF),missS:l(o.missS)}}catch{}
const all=()=>st.n==8&&st.f==5&&st.s==5;

// ---------- part 1: the journey ----------
function draw(){
 const e=$('final-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,k=sm?.36:.62,y=sm?74:112,H=sm?112:172,x0=sm?34:74,x1=W-(sm?26:56),r=sm?11.500:19,a=x0+(sm?42:66),b=x1-(sm?35:56),x=[...Array(8)].map((_,i)=>a+(b-a)*i/7);
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${flat(0,0,W,H,'#d9e7fd',14)}<path d="M${x0} ${y}H${x1}" stroke="${INK}" stroke-width="${sm?4:6}"/><path id="final-line" stroke="var(--l4)" stroke-width="${sm?4:6}"/>${laptop(x0-78*k,y-50*k,k)}${server(x1-55*k,y-50*k,k)}<g id="final-dots"></g><g id="final-pk"></g>`;
 G={W,sm,x,y,r,x0};pos=st.n;render()}
const at=n=>n<=0?G.x0+(G.sm?0:4):G.x[Math.min(7,n-1)];
function render(){const n=Math.floor(pos+.001),u=pos-n,px=at(n)+(at(n+1)-at(n))*u,k=G.sm?.62:1;
 $('final-line').setAttribute('d',`M${G.x[0]} ${G.y}H${Math.max(G.x[0]+.1,px)}`);
 $('final-dots').innerHTML=G.x.map((x,i)=>`<circle cx="${x}" cy="${G.y}" r="${G.r}" fill="${i<n?'var(--l4)':'#fff'}" stroke="${INK}" stroke-width="${G.sm?2.500:4}"/><text x="${x}" y="${G.y+(G.sm?4.300:6.500)}" font-size="${G.sm?12:18}" text-anchor="middle">${i+1}</text>`).join('');
 $('final-pk').innerHTML=`<g transform="translate(${px} ${G.y-G.r-(G.sm?16:26)}) scale(${k})">${flat(-19,-13,38,26,'var(--sun)',5,`stroke="${INK}" stroke-width="3"`)}<path d="M-18-11L0 3 18-11" fill="none" stroke="${INK}" stroke-width="3"/></g>`}
function move(){cancelAnimationFrame(raf);if(!G)return;const from=pos,to=st.n,t0=performance.now();if(calm.matches||to<from){pos=to;render();return}
 const f=t=>{const u=Math.min(1,(t-t0)/650);pos=from+(to-from)*(u<.5?2*u*u:1-2*(1-u)**2);render();if(u<1)raf=requestAnimationFrame(f);else{pos=to;render()}};raf=requestAnimationFrame(f)}
function way(){const n=st.n;$('final-opt').innerHTML=ORDER.filter(i=>i>=n).map(i=>`<button data-i="${i}">${WAY[i][0]}</button>`).join('');
 $('final-placed').innerHTML=WAY.slice(0,n).map(w=>`<li><p>${w[0]}.</p></li>`).join('');
 $('final-hint').textContent=n==8?tr('Perfect. That is the whole way, from opening your laptop to the finished page.'):n?tr('Correct. {0} to go.',8-n):tr('You have just come home and opened your laptop. Which step comes first?')}
$('final-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(+b.dataset.i==st.n){st.n++;save();way();move();end();($('final-opt').children[0]||$('final-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('final-hint').textContent=tr('Not yet. {0}',WAY[st.n][1])}};
$('final-again').onclick=()=>{st.n=0;save();way();move();end()};

// ---------- parts 2 and 3: cases ----------
function cases(p,list,key,miss,last){
 const id=x=>$(`final-${p}-${x}`),name=i=>PATH.find(l=>l.id==i).name;
 const show=()=>{const n=st[key],ok=right[key],c=list[n];
  id('no').textContent=c?tr('Case {0} of {1}',n+1,list.length):tr('All cases solved');id('q').textContent=c?c.q:last;
  id('clue').hidden=!c;id('clue').innerHTML=c?`<h3>${tr('What you know')}</h3>${c.c.map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}`:'';
  id('opt').innerHTML=c?c.o.map((o,i)=>`<button data-i="${i}" ${ok?'disabled':''} class="${ok&&i==c.a?'yes':''}">${o}</button>`).join(''):'';
  id('hint').innerHTML=ok?`<b>${tr('Correct.')}</b> ${c.w} <a href="#${c.id}">${tr('Lesson: {0}',name(c.id))}</a>`:c?tr('Read the clues, then choose.'):'';
  id('next').hidden=!ok;id('next').textContent=n==list.length-1?tr('Finish'):tr('Next case')};
 id('opt').onclick=e=>{const b=e.target.closest('button'),c=list[st[key]];if(!b||b.disabled)return;
  if(+b.dataset.i==c.a){right[key]=true;show();id('next').focus({preventScroll:true})}
  else{if(!st[miss].includes(st[key])){st[miss].push(st[key]);save()}b.classList.remove('no');void b.offsetWidth;b.classList.add('no');id('hint').textContent=c.h}};
 id('next').onclick=()=>{right[key]=false;st[key]++;save();show();end();(id('opt').children[0]||id('again')).focus({preventScroll:true})};
 id('again').onclick=()=>{right[key]=false;st[key]=0;st[miss]=[];save();show();end()};show()}

// ---------- result ----------
function end(){const parts=trs([['order','The journey',st.n,8],['broken','Where is the problem?',st.f,5],['attack','What is happening?',st.s,5]]),good=10-st.missF.length-st.missS.length,again=[...new Set([...st.missF.map(i=>FAULTS[i].id),...st.missS.map(i=>ATTACKS[i].id)])];
 $('final-parts').innerHTML=parts.map(p=>`<div style="--c:var(--${p[2]==p[3]?'l4':'bg'})"><h3>${p[1]}</h3><p>${p[2]==p[3]?tr('Done'):tr('{0} of {1}',p[2],p[3])}</p>${p[2]==p[3]?'':`<a href="#final-${p[0]}">${p[2]?tr('Continue'):tr('Start')}</a>`}</div>`).join('');
 $('final-title').textContent=all()?tr('You did it!'):tr('Your result');
 $('final-text').innerHTML=!all()?tr('Finish all three parts to see your result.'):tr('You solved <b>{0} of 10</b> cases at the first try. {1}',good,again.length?(again.length==1?tr('This lesson is worth a second look:'):tr('These lessons are worth a second look:')):tr('You know how a network works, and what can go wrong. Congratulations!'));
 $('final-look').innerHTML=all()?again.map(i=>{const l=PATH.find(x=>x.id==i);return`<a href="#${i}">${tr('Lesson {0}: {1}',l.no,l.name)}</a>`}).join(''):''}
lessons.final={stop(){},done:all};
way();cases('broken',FAULTS,'f','missF',tr('You found every problem'));cases('attack',ATTACKS,'s','missS',tr('You recognised every attack'));end();
const ro=new ResizeObserver(draw);ro.observe($('final-scene'));
}

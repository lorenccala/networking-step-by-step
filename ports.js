{ // Lesson 5: ports. The server is a building. The way in runs through the operating system, so no packet can skip it. Drawn from one number, t = 0..6.
const IP='203.0.113.10';
const CAP=trs([['The building','One machine, many programs','This server runs a website, mail, remote login and a database at the same time.'],
['The problem','The address is not enough','The packet reaches the right building. But the receptionist has a question: which room is it for?'],
['The solution','Every program gets a number','These numbers are the ports. The website uses 443, mail uses 25, and so on.'],
['Try again','Now the packet says :443','Your browser adds the port after the address. The colon separates the two.'],
['Inside','The receptionist reads the port','The operating system sees 443 and hands the packet to the website program. No other program gets it.'],
['Busy day','Many packets, no mix-ups','Different programs can receive packets at the same time, because each packet carries its own port.'],
['The reply','Your laptop uses ports too','Your browser borrowed port 51000 for this connection. The reply is sent there, so it reaches the browser and not another app.']]);
const DUR=[0,1600,1100,2500,2100,3300,2600];
// Room icons, 44x36, placed by their centre
const globe=`<circle r="18" fill="${INK}"/><g fill="none" stroke="#fff" stroke-width="2.600"><ellipse rx="7.500" ry="17"/><path d="M-17-5H17M-17 6H17"/></g>`,
 post=`${flat(-20,-15,40,30,INK,5)}<path d="M-15-9L0 3 15-9" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>`,
 term=`${flat(-20,-16,40,32,INK,5)}<path d="M-12-6l7 6-7 6M1 7h11" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>`,
 db=`<path d="M-16-12v24c0 8 32 8 32 0v-24z" fill="${INK}"/><ellipse cy="-12" rx="16" ry="6" fill="${INK}"/><path d="M-16-9c0 8 32 8 32 0M-16 2c0 8 32 8 32 0" fill="none" stroke="#fff" stroke-width="2.600"/>`,
 desk=`<circle cy="-11" r="7" fill="${INK}"/><path d="M-12 5q0-9 12-9t12 9z" fill="${INK}"/>${flat(-20,7,40,10,INK,3)}`;
const RM=trs([['Website','443',globe,'var(--l7)'],['Mail','25',post,'var(--l2)'],['Remote login','22',term,'var(--l6)'],['Database','5432',db,'var(--l1)']]);
let st={step:0,n:0,ans:[null,null,null]},G,t=0,raf=0;
const save=()=>{try{localStorage.setItem('net-course-ports',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-ports')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,6),n:r(o.n,5),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2;
function draw(){
 const e=$('ports-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,fl=sm?50:mid?64:70,top=sm?42:50,bx=sm?4:W*.4,bw=W-bx-4,sx=bx+(sm?46:mid?40:48),rx=sx+(sm?22:mid?30:38),rw=bx+bw-rx-10,rh=fl-(sm?10:12),k=sm?.52:mid?.68:.84;
 const fy=i=>top+8+i*fl+rh/2,ly=fy(4),ground=top+5*fl+8,f=sm?14:mid?16:18,cs=sm?26:34; // cs: half a chip plus margin, kept free at the start of each room
 const L=sm?[50,ground+74]:[W*.15,ly],H=sm?L[1]+74:Math.max(ground+14,ly+50*k+58);
 const T=(x,y,s,z=f,a='start',w='')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" ${w}>${s}</text>`,pill=(id,x,y,w,s,c,h=sm?22:26)=>`<g id="${id}">${flat(x-w/2,y,w,h,c,13)}${T(x,y+h/2+5,s,sm?13:15,'middle')}</g>`;
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const ix=rx+2*cs+(sm?16:24),ox=LANG=='sq'&&!sm?bx+46:ix,room=(i,c,icon,name,x=rx,ix2=ix)=>`${flat(x,fy(i)-rh/2,rx+rw-x,rh,c,9,`id="ports-r${i}" stroke="${INK}" stroke-width="0"`)}<g transform="translate(${ix2} ${fy(i)}) scale(${sm?.72:mid?.85:1})">${icon}</g>${name}`;
 e.innerHTML=`${flat(bx,top,bw,5*fl+8,'#fff',12,`stroke="${INK}" stroke-width="4"`)}
 <path d="M${L[0]} ${L[1]}${sm?`L${sx} ${ground}V${ly}`:`H${sx}`}V${fy(0)}" fill="none" stroke="${INK}" stroke-width="${sm?4:6}" stroke-linejoin="round"/>${RM.map((r,i)=>`<path d="M${sx} ${fy(i)}H${rx+9}" stroke="${INK}" stroke-width="${sm?4:6}"/>`).join('')}
 ${T(bx+6,top-14,tr('One server'),sm?15:18)}${pill('ports-ip',bx+bw-(sm?56:68),top-(sm?31:36),sm?104:124,IP,'var(--l3)')}
 ${RM.map((r,i)=>room(i,r[3],r[2],`${T(ix+(sm?22:32),fy(i)+6,r[0],LANG=='sq'&&mid&&!sm?14:f,'start','class="rn"')}<g class="pl">${flat(rx+rw-(sm?54:74),fy(i)-(sm?12:15),sm?48:64,sm?24:30,INK,7)}${T(rx+rw-(sm?30:42),fy(i)+(sm?5:6),':'+r[1],sm?14:17,'middle','style="fill:#fff"')}</g>`)).join('')}
 ${room(4,'var(--bg)',desk,T(ox+(sm?22:32),ly-(sm?2:4),sm?tr('Operating system'):tr('Operating system'),sm?13:f)+T(ox+(sm?22:32),ly+(sm?14:17),'',sm?13:15,'start','id="ports-os" style="font-weight:600"'),bx+10,ox)}
 ${flat(L[0]-70*k,L[1]-50*k,140*k,96*k,'var(--bg)',0)}${laptop(L[0]-78*k,L[1]-50*k,k)}${T(Math.max(L[0],48),L[1]+50*k+(sm?14:17),tr('Your laptop'),sm?13:16,'middle')}${pill('ports-me',Math.max(L[0],LANG=='sq'?(sm?84:92):sm?70:80),L[1]+50*k+(sm?20:25),LANG=='sq'?(sm?160:178):sm?134:152,tr('Browser: port 51000'),'#fff')}
 ${[0,1,2].map(i=>`<g class="ck"><rect y="-15" height="30" rx="8" stroke="${INK}" stroke-width="3"/><text y="6" font-size="16" text-anchor="middle"></text></g>`).join('')}`;
 e.querySelectorAll('.rn').forEach(x=>twoLines(x,rx+rw-(sm?54:74)-6-ix-(sm?22:32)));
 const S=sm?[W-90,L[1]]:[Math.max(90,L[0]),L[1]-50*k-24],E=sm?[84,ground+20]:[bx-(mid?26:34),ly];
 const inn=i=>[...(sm?[[sx,ground+16]]:[]),[sx,ly],[sx,fy(i)],[rx+cs,fy(i)]];
 G={W,sc:sm?.82:1,S,E,inn,out:sm?[S,E]:[S,L,E],ck:[...e.querySelectorAll('.ck')],pl:[...e.querySelectorAll('.pl')]};
 t=st.step;render();
}
function card(i,p,s,w,c){const g=G.ck[i];g.style.display=p?'':'none';if(!p)return;g.setAttribute('transform',`translate(${p[0]} ${p[1]}) scale(${G.sc})`);const r=g.firstChild;r.setAttribute('x',-w/2);r.setAttribute('width',w);r.style.fill=c;g.lastChild.textContent=s}
function render(){
 const s=Math.max(1,Math.ceil(t)),u=t===0?0:t-s+1,full=tr('To {0}',IP),B='var(--sun)',hot=[];let os=tr('Hands packets to programs');
 card(1,null);card(2,null);
 if(s==1){card(0,along(G.out,ez(u)),full,140,B);if(u>=1)os=tr('“Which program is it for?”')}
 else if(s==2){card(0,G.E,full,140,B);os=tr('“Which program is it for?”')}
 else if(s==3){const a=cl((u-.35)/.65);card(0,along(G.out,ez(a)),u>.18?full+':443':full,u>.18?178:140,B);if(u>=1)os=tr('“Port 443. I know that one.”')}
 else if(s==4){card(0,along([G.E,...G.inn(0)],ez(u)),':443',56,B);os=tr('“443 goes to the website.”');if(u>=1)hot.push(0)}
 else if(s==5){[[2,0],[0,.16],[3,.32]].forEach(([r,d],i)=>{const a=cl((u-d)/.68);card(i,along([...G.out,...G.inn(r)],ez(a)),':'+RM[r][1],r==3?64:56,B);if(a>=.999)hot.push(r)});os=tr('“One each. Next, please.”')}
 else{card(0,along([...G.inn(0).reverse(),G.E,...G.out.slice().reverse()],ez(u)),tr('To port 51000'),128,'#fff');os=tr('Sends the reply out')}
 $('ports-os').textContent=os;
 G.pl.forEach((g,i)=>g.style.opacity=cl((t-1)*5-i));$('ports-me').style.opacity=cl((t-5)*6);
 RM.forEach((r,i)=>$('ports-r'+i).setAttribute('stroke-width',hot.includes(i)?5:0));
}
function go(s){s=Math.max(0,Math.min(6,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('ports-',6,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const tower=flat(-26,-34,52,68,INK,5)+[-24,-8].map(y=>[-17,-5,7].map(x=>flat(x,y,10,10,'#fff',2)).join('')).join('')+flat(-7,12,14,22,'#fff',2),door=`${flat(-20,-34,40,68,INK,5)+flat(-13,-25,26,18,'#fff',3)}<text y="-11" font-size="15" font-weight="700" text-anchor="middle" font-family="Familjen Grotesk,sans-serif">443</text><circle cx="11" cy="8" r="4" fill="#fff"/>`;
$('ports-cast').innerHTML=trs([['var(--l3)',see('-40 -38 80 76',tower),'IP address','The building address','Finds the right building, which is the machine.',IP],['var(--l6)',see('-40 -38 80 76',door),'Port','The room number','Finds the right room, which is the program.',':443'],['var(--bg)',see('-30 -24 60 46',desk),'Operating system','The receptionist','Reads the port on each packet and hands it to the right program.','Windows, macOS, Linux']]).map(x=>`<div style="--c:${x[0]}">${x[1]}<h3>${x[2]}</h3><b>${x[3]}</b><p>${x[4]}</p><p class="by"><b>${tr('Example:')}</b> ${x[5]}</p></div>`).join('');

// ---------- common ports ----------
const USE=trs([['Open a secure website','443','HTTPS. When you type https://example.com, your browser uses 443 for you. This is the port you use most.'],['Open an unprotected website','80','HTTP, without encryption. Most sites now move you to 443 automatically.'],['Look up a name','53','DNS, from the last lesson. This is how your laptop reaches the resolver.'],['Deliver email','25','SMTP. Mail servers use it to pass messages to each other.'],['Log in to a server','22','SSH. Technical staff use it to control a server from far away.'],['Reach a database','5432','PostgreSQL, a popular database. Other databases use other ports.']]);
const use=i=>{$('ports-pick').innerHTML=USE.map((x,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${x[0]}</button>`).join('');$('ports-addr').innerHTML=`<mark>${IP}</mark><mark>:${USE[i][1]}</mark>`;$('ports-exp').innerHTML=tr('<b>Port {0}.</b> {1}',USE[i][1],USE[i][2])};
$('ports-pick').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.i;use(i);$('ports-pick').children[i].focus({preventScroll:true})}};use(0);

// ---------- practice: be the receptionist ----------
const JOB=trs([['443',0,'the website'],['22',2,'remote login'],['5432',3,'the database'],['25',1,'mail'],['80',4,'nobody, so it was turned away']]);
function game(msg){const n=st.n,end=n==5;
 $('ports-q').textContent=end?tr('All packets handled'):tr('To {0}:{1}',IP,JOB[n][0]);
 $('ports-opt').innerHTML=end?'':`${RM.map((r,i)=>`<button data-i="${i}">${see('-24 -22 48 44',r[2])}<span>${r[0]}</span></button>`).join('')}<button data-i="4">${tr('Nobody uses this port')}</button>`;
 $('ports-log').innerHTML=JOB.map((j,i)=>i<n?`<li class="full"><b>${tr('Port {0}',j[0])}</b>${j[1]==4?tr('Nobody, so it was turned away'):tr('Sent to {0}',j[2])}</li>`:`<li>${tr('Packet {0}',i+1)}</li>`).join('');
 $('ports-hint').textContent=msg||(end?tr('No program was using port 80, so that packet was refused. The machine was reachable, but nobody was in that room.'):n?tr('Correct. Here comes the next one.'):tr('Look at the number after the colon. Which program uses it?'))}
$('ports-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,j=JOB[st.n];
 if(i==j[1]){st.n++;save();game();($('ports-opt').children[0]||$('ports-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('ports-hint').textContent=i==4?tr('Check again. One of the rooms does use {0}.',j[0]):j[1]==4?tr('On this server, {0} uses {1}, not 80. Does any room use 80?',RM[i][0].toLowerCase(),RM[i][1]):tr('{0} uses {1}. This packet is for {2}.',RM[i][0],RM[i][1],j[0])}};
$('ports-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'What does a port number tell the machine?',o:[['Which program should get the packet','Yes. It works like a room number.'],['Which cable the packet came in on','That is a different meaning of the word. This port is only a number.'],['Which country the packet came from','No. A port says nothing about places.']],a:0},
{q:'A packet is going to 203.0.113.10:22. Which part finds the machine?',o:[['22','That is the port. It is used after the packet reaches the machine.'],['203.0.113.10','Yes. The address finds the machine, then 22 finds the program.'],['Both are needed for that','Routers only need the address. The port matters inside the machine.']],a:1},
{q:'You browse the web during a video call. How does your laptop keep the replies apart?',o:[['Each app has its own IP address','No. Both apps share the laptop’s address.'],['The apps take turns, one minute each','They run at the same time.'],['Each app uses a different port','Yes. The port on each reply shows which app it belongs to.']],a:2}]);
makeQuiz($('ports-quiz'),Q,st,save);
lessons.ports={stop:pl.stop,done:()=>st.n==5&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();
const ro=new ResizeObserver(draw);ro.observe($('ports-scene'));
}

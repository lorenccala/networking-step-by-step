{
// n: name, j: job, e: examples, a: everyday comparison, c: what it adds, s/r: caption when sending / receiving
const L=trs({
7:{n:'Application',j:'Gives apps a shared language for asking and answering.',e:'HTTP, DNS, email',a:'You write the letter.',c:'Get /menu',s:'The browser turns your click into a request the server will understand: “Get /menu”.',r:'The web server software reads the request itself: “Get /menu”. Only the message is left.'},
6:{n:'Presentation',j:'Puts data into a format both sides can read. Can also compress or encrypt it.',e:'Text encoding, JPEG, encryption',a:'You use a language the reader knows, and seal it.',c:'Format: text',s:'The data is put into an agreed format, so both machines read it the same way. Encryption is often placed here too.',r:'The format note is read, and the data is turned back into something the application can use.'},
5:{n:'Session',j:'Starts, keeps and ends the conversation.',e:'Login sessions, calls',a:'You agree to write to each other, and say when you are done.',c:'Chat 8',s:'The message is tied to one conversation, so it does not get mixed up with others.',r:'The server sees which conversation this belongs to.'},
4:{n:'Transport',j:'Splits data into pieces and gets them to the right app.',e:'TCP, UDP, port numbers',a:'You number the pages and name the person.',c:'Port 443',s:'A port number is added to say which app on the server should get this. Big messages are also split into pieces here.',r:'The port number tells the server which app should get the data. Any pieces are put back in order.'},
3:{n:'Network',j:'Finds a path between different networks.',e:'IP addresses, routers',a:'You write the building address.',c:'To 203.0.113.10',s:'The sender’s and receiver’s IP addresses are added. Routers use them to choose the way.',r:'The server checks the IP address: yes, this is for me.'},
2:{n:'Data link',j:'Carries data to the next device on the same local network.',e:'Ethernet, Wi-Fi, MAC addresses',a:'A courier takes it to the next stop.',c:'To next device',s:'The address of the next device nearby is added, usually your home router. This one changes at every stop on the way.',r:'The local delivery label is checked and taken off. Its job is done.'},
1:{n:'Physical',j:'Moves raw bits as electricity, light or radio.',e:'Cables, fibre, radio waves',a:'The road and the van.',s:'No label this time. Everything becomes 1s and 0s, sent as electricity, light or radio waves.',r:'Signals arrive and become 1s and 0s again. The full package is back, labels included.'}});
const N=[7,6,5,4,3,2,1],PAY='#fff';
const layerOf=s=>s>0&&s<8?8-s:s>8&&s<16?s-8:0;
const hdrs=s=>s<8?N.filter(n=>n>=Math.max(2,8-s)&&s>0):s<10?[7,6,5,4,3,2]:s<16?N.filter(n=>n>s-8):[];
const capOf=s=>s==0?[tr('Ready to send'),tr('You click a link'),tr('You want to see a restaurant’s menu page. The message starts at the top of the laptop’s stack.')]:
 s==8?[tr('On the way'),tr('Crossing the network'),tr('The bits travel to the server. In real life they pass through several devices on the way.')]:
 s==16?[tr('Delivered'),tr('The server has your request'),tr('Every label has been read and removed. The reply makes the same trip in the other direction.')]:
 [s<8?tr('Laptop, going down'):tr('Server, going up'),tr('Layer {0}: {1}',layerOf(s),L[layerOf(s)].n),L[layerOf(s)][s<8?'s':'r']];

let st={step:0,placed:0,ans:[null,null,null]},G,raf=0,pos;
const save=()=>{try{localStorage.setItem('net-course-osi',JSON.stringify(st))}catch{}};
const ro=new ResizeObserver(()=>draw());

// ---------- scene: a metro line runs through the layers, down one stack and up the other; the message in the middle is wrapped in envelopes ----------
function draw(force){
 const e=$('scene'),W=drawWidth(e);if(!W||(!force&&G&&G.W===W))return;
 const sm=W<560,mid=W<760,p=sm?40:mid?49:56,gap=sm?14:mid?18:20,rh=p-gap,y0=sm?96:mid?126:142,sw=sm?Math.min(150,W*.373):Math.min(250,W*.3),bot=y0+7*p,yc=bot+(sm?8:10),H=yc+(sm?22:32),k=sm?.56:mid?.78:.95;
 // The line sits behind the layers, near their inner end, so the message can only move by going through each one.
 const inset=sm?14:mid?26:34,x1=1+sw-inset,x2=W-1-sw+inset,cw=W-2*sw-2*(sm?8:34),ch=sm?176:Math.min(300,7*p-24),dev=y0-50*k-(sm?14:20);
 G={W,sm,p,rh,y0,x1,x2,dev,yc,cw,ch,cx:W/2,cy:y0+3.5*p-4};
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 let o=`<path d="M${x1} ${dev}V${yc-12}q0 12 12 12H${x2-12}q12 0 12-12V${dev}" fill="none" stroke="${INK}" stroke-width="${sm?5:7}"/>`,front='';
 [0,1].forEach(i=>{const x=i?W-sw-1:1,lx=i?x2:x1,tx=x+(i?(sm?27:mid?48:62):sm?7:20);
  N.forEach(n=>{const y=y0+(7-n)*p,c=y+rh/2;
   front+=`<g class="slab" data-s="${i?8+n:8-n}" data-n="${n}">${flat(x,y,sw,rh,'#fff',sm?8:rh/2,'class="f"')}<text x="${tx}" y="${c+(sm?5:7)}" font-size="${sm?14:19}">${n}</text><text x="${tx+(sm?12:24)}" y="${c+(sm?4.500:6)}" font-size="${sm?13:18}">${L[n].n}</text></g>`});
  const w=(i?110:156)*k;front+=`${flat(lx-w/2+5,dev-48*k,w-10,92*k,'var(--bg)',0)+(i?server:laptop)(lx-w/2,dev-50*k,k)}<text x="${lx}" y="${dev-50*k-(sm?5:9)}" text-anchor="middle" font-size="${sm?14:17}">${i?tr('Web server'):tr('Your laptop')}</text>`});
 e.innerHTML=`${o+front}<g id="big"></g><g id="pk">${flat(-16,-11,32,22,'var(--sun)',4,`stroke="${INK}" stroke-width="3"`)}<path d="M-15-9L0 3 15-9" fill="none" stroke="${INK}" stroke-width="3"/></g>`;
 pos=at(st.step);paint(false);place(pos);
}
function at(s){if(s==0)return[G.x1,G.dev];if(s==16)return[G.x2,G.dev];if(s==8)return[G.cx,G.yc];return[s<8?G.x1:G.x2,G.y0+(7-layerOf(s))*G.p+G.rh/2]}
const place=p=>$('pk').setAttribute('transform',`translate(${p[0]} ${p[1]}) scale(${G.sm?.58:1})`);
function pkg(s,how){ // how: 'move' before the layer acts, 'act' animated, '' settled
 const {cx,cy,cw,ch,sm}=G,n=layerOf(s),T=(x,y,f,t)=>`<text x="${x}" y="${y}" font-size="${f}" text-anchor="middle">${t}</text>`;
 if(s==7&&how!='move'||s==8){let o='';const c=sm?3:6,r=sm?5:5,w=cw/c,h=ch*.8/r;for(let i=0;i<c*r;i++){const b=(i*7+(i>>2))%3!=0;o+=T(cx-cw/2+w*(i%c+.5),cy-ch*.4+h*((i/c|0)+.7),sm?22:32,b?1:0).replace('<text',`<text style="fill:${b?INK:'#a34275'}"`)}return o}
 let list=hdrs(s),fly=0,add=0;
 if(s>0&&s<7){if(how=='move')list=list.filter(k=>k!=n);else if(how=='act')add=n}
 if(s>9&&s<16){if(how=='move')list=[...list,n];else if(how=='act'){list=[...list,n];fly=n}}
 const pw=sm?22:Math.min(96,cw*.36),py=sm?44:64,tx=(cw-pw)/12,ty=(ch-py)/12;
 return [...list].reverse().map(k=>{const i=8-k,w=pw+2*tx*i,h=py+2*ty*i;return `<g class="${k==add?'add':k==fly?'off':''}">${flat(cx-w/2,cy-h/2,w,h,col(k),sm?5:9,`stroke="${INK}" stroke-width="${sm?1:2}"`)}${ty>=14?T(cx,cy-h/2+ty/2+5.500,15,k):''}</g>`}).join('')
  +flat(cx-pw/2,cy-py/2,pw,py,'#fff',sm?4:7,`stroke="${INK}" stroke-width="${sm?2:3}"`)+(sm?`<path d="M${cx-5} ${cy-8}h10M${cx-5} ${cy}h10M${cx-5} ${cy+8}h6" stroke="${INK}" stroke-width="2.500"/>`:T(cx,cy+6,18,tr('data')))}
function paint(act){
 const s=st.step;$('big').innerHTML=pkg(s,act?'act':'');
 document.querySelectorAll('.slab').forEach(g=>{const on=+g.dataset.s===s,c=col(g.dataset.n);g.querySelector('.f').style.fill=on?c:'#fff'});
 const have=hdrs(s);$('cells').innerHTML=`${[2,3,4,5,6,7].map(n=>`<div class="${have.includes(n)?'in1':''}" style="--c:${col(n)}"><b>${tr('Layer {0}',n)}</b>${have.includes(n)?L[n].c:''}</div>`).join('')}<div class="in1" style="--c:${PAY};border-color:${INK}"><b>${tr('Data')}</b>${tr('Show me the menu')}</div>`;
}
function go(s){
 s=Math.max(0,Math.min(16,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 const end=at(s),one=s===from+1;
 if(calm.matches||!one){pos=end;place(pos);paint(false);return}
 $('big').innerHTML=pkg(s,'move');
 const path=[pos];if(s==8)path.push([pos[0],end[1]]);if(s==9)path.push([end[0],pos[1]]);path.push(end);
 const len=path.slice(1).map((q,i)=>Math.hypot(q[0]-path[i][0],q[1]-path[i][1])),tot=len.reduce((a,b)=>a+b,0)||1,T=s==8||s==9?1300:650,t0=performance.now();
 const f=t=>{let u=Math.min(1,(t-t0)/T);const k=u<.5?2*u*u:1-2*(1-u)**2;let d=k*tot,i=0;while(i<len.length-1&&d>len[i]){d-=len[i];i++}
  const a=path[i],b=path[i+1],r=len[i]?Math.min(1,d/len[i]):1;pos=[a[0]+(b[0]-a[0])*r,a[1]+(b[1]-a[1])*r];place(pos);
  if(u<1)raf=requestAnimationFrame(f);else paint(true)};
 raf=requestAnimationFrame(f)}
const pl=player('',16,()=>st.step,capOf,go);
$('scene').onclick=e=>{const g=e.target.closest('.slab');if(g)pl.user(+g.dataset.s)};

// ---------- layers and TCP/IP ----------
$('rows').innerHTML=N.map(n=>`<li style="--c:${col(n)}"><i>${n}</i><h3>${L[n].n}</h3><div>${L[n].j}<span>${L[n].e}</span></div><q>${L[n].a}</q></li>`).join('');
$('map').innerHTML=N.map((n,i)=>`<div style="--c:${col(n)};grid-area:${i+1}/1"><span>${n}</span>${L[n].n}</div>`).join('')+
 trs([['Application','What apps say to each other',1,3,7],['Transport','Right app',4,1,4],['Internet','Right network',5,1,3],['Link','Next device, over cable or Wi-Fi',6,2,2]]).map(r=>`<div class="r" style="--c:${col(r[4])};grid-row:${r[2]}/span ${r[3]}">${r[0]}<span>${r[1]}</span></div>`).join('');

// ---------- ordering game ----------
const pool=[4,7,2,6,1,5,3];
function game(msg){const p=st.placed;
 $('pool').innerHTML=pool.filter(n=>n<=7-p).map(n=>`<button data-n="${n}">${L[n].n}</button>`).join('');
 $('pile').innerHTML=N.map((n,i)=>i<p?`<li class="full" style="--c:${col(n)}">${n}. ${L[n].n}</li>`:`<li>${n}.</li>`).join('');
 $('hint').textContent=msg||(p==7?tr('All seven, in order. A memory trick from top to bottom: “All People Seem To Need Data Processing”.'):p?tr('Correct. What comes next?'):tr('Which layer is closest to you and your apps?'))}
$('pool').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.n,want=7-st.placed;
 if(n===want){st.placed++;save();game();($('pool').querySelector('button')||$('again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('hint').textContent=tr('Not {0} yet. Look for the layer with this job: {1}',L[n].n,L[want].j)}};
$('again').onclick=()=>{st.placed=0;save();game()};

// ---------- quiz ----------
const Q=trs([
{q:'The message reaches the server. Which layer handles it first?',o:[['Application','That is the last stop. The server works from the bottom up.'],['Physical','Yes. Signals arrive on the cable or by radio, so the bottom layer goes first.'],['Network','Close, but the signals must become bits, and the local label must come off, before anyone reads the IP address.']],a:1},
{q:'A message must cross from your home network to another one. Which layer finds the way?',o:[['Network','Yes. It adds IP addresses, and routers use them to choose the path.'],['Data link','This layer only reaches the next device on the same local network.'],['Transport','This layer gets data to the right app once it reaches the right machine.']],a:0},
{q:'The laptop’s layer 4 adds a port number. Who reads it on the server?',o:[['Every layer, one by one','Each layer reads only its own information and ignores the rest.'],['Layer 7','By then it has already been removed.'],['Layer 4','Yes. Matching layers work as pairs: what one adds, its partner reads and removes.']],a:2}]);
// ---------- course map ----------
lessons.osi={stop:pl.stop,done:()=>st.placed==7&&st.ans.every((a,i)=>a===Q[i].a)};
try{const o=JSON.parse(localStorage.getItem('net-course-osi'));if(o&&Array.isArray(o.ans)&&o.ans.length==3)st={step:Math.min(16,Math.max(0,o.step|0)),placed:Math.min(7,Math.max(0,o.placed|0)),ans:o.ans.map((a,i)=>Q[i].o[a]?a:null)}}catch{}
pl.say();pl.stop();game();makeQuiz($('quiz'),Q,st,save);draw();ro.observe($('scene'));
}

{ // Lesson 8: subnetting. A floor plan: one hall becomes three rooms, and the only way between rooms is the router. Drawn from one number, t = 0..6.
const CAP=trs([['One big hall','Everyone is in one network','All nine devices share the network 192.168.0.x. With nine it works fine. Now imagine nine hundred.'],
['The noise','A call to everyone reaches everyone','Devices sometimes ask a question to the whole network. Every other device has to listen, even if it is not concerned.'],
['Build walls','Divide the network into departments','Sales, support and accounting each get their own small network: a subnet. They now meet only at the router.'],
['New signs','Each department gets its own number','Look at the third number: 1 is sales, 2 is support and 3 is accounting. The last number is still the device.'],
['Quiet again','Now a call stays in the room','The same question from sales reaches only the sales devices. Support and accounting hear nothing.'],
['Through the door','Sales writes to support','A different subnet means that the packet goes to the router. It checks the packet and passes it on.'],
['Door closed','Support may not reach accounting','Because everything between departments passes the router, the company can set rules there. This packet is stopped.']]);
const DUR=[0,1900,1500,1500,1700,2700,2200],RM=trs([['Sales','#d6eee2'],['Support','#fbe6b4'],['Accounting','#f9d3e6']]);
let st={step:0,n:0,pre:24,ans:[null,null,null]},G,t=0,raf=0;
const save=()=>{try{localStorage.setItem('net-course-subnet',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-subnet')),r=(v,a,m)=>Math.min(m,Math.max(a,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,0,6),n:r(o.n,0,4),pre:r(o.pre||24,16,30),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2;

function draw(){
 const e=$('subnet-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,g=sm?6:14,rw=(W-4-2*g)/3,k=sm?.44:mid?.4:.48,ry=2,rh=sm?282:mid?176:196,hall=ry+rh,cy=hall+(sm?34:44),H=cy+(sm?52:64),lw=sm?4:5,f=sm?14:17;
 const T=(x,y,s,z=f,a='middle',w='')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" ${w}>${s}</text>`,rx=i=>2+i*(rw+g);
 const dv=[laptop,phone,tv],dw=[156,56,130],yb=sm?hall-12:ry+rh-20,ex=i=>sm?rx(i)+rw-11:rx(i)+rw/2,cx=ex(1),lb=50*k+(sm?0:21); // the router stands under the middle room, so every room has its own way to it
 // where each device stands, and where its line meets the room's line
 const P=[];for(let i=0;i<3;i++)for(let d=0;d<3;d++)P.push(sm?{x:rx(i)+rw/2-9,y:ry+96+d*66,jx:ex(i),jy:ry+96+d*66}:{x:rx(i)+rw*[.2,.51,.8][d],y:ry+(mid?88:100),jx:rx(i)+rw*[.2,.51,.8][d],jy:yb});
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${RM.map((r,i)=>`<g class="rm">${flat(rx(i),ry,rw,rh,r[1],12,`stroke="${INK}" stroke-width="3"`)}</g>`).join('')}<g id="subnet-hall">${flat(2,ry,W-4,rh,'#fff',12,`stroke="${INK}" stroke-width="3"`)}</g>
 <g fill="none" stroke="${INK}" stroke-width="${lw}" stroke-linejoin="round">${P.map(p=>`<path d="M${p.x} ${p.y+(sm?0:lb)}${sm?`H${p.jx}`:`V${p.jy}`}"/>`).join('')}
 ${[0,1,2].map(i=>sm?`<path d="M${ex(i)} ${P[i*3].y}V${yb+2}"/>`:`<path d="M${P[i*3].x} ${yb}H${P[i*3+2].x}"/>`).join('')}
 <path id="subnet-join" d="M${sm?ex(0):P[0].x} ${yb}H${sm?ex(2):P[8].x}M${ex(1)} ${yb}V${cy}"/><path id="subnet-ways" d="M${ex(0)} ${yb}V${cy}H${ex(2)}V${yb}M${ex(1)} ${yb}V${cy}"/></g>
 <g id="subnet-h1">${T(W/2,ry+(sm?21:27),tr('One network: 192.168.0.x'),sm?15:18)}</g>
 ${RM.map((r,i)=>`<g class="sg">${T(sm?rx(i)+rw/2:rx(i)+12,ry+(sm?20:26),r[0],sm?14:mid?15:17,sm?'middle':'start')}<text class="sn" x="${sm?rx(i)+rw/2:rx(i)+rw-12}" y="${ry+(sm?39:26)}" font-size="${sm?14:mid?14:16}" text-anchor="${sm?'middle':'end'}">192.168.<tspan>${i+1}</tspan>.x</text></g>`).join('')}
 ${P.map((p,n)=>{const d=n%3,w=Math.max(dw[d]*k+10,sm?54:46);return `<g class="pc">${flat(p.x-w/2,p.y-50*k-5,w,98*k+(sm?22:26),'none',8)}${dv[d](p.x-dw[d]*k/2,p.y-50*k,k)}${T(p.x,p.y+50*k+(sm?12:15),'',sm?13:14)}</g>`}).join('')}
 ${router(cx,cy,sm?.95:1.25)}${T(cx,cy+(sm?37:47),tr('Router'),sm?13:16)}
 <g id="subnet-x"><path d="M${cx-12} ${cy-12}l24 24m0-24l-24 24" stroke="var(--l7)" stroke-width="${sm?6:8}" stroke-linecap="round" transform="translate(${sm?52:66} 0)"/></g>
 <g id="subnet-say">${flat(-62,-14,124,28,'var(--sun)',8,`stroke="${INK}" stroke-width="3"`)}<text y="5" font-size="15" text-anchor="middle">${tr('Anyone there?')}</text></g>
 <g id="subnet-pk">${flat(-16,-11,32,22,'var(--sun)',4,`stroke="${INK}" stroke-width="3"`)}<path d="M-15-9L0 3 15-9" fill="none" stroke="${INK}" stroke-width="3"/></g>`;
 const out=n=>{const p=P[n],i=n/3|0,s=sm?[p.x+29,p.y]:[p.x,p.y+lb+9];return[s,[p.jx,p.jy],[ex(i),yb],[ex(i),cy]]},R=[cx,cy];
 const go5=[...out(0),R,[ex(1),cy],...out(4).slice(0,3).reverse()],o6=out(3);
 // step 6: from the support laptop to the router, where it is stopped
 const go6=[...o6.slice(0,3),[cx,cy-(sm?30:42)]];
 const all=[...e.querySelectorAll('.pc')];
 G={W,sm,P,say:[Math.max(66,P[0].x+(sm?18:30)),P[0].y-50*k-(sm?13:19)],go5,go6,ps:sm?.72:.9,pc:all,rm:[...e.querySelectorAll('.rm')],sg:[...e.querySelectorAll('.sg')]};
 t=st.step;render();
}
const op=(id,v)=>{const s=$(id).style;s.opacity=v;s.display=v?'':'none'};
function render(){
 const s=Math.max(1,Math.ceil(t)),u=t===0?0:t-s+1,wall=ez(cl(t-1)),num=t>=2.4;
 op('subnet-hall',1-wall);op('subnet-h1',1-cl((t-1)*3));op('subnet-join',1-cl((t-1)*1.6));op('subnet-ways',cl((t-1.4)*2.5));
 G.rm.forEach(g=>g.style.opacity=wall?1:0);
 G.sg.forEach((g,i)=>{g.style.opacity=cl((t-1.4)*2.5);g.lastChild.style.opacity=num?1:0;const b=g.querySelector('tspan');b.style.fontSize=t>2.4&&t<3.01?'1.45em':'';});
 G.pc.forEach((g,n)=>{g.lastChild.textContent='.'+(num?10+n%3:10+n);let hit=0;
  if(s==1&&t>0)hit=n==0||u*10>n+1;if(s==4)hit=n==0||(n<3&&u*4>n+1);if(s==5&&u>=1)hit=n==4;g.firstChild.style.fill=hit?'var(--sun)':'none'});
 const say=(s==1&&t>0)||s==4;op('subnet-say',say?1:0);$('subnet-say').setAttribute('transform',`translate(${G.say[0]} ${G.say[1]}) scale(${G.sm?.85:1})`);
 const mv=s==5||s==6;op('subnet-pk',mv?1:0);if(mv){const p=along(s==5?G.go5:G.go6,ez(cl(u/(s==6?.8:1))));$('subnet-pk').setAttribute('transform',`translate(${p[0]} ${p[1]}) scale(${G.ps})`)}
 op('subnet-x',s==6&&u>.8?1:0);
}
function go(s){s=Math.max(0,Math.min(6,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('subnet-',6,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const plan=flat(-34,-28,68,56,INK,6)+flat(-27,-21,24,42,'#fff',2)+flat(3,-21,24,18,'#fff',2)+flat(3,3,24,18,'#fff',2),sign=flat(-34,-22,68,30,INK,5)+flat(-26,-14,52,14,'#fff',3)+flat(-4,8,8,22,INK,2),tableIcon=flat(-34,-4,68,10,INK,3)+flat(-28,4,8,26,INK,2)+flat(20,4,8,26,INK,2)+flat(-16,-28,32,20,INK,4)+flat(-3,-9,6,6,INK,0);
$('subnet-cast').innerHTML=trs([['var(--l1)',see('-38 -32 76 64',plan),'Subnet','A department','A smaller network inside a bigger one.','The sales team'],['var(--l3)',see('-38 -28 76 64',sign),'Subnet part','The name on the door','The start of the address. It is the same for the whole department.','192.168.2'],['var(--sun)',see('-38 -32 76 66',tableIcon),'Device part','The desk number','The end of the address. It is different for each device.','.10'],['var(--bg)',see('-24 -24 48 48',router(0,0,1)),'Router','The door','The only way from one department to another.','It can also say no']]).map(x=>`<div style="--c:${x[0]}">${x[1]}<h3>${x[2]}</h3><b>${x[3]}</b><p>${x[4]}</p><p class="by"><b>${tr('Example:')}</b> ${x[5]}</p></div>`).join('');

// ---------- the slider: how many bits name the subnet ----------
const BASE=(192*2**24+168*2**16+1*256)>>>0,dot=n=>[24,16,8,0].map(b=>n>>>b&255);
function size(){const p=st.pre,mask=(2**32-2**(32-p))>>>0,net=(BASE&mask)>>>0,a=dot(net),bits=a.map(x=>x.toString(2).padStart(8,'0')),free=32-p,N=2**free;
 $('subnet-net').innerHTML=`<mark>${a.join('.')}</mark><mark>/${p}</mark>`;
 $('subnet-bits').innerHTML=a.map((x,o)=>`<div><b>${x}</b>${[...bits[o]].map((b,i)=>`<i class="${o*8+i<p?'n':''}">${b}</i>`).join('')}</div>`).join('');
 $('subnet-parts').innerHTML=`<div style="--c:var(--l3)"><h3>${tr('Subnet part')}</h3><p>${tr('{0} bits',p)}</p><p>${tr('The same for every device in this subnet. Written as a subnet mask: {0}',dot(mask).join('.'))}</p></div><div style="--c:var(--sun)"><h3>${tr('Device part')}</h3><p>${tr('{0} bits, {1} addresses',free,N.toLocaleString('en-US'))}</p><p>${tr('2 multiplied by itself {0} times. Two addresses are kept for the network itself, so {1} devices fit.',free,(N-2).toLocaleString('en-US'))}</p></div>`;
 $('subnet-exp').innerHTML=p==24?tr('<b>/24 is the most common size.</b> The first three numbers name the subnet, and the last one is the device.'):p==16?tr('<b>/16 is a very large network.</b> Only the first two numbers name the subnet.'):p<24?tr('The line falls inside the third number. This network is {0} times as big as a /24.',2**(24-p)):tr('The line falls inside the last number. {0} networks of this size fit into one /24.',2**(p-24));
 $('subnet-pre').value=p;$('subnet-pre').setAttribute('aria-valuetext',`slash ${p}, ${N} addresses`)}
$('subnet-pre').oninput=e=>{st.pre=+e.target.value;save();size()};size();
$('subnet-sq').innerHTML=Array.from({length:256},(_,i)=>flat(i%16*10+.6,(i/16|0)*10+.6,8.8,8.8,i==0?'var(--l7)':'var(--l3)',1.5)).join('');

// ---------- practice: plan the office ----------
const JOB=trs([{q:'A laptop has the address 192.168.2.20. Which device is in the same subnet?',o:['192.168.3.20','192.168.2.200','192.186.2.21'],a:1,h:['The last number is the same, but look at the third one.','','Look closely at the second number: 186 is not 168.'],ok:['Same subnet','192.168.2.200 starts with 192.168.2, just like the laptop.']},
{q:'192.168.1.10 sends a packet to 192.168.3.12. Who has to help?',o:['Nobody, they are in the same subnet','DNS','The router'],a:2,h:['Compare the third numbers: 1 and 3.','DNS finds the address for a name. Here the address is already known.',''],ok:['Another subnet','Different departments, so the packet goes through the router.']},
{q:'A new department has 200 devices. Which size fits best?',o:['/24','/26','/16'],a:0,h:['','A /26 has only 64 addresses. That is too small.','A /16 has 65,536 addresses. It would work, but it is far bigger than you need.'],ok:['The right size','A /24 has room for 254 devices.']},
{q:'Visitors use the office Wi-Fi. They must not reach the accounting computers. What do you do?',o:['Ask visitors not to look','Put accounting and visitors in the same subnet','Give visitors their own subnet and block the way at the router'],a:2,h:['A rule that nobody checks does not protect much.','Then their packets would not even pass the router, and nobody could stop them.',''],ok:['A closed door','Visitors reach the internet, but not accounting.']}]);
function game(){const n=st.n,end=n==4,j=JOB[n];
 $('subnet-q').textContent=end?tr('The office network is ready'):j.q;$('subnet-opt').innerHTML=end?'':j.o.map((o,i)=>`<button data-i="${i}">${o}</button>`).join('');
 $('subnet-log').innerHTML=JOB.map((x,i)=>i<n?`<li class="full"><b>${x.ok[0]}</b>${x.ok[1]}</li>`:`<li>${tr('Job {0}',i+1)}</li>`).join('');
 $('subnet-hint').textContent=end?tr('Four jobs done. That is how real offices are planned.'):n?tr('Correct. Here is the next job.'):tr('Compare the first three numbers.')}
$('subnet-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,j=JOB[st.n];
 if(i==j.a){st.n++;save();game();($('subnet-opt').children[0]||$('subnet-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('subnet-hint').textContent=j.h[i]}};
$('subnet-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'What is a subnet?',o:[['A faster internet connection','Subnetting is about order and rules, not about buying more speed.'],['A smaller network inside a bigger one','Yes. Like a department in a company.'],['A list of website names','That is closer to DNS.']],a:1},
{q:'Which part of 192.168.2.35/24 names the subnet?',o:[['192.168.2','Yes. 24 bits are the first three numbers.'],['.35','That is the device, like a desk number.'],['/24','That tells you how long the name is. It is not the name itself.']],a:0},
{q:'Which network is bigger, /16 or /24?',o:[['/24, because 24 is more than 16','It is the other way round. More bits for the name leave fewer for devices.'],['They are the same size','The number after the slash is exactly what sets the size.'],['/16, because more bits are left for devices','Yes. It has 65,536 addresses, and a /24 has 256.']],a:2}]);
makeQuiz($('subnet-quiz'),Q,st,save);
lessons.subnet={stop:pl.stop,done:()=>st.n==4&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();
const ro=new ResizeObserver(draw);ro.observe($('subnet-scene'));
}

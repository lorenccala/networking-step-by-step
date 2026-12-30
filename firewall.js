{ // Lesson 17: firewalls. Packets come to a gate in a wall; the rules under the picture are checked from top to bottom. Drawn from one number, t = 0..5.
const HOME='198.51.100.7',BAD='192.0.2.66',RULES=trs([['Answers to questions from inside','Allow'],['Port 443, from anyone','Allow'],[tr('Port 22, only from {0}',HOME),'Allow'],['Everything else¦rule','Block']]);
const CAP=trs([['The gate','One gate, one list of rules','A firewall stands between the internet and the company. It looks at every packet and reads its rules from top to bottom.'],
['A visitor','To port 443: come in','The visitor wants to open the website. Rule 1 does not fit, rule 2 does. The packet may pass.'],
['A stranger','To port 22: stopped','Port 22 is for remote login. The stranger’s address does not fit rule 3, so the last rule decides: block.'],
['You, at home','To port 22: come in','The same port, but your address is on the list. Rule 3 fits, and you can work on the server.'],
['The stranger again','To port 5432: stopped','Now the stranger tries the database. No rule allows that, so it is blocked. They do not even get an answer.'],
['From inside','An answer may come back','The server asks for updates. The firewall remembers this question, so it lets the answer in. That is rule 1.']]);
const DUR=[0,3800,4000,4000,4000,4600];
// who sends, from which address, which label, which rule fits (index)
const PK=trs([['Visitor','203.0.113.50','To :443',1],['Visitor','203.0.113.50','To :443',1],['Stranger',BAD,'To :22',3],['You, at home',HOME,'To :22',2],['Stranger',BAD,'To :5432',3],['Update server','203.0.113.80','Updates',0]]);
let st={step:0,n:0,order:0,ans:[null,null,null]},G,t=0,raf=0,shown='';
const save=()=>{try{localStorage.setItem('net-course-firewall',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-firewall')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,5),n:r(o.n,6),order:r(o.order,1),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2,part=(u,a,b)=>ez(cl((u-a)/(b-a)));
// a brick wall; the caller cuts the gate
const bricks=(x,y,w,h,r=14)=>{let o=flat(x,y,w,h,INK,3);for(let j=0;j*r<h-3;j++){const off=j%2?w/2:0,hh=Math.min(r-3,h-j*r-5);if(hh<3)break;for(let i=-1;i<3;i++){const a=Math.max(x+3,x+off+i*w+1.5),b=Math.min(x+w-3,x+off+(i+1)*w-1.5);if(b-a>3)o+=`<rect x="${a}" y="${y+3+j*r}" width="${b-a}" height="${hh}" rx="1.500" fill="var(--l7)"/>`}}return o};

function draw(){
 const e=$('firewall-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,k=sm?.48:mid?.68:.86,y=(sm?34:42)+50*k,f=sm?13:16,x1=sm?56:mid?88:112,x2=W-(sm?56:mid?82:104),wx=W*(sm?.53:.5),ww=sm?34:mid?46:56,ny=y+50*k+(sm?19:25),H=ny+(sm?38:46),gh=sm?19:mid?23:27,pw=sm?104:124,ph=sm?21:25;
 const T=(x,yy,s,an='middle',id='',z=f)=>`<text ${id} x="${x}" y="${yy}" font-size="${z}" text-anchor="${an}">${s}</text>`,a=x1+78*k+(sm?4:8),b=x2-55*k-(sm?4:8);
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${flat(0,0,wx,H,'#d9e7fd',14)}${flat(wx,0,W-wx,H,'#d6eee2',14)}${flat(wx-14,0,28,H,'#d9e7fd',0)}${flat(wx,0,14,H,'#d6eee2',0)}${T(sm?8:16,sm?20:28,tr('The internet'),'start','',sm?14:18)}${T(W-(sm?8:16),sm?20:28,sm?tr('Company'):tr('The company network'),'end','',sm?14:18)}
 <path d="M${a} ${y}H${b}" stroke="${INK}" stroke-width="${sm?4:6}" stroke-linecap="round"/>
 ${bricks(wx-ww/2,0,ww,y-gh,sm?11:14)}${bricks(wx-ww/2,y+gh,ww,H-y-gh,sm?11:14)}<g id="firewall-bar">${flat(wx-ww/2-(sm?3:5),y-gh,ww+(sm?6:10),gh*2,INK,4)}<path d="M${wx-8} ${y-8}l16 16m0-16l-16 16" stroke="var(--l7)" stroke-width="${sm?5:7}" stroke-linecap="round"/></g>
 ${laptop(x1-78*k,y-50*k,k)}${server(x2-55*k,y-50*k,k)}${T(x1,ny,'','middle','id="firewall-who"')}${T(x2,ny,sm?tr('Server'):tr('Web server'))}
 ${flat(x1-pw/2,ny+(sm?6:8),pw,ph,'var(--l3)',12)}${T(x1,ny+(sm?6:8)+ph/2+5,'','middle','id="firewall-ip"',sm?13:15)}${flat(x2-pw/2,ny+(sm?6:8),pw,ph,'var(--l3)',12)}${T(x2,ny+(sm?6:8)+ph/2+5,'203.0.113.10','middle','',sm?13:15)}
 <g class="ck"><rect y="${sm?-15:-18}" height="${sm?30:36}" rx="8" stroke="${INK}" stroke-width="3"/><text y="5" font-size="${sm?14:16}" text-anchor="middle"></text></g>`;
 G={W,sm,a,b,y,wx,ww,ck:e.querySelector('.ck')};t=st.step;render()}
// the packet card; p.x is its centre
function card(p,s,c){const g=G.ck;g.style.display=p?'':'none';if(!p)return;const w=s.length*(G.sm?7.4:8.8)+(G.sm?18:26);g.setAttribute('transform',`translate(${p.x} ${G.y})`);const r=g.firstChild;r.setAttribute('x',-w/2);r.setAttribute('width',w);r.style.fill=c;g.lastChild.textContent=s}
function render(){
 const s=t==0?0:Math.max(1,Math.ceil(t)),u=t==0?0:t-s+1,p=PK[s].map((x,i)=>i==2&&G.sm?x.replace(/^(To|Për) /,''):x),hit=p[3],block=hit==3,w=p[2].length*(G.sm?7.4:8.8)+(G.sm?18:26),x0=G.a+w/2,x1=G.b-w/2,stop=G.wx-G.ww/2-w/2-(G.sm?6:10);
 $('firewall-who').textContent=G.sm&&s==5?tr('Update server¦short'):p[0];$('firewall-ip').textContent=p[1];card(null);let row=-1,done=false,shut=false;
 const mv=(from,to,a,b)=>({x:from+(to-from)*part(u,a,b)});
 if(s>0&&s<5){
  if(u<.3)card(mv(x0,stop,0,.28),p[2],'#fff');
  else if(u<.62){card({x:stop},p[2],'var(--sun)');row=Math.min(hit,Math.floor((u-.3)/.3*(hit+1)));done=u>.58}
  else{row=hit;done=true;if(block){shut=true;card({x:stop-8*part(u,.62,.7)},p[2],OFF)}else card(mv(stop,x1,.62,1),p[2],'#fff')}}
 if(s==5){
  if(u<.36){const q=tr('Any updates?'),qw=q.length*(G.sm?7.4:8.8)+(G.sm?18:26);card({x:(G.b-qw/2)+((G.a+qw/2)-(G.b-qw/2))*part(u,0,.34)},q,'#fff')}
  else if(u<.62)card(mv(x0,stop,.36,.6),p[2],'#fff');
  else if(u<.74){card({x:stop},p[2],'var(--sun)');row=0;done=u>.7}
  else{row=0;done=true;card(mv(stop,x1,.74,1),p[2],'#fff')}}
 $('firewall-bar').style.display=shut?'':'none';const key=row+'|'+done+s;if(key!=shown){shown=key;list(row,done)}}
const list=(row,done)=>$('firewall-list').innerHTML=`<h3>${tr('The firewall’s rules')}</h3>${RULES.map((r,i)=>`<div class="${i==row?done?i==3?'stopit':'pass':'hit':row>i?'past':''}"><b>${i+1}</b><b>${r[0]}</b><b>${r[1]}</b></div>`).join('')}`;
function go(s){s=Math.max(0,Math.min(5,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('firewall-',5,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const wall=(w=76)=>bricks(-w/2,-30,w,60,15),lines=c=>flat(-28,-32,56,64,INK,7)+[-17,0,17].map((y,i)=>`<circle cx="-15" cy="${y}" r="5" fill="${['var(--l4)','var(--l4)',c][i]}"/><path d="M-3 ${y}H17" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`).join(''),
 stop=`<circle r="31" fill="${INK}"/>${flat(-20,-6,40,12,'#fff',3)}`,back=`<path d="M-30 14V-2a16 16 0 0 1 16-16H22" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M14-34L34-18 14-2z" fill="${INK}"/><circle cx="-30" cy="24" r="8" fill="${INK}"/>`;
$('firewall-cast').innerHTML=trs([['var(--bg)',see('-40 -32 80 64',wall()),'Firewall','The guard at the gate','Looks at every packet and decides: come in, or stop.','A program or a separate box'],['var(--l3)',see('-32 -36 64 72',lines('var(--l7)')),'Rule','One line on the list','Says what may pass: from which address, to which port, with TCP or UDP.','Port 443, from anyone: allow'],['var(--l7)',see('-34 -34 68 68',stop),'Default rule','“Everyone else: no”','The last line. What is not allowed by name is blocked.','Everything else: block'],['var(--l4)',see('-42 -38 80 76',back),'Connection state','“We called them ourselves”','The guard remembers who asked from inside, so the answer may come in.','The reply to your request']]).map(c=>`<div style="--c:${c[0]}">${c[1]}<h3>${c[2]}</h3><b>${c[3]}</b><p>${c[4]}</p><p class="by"><b>${tr('Example:')}</b> ${c[5]}</p></div>`).join('');

// ---------- the order of the rules ----------
const OD=trs([['Block at the end',[RULES[1],RULES[3]],0,'A visitor to port 443 fits the first line and may come in. Everybody else reaches the last line and is blocked. This is how it should be.'],['Block at the top',[['Everything','Block'],RULES[1]],0,'Now every packet already fits the first line and is blocked. The guard never reads the second line, so nobody can open the website.']]);
const order=i=>{const d=OD[i];$('firewall-order').innerHTML=OD.map((q,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${q[0]}</button>`).join('');$('firewall-two').innerHTML=`<h3>${tr('A visitor arrives')}<span>${tr('To port 443')}</span></h3>${d[1].map((r,k)=>`<div class="${k==0?i?'stopit':'pass':'past'}"><b>${k+1}</b><b>${r[0]}</b><b>${r[1]}</b></div>`).join('')}`;$('firewall-exp').textContent=d[3]};
$('firewall-order').onclick=e=>{const b=e.target.closest('button');if(b){st.order=+b.dataset.i;save();order(st.order);$('firewall-order').children[st.order].focus({preventScroll:true})}};order(st.order);

// ---------- where firewalls stand ----------
const small=(s,x)=>`${s}<g transform="translate(${x} 48) scale(.8)">${wall(34)}</g>`;
$('firewall-where').innerHTML=[['var(--sun)',see('0 0 190 96',small(laptop(0,0,1),174)),tr('On your computer'),tr('Protects this one device, also in a café or a hotel. Windows and macOS have one built in.')],['var(--l4)',see('-46 -48 152 96',`${homeRouter(0,-6,1.15)}<g transform="translate(82 0) scale(.8)">${wall(34)}</g>`),tr('In your router'),tr('Protects everything in your home. Unknown visitors from the internet are normally stopped here.')],['var(--l3)',see('-50 -48 166 96',`${flat(-46,-40,62,80,INK,6)+[-28,-8,12].map(y=>[-36,-20,-4].map(x=>flat(x,y,10,11,'#fff',1.5)).join('')).join('')}<g transform="translate(82 0)">${wall(48)}</g>`),tr('At the edge of a company'),tr('A strong box between the company and the internet. Often there are more between the departments.')]].map(c=>`<div style="--c:${c[0]}">${c[1]}<h3>${c[2]}</h3><p>${c[3]}</p></div>`).join('');

// ---------- practice: be the guard ----------
const JOB=trs([{q:'From 203.0.113.50, to port 443',a:0,no:'Read the list from the top. Does one of the lines fit?',ok:'Correct. Rule 2 fits. The website is open to everyone.'},{q:'From 192.0.2.66, to port 22',a:1,no:'Port 22 is only open for one address. Is it this one?',ok:'Correct. The address does not fit rule 3, so rule 4 decides.'},{q:'From 198.51.100.7, to port 22',a:0,no:'Compare the address with rule 3, number by number.',ok:'Correct. This address is on your list.'},{q:'From 198.51.100.70, to port 22',a:1,no:'Look very closely at the last number.',ok:'Correct. 70 is not 7. One digit makes a different address.'},{q:'From 198.51.100.7, to port 5432',a:1,no:'You know the address. But is this port on the list?',ok:'Correct. Rule 3 allows this address only to port 22.'},{q:'An answer from 203.0.113.80. Your server asked it a question a moment ago',a:0,no:'Who started this conversation?',ok:'Correct. Rule 1 fits, because the question came from inside.'}]);
function game(){const n=st.n,end=n==6;$('firewall-q').textContent=end?tr('The gate is in good hands'):JOB[n].q;
 $('firewall-opt').innerHTML=end?'':[tr('Allow'),tr('Block')].map((o,i)=>`<button data-i="${i}">${o}</button>`).join('');
 $('firewall-tab').innerHTML=`<h3>${tr('Your rules, from top to bottom')}</h3>${RULES.map((r,i)=>`<div><b>${i+1}</b><b>${r[0]}</b><b>${r[1]}</b></div>`).join('')}`;
 $('firewall-hint').textContent=n?JOB[n-1].ok:tr('Start with rule 1 and stop at the first line that fits.')}
$('firewall-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const j=JOB[st.n];
 if(+b.dataset.i==j.a){st.n++;save();game();($('firewall-opt').children[0]||$('firewall-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('firewall-hint').textContent=j.no}};
$('firewall-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'What does a simple firewall look at?',o:[['Whether the sender is a nice person','It cannot know that. It only sees packets.'],['Addresses, ports and who started the connection','Yes. It compares them with its rules.'],['Only the size of a packet','The size alone says very little.']],a:1},
{q:'What is usually the last rule?',o:[['Block everything else','Yes. So a forgotten port stays closed.'],['Allow everything else','Then every port that you forget would be open.'],['Ask the user','A server cannot ask somebody for every packet.']],a:0},
{q:'A colleague opens a dangerous email attachment. Does the firewall stop it?',o:[['Yes, always','No. The email came in through an allowed way.'],['Yes, if the attachment is large','The size does not matter to the rules.'],['Not for sure. The email came through an open door','Yes. That is why people, updates and virus protection matter too.']],a:2}]);
makeQuiz($('firewall-quiz'),Q,st,save);
lessons.firewall={stop:pl.stop,done:()=>st.n==6&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();if(!shown)list(-1,false);
const ro=new ResizeObserver(draw);ro.observe($('firewall-scene'));
}

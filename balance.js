{ // Lesson 20: load balancers. One server is not enough, so a load balancer shares the visitors between three. Drawn from one number, t = 0..5.
const CAP=trs([['A quiet morning','One server does all the work','A website has one server. There are only a few visitors, so everything is fine.'],
['Rush hour','One server is not enough','Suddenly everybody comes at once. The server cannot keep up, and the visitors have to wait.'],
['Load balancer','The work is shared','Now three servers have the same website. The <b>load balancer</b> stands in front and sends each visitor to one of them.'],
['Health check','“Are you OK?”','Every few seconds the load balancer asks each server if it still works. This is called a <b>health check</b>.'],
['A server fails','B does not answer','The load balancer takes B off its list. New visitors go to A and C. Visitors who were on B may have to reload the page.'],
['Back again','B gets visitors again','Somebody has repaired B. It passes the health check, so it is back on the list.']]);
const DUR=[0,3400,3600,2600,3600,3600];
let st={step:0,n:0,rule:0,ans:[null,null,null]},G,t=0,raf=0,shown='';
const save=()=>{try{localStorage.setItem('net-course-balance',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-balance')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,5),n:r(o.n,6),rule:r(o.rule,2),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2,part=(u,a,b)=>ez(cl((u-a)/(b-a))),mix=(a,b,u)=>a+(b-a)*u;
// a black sign with one way that becomes three
const sharer=(x,y,k,c)=>icon(x,y,k,`${flat(-38,-38,76,76,INK,18)}<path d="M-26 0H14M-10 0Q-4 0 0-8T14-19M-10 0Q-4 0 0 8T14 19" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>${[-19,0,19].map(v=>`<path d="M13 ${v-8}l13 8-13 8z" fill="${c}"/>`).join('')}`),
 mark=(x,y,r,ok)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--${ok?'l4':'l7'})" stroke="${INK}" stroke-width="3"/><path d="${ok?`M${x-r*.42} ${y}l${r*.32} ${r*.36} ${r*.55}-${r*.7}`:`M${x-r*.36} ${y-r*.36}l${r*.72} ${r*.72}M${x+r*.36} ${y-r*.36}l${-r*.72} ${r*.72}`}" fill="none" stroke="${INK}" stroke-width="${r*.24}" stroke-linecap="round" stroke-linejoin="round"/>`;

function draw(){
 const e=$('balance-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,k=sm?.36:mid?.52:.62,pk=sm?.62:mid?.95:1.15,pr=38*pk,ih=95*k,f=sm?12:16,gap=sm?70:mid?84:96,y=[0,1,2].map(i=>(sm?36:46)+ih/2+i*gap),ym=y[1],x0=.13*W,xb=.46*W,xs=.8*W,H=y[2]+ih/2+f+(sm?14:18),pw=sm?84:mid?118:128,ph=sm?20:25,lw=sm?4:6,cut=.31*W,cw=sm?17:30,ch=sm?12:20,bx=xs+58*k+(sm?6:12),bw=sm?9:14;
 const T=(X,Y,s,sz=f,an='middle')=>`<text x="${X}" y="${Y}" font-size="${sz}" text-anchor="${an}">${s}</text>`,L=p=>`<path d="M${p.map(q=>q.join(' ')).join('L')}" fill="none" stroke="${INK}" stroke-width="${lw}" stroke-linejoin="round"/>`;
 const xl=(x0+78*k+xb-pr)/2,xr=(xs-51*k+xb+pr)/2,py=ym+pr+f+(sm?2:5);
 const left=y.map(v=>[[x0,v],[xl,v],[xl,ym],[xb,ym]]),right=y.map(v=>[[xb,ym],[xr,ym],[xr,v],[xs-50*k,v]]);
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${flat(0,0,W,H,'#d6eee2',14)}${flat(0,0,cut,H,'#d9e7fd',14)}${T(sm?8:16,sm?20:28,tr('Visitors'),sm?13:18,'start')}${T(W-(sm?8:16),sm?20:28,tr('The website'),sm?13:18,'end')}
 ${left.map(L).join('')}${right.map((p,i)=>`<g id="balance-r${i}">${L(p)}</g>`).join('')}
 ${laptop(x0-78*k,y[0]-50*k,k)}${phone(x0-28*k,y[1]-48*k,k)}${laptop(x0-78*k,y[2]-50*k,k)}
 ${y.map((v,i)=>`<g id="balance-s${i}">${server(xs-55*k,v-50*k,k)}${T(xs,v+ih/2+f+(sm?2:3),tr('Server {0}','ABC'[i]))}${flat(bx,v-ih/2,bw,ih,'#fff',4,`stroke="${INK}" stroke-width="${sm?2:3}"`)}<rect id="balance-b${i}" x="${bx+(sm?1:1.500)}" width="${bw-(sm?2:3)}" rx="2"/></g>`).join('')}
 <g id="balance-pk"></g><g id="balance-lb">${sharer(xb,ym,pk,'var(--l6)')}${T(xb,py,tr('Load balancer'))}${flat(xb-pw/2,py+(sm?5:8),pw,ph,'var(--l3)',12)}${T(xb,py+(sm?5:8)+ph/2+(sm?4:5),'203.0.113.10',sm?12:15)}</g><g id="balance-top"></g>`;
 const end=xs-51*k-cw/2-3,first=x0+(sm?30:64*k+cw/2);
 G={W,sm,y,ih,xb,ym,pr,xs,k,cw,ch,full:left.map(a=>right.map(b=>[[first,a[0][1]],...a.slice(1),b[1],b[2],[end,b[3][1]]])),ask:right.map(b=>[b[0],b[1],b[2],[xs-51*k-(sm?17:28),b[3][1]]]),tw:sm?33:52,th:sm?20:30,tf:sm?12:16,br:sm?9:mid?13:15};
 t=st.step;render()}
const long=p=>p.slice(1).reduce((a,q,i)=>a+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]),0);
function render(){
 const s=t==0?0:Math.max(1,Math.ceil(t)),u=t==0?0:t-s+1,g=G,out=[];let top='',lv,down=0;
 const card=(p,c)=>out.push(`<g transform="translate(${p[0]} ${p[1]})">${flat(-g.cw/2,-g.ch/2,g.cw,g.ch,c,4,`stroke="${INK}" stroke-width="${g.sm?2.500:3}"`)}</g>`);
 const word=(p,x,c)=>out.push(`<g transform="translate(${p[0]} ${p[1]})">${flat(-g.tw/2,-g.th/2,g.tw,g.th,c,7,`stroke="${INK}" stroke-width="${g.sm?2.500:3}"`)}<text y="${g.tf*.36}" font-size="${g.tf}" text-anchor="middle">${x}</text></g>`);
 // requests: which visitor, which server, start, travel time
 const send=(v,j,a,d)=>{const w=(u-a)/d;if(w>0&&w<1)card(along(g.full[v][j],ez(w)),'var(--sun)')};
 const check=(j,a,b,c)=>{const p=g.ask[j];if(u>a&&u<b)word(along(p,part(u,a,b)),'OK?','#fff');else if(c&&u>=b&&u<c)word(along([...p].reverse(),part(u,b,c)),'OK','var(--l4)')};
 const tick=(j,ok)=>top+=mark(g.xs-51*g.k,g.y[j]-g.ih*.46,g.br,ok);
 if(s==0){lv=[.2,0,0];card(g.full[0][0][0],'var(--sun)')}
 if(s==1){lv=[mix(.2,1,part(u,.2,.75)),0,0];for(let i=0;i<10;i++){const v=i%3,p=g.full[v][0],q=i<4?0:i-4,stop=1-q*(g.cw+6)/long(p),w=(u-i*.055)/.42;if(w<=0)continue;if(i<4&&w>=1)continue;card(along(p,Math.min(stop,ez(cl(w)))),i<4?'var(--sun)':'var(--l7)')}}
 if(s==2){lv=[mix(1,.4,part(u,.3,.9)),mix(0,.4,part(u,.4,.95)),mix(0,.4,part(u,.45,1))];for(let i=0;i<6;i++)send(i%3,i%3,.2+i*.085,.36)}
 if(s==3){lv=[.4,.4,.4];[0,1,2].forEach(j=>{check(j,.04,.45,.92);if(u>.9)tick(j,1)})}
 if(s==4){down=part(u,0,.12);const m=part(u,.5,1);lv=[mix(.4,.6,m),.4*(1-down),mix(.4,.6,m)];check(1,.12,.36);if(u>=.36)tick(1,0);if(u<.36){tick(0,1);tick(2,1)}else{tick(0,1);tick(2,1);[0,2,0,2].forEach((j,i)=>send(i%3,j,.42+i*.085,.32))}}
 if(s==5){down=1-part(u,0,.12);const m=part(u,.6,1);lv=[mix(.6,.4,m),mix(0,.4,m),mix(.6,.4,m)];check(1,.08,.28,.48);tick(0,1);tick(2,1);if(u<.1)tick(1,0);if(u>.47)tick(1,1);[0,1,2,1].forEach((j,i)=>send(i%3,j,.46+i*.07,.32))}
 $('balance-pk').innerHTML=out.join('');$('balance-top').innerHTML=top;
 const on=s<2?0:s==2?part(u,0,.18):1;$('balance-lb').style.opacity=on;
 [0,1,2].forEach(i=>{const a=i?.14+.86*on:1;$('balance-r'+i).style.opacity=a;$('balance-s'+i).style.opacity=i==1?a*(1-.65*down):a;const b=$('balance-b'+i),h=Math.max(0,g.ih*lv[i]-3);b.setAttribute('y',g.y[i]+g.ih/2-h-1.5);b.setAttribute('height',h);b.setAttribute('fill',lv[i]>.85?'var(--l7)':lv[i]>.55?'var(--sun)':'var(--l4)')});
 const key=s==0?'0':s==1?u<.55?'0':'1':s==2?u<.15?'1':u<.75?'2a':'2':s==3?u<.9?'2':'3':s==4?u<.36?'3':u<.95?'4a':'4':u<.47?'4':u<.95?'5a':'3';if(key!=shown){shown=key;tell(key)}}
const row=(a,b)=>`<div><span>${a}</span><b>${b}</b></div>`,one=x=>`<div class="one"><b>${x}</b></div>`,list=(a,b,c)=>[a,b,c].map((x,i)=>row(tr('Server {0}','ABC'[i]),x)).join('');
const quick=['fine',row(tr('The page'),tr('Opens at once'))],BOX=trs({0:[quick,['',one(tr('There is no load balancer yet'))]],1:[['bad',row(tr('The page'),tr('Please wait…'))+row(tr('Some get'),tr('An error'))],['',one(tr('There is no load balancer yet'))]],
 '2a':[quick,['',list(tr('Gets visitors'),tr('Gets visitors'),tr('Gets visitors'))]],2:[quick,['',list(tr('30 visitors'),tr('30 visitors'),tr('30 visitors'))]],3:[quick,['',list(tr('Works, 30 visitors'),tr('Works, 30 visitors'),tr('Works, 30 visitors'))]],
 '4a':[quick,['bad',list(tr('Works'),tr('No answer'),tr('Works'))]],4:[quick,['bad',list(tr('Works, 45 visitors'),tr('No answer, 0 visitors'),tr('Works, 45 visitors'))]],'5a':[quick,['',list(tr('Works'),tr('Works again'),tr('Works'))]]});
const tell=k=>BOX[k].forEach((b,i)=>{const e=$('balance-'+'uv'[i]);e.className='msg '+b[0];e.innerHTML=`<h3>${i?tr('The load balancer’s list'):tr('The visitors see')}</h3>${b[1]}`});
function go(s){s=Math.max(0,Math.min(5,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('balance-',5,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`,pool=[-33,0,33].map((x,i)=>`${flat(x-14,-26,28,52,INK,6)}<path d="M${x-6}-14H${x+6}M${x-6}-4H${x+6}" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="13" r="4.500" fill="var(--${i==1?'sun':'l4'})"/>`).join(''),
 pulse=`<path d="M0 30C-22 14-36 2-36-14a18 18 0 0 1 36-7 18 18 0 0 1 36 7C36 2 22 14 0 30z" fill="${INK}"/><path d="M-24-3h13l6-11 9 20 6-9h14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
 rule=flat(-32,-32,64,64,INK,10)+[-16,0,16].map((v,i)=>`<path d="M-4 ${v}H20" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="-17" cy="${v}" r="5" fill="var(--${['l7','sun','l4'][i]})"/>`).join('');
$('balance-cast').innerHTML=trs([['var(--l6)',see('-40 -40 80 80',sharer(0,0,1,'#fff')),'Load balancer','The person who shows you the way','Stands in front of the servers and sends every visitor to one of them.','203.0.113.10, the public address'],['var(--l3)',see('-50 -30 100 60',pool),'Server pool','The checkouts','Several servers with the same website. It does not matter which one you get.','Server A, B and C'],['var(--l4)',see('-40 -36 80 70',pulse),'Health check','“Are you open?”','A short question, every few seconds. A server that does not answer gets no more visitors.','“OK?” and “OK”'],['var(--l2)',see('-36 -36 72 72',rule),'Algorithm','The rule for choosing','Decides which server is next. There are different rules, and you will try three.','One after the other']]).map(c=>`<div style="--c:${c[0]}">${c[1]}<h3>${c[2]}</h3><b>${c[3]}</b><p>${c[4]}</p><p class="by"><b>${tr('Example:')}</b> ${c[5]}</p></div>`).join('');

// ---------- three rules ----------
const RU=trs([['Round robin','<b>Round robin</b> means one after the other: A, B, C, and then A again. Simple, and good when all servers are equally strong.'],['Least connections','<b>Least connections</b> means that the server with the fewest open connections gets the next visitor. Good when some visitors stay much longer than others.'],['IP hash','With <b>IP hash</b>, the address of the visitor decides. The same visitor always comes to the same server, as long as it works. Good when a server remembers your shopping basket.']]);
const START=[4,1,2],WHO=[['.50',2],['.7',0],['.21',1],['.50',2],['.7',0],['.50',2],['.21',1],['.7',0]],ADR={'.50':'203.0.113.50','.7':'198.51.100.7','.21':'192.0.2.21'};let sent=[];
const pickNext=()=>{const n=sent.length;if(st.rule==0)return[n%3,'V'+(n+1),n?tr('The last one was {0}, so now it is the turn of {1}.','ABC'[(n-1)%3],'ABC'[n%3]):tr('The first visitor goes to A.')];
 if(st.rule==1){const c=START.map((x,i)=>x+sent.filter(q=>q[0]==i).length),j=c.indexOf(Math.min(...c));return[j,'V'+(n+1),tr('A has {0}, B has {1} and C has {2}. {3} {4}.',c[0],c[1],c[2],'ABC'[j],c.filter(x=>x==c[j]).length>1?tr('is the first with the fewest'):tr('has the fewest'))]}
 const[w,j]=WHO[n],seen=WHO.slice(0,n).some(x=>x[0]==w);return[j,w,`${ADR[w]} ${seen?tr('was here before and comes back to'):tr('is new and gets')} ${'ABC'[j]}.`]};
function rules(){$('balance-pick').innerHTML=RU.map((r,i)=>`<button data-i="${i}" aria-pressed="${i==st.rule}">${r[0]}</button>`).join('');$('balance-rule').innerHTML=RU[st.rule][1];
 $('balance-pool').innerHTML=[0,1,2].map(j=>`<div><h3>${tr('Server {0}','ABC'[j])}</h3><p>${(st.rule==1?Array(START[j]).fill('<i class="old"></i>').join(''):'')+sent.filter(q=>q[0]==j).map((q,i,a)=>`<i class="${q==sent[sent.length-1]?'new':''}">${q[1]}</i>`).join('')}</p></div>`).join('');
 $('balance-say').textContent=sent.length?sent[sent.length-1][2]:st.rule==1?tr('The white squares are visitors who are already there. Who gets the next one?'):tr('No visitors yet. Who gets the first one?');$('balance-send').textContent=sent.length==8?tr('Start again'):tr('Send a visitor')}
$('balance-pick').onclick=e=>{const b=e.target.closest('button');if(b){st.rule=+b.dataset.i;sent=[];save();rules();$('balance-pick').children[st.rule].focus({preventScroll:true})}};
$('balance-send').onclick=()=>{if(sent.length==8)sent=[];else sent.push(pickNext());rules()};rules();

// ---------- practice: be the load balancer ----------
const c=(n,ok=1)=>[tr('{0} connections',n),ok?tr('Works'):tr('No answer')],J=trs([['Round robin','The last visitor went to A.',[c(5),c(5),c(4)],1,'After A comes B.','Go through the letters: what comes after A?'],['Round robin','The last visitor went to C.',[c(5),c(6),c(5)],0,'After C it starts again with A.','C was the last one. Where does the round start again?'],['Least connections','A new visitor arrives.',[c(12),c(4),c(9)],1,'B has the fewest connections.','Look for the smallest number.'],['Least connections','A new visitor arrives.',[c(7),c(2,0),c(5)],2,'B has fewer, but it does not answer. So C is next.','Did every server pass the health check?'],['IP hash','This visitor was on A an hour ago.',[c(14),c(3),c(6)],0,'The same address always comes to the same server, even if it is busier.','With this rule, the numbers do not matter. Where was the visitor before?'],['Round robin','The last visitor went to A.',[c(6),c(0,0),c(6)],2,'B would be next, but it does not answer. So it is the turn of C.','B would be next. Can it take a visitor?']]);
function game(){const n=st.n,end=n==6;$('balance-q').innerHTML=end?tr('Well balanced!'):`${J[n][0]}. ${J[n][1]}`;
 $('balance-opt').innerHTML=end?'':J[n][2].map((x,i)=>`<button data-i="${i}"><span>${tr('Server {0}','ABC'[i])}</span><small>${x[0]}</small><small>${x[1]}</small></button>`).join('');
 $('balance-hint').textContent=n?tr('Correct. {0}',J[n-1][4]):tr('First read the rule, then look at the three servers.')}
$('balance-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const j=J[st.n];
 if(+b.dataset.i==j[3]){st.n++;save();game();($('balance-opt').children[0]||$('balance-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('balance-hint').textContent=j[5]}};
$('balance-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'What is the main job of a load balancer?',o:[['To make one server bigger','The server stays the same. There are simply more of them.'],['To share the visitors between several servers','Yes. So no server has too much to do.'],['To encrypt all the data','That is the job of TLS.']],a:1},
{q:'A server does not answer the health check. What happens?',o:[['The whole website is switched off','The other servers keep working.'],['The load balancer repairs it','It only notices the problem. Somebody else has to repair it.'],['It gets no new visitors until it answers again','Yes. The others take over its work.']],a:2},
{q:'Which rule sends each visitor to the next server in the row?',o:[['Round robin','Yes. A, B, C, and then A again.'],['Least connections','That one counts the open connections.'],['IP hash','That one looks at the address of the visitor.']],a:0}]);
makeQuiz($('balance-quiz'),Q,st,save);
lessons.balance={stop:pl.stop,done:()=>st.n==6&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();if(!shown)tell(0);
const ro=new ResizeObserver(draw);ro.observe($('balance-scene'));
}

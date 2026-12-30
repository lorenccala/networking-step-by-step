{ // Lesson 19: proxies. A forward proxy speaks for the people who ask, a reverse proxy for the servers. Drawn from one number, t = 0..5.
const FWD='198.51.100.80',REV='203.0.113.10';
const CAP=trs([['Two sides','Both sides have someone in front','On the left, a company with a forward proxy. On the right, a website with a reverse proxy. Nobody talks to the other side directly.'],
['Forward proxy','It asks for you','Your laptop asks the <b>forward proxy</b>. It checks its list and then asks the website itself, with its own address.'],
['Reverse proxy','One front door','For the website, the <b>reverse proxy</b> opens the door. It passes the question to the right server, brings back the answer and keeps a copy.'],
['A saved copy','The second answer is faster','Now the phone wants the same page. The reverse proxy still has the copy, so the servers have nothing to do. This is called <b>caching</b>.'],
['A blocked website','The forward proxy says no','The laptop wants to open a fake bank. The website is on the block list, so the question never leaves the company.'],
['Too many questions','The reverse proxy says stop','A <b>bot</b>, a program that works by itself, sends hundreds of requests. A few pass, and the rest are stopped. This is called <b>rate limiting</b>.']]);
const DUR=[0,2800,3400,3200,2600,3400];
let st={step:0,n:0,job:0,ans:[null,null,null]},G,t=0,raf=0,shown='';
const save=()=>{try{localStorage.setItem('net-course-proxy',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-proxy')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,5),n:r(o.n,6),job:r(o.job,3),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2,part=(u,a,b)=>ez(cl((u-a)/(b-a)));
// an agent: a black sign with a speech bubble
const agent=(x,y,k,c)=>icon(x,y,k,`${flat(-38,-38,76,76,INK,18)}<path d="M-18-24h36a8 8 0 0 1 8 8V6a8 8 0 0 1-8 8H-2l-13 13V14h-3a8 8 0 0 1-8-8v-22a8 8 0 0 1 8-8z" fill="${c}"/><path d="M-13-5H11M3-13l8 8-8 8" fill="none" stroke="${INK}" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/>`),
 bot=(x,y,k)=>icon(x,y,k,`<path d="M0-20v-9" stroke="${INK}" stroke-width="5"/><circle cy="-31" r="5" fill="var(--l7)"/>${flat(-25,-20,50,40,INK,11)}<circle cx="-10" cy="-2" r="5.500" fill="var(--l7)"/><circle cx="10" cy="-2" r="5.500" fill="var(--l7)"/><path d="M-9 11H9" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`),
 sheet=(x,y,k)=>icon(x,y,k,`<path d="M-15-20H6l10 10v30h-31z" fill="#fff" stroke="${INK}" stroke-width="4.500" stroke-linejoin="round"/><path d="M-7-5H7M-7 3H7M-7 11H2" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>`),
 mark=(x,y,r,ok)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--${ok?'l4':'l7'})" stroke="${INK}" stroke-width="3"/><path d="${ok?`M${x-r*.42} ${y}l${r*.32} ${r*.36} ${r*.55}-${r*.7}`:`M${x-r*.36} ${y-r*.36}l${r*.72} ${r*.72}M${x+r*.36} ${y-r*.36}l${-r*.72} ${r*.72}`}" fill="none" stroke="${INK}" stroke-width="${r*.24}" stroke-linecap="round" stroke-linejoin="round"/>`;

function draw(){
 const e=$('proxy-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,k=sm?.36:mid?.6:.76,pk=sm?.58:mid?.95:1.15,pr=38*pk,ih=95*k,f=sm?12:16,x=[.125,.36,.64,.875].map(u=>u*W),y1=(sm?42:50)+ih/2,y2=y1+ih+(sm?112:62),ym=(y1+y2)/2,H=y2+ih/2+f+(sm?14:20),pw=sm?84:mid?118:128,ph=sm?20:25,lw=sm?4:6,yb=sm?47:mid?64:66,a=.427*W,z=.573*W;
 const T=(X,Y,s,sz=f,an='middle')=>`<text x="${X}" y="${Y}" font-size="${sz}" text-anchor="${an}">${s}</text>`,L=p=>`<path d="M${p.map(q=>q.join(' ')).join('L')}" fill="none" stroke="${INK}" stroke-width="${lw}" stroke-linejoin="round"/>`;
 const xl=sm?x[0]+31:(x[0]+60*k+x[1]-pr)/2,xr=sm?x[3]-30:(x[3]-51*k+x[2]+pr)/2,cw=sm?35:mid?50:56,hp=Math.min(xl,x[0]+28*k+cw/2+6),ly=ih/2+f+(sm?3:6),py=ym+pr+f+(sm?2:5);
 const left=[[[x[0],y1],[xl,y1],[xl,ym],[x[1],ym]],[[x[0],y2],[xl,y2],[xl,ym],[x[1],ym]]],right=[y1,y2].map(y=>[[x[2],ym],[xr,ym],[xr,y],[x[3],y]]),flood=[[W/2,yb],[x[2],yb],[x[2],ym-pr]];
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${flat(0,0,W,H,'#d9e7fd',14)}${flat(0,0,a,H,'#fbe6b4',14)}${flat(z,0,W-z,H,'#d6eee2',14)}
 ${T(sm?8:16,sm?20:28,sm?tr('Company'):tr('The company'),sm?13:18,'start')}${T(W/2,sm?20:28,sm?tr('Internet'):tr('The internet'),sm?12:mid?15:18)}${T(W-(sm?8:16),sm?20:28,sm?tr('Website'):tr('The website'),sm?13:18,'end')}
 ${left.map(L).join('')}${L([[x[1],ym],[x[2],ym]])}${right.map(L).join('')}<g id="proxy-bot">${L(flood)}</g>
 <g id="proxy-bot2">${bot(W/2,yb,sm?.5:mid?.72:.8)}${T(W/2,yb+(sm?24:mid?33:36),tr('Bot'),sm?12:15)}</g>
 ${laptop(x[0]-78*k,y1-50*k,k)}${phone(x[0]-28*k,y2-48*k,k)}${server(x[3]-55*k,y1-50*k,k)}${server(x[3]-55*k,y2-50*k,k)}
 <g id="proxy-pk"></g>${agent(x[1],ym,pk,'var(--sun)')}${agent(x[2],ym,pk,'var(--l2)')}
 ${T(x[0],y1+ly,sm?tr('Laptop'):tr('Your laptop'))}${T(x[0],y2+ly,tr('Phone'))}${T(x[3],y1+ly,sm?tr('Pages'):tr('Server: pages'))}${T(x[3],y2+ly,sm?tr('Photos'):tr('Server: photos'))}
 ${[[1,tr('Forward proxy'),FWD],[2,tr('Reverse proxy'),REV]].map(([i,n,ip])=>T(x[i],py,n)+flat(x[i]-pw/2,py+(sm?5:8),pw,ph,'var(--l3)',12)+T(x[i],py+(sm?5:8)+ph/2+(sm?4:5),ip,sm?12:15)).join('')}<g id="proxy-top"></g>`;
 G={W,sm,k,pr,left:left.map((p,i)=>[[i?hp:xl,p[0][1]],...p.slice(1)]),right:right.map(p=>[...p.slice(0,3),[Math.max(xr,x[3]-51*k-cw/2-2),p[3][1]]]),flood,mid:[[x[1],ym],[x[2],ym]],x,ym,rest:[W/2,ym],home:[[xl,y1],[hp,y2]],cw,ch:sm?20:30,cf:sm?12:16,br:sm?9:mid?14:16};
 t=st.step;render()}
function render(){
 const s=t==0?0:Math.max(1,Math.ceil(t)),u=t==0?0:t-s+1,g=G,back=p=>[...p].reverse(),out=[];let top='';
 const chip=(p,x,c,o=1)=>out.push(`<g transform="translate(${p[0]} ${p[1]})" opacity="${o}">${flat(-g.cw/2,-g.ch/2,g.cw,g.ch,c,7,`stroke="${INK}" stroke-width="${g.sm?2.500:3}"`)}<text y="${g.cf*.36}" font-size="${g.cf}" text-anchor="middle">${x}</text></g>`);
 const Y='var(--sun)',B='var(--l3)',trip=(who,u)=>{if(u<.45)chip(along(g.left[who],part(u,0,.42)),'GET',Y);else return 1};
 const ret=(who,u)=>{const p=[...back(g.mid),...back(g.left[who]).slice(1,3),g.home[who]],q=along(p,ez(u));chip(q,'200','#fff')};
 const cx=g.x[2]+g.pr*.92,cy=g.ym-g.pr*.95,copy=k=>sheet(cx,cy,(g.sm?.52:.85)*k),bad=[g.x[1]+g.pr*.85,g.ym-g.pr*.9];
 if(s==0)chip(g.home[0],'GET',Y);
 if(s==1&&trip(0,u)){top+=mark(...bad,g.br,1);chip(u<.56?g.mid[0]:along([g.mid[0],g.rest],part(u,.56,1)),'GET',B)}
 if(s==2){if(u<.18)chip(along([g.rest,g.mid[1]],part(u,0,.16)),'GET',B);else if(u<.42)chip(along(g.right[0],part(u,.18,.4)),'GET',B);else if(u<.64)chip(along(back(g.right[0]),part(u,.42,.62)),'200','#fff');else{ret(0,cl((u-.64)/.36))}if(u>.6)top+=copy(Math.min(1,.5+(u-.6)*4))}
 if(s==3){top+=copy(u>.55&&u<.75?1.250:1);if(u<.6){if(trip(1,u/.6*.9))chip(along(g.mid,part(u,.31,.54)),'GET',B)}else ret(1,cl((u-.6)/.4))}
 if(s==4){top+=copy(1);if(u<.55)chip(along(g.left[0],part(u,0,.45)),'GET',Y);else{top+=mark(...bad,g.br,0);chip(along(back(g.left[0]).slice(0,3),part(u,.58,1)),'403','var(--l7)')}}
 if(s==5){top+=copy(1);for(let i=0;i<8;i++){const w=(u-i*.075)/.3,f=i<6?1:i<7?.62:.24;if(w<=0)continue;let p,c='var(--l7)';
   if(i<2&&w>1){if(w>2)continue;p=along(g.right[0],ez(w-1))}else{p=along(g.flood,Math.min(w,f));if(w>=f&&i>=2)c=OFF;if(i>=2&&i<5&&w>1.3)continue}
   const b=g.sm?[17,12]:[30,20];out.push(`<g transform="translate(${p[0]} ${p[1]})">${flat(-b[0]/2,-b[1]/2,b[0],b[1],c,4,`stroke="${INK}" stroke-width="${g.sm?2.500:3}"`)}</g>`)}
  if(u>.45)top+=mark(g.x[2],g.ym-g.pr,g.br,0)}
 $('proxy-pk').innerHTML=out.join('');$('proxy-top').innerHTML=top;$('proxy-bot').style.display=$('proxy-bot2').style.display=s==5?'':'none';
 const key=s==0?'0':s==1?u<.4?'0':u<.95?'1':'1b':s==2?u>.6?'2b':'2':s==3?u<.27?'2b':u<.55?'3':'3b':s==4?u<.5?'z':'4':u<.45?'z':'5';if(key!=shown){shown=key;tell(key)}}
const row=(a,b)=>`<div><span>${a}</span><b>${b}</b></div>`,none=`<div class="one"><b>${tr('Nothing yet')}</b></div>`,LAP='172.16.4.31',PH='172.16.4.32',ok=ip=>['fine',row(tr('Asked by'),ip)+row(tr('Website'),'example.com')+row(tr('Decision'),tr('Allowed'))],vis=row(tr('Visitor'),FWD);
const BOX=trs({0:[['',none],['',none]],z:[['',none],['',none]],1:[ok(LAP),['',none]],'1b':[ok(LAP),['vio',vis+row(tr('That is'),tr('The forward proxy'))]],2:[ok(LAP),['vio',vis+row(tr('Passes to'),tr('Server: pages'))]],'2b':[ok(LAP),['vio',vis+row(tr('Passes to'),tr('Server: pages'))+row(tr('Keeps'),tr('A copy'))]],3:[ok(PH),['',none]],'3b':[ok(PH),['vio',vis+row(tr('Copy'),tr('Yes, still fresh'))+row(tr('Servers'),tr('Nothing to do'))]],
 4:[['bad',row(tr('Asked by'),LAP)+row(tr('Website'),'fake-bank.example')+row(tr('Decision'),tr('Blocked'))],['',`<div class="one"><b>${tr('Nothing arrives here')}</b></div>`]],5:[['',`<div class="one"><b>${tr('Not involved')}</b></div>`],['bad',row(tr('Visitor'),'192.0.2.66')+row(tr('Requests'),tr('600 a minute'))+row(tr('Decision'),tr('Too many, stop'))]]});
const tell=k=>BOX[k].forEach((b,i)=>{const e=$('proxy-'+'ab'[i]);e.className='msg '+b[0];e.innerHTML=`<h3>${i?tr('Reverse proxy'):tr('Forward proxy')}</h3>${b[1]}`});
function go(s){s=Math.max(0,Math.min(5,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('proxy-',5,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`,gauge=`<path d="M-34 20a34 34 0 0 1 68 0z" fill="${INK}"/><path d="M0 18L16-4" stroke="var(--l7)" stroke-width="6" stroke-linecap="round"/><path d="M-22 14a22 22 0 0 1 7-13M-6-7A22 22 0 0 1 4-8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
$('proxy-cast').innerHTML=trs([['var(--sun)',see('-40 -40 80 80',agent(0,0,1,'#fff')),'Forward proxy','The buyer’s agent','Stands in front of the people who ask. It asks for them, with its own address.','All laptops of a company go through it'],['var(--l2)',see('-40 -40 80 80',agent(0,0,1,'#fff')),'Reverse proxy','The seller’s agent','Stands in front of the servers. It takes every question and brings the answer.','The front door of example.com'],['var(--l4)',see('-24 -26 48 52',sheet(0,0,1)),'Cache','The brochure on the desk','A saved copy of an answer. The next person gets it at once.','A photo that everybody opens'],['var(--l7)',see('-36 -18 72 42',gauge.replace('var(--l7)','var(--sun)')),'Rate limit','“You have called enough today”','A maximum number of requests. Who asks too often has to wait.','60 requests a minute']]).map(c=>`<div style="--c:${c[0]}">${c[1]}<h3>${c[2]}</h3><b>${c[3]}</b><p>${c[4]}</p><p class="by"><b>${tr('Example:')}</b> ${c[5]}</p></div>`).join('');

// ---------- the jobs of a reverse proxy ----------
const JOBS=trs([['Open the lock','Every server needs its own certificate, and each one has to lock and unlock all the data.','Only the reverse proxy does it. This is called <b>TLS termination</b>. If the way behind it is not safe, it locks the data again.'],
['Keep copies','A thousand visitors open the same photo, and the server has to send it a thousand times.','The server sends the photo once. The other visitors get the copy. This is called <b>caching</b>.'],
['Slow down bots','A bot tries thousands of passwords, and the server has to answer every time.','After a few attempts the bot has to wait. This is called <b>rate limiting</b>.'],
['Hide the servers','Every server has a public address, so attackers can try each one directly.','Visitors see only one address. How many servers there are, and where, stays hidden.']]);
const job=i=>{$('proxy-pick').innerHTML=JOBS.map((d,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${d[0]}</button>`).join('');$('proxy-both').innerHTML=`<div style="--c:var(--l7)"><h3>${tr('Without a reverse proxy')}</h3><p>${JOBS[i][1]}</p></div><div style="--c:var(--l4)"><h3>${tr('With a reverse proxy')}</h3><p>${JOBS[i][2]}</p></div>`};
$('proxy-pick').onclick=e=>{const b=e.target.closest('button');if(b){st.job=+b.dataset.i;save();job(st.job);$('proxy-pick').children[st.job].focus({preventScroll:true})}};job(st.job);

// ---------- practice: which proxy? ----------
const PR=trs([['A company wants to block dangerous websites for its employees',0,'It stands in front of the employees and checks where they want to go.','Who needs protection here: the people who ask, or the servers?'],['An online shop does not want visitors to see its servers',1,'Visitors only meet the reverse proxy.','It has to stand in front of the servers. Which one does that?'],['A bot sends a thousand requests a minute to your website',1,'It stops the bot before your servers have to work.','The bot is outside, and your website is the target. Who stands in front of it?'],['A school wants all its laptops to go online through one machine',0,'The laptops ask, and the proxy goes online for them.','The laptops are the ones who ask. Who speaks for them?'],['Five servers should use one certificate together',1,'It opens the lock at the front door, for all five.','Certificates belong to the side of the website.'],['The security team wants to know which laptop in the office tried to open a fake bank',0,'All the laptops go through it, so it can keep a list.','Which proxy sees every website that the office opens?']]);
function game(){const n=st.n,end=n==6;$('proxy-q').textContent=end?tr('Now you know who each one speaks for'):PR[n][0];
 $('proxy-opt').innerHTML=end?'':[tr('Forward proxy'),tr('Reverse proxy')].map((o,i)=>`<button data-i="${i}">${o}</button>`).join('');
 $('proxy-bins').innerHTML=[tr('Forward proxy'),tr('Reverse proxy')].map((b,k)=>`<div style="--c:#fff"><h3>${b}</h3>${PR.slice(0,n).filter(j=>j[1]==k).map(j=>`<span>${j[0]}</span>`).join('')}</div>`).join('');
 $('proxy-hint').textContent=n?tr('Correct. {0}',PR[n-1][2]):tr('Ask yourself: who does it speak for?')}
$('proxy-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const j=PR[st.n];
 if(+b.dataset.i==j[1]){st.n++;save();game();($('proxy-opt').children[0]||$('proxy-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('proxy-hint').textContent=j[3]}};
$('proxy-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'You use a forward proxy. Which address does the website see?',o:[['The private address of your laptop','That one stays inside the company.'],['The address of the forward proxy','Yes. The proxy asks with its own address.'],['No address¦quiz','Then the website could not answer.']],a:1},
{q:'Where does a reverse proxy stand?',o:[['In front of the servers','Yes. It is the front door of a website.'],['In front of the employees','That is the forward proxy.'],['Inside every laptop','A proxy stands between the two sides.']],a:0},
{q:'Why can a reverse proxy answer faster than the server?',o:[['It has a better cable','The cable is not the reason.'],['It skips the security checks','It does not have to skip anything.'],['It may still have a copy of the answer','Yes. That is the cache.']],a:2}]);
makeQuiz($('proxy-quiz'),Q,st,save);
lessons.proxy={stop:pl.stop,done:()=>st.n==6&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();if(!shown)tell(0);
const ro=new ResizeObserver(draw);ro.observe($('proxy-scene'));
}

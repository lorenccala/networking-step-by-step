{ // Lesson 18: VPN. From a café, first directly to a website, then through a tunnel to a VPN server. Drawn from one number, t = 0..5.
const VPNIP='192.0.2.20',CAFE='198.51.100.40';
const CAP=trs([['In a café','You use an open Wi-Fi','You do not know who runs this Wi-Fi, or who else is in it. Everything you send goes through it.'],
['Without a VPN','The café sees where you go','Your packet goes straight to the website. The content is locked by HTTPS, but the café still sees which website you visit.'],
['VPN on','A tunnel is built','Your laptop connects to a VPN server. They check each other and agree on a key, much like in TLS. Now there is a <b>tunnel</b>.'],
['In the tunnel','The café sees only the tunnel','Your whole packet is packed into an encrypted one. The café can only see that it goes to the VPN server.'],
['At the other end','The VPN server passes it on','It unpacks your packet and sends it to the website with its own address. The website does not see yours.'],
['For work','The tunnel can lead into a company','With a company VPN, the other end is inside the company. You reach files that are not open to the internet.']]);
const DUR=[0,2800,2000,2600,2400,4200];
let st={step:0,n:0,who:0,ans:[null,null,null]},G,t=0,raf=0,shown='';
const save=()=>{try{localStorage.setItem('net-course-vpn',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-vpn')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,5),n:r(o.n,6),who:r(o.who,3),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2,part=(u,a,b)=>ez(cl((u-a)/(b-a)));
const letter=`${flat(-19,-13,38,26,'var(--sun)',5,`stroke="${INK}" stroke-width="3"`)}<path d="M-18-11L0 3 18-11" fill="none" stroke="${INK}" stroke-width="3"/>`,boxed=flat(-24,-18,48,36,INK,7)+lock(0,1,1,'#fff');

function draw(){
 const e=$('vpn-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,k=sm?.42:mid?.62:.8,rk=sm?.62:mid?.95:1.2,top=sm?48:58,y=top+(sm?46:60)+50*k*.6,x=[.125,.375,.625,.875].map(u=>u*W),ny=y+50*k+(sm?18:24),pw=sm?84:mid?116:126,ph=sm?20:25,H=ny+(sm?36:46),lw=sm?4:6,f=sm?13:16;
 const T=(X,Y,s,id='',z=f,an='middle')=>`<text ${id} x="${X}" y="${Y}" font-size="${z}" text-anchor="${an}">${s}</text>`,b=(x[1]+x[2])/2,c=(x[2]+x[3])/2,l0=x[0]+78*k,v0=x[2]-55*k,v1=x[2]+55*k,w0=x[3]-55*k;
 const pill=(i,s,c,id='')=>flat(x[i]-pw/2,ny+(sm?6:8),pw,ph,c,12,id&&`id="${id}b"`)+T(x[i],ny+(sm?6:8)+ph/2+(sm?4.500:5),s,id&&`id="${id}"`,sm?12:15);
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${flat(0,0,W,H,'#d9e7fd',14)}${flat(0,0,b,H,'#fbe6b4',14)}<g id="vpn-zone">${flat(b,0,W-b,H,'#d6eee2',14)}</g>${T(sm?8:16,sm?20:28,tr('The café'),'',sm?14:18,'start')}${T(W-(sm?8:16),sm?20:28,tr('The internet'),'id="vpn-land"',sm?14:18,'end')}
 <path d="M${l0} ${y}H${x[1]}" stroke="${INK}" stroke-width="${lw}"/><path id="vpn-main" d="M${x[1]} ${y}H${w0}" stroke="${INK}" stroke-width="${lw}"/><path id="vpn-direct" d="M${x[1]} ${y}V${top}H${x[3]}V${y-46*k}" fill="none" stroke="${INK}" stroke-width="${lw}" stroke-linejoin="round"/>
 <g id="vpn-tube"><path stroke="${INK}" stroke-width="${sm?30:mid?42:50}" stroke-linecap="round"/><path stroke="var(--l2)" stroke-width="${sm?23:mid?33:40}" stroke-linecap="round"/></g>
 ${laptop(x[0]-78*k,y-50*k,k)}<g transform="translate(0 0)">${homeRouter(x[1],y-14*rk,rk)}</g><g id="vpn-srv">${server(x[2]-55*k,y-50*k,k)}<circle cx="${x[2]+36*k}" cy="${y-42*k}" r="${sm?11:mid?15:18}" fill="var(--l2)" stroke="${INK}" stroke-width="3"/>${lock(x[2]+36*k,y-42*k+1,sm?.5:mid?.7:.85,INK)}</g>${server(x[3]-55*k,y-50*k,k)}
 ${trs([sm?'Laptop':'Your laptop',sm?'Wi-Fi':'Café Wi-Fi',sm?'VPN':'VPN server','']).map((s,i)=>T(x[i],ny,s,i==3?'id="vpn-goal"':'')).join('')}${pill(0,'10.0.0.23','var(--l4)')}${pill(1,CAFE,'var(--l3)')}${pill(2,VPNIP,'var(--l3)')}${pill(3,'','var(--l3)','vpn-ip')}
 <g id="vpn-pk"></g>`;
 const s0=[l0+(sm?18:30),y],R=[x[1],y],V=[x[2],y],Z=[w0-(sm?14:26),y];
 G={W,sm,sc:sm?.62:mid?.85:1,s0,direct:[s0,R,[x[1],top],[x[3],top],[x[3],y-46*k-(sm?12:20)]],tun:[s0,[v0-(sm?18:32),y]],out:[[v1+(sm?14:26),y],Z],tube:$('vpn-tube').querySelectorAll('path'),l0:l0+(sm?15:mid?21:25)+1,v0:v0-(sm?15:mid?21:25)-1,y,k};
 t=st.step;render()}
function render(){
 const s=t==0?0:Math.max(1,Math.ceil(t)),u=t==0?0:t-s+1,work=t>4,on=t>1;let p=null,wrap=false;
 if(s==0)p=G.s0;
 if(s==1)p=along(G.direct,ez(u));
 if(s==3){wrap=true;p=along(G.tun,part(u,.12,1))}
 if(s==4)p=u<.12?null:along(G.out,part(u,.12,1));
 if(s==5){if(u<.52){wrap=u>.06;p=along(G.tun,part(u,.08,.5))}else p=along(G.out,part(u,.56,1))}
 const g=$('vpn-pk');g.style.display=p?'':'none';if(p){g.setAttribute('transform',`translate(${p[0]} ${p[1]}) scale(${G.sc})`);g.innerHTML=wrap?boxed:letter}
 const grow=s==2?ez(u):1;$('vpn-tube').style.display=on?'':'none';G.tube.forEach(q=>q.setAttribute('d',`M${G.l0} ${G.y}H${G.l0+(G.v0-G.l0)*grow+.1}`));
 $('vpn-direct').style.opacity=on?.18:1;$('vpn-srv').style.opacity=on?1:.3;$('vpn-main').style.opacity=on?1:.18;$('vpn-zone').style.display=work?'':'none';
 $('vpn-land').textContent=work?tr('The company'):tr('The internet');$('vpn-goal').textContent=work?(G.sm||LANG=='sq'&&G.W<700?tr('Files'):tr('Company files')):tr('Website');$('vpn-ip').textContent=work?'172.16.4.20':'203.0.113.10';$('vpn-ipb').setAttribute('fill',work?'var(--l4)':'var(--l3)');
 const a=s==0?0:s==1?u>.3?1:0:s==2?u>.9?2:0:s==3?u>.5?3:2:3,w=s==1&&u>.95?1:s==4&&u>.95?2:s==5?u>.95?3:4:0,key=a+''+w+work;if(key!=shown){shown=key;tell(a,w,work)}}
const row=(a,b)=>`<div><span>${a}</span><b>${b}</b></div>`,none=`<div class="one"><b>${tr('Nothing yet')}</b></div>`;
const tell=(a,w,work)=>{$('vpn-a').className='msg'+(a==1?' bad':a>1?' vio':'');$('vpn-a').innerHTML=`<h3>${tr('The café sees')}</h3>${a==0?none:a==1?row(tr('Goes to'),'example.com')+row(tr('Content'),tr('Locked by HTTPS')):a==2?row(tr('Goes to'),VPNIP)+row(tr('Content'),tr('Encrypted')):row(tr('Goes to'),VPNIP)+row(tr('Content'),tr('Encrypted'))+row(tr('Website'),tr('No idea'))}`;
 $('vpn-b').className='msg'+(w==1?' bad':w==2||w==3?' vio':'');$('vpn-b').innerHTML=`<h3>${work?tr('The company server sees'):tr('The website sees')}</h3>${w==1?row(tr('Visitor'),CAFE)+row(tr('That is'),tr('The café')):w==2?row(tr('Visitor'),VPNIP)+row(tr('That is'),tr('The VPN server')):w==3?row(tr('Visitor'),'172.16.9.30')+row(tr('That is'),tr('An address inside')):none}`};
function go(s){s=Math.max(0,Math.min(5,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('vpn-',5,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const tunnel=`<path d="M-36 30V0a36 34 0 0 1 72 0v30z" fill="${INK}"/><path d="M-22 30V3a22 21 0 0 1 44 0v27z" fill="#fff"/><path d="M-8 30L-3 6H3L8 30z" fill="${INK}"/>`,exit=`${server(-55,-48,1)}<circle cx="42" cy="-34" r="22" fill="var(--l2)" stroke="${INK}" stroke-width="4"/>${lock(42,-33,1.05,INK)}`,
 mask=`<path d="M-34-14q34-14 68 0q2 34-20 34-10 0-14-10-4 10-14 10-22 0-20-34z" fill="${INK}"/><circle cx="-15" cy="0" r="7" fill="#fff"/><circle cx="15" cy="0" r="7" fill="#fff"/>`;
$('vpn-cast').innerHTML=trs([['var(--l2)',see('-40 -38 80 70',tunnel),'Tunnel','The private way','An encrypted connection through the public internet. Others see that it is there, but not what is inside.','Laptop to VPN server'],['var(--l3)',see('-60 -58 126 110',exit),'VPN server','The exit of the tunnel','Unpacks your packets and passes them on to where they should go.',VPNIP],['var(--sun)',see('-28 -22 56 44',boxed),'Packet in a packet','The closed car in the tunnel','Your whole packet, with its address, is hidden inside another one.','Outside: to the VPN server'],['var(--l4)',see('-38 -26 76 50',mask),'New address','You come out somewhere else','Websites see the address of the VPN server, not yours.',tr('A visitor from {0}',VPNIP)]]).map(c=>`<div style="--c:${c[0]}">${c[1]}<h3>${c[2]}</h3><b>${c[3]}</b><p>${c[4]}</p><p class="by"><b>${tr('Example:')}</b> ${c[5]}</p></div>`).join('');

// ---------- who sees what ----------
const WHO=trs([['The café','Which websites you visit, and when.','That you use a VPN. Nothing about the websites.'],['Your internet provider','At home: which websites you visit, and when.','That you use a VPN. Nothing about the websites.'],['The website','The public address of the network you are in, and roughly where that is.','The address of the VPN server. But if you log in, it still knows who you are.'],['The VPN provider','Nothing. It is not involved.','Which websites you visit, and when. So choose a provider that you trust.']]);
const who=i=>{$('vpn-pick').innerHTML=WHO.map((d,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${d[0]}</button>`).join('');$('vpn-both').innerHTML=`<div style="--c:${i==3?'var(--l4)':'var(--l7)'}"><h3>${tr('Without a VPN')}</h3><p>${WHO[i][1]}</p></div><div style="--c:${i==3?'var(--l7)':'var(--l4)'}"><h3>${tr('With a VPN')}</h3><p>${WHO[i][2]}</p></div>`};
$('vpn-pick').onclick=e=>{const b=e.target.closest('button');if(b){st.who=+b.dataset.i;save();who(st.who);$('vpn-pick').children[st.who].focus({preventScroll:true})}};who(st.who);

// ---------- practice: does a VPN help? ----------
const JOB=trs([['You work from home and need a file from a server inside the company',0,'The tunnel leads you into the company network.','The server is not open to the internet. How do you get inside?'],['You open an email attachment with a virus',1,'The virus is on your laptop, and the tunnel does not change that.','The tunnel protects data on the way. Where is the virus?'],['In a hotel, nobody on the Wi-Fi should see which websites you visit',0,'The hotel only sees the tunnel.','What does the owner of the Wi-Fi see when you use a VPN?'],['A fake shop asks for your card number',1,'The data would travel safely, but to the wrong people.','Who receives the card number at the end?'],['You log in to a website with your name, but it should not know who you are',1,'You told it yourself. A new address does not hide that.','What do you tell the website when you log in?'],['A website should not see the public address of your home',0,'It only sees the address of the VPN server.','Which address does the website see at the end of the tunnel?']]);
function game(){const n=st.n,end=n==6;$('vpn-q').textContent=end?tr('Now you know what a VPN can do'):JOB[n][0];
 $('vpn-opt').innerHTML=end?'':[tr('Helps'),tr('Does not help')].map((o,i)=>`<button data-i="${i}">${o}</button>`).join('');
 $('vpn-bins').innerHTML=[tr('A VPN helps'),tr('A VPN does not help')].map((b,k)=>`<div style="--c:#fff"><h3>${b}</h3>${JOB.slice(0,n).filter(j=>j[1]==k).map(j=>`<span>${j[0]}</span>`).join('')}</div>`).join('');
 $('vpn-hint').textContent=n?tr('Correct. {0}',JOB[n-1][2]):tr('Think of what the tunnel protects: the way from you to the VPN server.')}
$('vpn-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const j=JOB[st.n];
 if(+b.dataset.i==j[1]){st.n++;save();game();($('vpn-opt').children[0]||$('vpn-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('vpn-hint').textContent=j[3]}};
$('vpn-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'From where to where does the tunnel go?',o:[['From your device to the VPN server','Yes. After that, your data travels normally again.'],['From your device to every website','The tunnel ends at the VPN server. HTTPS protects the rest of the way.'],['From the café to your home','Your home is not involved, unless you run a VPN server there.']],a:0},
{q:'Which address does a website see when you use a VPN?',o:[['The address of the café','The café is only the start of the way.'],['No address at all','Then it could not send you an answer.'],['The address of the VPN server','Yes. For the website, the visitor comes from there.']],a:2},
{q:'Does a VPN make you anonymous?',o:[['Yes, completely','The VPN provider sees which websites you visit, and logins and cookies still give you away.'],['No, it only moves the trust to somebody else','Yes. The VPN provider now sees what your internet provider saw before.'],['Only at night','The time makes no difference.']],a:1}]);
makeQuiz($('vpn-quiz'),Q,st,save);
lessons.vpn={stop:pl.stop,done:()=>st.n==6&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();if(!shown)tell(0,0,false);
const ro=new ResizeObserver(draw);ro.observe($('vpn-scene'));
}

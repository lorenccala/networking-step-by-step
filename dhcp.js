{ // Lesson 7: DHCP. The server lives inside the router and keeps a list of addresses, like keys at a hotel. Drawn from one number, t = 0..6.
const CAP=trs([['A new guest','Your laptop has no address','It has joined the Wi-Fi, but without an address nobody can send it anything. It needs to check in.'],
['Step 1: ask','“Is there a DHCP server here?”','The laptop does not know who is in charge, so it asks everyone. The phone and the TV ignore the question. The router answers.'],
['Step 2: offer','“How about 192.168.1.10?”','The DHCP server looks at its list, finds a free address, and offers it to your laptop.'],
['Step 3: accept','“Yes please, I’ll take it”','Your laptop accepts the offer. Until now the address was only kept aside.'],
['Step 4: confirm','“Yours for 24 hours”','The server writes it down, and your laptop is connected. The time it may keep the address is called a <b>lease</b>.'],
['Staying longer','Your laptop renews in time','Well before the time runs out, it asks to stay longer. The clock starts again, and you notice nothing.'],
['Check-out','Gone, and the address is free','Your laptop left and did not renew. When the lease ends, 192.168.1.10 is free again for someone else.']]);
const DUR=[0,2000,1700,1500,1700,3600,2600];
let st={step:0,n:0,miss:2,ans:[null,null,null]},G,t=0,raf=0;
const save=()=>{try{localStorage.setItem('net-course-dhcp',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-dhcp')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,6),n:r(o.n,4),miss:r(o.miss,3),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2,HOME='#d6eee2';

function draw(){
 const e=$('dhcp-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,k=sm?.5:mid?.7:.84,cy=sm?32:40,ch=sm?124:136,bot=cy+ch,cx=W/2,bus=bot+(sm?56:72),dy=bus+(sm?64:92),H=dy+50*k+(sm?56:66),lw=sm?4:6,f=sm?13:16;
 const dx=[sm?.19:.17,.5,sm?.81:.83].map(u=>u*W),m=sm?2:14,cw=W-2*m;
 const T=(x,y,s,z=f,a='middle',w='')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" ${w}>${s}</text>`,pw=sm?104:124,ph=sm?21:25;
 const x0=m+(sm?82:mid?130:170),gap=sm?6:10,tw=(m+cw-x0-(sm?8:14)-2*gap)/3,tt=cy+(sm?30:34),th=sm?41:43;
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const dev=[laptop,phone,tv],dw=[156,56,130],ty=dy+50*k+(sm?7:9);
 e.innerHTML=`${flat(0,0,W,H,HOME,0)}${T(sm?8:16,sm?21:27,tr('Your home'),sm?14:18,'start')}
 <g fill="none" stroke="${INK}" stroke-width="${lw}" stroke-linejoin="round"><path d="M${cx} ${bot-10}V${dy}M${cx} ${bus}H${dx[2]}V${dy}"/><path id="dhcp-l" d="M${cx} ${bus}H${dx[0]}V${dy}"/></g>
 ${flat(m,cy,cw,ch,'#fff',14,`stroke="${INK}" stroke-width="${sm?3:4}"`)}${homeRouter(m+(sm?41:mid?65:85),cy+(sm?58:62),sm?.8:mid?1.1:1.35)}${T(m+(sm?41:mid?65:85),cy+ch-(sm?21:23),tr('Router'),sm?13:16)}
 ${T(x0,cy+(sm?20:23),sm?tr('DHCP server (192.168.1.…)'):tr('DHCP server inside the router: its list of addresses'),sm?14:mid?15:17,'start')}
 ${[0,1,2,3,4,5].map(i=>{const x=x0+(i%3)*(tw+gap),y=tt+(i/3|0)*(th+(sm?5:6));return `<g class="kt">${flat(x,y,tw,th,'var(--l4)',8)}${T(x+tw/2,y+(sm?17:18),(sm?'.':'192.168.1.')+(10+i),sm?14:mid?14:16)}${T(x+tw/2,y+(sm?33:35),'',13,'middle','style="font-weight:600"')}</g>`}).join('')}
 ${dx.map((x,i)=>`<g class="dv">${flat(x-dw[i]*k*.45,dy-48*k,dw[i]*k*.9,94*k,HOME,0)}${dev[i](x-dw[i]*k/2,dy-50*k,k)}</g><g class="tg">${flat(x-pw/2,ty,pw,ph,'var(--l4)',13,`stroke="${INK}" stroke-width="0" stroke-dasharray="4 4"`)}${T(x,ty+ph/2+5,i?'192.168.1.1'+i:'',sm?13:15)}</g>`).join('')}
 <g id="dhcp-bar">${flat(dx[0]-pw/2,ty+ph+5,pw,sm?10:12,'#fff',6,`stroke="${INK}" stroke-width="2"`)}<rect x="${dx[0]-pw/2+2}" y="${ty+ph+7}" height="${sm?6:8}" rx="3" fill="${INK}"/>${T(dx[0]+pw/2+7,ty+ph+(sm?15:16),tr('Time left'),13,'start','style="font-weight:600"')}</g>
 ${[0,1,2].map(()=>`<g class="ck"><rect y="-15" height="30" rx="8" stroke="${INK}" stroke-width="3"/><text y="6" font-size="16" text-anchor="middle"></text></g>`).join('')}`;
 const at=dy-50*k-(sm?14:19),up=[[dx[0],at],[dx[0],bus],[cx,bus],[cx,bot+(sm?16:22)]];
 const q=s=>[...e.querySelectorAll(s)];
 G={W,sc:sm?.8:1,up,ph:[...up.slice(0,3),[dx[1],at]],tv:[...up.slice(0,2),[dx[2],bus],[dx[2],at]],pw,ck:q('.ck'),kt:q('.kt'),dv:q('.dv'),tg:q('.tg'),bar:$('dhcp-bar').children[1]};
 t=st.step;render();
}
function card(i,p,s,w,c){const g=G.ck[i];g.style.display=p?'':'none';if(!p)return;
 const hw=w/2*G.sc,x=Math.max(hw+2,Math.min(G.W-hw-2,p[0]));g.setAttribute('transform',`translate(${x} ${p[1]}) scale(${G.sc})`);const r=g.firstChild;r.setAttribute('x',-w/2);r.setAttribute('width',w);r.style.fill=c;g.lastChild.textContent=s}
function render(){
 const s=Math.max(1,Math.ceil(t)),u=t===0?0:t-s+1,Y='var(--sun)',down=v=>along(G.up,1-v),w=204;
 card(0,null);card(1,null);card(2,null);let left=1;
 if(t>0){
  if(s==1){card(1,along(G.ph,ez(u)),'?',32,'#fff');card(2,along(G.tv,ez(u)),'?',32,'#fff');card(0,along(G.up,ez(u)),tr('Is there a DHCP server?'),w,'#fff')}
  else if(s==2)card(0,down(ez(cl((u-.25)/.75))),u<.25?tr('Let me check…'):tr('How about 192.168.1.10?'),w,Y);
  else if(s==3)card(0,along(G.up,ez(u)),tr('Yes please, I’ll take it'),w,'#fff');
  else if(s==4)card(0,down(ez(u)),tr('Yours for 24 hours'),w,Y);
  else if(s==5){left=u<.35?1-u/.35*.5:u<.95?.5:1;
   if(u>.35)card(0,u<.65?along(G.up,ez((u-.35)/.3)):down(ez((u-.65)/.35)),u<.65?tr('May I stay longer?'):tr('Yes, 24 more hours'),w,u<.65?'#fff':Y)}
  else left=1-cl((u-.3)/.6);
 }
 const mine=t>=4&&t<5.97,offer=t>1.98&&t<4,gone=t>5?cl((t-5)*4):0;
 G.kt.forEach((g,i)=>{const who=i==1?tr('Phone'):i==2?'TV':i==0&&mine?tr('Laptop'):'';g.firstChild.style.fill=i==0&&offer&&t>=1.05?Y:who?OFF:'var(--l4)';g.lastChild.textContent=who||(i==0&&offer?tr('Kept aside'):tr('Free'))});
 const g=G.tg[0],has=mine&&t<=6;g.firstChild.style.fill=has?'var(--l4)':'#fff';g.firstChild.setAttribute('stroke-width',has?0:2);g.lastChild.textContent=has?'192.168.1.10':t>5.9?'':tr('No address');
 g.style.opacity=t>=5.97?0:1;G.dv[0].style.opacity=1-gone*.85;
 const l=$('dhcp-l');l.setAttribute('stroke-dasharray',t>=4&&t<=5.05?'none':'3 9');l.style.opacity=1-gone;
 $('dhcp-bar').style.display=t>=4&&t<5.97?'':'none';G.bar.setAttribute('width',Math.max(0,(G.pw-4)*left));
}
function go(s){s=Math.max(0,Math.min(6,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('dhcp-',6,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const key=`${flat(-34,-24,68,48,INK,7)}<rect x="-34" y="-13" width="68" height="9" fill="#fff"/>${flat(-24,6,22,8,'#fff',3)}`,clock=`<circle r="32" fill="${INK}"/><path d="M0-19V0L13 9" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
$('dhcp-cast').innerHTML=trs([['var(--bg)',see('0 0 156 96',laptop(0,0,1)),'Your laptop','The new guest','Arrives without an address and asks for one.','Any device that joins the network'],['var(--l3)',see('-42 -30 84 62',homeRouter(0,0,1)),'DHCP server','The reception','Knows which addresses are free and hands them out.','At home, a program inside your router'],['var(--l4)',see('-38 -34 76 68',key),'IP address','Your room','Yours for now, and nobody else gets the same one.','192.168.1.10'],['var(--sun)',see('-36 -36 72 72',clock),'Lease','How long you can stay','When it ends, you renew it or give the address back.','24 hours']]).map(x=>`<div style="--c:${x[0]}">${x[1]}<h3>${x[2]}</h3><b>${x[3]}</b><p>${x[4]}</p><p class="by"><b>${tr('Example:')}</b> ${x[5]}</p></div>`).join('');

// ---------- the four settings ----------
const SET=trs([['IP address','192.168.1.10','Your room number. Replies are sent here.','var(--l4)','Nothing works. No one can send your laptop a reply, because it has no address.'],
['Subnet mask','255.255.255.0','The size of the building. It tells your laptop which addresses are inside your home. You know it from the last lesson.','var(--l6)','Your laptop cannot tell who is at home and who is outside, so it does not know where to send its packets.'],
['Default gateway','192.168.1.1','The exit door. Packets for the internet go through here: your router.','var(--l7)','The phone and the printer at home still work, but the internet does not. Your laptop cannot find the way out.'],
['DNS server','192.168.1.1','The information desk. It turns names into addresses. You know it from the DNS lesson.','var(--l3)','You are connected, but names like example.com do not open. It looks as if the internet is down.']]);
$('dhcp-set').innerHTML=SET.map((x,i)=>`<li style="--c:${x[3]}"><i>${i+1}</i><h3>${x[0]}</h3><b>${x[1]}</b><div>${x[2]}</div></li>`).join('');
const miss=i=>{$('dhcp-miss').innerHTML=SET.map((x,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${trs(['No IP address','No subnet mask','No default gateway','No DNS server'])[k]}</button>`).join('');$('dhcp-out').textContent=SET[i][4]};
$('dhcp-miss').onclick=e=>{const b=e.target.closest('button');if(b){st.miss=+b.dataset.i;save();miss(st.miss);$('dhcp-miss').children[st.miss].focus({preventScroll:true})}};miss(st.miss);

// ---------- practice: work at reception ----------
const JOB=trs([{q:'A tablet joins the network. Which address do you offer?',o:['192.168.1.11','192.168.1.300','192.168.1.13','203.0.113.10'],a:2,h:['Look at your list. Someone already has that one.','No number in an address can be higher than 255.','','That is a public address, far away from your home. You only give out 192.168.1.10 to 192.168.1.50.'],ok:'Correct. It is in your range, and nobody else has it.'},
{q:'The phone’s lease is running out, and it asks to stay longer. What do you do?',o:['Say no and disconnect it','Let it keep its address for longer','Give it a second address as well'],a:1,h:['The phone is still here and still needs its address.','','One address is enough for one device.'],ok:'Correct. That is a renewal, and it happens in the background.'},
{q:'Your friend went home. The lease of their laptop has ended. What about its address?',o:['Keep it for them forever','Give it to the TV as well','Put it back with the free ones'],a:2,h:['Then you would run out of addresses after enough visitors.','The TV already has an address.',''],ok:'Correct. The next guest can have it.'},
{q:'A games console asks for 192.168.1.12, because it had that address last month. What do you do?',o:['Offer it a different free address','Give 192.168.1.12 to both','Take it away from the TV'],a:0,h:['','Two devices with one address would disturb each other.','The TV is using it, and its lease is still running.'],ok:'Correct. Any free address works just as well.'}]);
function game(){const n=st.n,end=n==4,j=JOB[n];
 $('dhcp-q').textContent=end?tr('Everyone has a room'):j.q;
 $('dhcp-opt').innerHTML=end?'':j.o.map((o,i)=>`<button data-i="${i}">${o}</button>`).join('');
 const L=trs([['10','Laptop'],['11','Phone'],['12','TV'],...(n>0?[['13','Tablet',n==1]]:[]),...(n<3?[['14','Friend’s laptop']]:end?[['14','Games console',1]]:[])]);
 $('dhcp-list').innerHTML=`<h3>${tr('Addresses in use')}</h3><div class="hd"><span>${tr('Device')}</span><span>${tr('Address')}</span></div>${L.map(r=>`<div class="${r[2]?'new':''}"><b>${r[1]}</b><b>192.168.1.${r[0]}</b></div>`).join('')}`;
 $('dhcp-hint').textContent=n?JOB[n-1].ok:tr('Check your list before you answer.')}
$('dhcp-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,j=JOB[st.n];
 if(i==j.a){st.n++;save();game();($('dhcp-opt').children[0]||$('dhcp-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('dhcp-hint').textContent=j.h[i]}};
$('dhcp-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'In most homes, where is the DHCP server?',o:[['Inside the router','Yes. It is a small program that runs there.'],['On the website you visit','A website is on the internet. Addresses for your home are given out at home.'],['Inside every phone and laptop','They are the guests. They ask for an address.']],a:0},
{q:'What is a lease?',o:[['The price you pay for an address','It costs nothing. It is about time.'],['A list of all websites','That is closer to what DNS does.'],['The time a device may keep its address','Yes. The device can renew it before it ends.']],a:2},
{q:'Your laptop reaches the printer at home, but not the internet. Which setting is probably wrong?',o:[['The IP address','Then the printer would not work either.'],['The default gateway','Yes. That is the exit door to the internet.'],['The lease time','A short lease would not block the internet.']],a:1}]);
makeQuiz($('dhcp-quiz'),Q,st,save);
lessons.dhcp={stop:pl.stop,done:()=>st.n==4&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();
const ro=new ResizeObserver(draw);ro.observe($('dhcp-scene'));
}

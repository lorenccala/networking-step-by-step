{ // Lesson 6: NAT. The router sits on the border between home (below) and the internet (above). Drawn from one number, t = 0..6.
const PUB='198.51.100.7';
const DV=[[tr('Laptop'),'192.168.1.10','51000','40001'],[tr('Phone'),'192.168.1.11','51000','40002'],['TV','192.168.1.12','49800','40003']];
const CAP=trs([['The problem','Three devices, one public address','Inside your home, each device has its own private address. On the internet, the whole home has only one: 198.51.100.7.'],
['Going out','Your laptop sends a packet','The label says it is from 192.168.1.10, port 51000. The internet cannot send a reply to that address.'],
['At the router','Write it down, then swap','The router changes both parts of “From”: its own address replaces 192.168.1.10, and a new port, 40001, replaces 51000. It notes this in its list.'],
['On the internet','The website sees only your home','It sees 198.51.100.7, port 40001. It knows nothing about your laptop or port 51000. It does not need to: it simply answers whoever wrote.'],
['Coming back','The reply goes to your router','The website answers to 198.51.100.7, port 40001, because that is what the packet said. Now the router must find out who that is.'],
['At the router','Check the list, then swap back','The line for 40001 says: laptop, port 51000. The router puts the original address and port back, and delivers the packet.'],
['Everyone at once','Each device gets its own number','The laptop and the phone both picked port 51000. That is fine: they are different machines, like room 10 in two buildings. The router gives each its own outside port.']]);
const DUR=[0,1500,1700,1300,1500,2000,6500];
let st={step:0,n:0,ans:[null,null,null]},G,t=0,raf=0;
const save=()=>{try{localStorage.setItem('net-course-nat',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-nat')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,6),n:r(o.n,4),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2;
const HOME='#d6eee2',NET='#d9e7fd';

function draw(){
 const e=$('nat-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,cx=sm?W/2:W*(mid?.36:.39),sy=sm?44:58,by=sm?166:mid?206:216,dy=sm?296:mid?368:386,bus=sm?238:mid?306:320,k=sm?.5:mid?.68:.82,H=sm?512:dy+50*k+62;
 const dx=sm?[.17,.5,.83].map(u=>u*W):[.14,mid?.36:.39,mid?.6:.64].map(u=>u*W),lw=sm?4:6,f=sm?13:16;
 const T=(x,y,s,z=f,a='middle',w='')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" ${w}>${s}</text>`,pill=(x,y,s,c,w=sm?98:120,h=sm?21:25)=>flat(x-w/2,y,w,h,c,13)+T(x,y+h/2+5,s,sm?13:15);
 const zone=W,tb=sm?{x:2,y:376,w:W-4}:{x:W*(mid?.645:.665),y:by-(mid?98:104),w:W*(mid?.355:.335)-3},rh=sm?25:mid?40:42,th=sm?50:56,two=!sm;
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const dev=[laptop,phone,tv],dw=[156,56,130],bh=sm?dy+50*k+42:H;
 e.innerHTML=`${flat(0,0,zone,by,NET,0)}${flat(0,by,zone,bh-by,HOME,0)}<path d="M0 ${by}H${zone}" stroke="${INK}" stroke-width="3"/>
 ${T(sm?8:16,sm?20:28,tr('The internet'),sm?14:18,'start')}${T(sm?8:16,by+(sm?20:28),tr('Your home'),sm?14:18,'start')}
 <g fill="none" stroke="${INK}" stroke-width="${lw}" stroke-linejoin="round"><path d="M${cx} ${sy}V${bus}"/>${dx.map(x=>`<path d="M${cx} ${bus}H${x}V${dy}"/>`).join('')}</g>
 ${flat(cx-50*k,sy-46*k,100*k,94*k,NET,0)}${server(cx-55*k,sy-50*k,k)}${T(cx+55*k+10,sy-(sm?3:5),tr('Website'),f,'start')}${pill(cx+55*k+10+(sm?49:60),sy+(sm?3:4),'203.0.113.10','var(--l3)')}
 ${dx.map((x,i)=>`${flat(x-dw[i]*k*.45,dy-48*k,dw[i]*k*.9,94*k,HOME,0)}${dev[i](x-dw[i]*k/2,dy-50*k,k)}${pill(x,dy+50*k+(sm?6:8),DV[i][1],'var(--l4)')}`).join('')}
 ${flat(cx-(sm?37:52),by-(sm?25:34),sm?74:104,sm?50:68,'#fff',12,`stroke="${INK}" stroke-width="4"`)}${homeRouter(cx,by-(sm?1:2),sm?.72:1)}
 ${T(cx-(sm?44:62),by-(sm?25:34),tr('Router'),f,'end')}${pill(cx-(sm?44:62)-(sm?49:60),by-(sm?20:27),PUB,'var(--l3)')}
 <g>${flat(tb.x,tb.y,tb.w,th+3*rh+(sm?6:10),'#fff',12,`stroke="${INK}" stroke-width="3"`)}${T(tb.x+12,tb.y+(sm?22:25),tr('The router’s list (NAT table)'),sm?14:mid?15:17,'start')}${T(tb.x+13,tb.y+(sm?41:46),tr('Port inside'),13,'start','style="font-weight:600;opacity:.75"')}${T(tb.x+tb.w-(sm?10:mid?10:12),tb.y+(sm?41:46),tr('Port outside'),13,'end','style="font-weight:600;opacity:.75"')}${T(tb.x+13,tb.y+th+(sm?16:20),tr('Empty'),sm?13:15,'start','id="nat-empty" style="font-weight:600;opacity:.7"')}
 ${DV.map((d,i)=>{const y=tb.y+th+i*rh;return `<g class="rw">${flat(tb.x+5,y,tb.w-10,rh-3,'#fff',7)}${two?T(tb.x+13,y+16,d[0],14,'start')+T(tb.x+13,y+33,d[1]+':'+d[2],mid?14:15,'start','style="font-weight:600"'):T(tb.x+12,y+16,d[0],13,'start')+T(tb.x+66,y+16,d[1]+':'+d[2],13,'start','style="font-weight:600"')}${flat(tb.x+tb.w-(sm?68:mid?70:78),y+(sm?1:6),sm?58:mid?60:66,sm?20:26,INK,6)}${T(tb.x+tb.w-(sm?39:mid?40:45),y+(sm?16:24),':'+d[3],sm?13:15,'middle','style="fill:#fff"')}</g>`}).join('')}</g>
 ${[0,1,2].map(()=>`<g class="ck"><rect y="-15" height="30" rx="8" stroke="${INK}" stroke-width="3"/><text y="6" font-size="16" text-anchor="middle"></text></g>`).join('')}`;
 const at=dy-50*k-(sm?14:19);
 G={W,sc:sm?.8:mid?.92:1,lo:[cx,bus-(sm?16:20)],hi:[cx,by-(sm?53:69)],top:[cx,sy+50*k+(sm?15:22)],dev:dx.map(x=>[x,at]),bend:dx.map(x=>[x,bus]),rt:[cx,by],mid:[cx,bus],ck:[...e.querySelectorAll('.ck')],rw:[...e.querySelectorAll('.rw')]};
 t=st.step;render();
}
function card(i,p,s,w,c){const g=G.ck[i];g.style.display=p?'':'none';if(!p)return;
 const hw=w/2*G.sc,x=Math.max(hw+2,Math.min(G.W-hw-2,p[0]));g.setAttribute('transform',`translate(${x} ${p[1]}) scale(${G.sc})`);const r=g.firstChild;r.setAttribute('x',-w/2);r.setAttribute('width',w);r.style.fill=c;g.lastChild.textContent=s}
function render(){
 const s=Math.max(1,Math.ceil(t)),u=t===0?0:t-s+1,GR='var(--l4)',BL='var(--l3)',inn=DV[0][1]+':51000',out=PUB+':40001';let hot=-1;
 card(0,null);card(1,null);card(2,null);
 const up=i=>[G.dev[i],G.bend[i],G.mid,G.lo];
 if(t>0){
 if(s==1)card(0,along(up(0),ez(u)),tr('From {0}',inn),204,GR);
 else if(s==2){const past=u>.5;card(0,along([G.lo,G.rt,G.hi],ez(u)),tr('From {0}',past?out:inn),204,past?BL:GR);if(u>.3)hot=0}
 else if(s==3)card(0,along([G.hi,G.top],ez(u)),tr('From {0}',out),204,BL);
 else if(s==4){const a=cl((u-.2)/.8);card(0,along([G.top,G.hi],ez(a)),(u>.1?tr('To '):tr('From '))+out,204,BL);if(u>=1)hot=0}
 else if(s==5){const past=u>.35;card(0,along([G.hi,G.rt,...up(0).reverse()],ez(u)),tr('To {0}',past?inn:out),204,past?GR:BL);hot=0}
 else [0,1,2].forEach(i=>{ // each trip: device, router, website, router, device
  const a=cl((u-i*.14)/.72),h=[...up(i),G.rt,G.top],go=a<.5,p=along(h,ez(go?a*2:2-a*2)),o=p[1]<G.rt[1]&&p[0]==G.rt[0];card(i,p,':'+DV[i][o?3:2],66,o?BL:GR)});
 }
 $('nat-empty').style.display=t<1.3?'':'none';
 G.rw.forEach((g,i)=>{const on=i?cl((t-5)*7-i*.98):cl((t-1.3)*6);g.style.opacity=on;g.firstChild.style.fill=i==hot?'var(--sun)':'#fff'});
}
function go(s){s=Math.max(0,Math.min(6,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('nat-',6,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const list=flat(-26,-34,52,68,INK,7)+[-18,0,18].map(y=>`<path d="M-15 ${y}h14M8 ${y}h8" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`).join('');
$('nat-cast').innerHTML=trs([['var(--l4)',see('0 0 156 96',laptop(0,0,1)),'Private address','Your desk','Only works inside your home.','192.168.1.10'],['var(--bg)',see('-42 -30 84 62',homeRouter(0,0,1)),'Router','The mailroom','Swaps the address on every packet, in both directions.','The box your provider gave you'],['var(--l3)',see('-48 -30 96 60',cloud(0,0,1)),'Public address','The company’s address','What every website sees. All your devices share it.',PUB],['var(--sun)',see('-34 -38 68 76',list),'NAT table','The mailroom’s list','Notes which device is using which outside port.','Port 40001 is the laptop']]).map(x=>`<div style="--c:${x[0]}">${x[1]}<h3>${x[2]}</h3><b>${x[3]}</b><p>${x[4]}</p><p class="by"><b>${tr('Example:')}</b> ${x[5]}</p></div>`).join('');

// ---------- who knows which port ----------
const nums=(...a)=>a.map(x=>`<mark>${x}</mark>`).join('');
$('nat-knows').innerHTML=trs([['var(--l4)',see('0 0 156 96',laptop(0,0,1)),'Your laptop',nums(51000),'It picked this port, and it waits for the reply there. It never hears about 40001.'],['var(--bg2)',see('-42 -30 84 62',homeRouter(0,0,1)),'The router',nums(51000,40001),'The only one that knows both. That is exactly what its list is for.'],['var(--l3)',see('0 0 110 96',server(0,0,1)),'The website',nums(40001),'It answers to the port it saw. It never hears about 51000.']]).map(x=>`<div style="--c:${x[0]}">${x[1]}<h3>${x[2]}</h3><div class="nums">${tr('Knows {0}',x[3])}</div><p>${x[4]}</p></div>`).join('');

// ---------- what changes on the label ----------
const SW=trs([['Going out',[['From','192.168.1.10:51000',PUB+':40001'],['To','203.0.113.10:443']]],['Coming back',[['From','203.0.113.10:443'],['To',PUB+':40001','192.168.1.10:51000']]]]);
const arrow=`<svg viewBox="0 0 36 24" aria-hidden="true"><path d="M2 12h28M21 3l10 9-10 9" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,tone=a=>a.startsWith('192')?'var(--l4)':'var(--l3)';
const dir=i=>{$('nat-dir').innerHTML=SW.map((x,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${x[0]}</button>`).join('');
 $('nat-swap').innerHTML=`<div class="hdr"><span></span><span>${tr('Before the router')}</span><span></span><span>${tr('After the router')}</span><span></span></div>${SW[i][1].map(r=>`<div><span>${r[0]}</span><b>${r[2]?`<mark style="--c:${tone(r[1])}">${r[1]}</mark>`:r[1]}</b>${arrow}<b>${r[2]?`<mark style="--c:${tone(r[2])}">${r[2]}</mark>`:r[1]}</b><em>${r[2]?`<strong>${tr('Swapped')}</strong>`:tr('Not changed')}</em></div>`).join('')}`};
$('nat-dir').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.i;dir(i);$('nat-dir').children[i].focus({preventScroll:true})}};dir(0);

// ---------- practice: be the router ----------
const NT=[['40001','192.168.1.12:49800'],['40002','192.168.1.10:51000'],['40003','192.168.1.11:51000']];
const WHO=trs([['Laptop','192.168.1.10',see('0 0 156 96',laptop(0,0,1))],['Phone','192.168.1.11',see('0 0 56 96',phone(0,0,1))],['TV','192.168.1.12',see('0 0 130 96',tv(0,0,1))],['Drop it','Nobody asked for it','']]);
const why=i=>tr('Find the port in your list first. Then look for the device with that private address. The {0} is {1}.',i==2?WHO[i][0]:low(WHO[i][0]),WHO[i][1]);
const JOB=trs([{q:tr('A reply arrives, to {0}:40003',PUB),a:1,ok:'Correct. 40003 is 192.168.1.11, the phone.'},{q:tr('A reply arrives, to {0}:40002',PUB),a:0,ok:'Correct. 40002 is 192.168.1.10, the laptop.'},{q:tr('A packet arrives, to {0}:40007',PUB),a:3,ok:'Correct. 40007 is not in the list, so nobody at home asked for it.'},
{q:'The TV sends a new packet, from 192.168.1.12:49900',a:1,opt:['Send it out just as it is','Note it in the list and swap the address','Ask the TV for its public address'],h:['The internet cannot reply to 192.168.1.12. It is a private address.','','The TV has no public address. The whole home shares yours.'],ok:'Correct. The new line is in your list, ready for the reply.'}]);
function game(msg){const n=st.n,end=n==4,j=JOB[n];
 $('nat-q').textContent=end?tr('Nothing got lost'):j.q;$('nat-opt').className='books'+(j?.opt?' one':'');
 $('nat-opt').innerHTML=end?'':j.opt?j.opt.map((o,i)=>`<button data-i="${i}">${o}</button>`).join(''):WHO.map((w,i)=>`<button data-i="${i}">${w[2]}<span>${w[0]}<small>${w[1]}</small></span></button>`).join('');
 $('nat-list').innerHTML=`<h3>${tr('Your list (NAT table)')}</h3><div class="hd"><span>${tr('Port outside')}</span><span>${tr('Address and port inside')}</span></div>${[...NT,...(end?[['40004','192.168.1.12:49900']]:[])].map((r,i)=>`<div class="${i==3?'new':''}"><b>${r[0]}</b><b>${r[1]}</b></div>`).join('')}`;
 $('nat-hint').textContent=msg||(n?JOB[n-1].ok:tr('Read the port at the end, then look in your list.'))}
$('nat-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,j=JOB[st.n];
 if(i==j.a){st.n++;save();game();($('nat-opt').children[0]||$('nat-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('nat-hint').textContent=j.h?j.h[i]:i==3?tr('Check your list again. This port is in it.'):j.a==3?tr('Is that port in your list at all?'):why(i)}};
$('nat-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'Your laptop opens a website. Which address does the website see?',o:[['The laptop’s private address','That one never leaves your home.'],['Your home’s public address','Yes. The router puts it on every packet that goes out.'],['No address at all','Then it could not send a reply.']],a:1},
{q:'Your laptop and phone visit the same website. How does the router keep the replies apart?',o:[['By the outside port in its list','Yes. Each connection gets its own number.'],['By the name of the device','Replies do not contain device names.'],['By who asked first','Replies can come back in any order.']],a:0},
{q:'A packet arrives that nobody at home asked for. What happens?',o:[['It goes to every device','The router does not guess.'],['It goes to the laptop','Nothing in the list points to the laptop.'],['It is dropped','Yes. There is no line in the list, so the router has nowhere to send it.']],a:2}]);
makeQuiz($('nat-quiz'),Q,st,save);
lessons.nat={stop:pl.stop,done:()=>st.n==4&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();
const ro=new ResizeObserver(draw);ro.observe($('nat-scene'));
}

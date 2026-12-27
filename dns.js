{ // Lesson 4: DNS. Drawn from one number, t = 0..8.
const CAP=trs([['The problem','You type a name','Names are easy for people to remember. Your laptop cannot send a packet to a name, though. It needs an IP address.'],
['Your laptop','First, check for a saved answer','If you visited the site recently, the address may still be saved. Not this time.'],
['Asking for help','Ask the resolver','The resolver is your assistant. Your laptop asks it one question and waits. The resolver does all the work from here.'],
['First question','Root says: “Ask the .com server”','Root does not know example.com. It looks only at the ending, finds .com in its list, and says who looks after it.'],
['Second question','.com says: “Ask the site’s DNS server”','The .com server does not have the address either. It finds example.com in its list and says which DNS server the owner uses.'],
['Third question','The site’s DNS server knows','This is the server the owner of example.com uses for its names. It has the real answer: 203.0.113.10.'],
['The answer','Back to your laptop','The resolver passes the address on. Both of them save a copy for next time.'],
['Connected','Now the packet can go','With an address in the header, the packet travels to the website. All of this usually takes a fraction of a second.'],
['Next time','The second visit is quicker','The address is already saved, so your laptop goes straight to the website without asking anyone.']]);
const DUR=[0,900,1500,3000,2600,3000,1600,1700,2600],IPA='203.0.113.10';
let st={step:0,n:0,ans:[null,null,null]},G,t=0,raf=0;
const save=()=>{try{localStorage.setItem('net-course-dns',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-dns')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,8),n:r(o.n,4),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2;

function draw(){
 const e=$('dns-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,H=sm?410:mid?474:516,k=sm?.5:mid?.72:.86,by=sm?74:mid?88:98,ry=sm?190:mid?212:240,m=ry+(sm?66:83),gy=sm?343:mid?386:420,f=sm?13:16;
 const bx=[sm?.165:.17,.5,sm?.835:.83].map(u=>u*W),cx=W/2,lx=W*(sm?.17:.13),wx=W*(sm?.84:.87),lt=gy-50*k,sw=sm?4:6,c=sm?22:34;
 const T=(x,y,s,a='middle',z=f,w='')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" ${w}>${s}</text>`,tw=sm?98:122,th=sm?21:25;
 const sv=sm?126:154,tag=(id,x,y,w=tw)=>`<g id="${id}">${flat(x-w/2,y,w,th,'var(--l3)',13)}${T(x,y+(sm?15:18),'','middle',sm?13:15)}</g>`;
 // lookup lines leave the resolver, turn once, and end behind each server
 const up=[`H${bx[0]+c}L${bx[0]} ${ry-c}V${by}`,`V${by}`,`H${bx[2]-c}L${bx[2]} ${ry-c}V${by}`],ask=`M${lx} ${lt-(sm?16:20)}V${m}H${cx}`;
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const names=trs(sm?[['Root server','Knows .com'],['.com server','Knows its DNS'],['Site’s DNS','Has the address']]:[['Root server','Knows who runs .com'],['.com server','Knows the site’s DNS server'],['Site’s DNS server','Knows the address']]),bk=sm?.62:mid?.82:.95;
 e.innerHTML=`<path id="dns-g" d="M${lx} ${gy}H${wx}" fill="none" stroke-width="${sw}"/>
 <g id="dns-top"><g id="dns-l" fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round">${up.map(d=>`<path d="M${cx} ${ry}${d}"/>`).join('')}<path d="M${lx} ${gy}V${m}H${cx}V${ry}"/></g>${bx.map((x,i)=>book(x,by,bk,['var(--l7)','var(--l6)','var(--l3)'][i])+T(x,by-42*bk-(sm?22:27),names[i][0],'middle',sm?14:18)+T(x,by-42*bk-(sm?8:9),names[i][1],'middle',sm?12:14,'style="font-weight:600;opacity:.75"')).join('')}
 ${resolver(cx,ry,sm?.72:mid?.85:1)}${T(cx+(sm?34:48),ry+(sm?19:26),tr('Resolver'),'start')}${tag('dns-s2',cx+(sm?34:48)+sv/2,ry+(sm?25:33),sv)}</g>
 ${flat(lx-70*k,lt,140*k,94*k,'var(--bg)',0)}${laptop(lx-78*k,lt,k)}${T(lx,gy+50*k+(sm?13:17),tr('Your laptop'))}${tag('dns-s1',Math.max(lx,sv/2+1),gy+50*k+(sm?18:24),sv)}
 ${flat(wx-51*k,lt,102*k,94*k,'var(--bg)',0)}${server(wx-55*k,lt,k)}${T(wx,gy+50*k+(sm?13:17),tr('The website'))}${tag('dns-s3',Math.min(wx,W-tw/2-1),gy+50*k+(sm?18:24))}
 <g id="dns-pk">${flat(-68,-15,136,30,'#fff',8,`stroke="${INK}" stroke-width="3"`)}<text y="6" font-size="16" text-anchor="middle"></text></g>`;
 const mk=d=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);p.L=p.getTotalLength();return p};
 G={W,sc:sm?.8:1,ask:mk(ask),up:up.map(d=>mk(`M${cx} ${m}V${ry}${d.replace(/V[\d.]+$/,'V'+(by+42*bk+(sm?8:12)))}`)),web:mk(`M${lx} ${lt-(sm?16:20)}V${gy}H${wx-55*k-(sm?58:74)}`),pk:$('dns-pk')};
 t=st.step;render();
}
function render(){
 const s=Math.max(1,Math.ceil(t)),u=t===0?0:t-s+1,on=(p,v)=>p.getPointAtLength(p.L*v);
 let p,txt='example.com?',c='#fff';
 if(s==1)p=on(G.ask,0);
 else if(s==2)p=on(G.ask,ez(u));
 else if(s<6){const back=u>.55;p=on(G.up[s-3],back?1-ez((u-.55)/.45):ez(cl(u/.45)));if(back){txt=[tr('Ask .com'),tr('Ask site’s DNS'),IPA][s-3];c=s==5?'var(--l3)':'var(--sun)'}}
 else if(s==6){p=on(G.ask,1-ez(u));txt=IPA;c='var(--l3)'}
 else{const a=s==7?u:cl((u-.35)/.65);p=on(G.web,ez(a));if(s==8&&u<.35)txt='example.com?';else{txt=tr('To {0}',IPA);c='var(--l3)'}}
 G.pk.setAttribute('transform',`translate(${p.x} ${p.y}) scale(${G.sc})`);G.pk.firstChild.style.fill=c;if(G.txt!=txt){G.txt=txt;const b=G.pk.lastChild;b.textContent=txt;const w=Math.max(136,b.getComputedTextLength()+20);G.pk.firstChild.setAttribute('x',-w/2);G.pk.firstChild.setAttribute('width',w)}
 const set=(id,show,s,f)=>{const g=$(id);g.style.display=show?'':'none';g.lastChild.textContent=s;g.firstChild.style.fill=f};
 set('dns-s1',t>=.6,t>=6?tr('Saved {0}',IPA):tr('Nothing saved'),t>7?INK:t>=6?'var(--l3)':'#fff');$('dns-s1').lastChild.style.fill=t>7?'#fff':INK;set('dns-s2',t>=2,t>=5?tr('Saved {0}',IPA):tr('Nothing saved'),t>=5?'var(--l3)':'#fff');set('dns-s3',t>=5,IPA,'var(--l3)');
 const dim=1-.82*cl((t-7)*4);$('dns-top').style.opacity=dim;
 // no direct road to the website until the address is known
 const g=$('dns-g');g.setAttribute('stroke',t>=6?INK:'#a9a59d');g.setAttribute('stroke-dasharray',t>=6?'none':'3 9');
 [...$('dns-l').children].forEach((x,i)=>x.style.stroke=s==i+3&&t>i+2?['var(--l7)','#d99400','#3f7fdc'][i]:INK);
}
function go(s){s=Math.max(0,Math.min(8,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('dns-',8,()=>st.step,s=>{notes(s);return CAP[s]},go);

// ---------- who is who ----------
const see=(box,s)=>`<svg viewBox="${box}" aria-hidden="true">${s}</svg>`;
$('dns-cast').innerHTML=trs([['var(--bg)',see('-40 -40 80 80',resolver(0,0,1)),'Resolver','The assistant','Asks the questions for you and brings back the answer.','Usually your internet provider. Google (8.8.8.8) and Cloudflare (1.1.1.1) run public ones.'],
['var(--l7)',see('-48 -44 96 88',book(0,0,1,'var(--l7)')),'Root server','The front desk','Knows who looks after each ending: .com, .org and so on.','Twelve organisations around the world.'],
['var(--l6)',see('-48 -44 96 88',book(0,0,1,'var(--l6)')),'.com server','The floor desk','Knows which DNS server each .com site uses. Every ending has its own server like this.','For .com, a company called Verisign.'],
['var(--l3)',see('-48 -44 96 88',book(0,0,1,'var(--l3)')),'Site’s DNS server','The right office','Knows the real IP address of the site. It is also called the <b>authoritative server</b>.','The site’s owner, or a company they pay.']]).map(x=>`<div style="--c:${x[0]}">${x[1]}<h3>${x[2]}</h3><b>${x[3]}</b><p>${x[4]}</p><p class="by"><b>${tr('Run by:')}</b> ${x[5]}</p></div>`).join('');

// ---------- what was said, and the list each server keeps ----------
const TALK=trs([[2,'Laptop to resolver','What is the IP address of example.com?'],[3,'Root to resolver','I don’t know, but the .com server can help.'],[4,'.com to resolver','I don’t know, but the site’s DNS server does.'],[5,'Site’s DNS to resolver','It is 203.0.113.10.'],[6,'Resolver to laptop','It is 203.0.113.10.']]);
const LIST=trs({3:['The root server’s list',[['.com','the .com server',1],['.org','the .org server'],['.net','the .net server']]],4:['The .com server’s list',[['bakery.com','the bakery’s DNS server'],['example.com','example.com’s DNS server',1],['travel.com','the travel site’s DNS server']]],5:['The site’s DNS server’s list',[['example.com','203.0.113.10',1],['shop.example.com','203.0.113.25'],['mail.example.com','203.0.113.11']]]});
function notes(s){
 const q=TALK.filter(x=>x[0]<=s);$('dns-talk').innerHTML=q.length?q.map(x=>`<li class="${x[0]==s?'new':''}"><b>${x[1]}</b>${x[2]}</li>`).join(''):`<li>${tr(s?'The laptop found nothing saved, so it has to ask.':'Nobody has asked anything yet.')}</li>`;
 const l=LIST[s];$('dns-lh').textContent=l?l[0]:tr('The list being used');
 $('dns-list').innerHTML=l?l[1].map(r=>`<div class="${r[2]?'hit':''}"><b>${r[0]}</b><span>${r[1]}</span></div>`).join(''):`<p>${tr(s<3?'Each server keeps its own list. You will see it here when it is asked.':s<7?'The lists have done their job. The resolver now has the answer.':'No list is needed now. The laptop has the address.')}</p>`}

// ---------- parts of a name ----------
const NM=[['www','example','com'],['en','wikipedia','org'],['maps','google','com']];
const name=i=>{const [a,b,c]=NM[i];$('dns-pick').innerHTML=NM.map((n,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${n.join('.')}</button>`).join('');
 const dom=b+'.'+c,all=a+'.'+dom;
 $('dns-parts').innerHTML=[['var(--l7)',`<s>${a}.${b}</s><mark>.${c}</mark>`,tr('Like the country'),tr('Who looks after {0}?','.'+c),tr('Root server'),tr('“Ask the {0} server.”','.'+c)],
  ['var(--l6)',`<s>${a}.</s><mark>${dom}</mark>`,tr('Like the city'),tr('Who looks after {0}?',dom),tr('{0} server','.'+c),tr('“Ask {0}’s DNS server.”',dom)],
  ['var(--l3)',`<mark>${all}</mark>`,tr('Like the building'),tr('What is the address of {0}?',all),tr('{0}’s DNS server',dom),tr('“Here is the IP address.”')]]
  .map((x,k)=>`<li style="--c:${x[0]}"><i>${k+1}</i><div class="nm">${x[1]}<small>${x[2]}</small></div><div><small>${tr('Question')}</small>${x[3]}</div><div><small>${tr('{0} answers',x[4])}</small><b>${x[5]}</b></div></li>`).join('')};
$('dns-pick').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.i;name(i);$('dns-pick').children[i].focus({preventScroll:true})}};name(0);

// ---------- practice: be the resolver ----------
const OPT=trs([['Root server','var(--l7)'],['.com server','var(--l6)'],['.org server','var(--l6)'],['example.org’s DNS server','var(--l3)'],['My saved answers','#fff']]);
const MV=trs([{q:'Nothing is saved yet. Who do you ask first?',a:0,log:['Root server','“I don’t know the site, but the .org server can help.”'],h:{1:'You would need to know where the .com server is, and this name does not end in .com.',2:'Good thinking, but you do not know where the .org server is yet. Who knows every ending?',3:'You do not know where that server is yet. Start at the very top.',4:'You looked, and nothing is saved yet.'}},
{q:'Who is next?',a:2,log:['.org server','“I don’t know the address, but example.org’s DNS server does.”'],h:{0:'Root has already told you all it knows.',1:'Look at the ending: www.example.org.',3:'Almost. First someone has to tell you where that server is.',4:'Nothing is saved for this name yet.'}},
{q:'And now?',a:3,log:['example.org’s DNS server','“www.example.org is at 198.51.100.20.”'],h:{0:'Root only knows the endings.',1:'This name does not end in .com.',2:'It has just pointed you to someone else.',4:'You do not have the answer yet.'}},
{q:'A minute later, a phone asks for the same name. What now?',a:4,log:['My saved answers','198.51.100.20, straight away. No questions needed.'],h:{0:'That works, but you already found this answer a minute ago.',2:'That works, but you already found this answer a minute ago.',1:'This name does not end in .com, and you already have the answer.',3:'That works, but there is an even faster way.'}}]);
function game(){const n=st.n,end=n==4;
 $('dns-q').textContent=end?tr('Well done, resolver'):MV[n].q;
 $('dns-opt').innerHTML=end?'':OPT.map((o,i)=>`<button data-i="${i}"><svg viewBox="-48 -44 96 88" aria-hidden="true">${book(0,0,1,o[1])}</svg>${o[0]}</button>`).join('');
 $('dns-log').innerHTML=MV.map((m,i)=>i<n?`<li class="full"><b>${m.log[0]}</b>${m.log[1]}</li>`:`<li>${tr('Answer {0}',i+1)}</li>`).join('');
 $('dns-hint').textContent=tr(end?'Three questions the first time, and none the second time.':n?'Correct. Read the answer you got, then choose again.':'Nobody has told you anything yet. Who sits at the front desk?')}
$('dns-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,m=MV[st.n];
 if(i==m.a){st.n++;save();game();($('dns-opt').children[0]||$('dns-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('dns-hint').textContent=m.h[i]}};
$('dns-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'What does DNS do?',o:[['Turns a name into an IP address','Yes. It works like a contact list: name in, number out.'],['Gives your laptop its own IP address','That is DHCP, which has its own lesson.'],['Makes the connection private','That is the job of TLS, which has its own lesson.']],a:0},
{q:'Nothing is saved. What does the resolver learn from the root?',o:[['The website’s IP address','The root does not know individual websites.'],['Which router to use','DNS does not choose routes. Routers do that.'],['Who looks after the ending, such as .com','Yes. The root points to the next server to ask.']],a:2},
{q:'A site has just moved to a new address, but you still reach the old one. Why?',o:[['The root server is broken','The root only knows about endings, not single websites.'],['The old address is still saved','Yes. It is used until the saved copy expires.'],['Your laptop needs a new IP address','Your own address has nothing to do with it.']],a:1}]);
makeQuiz($('dns-quiz'),Q,st,save);
lessons.dns={stop:pl.stop,done:()=>st.n==4&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();
const ro=new ResizeObserver(draw);ro.observe($('dns-scene'));
}

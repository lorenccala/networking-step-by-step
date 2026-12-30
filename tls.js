{ // Lesson 16: TLS. Hello, certificate, check, key, and then encrypted data. Drawn from one number, t = 0..5.
const CAP=trs([['Before TLS','The line is open, but not protected','TCP has connected your laptop and the server. Everything sent now could be read on the way. So TLS starts first.'],
['Step 1: hello','“Hello. These are the methods I know”','Your browser says which kinds of encryption it can use. This message is called the <b>client hello</b>.'],
['Step 2: certificate','“Hello. Here is my ID card”','The server picks a method and shows its certificate. It says which name it belongs to and who has confirmed that.'],
['Step 3: check','Is this really example.com?','Your browser checks three things: the name, who issued the certificate, and the date. If one is wrong, it shows a warning.'],
['Step 4: secret key','Both sides make the same key','They exchange two open parts, and each side works out the same secret key. The key itself never travels over the line.'],
['Protected','Now the real data can start','Everything is locked and unlocked with this key. When you come back later, a new key is made.']]);
const DUR=[0,1900,3200,1500,3000,3600];
let st={step:0,n:0,risk:0,mix:0,ans:[null,null,null]},G,t=0,raf=0,shown='';
const save=()=>{try{localStorage.setItem('net-course-tls',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-tls')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,5),n:r(o.n,5),risk:r(o.risk,2),mix:r(o.mix,2),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2,part=(u,a,b)=>ez(cl((u-a)/(b-a)));
const keyIcon=(c,w=6)=>`<circle cx="-17" r="11" fill="none" stroke="${c}" stroke-width="${w}"/><path d="M-6 0H27M13 0V10M23 0V10" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const cert=ok=>`${flat(-40,-28,80,56,'#fff',6,`stroke="${INK}" stroke-width="4"`)}<path d="M-27-13H14M-27-1H4M-27 11H-4" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="9" r="13" fill="var(--l4)" stroke="${INK}" stroke-width="3"/>${ok?`<path d="M14 9l5 5 8-9" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`:''}`;

function draw(){
 const e=$('tls-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,k=sm?.5:mid?.72:.92,y=(sm?62:76)+50*k,f=sm?13:16,x1=sm?44:mid?74:96,x2=W-(sm?34:mid?56:74),ly=y+50*k+(sm?20:26),ky=ly+(sm?26:34),H=ky+(sm?20:26),a=x1+78*k+(sm?4:8),b=x2-55*k-(sm?4:8),bw=Math.min(W-8,sm?270:330);
 const T=(x,yy,s,an='middle',id='')=>`<text ${id} x="${x}" y="${yy}" font-size="${f}" text-anchor="${an}">${s}</text>`;
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${flat(W/2-bw/2,4,bw,sm?36:42,'#fff',sm?18:21,`stroke="${INK}" stroke-width="3"`)}<g id="tls-lock">${lock(W/2-bw/2+(sm?25:30),sm?23:27,sm?.8:1,INK)}</g><text x="${W/2-bw/2+(sm?46:54)}" y="${sm?28:31}" font-size="${sm?15:18}">https://example.com</text>
 <path d="M${a} ${y}H${b}" stroke="${INK}" stroke-width="${sm?4:6}" stroke-linecap="round"/><g id="tls-pipe"><path d="M${a} ${y}H${b}" stroke="${INK}" stroke-width="${sm?18:24}" stroke-linecap="round"/><path d="M${a} ${y}H${b}" stroke="var(--l2)" stroke-width="${sm?11:15}" stroke-linecap="round"/></g>
 ${laptop(x1-78*k,y-50*k,k)}${server(x2-55*k,y-50*k,k)}${T(sm?4:x1,ly,tr('Your laptop'),sm?'start':'middle')}${T(sm?W-4:x2,ly,tr('Server'),sm?'end':'middle')}${T((a+b)/2,ly,'','middle','id="tls-state"')}
 ${[x1,x2].map(x=>`<g class="ky" transform="translate(${x} ${ky}) scale(${sm?.8:1.05})">${keyIcon('#8a63d2')}</g>`).join('')}
 <g id="tls-cert"></g>${['#f5a13a','#7bb661'].map(c=>`<circle class="dot2" r="${sm?11:14}" fill="${c}" stroke="${INK}" stroke-width="3"/>`).join('')}
 <g class="ck"><rect y="${sm?-15:-18}" height="${sm?30:36}" rx="8" stroke="${INK}" stroke-width="3"/><g class="lk">${lock(0,1,sm?.6:.75,'#fff')}</g><text y="5" font-size="${sm?14:16}" text-anchor="middle"></text></g>`;
 G={W,sm,a,b,y,x1,x2,ck:e.querySelector('.ck'),ky:e.querySelectorAll('.ky'),dt:e.querySelectorAll('.dot2')};t=st.step;render()}
function card(u,s,c,locked){const g=G.ck;g.style.display=u==null?'none':'';if(u==null)return;const pad=locked?(G.sm?20:26):0,w=s.length*(G.sm?7.6:9)+(G.sm?20:28)+pad;g.setAttribute('transform',`translate(${G.a+w/2+(G.b-G.a-w)*u} ${G.y})`);
 const r=g.firstChild,x=g.lastChild,l=g.children[1];r.setAttribute('x',-w/2);r.setAttribute('width',w);r.style.fill=c;x.textContent=s;x.style.fill=locked?'#fff':INK;x.setAttribute('x',pad/2);l.style.display=locked?'':'none';l.setAttribute('transform',`translate(${-w/2+(G.sm?17:22)} 0)`)}
function render(){
 const s=Math.max(1,Math.ceil(t)),u=t==0?0:t-s+1,sc=G.sm?.72:1,L=G.a+44*sc,R=G.b-44*sc;card(null);let c=null,ok=false,d=null,keys=0;
 if(t>0){
  if(s==1)card(ez(u),G.sm?tr('Client hello'):tr('Client hello: my methods'),'#fff');
  if(s==2){if(u<.44)card(1-part(u,0,.42),tr('Server hello'),'var(--sun)');else c=R+(L-R)*part(u,.46,1)}
  if(s==3){c=L;ok=u>.75}
  if(s==4){d=part(u,0,.62);keys=cl((u-.62)/.25)}
  if(s==5){keys=1;u<.48?card(part(u,0,.46),'7c e1 9a',INK,1):card(1-part(u,.54,1),'d8 22 6e',INK,1)}}
 const ce=$('tls-cert');ce.style.display=c==null?'none':'';if(c!=null){ce.setAttribute('transform',`translate(${c} ${G.y}) scale(${sc})`);ce.innerHTML=cert(ok)}
 G.dt.forEach((q,i)=>{q.style.display=d==null||d>=1?'none':'';if(d!=null)q.setAttribute('transform',`translate(${i?G.b-14-(G.b-G.a-28)*d:G.a+14+(G.b-G.a-28)*d} ${G.y+(i?1:-1)*(G.sm?9:12)*Math.sin(d*Math.PI)*1.3})`)});
 G.ky.forEach(q=>q.style.opacity=keys);const safe=t>4;$('tls-pipe').style.display=safe?'':'none';$('tls-lock').style.opacity=safe?1:.25;$('tls-state').textContent=safe?tr('Protected'):tr('Not protected yet');
 const k=[t>=.97,t>=2,t>=2.75,t>=3.85],key=k.join()+safe;if(key!=shown){shown=key;tell(k,safe)}}
const HS=trs(['Hello','Certificate','Check','Key']);
const tell=(k,safe)=>{$('tls-hs').innerHTML=HS.map((h,i)=>`<li class="${k[i]?'on':''}"><i>${i+1}</i><b>${h}</b></li>`).join('');
 const v=k[2]?' <em>OK</em>':'';$('tls-id').innerHTML=`<h3>${tr('The certificate')}</h3>${k[1]?trs([['Name','example.com'],['Issued by','A trusted authority'],['Valid','60 more days']]).map(r=>`<div><span>${r[0]}</span><b>${r[1]}${v}</b></div>`).join(''):`<div class="one"><b>${tr('Not shown yet')}</b></div>`}`;
 $('tls-key').className='msg'+(k[3]?' vio':'');$('tls-key').innerHTML=`<h3>${tr('The secret key')}</h3>${k[3]?`<div><span>${tr('Laptop')}</span><b>4f 9c e2 17 a8</b></div><div><span>${tr('Server')}</span><b>4f 9c e2 17 a8</b></div><div><span>${tr('On the line')}</span><b>${tr('Never seen')}</b></div>`:`<div class="one"><b>${tr('No key yet')}</b></div>`}`};
function go(s){s=Math.max(0,Math.min(5,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('tls-',5,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const talk=`${flat(-38,-30,46,34,INK,8)}<path d="M-28 2v14l14-14z" fill="${INK}"/>${flat(-8,-6,46,32,'#fff',8,`stroke="${INK}" stroke-width="5"`)}<path d="M-28-18H-3M-28-8H-14M3 6H27M3 15H18" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M3 6H27M3 15H18" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
 office=`<path d="M0-34L38-12H-38z" fill="${INK}"/>${[-28,-9,10].map(x=>flat(x,-8,18,28,INK,2)).join('')}${flat(-38,24,76,9,INK,3)}${[-19,0,19].map(x=>flat(x-3,-4,6,20,'#fff',2)).join('')}`;
$('tls-cast').innerHTML=trs([['var(--sun)',see('-42 -34 84 66',talk),'Handshake','Getting to know each other','A few messages before the real data. Both sides agree on how to protect it.','Client hello, server hello'],['var(--l4)',see('-46 -34 92 68',cert(1)),'Certificate','The ID card','Proves that this server really belongs to this name.','For example.com'],['var(--l3)',see('-42 -38 84 76',office),'Certificate authority','The office that issues ID cards','Checks who owns a name before it signs a certificate. Your browser has a list of the ones it trusts.','Let’s Encrypt, DigiCert'],['var(--l2)',see('-36 -20 72 38',keyIcon(INK,7)),'Session key','A secret code for today','Locks and unlocks the data. Both sides have the same one, and nobody else does.','Only for this visit']]).map(c=>`<div style="--c:${c[0]}">${c[1]}<h3>${c[2]}</h3><b>${c[3]}</b><p>${c[4]}</p><p class="by"><b>${tr('Example:')}</b> ${c[5]}</p></div>`).join('');

// ---------- three protections ----------
const RISK=trs([['Somebody listens','Encryption','They read your password and your messages.','They see only scrambled characters.'],['Somebody changes the message','Integrity','They change “pay 10” to “pay 1000”, and nobody notices.','Every piece carries a kind of seal. If one character is different, the seal is broken and the connection stops.'],['Somebody pretends to be the server','Authentication','You type your password into a copy of the website.','They cannot show a valid certificate for this name, so your browser warns you.']]);
const risk=i=>{$('tls-risks').innerHTML=RISK.map((d,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${d[0]}</button>`).join('');$('tls-both').innerHTML=`<div style="--c:var(--l7)"><h3>${tr('Without TLS')}</h3><p>${RISK[i][2]}</p></div><div style="--c:var(--l4)"><h3>${tr('With TLS: {0}',RISK[i][1].toLowerCase())}</h3><p>${RISK[i][3]}</p></div>`};
$('tls-risks').onclick=e=>{const b=e.target.closest('button');if(b){st.risk=+b.dataset.i;save();risk(st.risk);$('tls-risks').children[st.risk].focus({preventScroll:true})}};risk(st.risk);

// ---------- a shared secret, explained with paint: a mix of three colours is the same in any order ----------
const PUB=[255,214,24],SRV=[54,110,214],MINE=trs([['Red',[222,58,52]],['Green',[46,150,92]],['Violet',[132,72,190]]]);
const rgb=(...c)=>`rgb(${[0,1,2].map(i=>Math.round(c.reduce((a,b)=>a*b[i],1)**(1/c.length))).join(',')})`;
const paint=i=>{const m=MINE[i][1],pot=(c,s)=>`<div><i style="background:${c}"></i><span>${s}</span></div>`,name=MINE[i][0].toLowerCase();
 $('tls-mine').innerHTML=MINE.map((d,k)=>`<button data-i="${k}" aria-pressed="${k==i}"><i style="background:${rgb(d[1])}"></i>${d[0]}</button>`).join('');
 $('tls-paint').innerHTML=trs([['1','Everyone knows the yellow paint. Each side also picks a secret colour and tells nobody.',pot(rgb(m),tr('Your secret: {0}',name)),pot(rgb(SRV),tr('Server’s secret: blue'))],['2','Each side mixes its secret with yellow and sends the mix. A stranger sees both mixes, but cannot take them apart again.',pot(rgb(PUB,m),tr('Your mix, sent openly')),pot(rgb(PUB,SRV),tr('Server’s mix, sent openly'))],['3','Each side adds its own secret to the mix it received. Now both have the same colour, and nobody else does.',pot(rgb(PUB,SRV,m),tr('Yours: the shared key')),pot(rgb(PUB,m,SRV),tr('Server’s: the shared key'))]]).map(r=>`<li><i>${r[0]}</i><p>${r[1]}</p>${r[2]}${r[3]}</li>`).join('')};
$('tls-mine').onclick=e=>{const b=e.target.closest('button');if(b){st.mix=+b.dataset.i;save();paint(st.mix);$('tls-mine').children[st.mix].focus({preventScroll:true})}};paint(st.mix);

// ---------- practice: be the browser ----------
const JOB=trs([{q:'You visit https://example.com',c:['example.com','A trusted authority','40 more days'],a:0,no:'Compare all three lines again. Is anything wrong?',ok:'Correct. Name, authority and date are all fine.'},{q:'You visit https://bank.example',c:['cheap-shop.example','A trusted authority','75 more days'],a:1,no:'Compare the name with the address.',ok:'Correct. This ID card belongs to somebody else.'},{q:'You visit https://library.example',c:['library.example','A trusted authority','Ended 3 days ago'],a:1,no:'Look at the last line.',ok:'Correct. An old ID card does not count, even if the owner is honest.'},{q:'You visit https://mail.example',c:['mail.example','Signed by itself','300 more days'],a:1,no:'Who says that this name is true?',ok:'Correct. Anybody can sign their own ID card. A trusted authority has to do it.'},{q:'You visit https://examp1e.com, with the number 1',c:['examp1e.com','A trusted authority','60 more days'],a:0,no:'The name looks strange, but it is the name you typed. All three checks are fine.',ok:'Correct. The browser can only check the certificate. Noticing a fake name is your job.'}]);
function game(){const n=st.n,end=n==5,j=JOB[Math.min(n,4)];$('tls-q').textContent=end?tr('All certificates checked'):j.q;
 $('tls-opt').innerHTML=end?'':[tr('Accept'),tr('Show a warning')].map((o,i)=>`<button data-i="${i}">${o}</button>`).join('');
 $('tls-list').innerHTML=`<h3>${tr('The server shows this certificate')}</h3>${trs(['Name','Issued by','Valid']).map((r,i)=>`<div><b>${r}</b><b>${j.c[i]}</b></div>`).join('')}`;
 $('tls-hint').textContent=n?JOB[n-1].ok:tr('Check the name, the authority and the date.')}
$('tls-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const j=JOB[st.n];
 if(+b.dataset.i==j.a){st.n++;save();game();($('tls-opt').children[0]||$('tls-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('tls-hint').textContent=j.no}};
$('tls-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'What does a certificate prove?',o:[['That the website is honest','No. A dishonest website can have a valid certificate too.'],['That the server belongs to this name','Yes. A trusted authority has checked it.'],['That the website has no viruses','A certificate says nothing about what is on the website.']],a:1},
{q:'How do both sides get the same secret key?',o:[['Each side works it out from what was exchanged','Yes. Like the paint: the finished colour is never sent.'],['The server sends it over the line','Then everybody listening would have it too.'],['It is printed on the certificate','A certificate is public. Everybody can read it.']],a:0},
{q:'Your browser warns: “Your connection is not private”. What do you do?',o:[['Click it away, it is usually nothing','It can be harmless, but it can also be an attack. You cannot tell from the outside.'],['Type the password a bit faster','Speed does not help. The other side may already be the wrong one.'],['Stop, and do not enter anything','Yes. Check the address, or ask the owner of the website.']],a:2}]);
makeQuiz($('tls-quiz'),Q,st,save);
lessons.tls={stop:pl.stop,done:()=>st.n==5&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();if(!shown)tell([0,0,0,0],false);
const ro=new ResizeObserver(draw);ro.observe($('tls-scene'));
}

{ // Lesson 14: UDP. The same six live pictures travel over TCP (upper line) and UDP (lower line). Both lose picture 3. Drawn from one number, t = 0..5.
const CAP=trs([['The race','Same job, two ways','A phone films a rolling ball and sends six live pictures to your laptop. The upper line uses TCP, the lower line uses UDP.'],
['The start','TCP says hello, UDP just starts','TCP first asks “Can we talk?”. In the same time, UDP has already delivered two pictures.'],
['A loss with UDP','Picture 3 is gone, and UDP goes on','Nobody notices and nobody asks. Picture 4 follows right away. You see a tiny jump, and that is all.'],
['A loss with TCP','TCP holds picture 4 back','TCP loses picture 3 as well. It has picture 4 already, but shows nothing new until 3 has arrived. UDP is still live.'],
['Repair','TCP asks for picture 3 again','The gap gets closed. But this takes time, and the ball has rolled on long ago.'],
['The finish','Complete, or on time','TCP shows all six pictures, but late. UDP has missed one, but it was live the whole time. For a video call, that is better.']]);
const DUR=[0,3400,3400,3400,3000,2400];
let st={step:0,n:0,use:0,ans:[null,null,null]},G,t=0,raf=0,shown='';
const save=()=>{try{localStorage.setItem('net-course-udp',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-udp')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,5),n:r(o.n,6),use:r(o.use,3),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2,part=(u,a,b)=>ez(cl((u-a)/(b-a)));
// one picture of the film, 40x26: the ball rolls from left to right
const pic=i=>`<rect width="40" height="26" rx="2" fill="#cfe2fb"/><path d="M0 21h40v3a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2z" fill="${INK}"/><circle cx="${5+i*6}" cy="16" r="5" fill="${INK}"/><circle cx="${5+i*6+2*Math.cos(i*1.1)}" cy="${16+2*Math.sin(i*1.1)}" r="1.700" fill="#fff"/>`;

function draw(){
 const e=$('udp-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,k=sm?.5:mid?.66:.8,lane=sm?92:mid?108:124,H=lane*2+(sm?10:14),x1=sm?24:mid?38:48,x2=W-(sm?42:mid?58:72),Y=[0,1].map(i=>i*(lane+(sm?10:14))+lane*(sm?.44:.45)),a=x1+28*k+(sm?6:12),b=x2-70*k-(sm?6:10),pw=sm?42:52,ph=sm?46:56,f=sm?15:18;
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${Y.map((y,i)=>`${flat(0,y-lane*(sm?.44:.45),W,lane,'#fff',14)}<path class="ln" d="M${a} ${y}H${b}" stroke="${INK}" stroke-width="${sm?4:6}" stroke-linecap="round"/>${phone(x1-28*k,y-50*k,k)}${laptop(x2-78*k,y-50*k,k)}<text x="${sm?8:14}" y="${y+50*k+(sm?16:20)}" font-size="${f}">${i?'UDP':'TCP'}</text><text class="sy" x="${(a+b)/2}" y="${y+50*k+(sm?16:20)}" font-size="${sm?13:16}" text-anchor="middle"></text>`).join('')}${Y.map(y=>`<path class="xx" d="M${(a+b)/2-13} ${y-13}l26 26m0-26l-26 26" stroke="var(--l7)" stroke-width="${sm?6:8}" stroke-linecap="round"/>`).join('')}
 <g class="ck"><rect y="${sm?-14:-17}" height="${sm?28:34}" rx="8" stroke="${INK}" stroke-width="3"/><text y="5" font-size="${sm?14:16}" text-anchor="middle"></text></g>
 ${[0,1].map(l=>[0,1,2,3,4,5].map(i=>`<g class="pc"><rect x="${-pw/2}" y="${-ph/2}" width="${pw}" height="${ph}" rx="7" fill="${l?'var(--l1)':'var(--l4)'}" stroke="${INK}" stroke-width="3"/><text y="${-ph/2+(sm?15:18)}" font-size="${sm?14:16}" text-anchor="middle">${i+1}</text><g transform="translate(${-pw/2+3} ${ph/2-3-(pw-6)*.65}) scale(${(pw-6)/40})">${pic(i)}</g></g>`).join('')).join('')}`;
 const g=c=>[...e.querySelectorAll(c)];G={W,sm,a,b,Y,pa:a+pw/2,pb:b-pw/2,ck:g('.ck')[0],pc:g('.pc'),ln:g('.ln'),xx:g('.xx'),sy:g('.sy')};t=st.step;render()}
function talk(u,s,c){const g=G.ck;g.style.display=u==null?'none':'';if(u==null)return;const w=s.length*(G.sm?7.3:8.6)+(G.sm?18:26);g.setAttribute('transform',`translate(${G.a+w/2+(G.b-G.a-w)*u} ${G.Y[0]})`);const r=g.firstChild;r.setAttribute('x',-w/2);r.setAttribute('width',w);r.style.fill=c;g.lastChild.textContent=s}
function piece(l,i,u,f=0){const g=G.pc[l*6+i];g.style.display=u==null||f>=1?'none':'';if(u==null)return;g.style.opacity=1-f;g.setAttribute('transform',`translate(${G.pa+(G.pb-G.pa)*u} ${G.Y[l]+f*22}) rotate(${f*10})`)}
// picture i on line l is on its way from a to b (parts of the step); it stays in view a moment, then it is on the laptop
const fly=(l,i,u,a,b,stay)=>{if(u>a&&(u<b+.06||stay))piece(l,i,part(u,a,b))};
const drop=(l,u,a,b)=>{if(u>a&&u<b+.22)piece(l,2,.5*part(u,a,b),cl((u-b)/.22))};
function render(){
 const s=Math.max(1,Math.ceil(t)),u=t==0?0:t-s+1,L=G.sm,Y='var(--sun)';talk(null);for(let i=0;i<12;i++)piece(i/6|0,i%6,null);let x0=0,x1=0;
 if(t>0){
  if(s==1){u<.5?talk(part(u,0,.46),L?'SYN':tr('SYN: Can we talk?'),'#fff'):talk(1-part(u,.54,1),L?'SYN-ACK':tr('SYN-ACK: Yes. Do you hear me?'),Y);fly(1,0,u,0,.5);fly(1,1,u,.4,.92,1)}
  if(s==2){if(u<.34)talk(part(u,0,.32),L?'ACK':tr('ACK: Yes. Let’s start.'),'#fff');fly(0,0,u,.3,.68);fly(0,1,u,.52,.92,1);drop(1,u,0,.3);x1=u>.34;fly(1,3,u,.34,.9,1)}
  if(s==3){drop(0,u,0,.3);x0=u>.34;fly(0,3,u,.34,.9,1);fly(1,4,u,0,.5);fly(1,5,u,.4,.92,1)}
  if(s==4){x0=u<.45;if(u<.46)talk(1-part(u,0,.42),tr('Where is 3?'),Y);fly(0,2,u,.46,.92,1)}
  if(s==5){fly(0,4,u,0,.55);fly(0,5,u,.4,.92,1)}}
 G.ln[0].setAttribute('stroke-dasharray',t>=1.3?'none':'1 13');G.ln[0].style.opacity=t>=1.3?1:.45;G.xx[0].style.display=x0?'':'none';G.xx[1].style.display=x1?'':'none';
 G.sy[0].textContent=t==0?tr('Not connected'):t<1.3?tr('Saying hello'):t<2.9?tr('Sending'):t<3.92?tr('Waiting for picture 3'):t<4.92?tr('Sending the rest'):tr('Complete, but late');G.sy[1].textContent=t==0?tr('Ready'):t<2.92?tr('Live'):tr('Finished, one picture missing');
 const T=[t>=1.68,t>=1.92,t>=3.92,t>=2.9,t>=4.55,t>=4.92],U=[t>=.5,t>=.92,0,t>=1.9,t>=2.5,t>=2.92],track=T.map((v,i)=>v?i==3&&!T[2]?'held':'on':i==2&&t>=2.9?'wait':''),ur=U.map((v,i)=>v?'on':i==2&&t>=1.9?'lost':''),key=track+'|'+ur;if(key!=shown){shown=key;film(track,ur)}}
const NOTE=trs({held:'Held',wait:'Gap',lost:'Lost'});
const film=(track,ur)=>[['udp-t',track],['udp-u',ur]].forEach(([id,r])=>$(id).innerHTML=r.map((c,i)=>`<li class="${c}"><i>${i+1}</i>${c=='on'||c=='held'?`<svg viewBox="0 0 40 26" aria-hidden="true">${pic(i)}</svg>`:''}<b>${NOTE[c]||''}</b></li>`).join(''));
function go(s){s=Math.max(0,Math.min(5,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('udp-',5,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const mic=`${flat(-12,-34,24,42,INK,12)}<path d="M-22-6a22 22 0 0 0 44 0M0 17V31M-14 31H14" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`,
 note=`${flat(-27,-32,54,64,INK,7)}<path d="M-15-15H15M-15 0H15M-15 15H3" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
 mute=`<path d="M-34-11H-20L4-28V28L-20 11H-34z" fill="${INK}"/><path d="M14-10L32 10M32-10L14 10" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`,
 clock=`<circle r="31" fill="${INK}"/><path d="M0-19V0L13 9" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
$('udp-cast').innerHTML=trs([['var(--l1)',see('-36 -38 72 74',mic),'No connection','Just starts talking','UDP sends its data straight away, without saying hello first.','No SYN, no SYN-ACK, no ACK'],['var(--sun)',see('-35 -36 70 72',note),'Datagram','One short report','A single packet that makes sense on its own. It does not wait for others.','One moment of your voice'],['var(--bg)',see('-38 -34 76 68',mute),'No repeat','What you missed is gone','If a datagram gets lost, UDP does not notice and does not send it again.','A short crackle in a call'],['var(--l3)',see('-35 -35 70 70',clock),'Low delay','Live, not later','Nothing has to wait, so everything arrives as fast as the network allows.','You hear your friend at once']]).map(c=>`<div style="--c:${c[0]}">${c[1]}<h3>${c[2]}</h3><b>${c[3]}</b><p>${c[4]}</p><p class="by"><b>${tr('Example:')}</b> ${c[5]}</p></div>`).join('');

// ---------- compare ----------
const yes=`<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="14" fill="#1b1a1d"/><path d="M7.500 14.500l4.500 4.500 9-10" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${tr('Yes')}</b>`,no=`<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M8 8l12 12M20 8L8 20" stroke="#8b8790" stroke-width="3.500" stroke-linecap="round"/></svg><b>${tr('No')}</b>`;
$('udp-table').innerHTML=`<div class="hd"><span></span><h3>TCP</h3><h3>UDP</h3></div>${trs([['Says hello first',1,0],['Confirms what has arrived',1,0],['Puts the pieces in order',1,0],['Sends lost pieces again',1,0],['Starts sending at once',0,1],['Never makes new data wait for old data',0,1]]).map(r=>`<div><strong>${r[0]}</strong><p>${r[1]?yes:no}</p><p>${r[2]?yes:no}</p></div>`).join('')}`;

// ---------- uses ----------
const USE=trs([['Video call','A short crackle or a tiny jump','You would not want to hear a word from three seconds ago. The next one is already coming.'],['Online game','Your opponent jumps a tiny bit','The game sends positions many times a second. The next one replaces the lost one.'],['Live stream','A small flicker in the picture','Many live programmes are sent this way. Films you start yourself usually come with TCP, because there is time to load ahead.'],['DNS question','No answer comes','Then your laptop simply asks again. For one short question, a handshake would take longer than the question itself.']]);
const use=i=>{$('udp-pick').innerHTML=USE.map((d,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${d[0]}</button>`).join('');$('udp-lost').innerHTML=`<div style="--c:var(--l1)"><h3>${tr('If one piece gets lost')}</h3><p class="ad">${USE[i][1]}</p></div><div style="--c:var(--l3)"><h3>${tr('Why that is fine')}</h3><p>${USE[i][2]}</p></div>`};
$('udp-pick').onclick=e=>{const b=e.target.closest('button');if(b){st.use=+b.dataset.i;save();use(st.use);$('udp-pick').children[st.use].focus({preventScroll:true})}};use(st.use);

// ---------- practice: TCP or UDP ----------
const JOB=trs([['Sending money with online banking',0,'Every digit has to be right, so the check is worth the time.','A lost digit would be a disaster.'],['Talking to a friend in a voice call',1,'A tiny gap is better than a long pause.','Would you rather hear a tiny gap or wait for old words?'],['Downloading a game',0,'If one piece is missing, the game does not start.','What happens if one piece of the file is missing?'],['Playing that game online',1,'Only the newest position counts.','Think of positions that change many times a second.'],['Sending an email',0,'It may take a second longer, but it must be complete.','Would half an email be all right?'],['A bus sends its position to a live map every second',1,'If one position is lost, the next one comes a second later.','How long is an old position useful?']]);
function game(){const n=st.n,end=n==6;$('udp-q').textContent=end?tr('All sorted'):JOB[n][0];
 $('udp-opt').innerHTML=end?'':['TCP','UDP'].map((o,i)=>`<button data-i="${i}">${o}</button>`).join('');
 $('udp-bins').innerHTML=[tr('TCP: complete'),tr('UDP: on time')].map((b,k)=>`<div style="--c:#fff"><h3>${b}</h3>${JOB.slice(0,n).filter(j=>j[1]==k).map(j=>`<span>${j[0]}</span>`).join('')}</div>`).join('');
 $('udp-hint').textContent=n?tr('Correct. {0}',JOB[n-1][2]):tr('Ask yourself: must it be complete, or must it be on time?')}
$('udp-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const j=JOB[st.n];
 if(+b.dataset.i==j[1]){st.n++;save();game();($('udp-opt').children[0]||$('udp-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('udp-hint').textContent=j[3]}};
$('udp-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'What does UDP leave out?',o:[['The IP address','Then no router could deliver it.'],['The port number','UDP uses ports too. DNS, for example, uses UDP port 53.'],['Hello, confirmations and repeats','Yes. That is why it is so quick.']],a:2},
{q:'One datagram of your video call gets lost. What does UDP do?',o:[['Nothing. The next one follows','Yes. The call goes on without a break.'],['It asks for the lost one again','That is what TCP does.'],['It ends the call','One lost piece is no reason to stop.']],a:0},
{q:'Is UDP better than TCP?',o:[['Yes, because it is faster','Not for a file or an email. There, a missing piece is a real problem.'],['It depends on what you send','Yes. Complete or on time: that is the question.'],['No, because it loses data','For a live call, waiting would be worse than a small gap.']],a:1}]);
makeQuiz($('udp-quiz'),Q,st,save);
lessons.udp={stop:pl.stop,done:()=>st.n==6&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();if(!shown)film(Array(6).fill(''),Array(6).fill(''));
const ro=new ResizeObserver(draw);ro.observe($('udp-scene'));
}

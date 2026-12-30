{ // Lesson 13: TCP. Three greetings open the connection, then a sentence travels in four numbered pieces and one gets lost. Drawn from one number, t = 0..7.
const WORD=tr('Please|do|not|wait').split('|');
const CAP=trs([['Before we start','Nobody is connected yet','Your laptop wants to send a message: “Please do not wait”. First it has to know that the server is there and listening.'],
['Hello, part 1: SYN','“Can we talk?”','The laptop asks for a connection. It is the one who starts, so it is called the <b>client</b>.'],
['Hello, part 2: SYN-ACK','“Yes, I hear you. Do you hear me?”','The server answers and asks back. Now the laptop knows that the way there and the way back both work.'],
['Hello, part 3: ACK','“Yes. Let’s start.”','Now the server knows it too. The connection is open. These three messages are called the <b>three-way handshake</b>.'],
['Numbered pieces','“I got 1 and 2”','Every piece has a number. The server confirms what has arrived. This confirmation is called an <b>ACK</b>.'],
['Something goes wrong','Piece 3 gets lost','Piece 4 arrives, but piece 3 does not. Read it without the word “not”: the message would say the opposite.'],
['TCP notices','“Where is 3?”','The numbers show the gap. The server keeps piece 4, waits, and tells the laptop what is missing.'],
['Send it again','Complete, and in the right order','The laptop sends piece 3 once more. Only now does the server read the message: “Please do not wait”.']]);
const DUR=[0,1700,1700,1700,3600,2800,1700,3300];
let st={step:0,n:0,pace:0,ans:[null,null,null]},G,t=0,raf=0,shown='';
const save=()=>{try{localStorage.setItem('net-course-tcp',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-tcp')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,7),n:r(o.n,5),pace:r(o.pace,3),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2,part=(u,a,b)=>ez(cl((u-a)/(b-a)));

function draw(){
 const e=$('tcp-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,k=sm?.5:mid?.72:.92,y=50*k+(sm?12:16),H=y+50*k+(sm?34:46),x1=sm?44:mid?74:96,x2=W-(sm?34:mid?56:74),f=sm?13:16;
 const T=(x,yy,s,a='middle')=>`<text x="${x}" y="${yy}" font-size="${f}" text-anchor="${a}">${s}</text>`,a=x1+78*k+(sm?4:8),b=x2-55*k-(sm?4:8);
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`<path id="tcp-line" d="M${a} ${y}H${b}" stroke="${INK}" stroke-width="${sm?4:6}" stroke-linecap="round"/>
 ${laptop(x1-78*k,y-50*k,k)}${server(x2-55*k,y-50*k,k)}${T(sm?4:x1,y+50*k+(sm?20:26),tr('Your laptop'),sm?'start':'middle')}${T(sm?W-4:x2,y+50*k+(sm?20:26),tr('Server'),sm?'end':'middle')}${T((a+b)/2,y+50*k+(sm?20:26),'').replace('<text','<text id="tcp-state"')}
 <path id="tcp-x" d="M${(a+b)/2-14} ${y-14}l28 28m0-28l-28 28" stroke="var(--l7)" stroke-width="${sm?6:8}" stroke-linecap="round"/>
 ${[0,1].map(()=>`<g class="ck"><rect y="${sm?-14:-17}" height="${sm?28:34}" rx="8" stroke="${INK}" stroke-width="3"/><text y="5" font-size="${sm?14:16}" text-anchor="middle"></text></g>`).join('')}
 ${WORD.map((w,i)=>{const p=sm?58:76,h=sm?46:58;return`<g class="pc"><rect x="${-p/2}" y="${-h/2}" width="${p}" height="${h}" rx="7" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M${-p/2+1.500} ${-2}V${-h/2+7}q0-5.500 5.500-5.500h${p-14}q5.500 0 5.500 5.500V-2z" fill="var(--l4)"/><text y="${sm?-7:-9}" font-size="${sm?14:17}" text-anchor="middle">${i+1}</text><text y="${sm?15:19}" font-size="${sm?14:17}" text-anchor="middle">${w}</text></g>`}).join('')}`;
 const g=c=>[...e.querySelectorAll(c)],m=sm?31:41;G={W,sm,a,b,y,pa:a+m,pb:b-m,m:(a+b)/2,ck:g('.ck'),pc:g('.pc')};t=st.step;render()}
// a spoken message, u = 0 at the laptop, 1 at the server
function talk(i,u,s,c){const g=G.ck[i];g.style.display=u==null?'none':'';if(u==null)return;const w=s.length*(G.sm?7.3:8.6)+(G.sm?18:26);g.setAttribute('transform',`translate(${G.a+w/2+(G.b-G.a-w)*u} ${G.y})`);const r=g.firstChild;r.setAttribute('x',-w/2);r.setAttribute('width',w);r.style.fill=c;g.lastChild.textContent=s}
function piece(i,u,dy=0,o=1){const g=G.pc[i];g.style.display=u==null?'none':'';if(u==null)return;g.style.opacity=o;g.setAttribute('transform',`translate(${G.pa+(G.pb-G.pa)*u} ${G.y+dy}) rotate(${dy*.35})`)}
function render(){
 const s=Math.max(1,Math.ceil(t)),u=t==0?0:t-s+1,Y='var(--sun)',L=G.sm;talk(0,null);talk(1,null);WORD.forEach((w,i)=>piece(i,null));let lost=0;
 if(t>0){
  if(s==1)talk(0,ez(u),L?'SYN':tr('SYN: Can we talk?'),'#fff');
  if(s==2)talk(0,1-ez(u),L?'SYN-ACK':tr('SYN-ACK: Yes. Do you hear me?'),Y);
  if(s==3)talk(0,ez(u),L?'ACK':tr('ACK: Yes. Let’s start.'),'#fff');
  if(s==4){if(u<.5)piece(0,part(u,0,.38));if(u>.16&&u<.62)piece(1,part(u,.16,.54));if(u>=.62)talk(0,1-part(u,.62,1),tr('Got 1 and 2'),Y)}
  if(s==5){lost=u>.36;const f=cl((u-.34)/.26);if(f<1)piece(2,.5*part(u,0,.34),f*28,1-f);if(u>.3)piece(3,part(u,.3,.9))}
  if(s==6){lost=1-u>.01;talk(0,1-ez(u),tr('Where is 3?'),Y)}
  if(s==7){if(u<.56)piece(2,part(u,0,.48));else talk(0,1-part(u,.6,1),tr('Got all 4'),Y)}}
 const open=t>=2.97,l=$('tcp-line');l.setAttribute('stroke-dasharray',open?'none':'1 13');l.style.opacity=open?1:.45;$('tcp-state').textContent=open?tr('Connected'):tr('Not connected');$('tcp-x').style.display=lost?'':'none';
 const hs=t>=2.97?3:t>=1.97?2:t>=.97?1:0,got=[t>=3.38,t>=3.54,t>=6.48,t>=4.9],key=hs+got.join();if(key!=shown){shown=key;desk(hs,got,got[3])}}
const HS=trs([['SYN','“Can we talk?”'],['SYN-ACK','“Yes. Do you hear me?”'],['ACK','“Yes. Let’s start.”']]);
const desk=(hs,got,gap)=>{$('tcp-hs').innerHTML=HS.map((h,i)=>`<li class="${i<hs?'on':''}"><i>${i+1}</i><b>${h[0]}</b><span>${h[1]}</span></li>`).join('');
 const all=got.every(Boolean);$('tcp-tray').innerHTML=WORD.map((w,i)=>`<li class="${got[i]?'on':gap&&i==2?'gap3':''}"><i>${i+1}</i><b>${got[i]?w:gap&&i==2?tr('Missing'):'…'}</b></li>`).join('');$('tcp-read').textContent=all?tr('Complete. The server can read it now.'):gap?tr('Not complete. The server waits before it reads.'):tr('Here the server puts the pieces in order.')};
function go(s){s=Math.max(0,Math.min(7,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('tcp-',7,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const call=`<path d="M-26-30l12-4 9 19-8 7c4 9 9 14 18 18l7-8 19 9-4 12c-3 8-13 8-20 6-20-6-35-21-41-41-2-7-1-15 8-18z" fill="${INK}" transform="translate(-2 4)"/><path d="M6-28q20 2 22 22M7-15q8 1 10 9" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
 num=`${flat(-32,-24,64,50,INK,8)+flat(-25,2,50,17,'#fff',3)}<text y="-4" font-size="21" font-weight="700" text-anchor="middle" fill="#fff" style="font-family:'Familjen Grotesk',sans-serif">1</text>`,
 tick=`<circle r="29" fill="${INK}"/><path d="M-14 1L-4 11 14-10" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
 redo=`<path d="M20-14A26 26 0 1 0 26 6" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M28-32V-7H4z" fill="${INK}"/>`;
$('tcp-cast').innerHTML=trs([['var(--sun)',see('-38 -38 76 76',call),'Handshake','“Hello, can you hear me?”','Three short messages before anything else. Then both sides are ready.','SYN, SYN-ACK, ACK'],['var(--l4)',see('-36 -30 72 60',num),'Segment','One numbered sentence','A piece of the data with a number on it. It travels inside a packet.','Piece 3 of 4'],['var(--l3)',see('-33 -33 66 66',tick),'ACK','“Got it”','The other side confirms what has arrived. ACK is short for acknowledgement.','“Got 1 and 2”'],['var(--l1)',see('-36 -36 72 72',redo),'Retransmission','“Sorry, say that again”','If a piece gets lost, it is sent once more.','Piece 3 again']]).map(c=>`<div style="--c:${c[0]}">${c[1]}<h3>${c[2]}</h3><b>${c[3]}</b><p>${c[4]}</p><p class="by"><b>${tr('Example:')}</b> ${c[5]}</p></div>`).join('');

// ---------- speed ----------
const PC=trs([['Just connected',2,'Your laptop starts carefully with a few pieces. If all of them are confirmed, it sends more the next time.'],['All is well',8,'Every piece is confirmed quickly, so your laptop sends many pieces before it waits for an answer.'],['The server is busy',3,'The server says how much it can take right now, and your laptop sends no more than that. This is called <b>flow control</b>.'],['The network is crowded',4,'Pieces get lost on the way. Your laptop sees this as a traffic jam and sends about half as much. This is called <b>congestion control</b>.']]);
const pace=i=>{$('tcp-pick').innerHTML=PC.map((p,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${p[0]}</button>`).join('');$('tcp-flow').innerHTML=[...Array(8)].map((x,k)=>`<i class="${k<PC[i][1]?'on':''}">${k<PC[i][1]?k+1:''}</i>`).join('');$('tcp-many').textContent=tr('{0} pieces at once, then wait for the answer',PC[i][1]);$('tcp-why').innerHTML=PC[i][2]};
$('tcp-pick').onclick=e=>{const b=e.target.closest('button');if(b){st.pace=+b.dataset.i;save();pace(st.pace);$('tcp-pick').children[st.pace].focus({preventScroll:true})}};pace(st.pace);

// ---------- practice: be the server ----------
const JOB=trs([{q:'A laptop sends you SYN: “Can we talk?” What do you answer?',o:['ACK','SYN-ACK','Piece 1'],a:1,h:['That only says “yes”. You also want to know if the laptop hears you.','','Nobody is connected yet. Say hello first.'],ok:'Correct. “Yes, I hear you. Do you hear me?”'},
{q:'The connection is open. Pieces 1 and 2 arrive. What do you do?',o:['Nothing, just wait for the rest','Send both pieces back','Confirm: “Got 1 and 2”'],a:2,h:['Then the laptop thinks they are lost and sends them again.','The laptop still has them. It only wants to know if they arrived.',''],ok:'Correct. Without your ACK, the laptop would send them again.'},
{q:'Now piece 4 arrives, but piece 3 is missing. What do you do?',o:['Keep 4 and say that 3 is missing','Read the message without 3','Throw everything away and start again'],a:0,h:['','“Please do wait” is the opposite of what the laptop wrote.','Pieces 1, 2 and 4 are fine. Only one is missing.'],ok:'Correct. Only the missing piece has to travel again.'},
{q:'Piece 3 arrives. A moment later, piece 3 arrives once more. What now?',o:['Put both into the message','Keep one and throw the copy away','Close the connection'],a:1,h:['“Please do not not wait” is wrong too.','','This happens often. It is no reason to stop.'],ok:'Correct. The number shows that you already have it.'},
{q:'A big file arrives, faster than you can save it. What do you do?',o:['Tell the laptop to send less at once','Drop what does not fit and say nothing','Ask the router to slow down'],a:0,h:['','Then the laptop has to send all of it again.','Routers only pass packets on. TCP works between you and the laptop.'],ok:'Correct. That is flow control.'}]);
function game(){const n=st.n,end=n==5,j=JOB[n];
 $('tcp-q').textContent=end?tr('Complete and in order'):j.q;
 $('tcp-opt').innerHTML=end?'':j.o.map((o,i)=>`<button data-i="${i}">${o}</button>`).join('');
 const have=[n>0,n>0,n>2,n>1],nu=[n==1,n==1,n==3,n==2];
 $('tcp-list').innerHTML=`<h3>${tr('On your desk')}</h3><div class="hd"><span>${tr('Piece')}</span><span>${tr('Word')}</span></div>${WORD.map((w,i)=>`<div class="${nu[i]?'new':''}"><b>${i+1}</b><b>${have[i]?w:n==2&&i==2?tr('Missing'):tr('Nothing yet')}</b></div>`).join('')}`;
 $('tcp-hint').textContent=n?JOB[n-1].ok:tr('Think of the start of a phone call.')}
$('tcp-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,j=JOB[st.n];
 if(i==j.a){st.n++;save();game();($('tcp-opt').children[0]||$('tcp-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('tcp-hint').textContent=j.h[i]}};
$('tcp-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'What is the three-way handshake for?',o:[['To choose the fastest route','Routers choose the way.'],['To make sure both sides are ready and hear each other','Yes. SYN, SYN-ACK, ACK, and then the data can start.'],['To encrypt the data','That is the job of TLS, in a later lesson.']],a:1},
{q:'How does TCP notice that a piece is lost?',o:[['Its number is never confirmed','Yes. Without an ACK, the sender sends it again.'],['The router reports every lost packet','Routers often drop packets without saying anything.'],['The user has to complain','You normally notice nothing at all. TCP repairs it.']],a:0},
{q:'Which of these really needs TCP?',o:[['A video call','A short glitch is better than waiting. This is the topic of the next lesson.'],['A fast online game','Old positions are useless a moment later. More in the next lesson.'],['Downloading a file','Yes. One missing piece could break the whole file.']],a:2}]);
makeQuiz($('tcp-quiz'),Q,st,save);
lessons.tcp={stop:pl.stop,done:()=>st.n==5&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();if(!shown)desk(0,[0,0,0,0],false);
const ro=new ResizeObserver(draw);ro.observe($('tcp-scene'));
}

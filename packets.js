{ // Lesson 2: packets. The scene is drawn from one number, t, where t = 0..6 are the seven steps.
const PH=`<rect width="240" height="160" fill="#86c9dc"/><circle cx="196" cy="34" r="17" fill="#fff3cf"/><path d="M20 38q8-14 22-8 12-12 24 2 14-2 14 10H16z" fill="#f4fbfd"/>
<rect y="98" width="240" height="62" fill="#2f7f9c"/><path d="M0 112q15-7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0M0 134q15-7 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0" fill="none" stroke="#8fd0de" stroke-width="3"/>
<path d="M66 160q4-38 34-42 14-14 40-6 34 4 42 48z" fill="#5a4a5e"/><path d="M66 160q4-38 34-42l10 42z" fill="#7a667d"/>
<path d="M104 116l7-78h22l7 78z" fill="#fff"/><path d="M109 62h26l2 18h-30zM106 98h32l2 18h-36z" fill="#e8503a"/><path d="M127 38h6l7 78h-9z" fill="#000" opacity=".16"/>
<rect x="105" y="32" width="34" height="7" rx="2" fill="#3a2f40"/><rect x="112" y="16" width="20" height="16" fill="#ffd96a"/><path d="M108 17l14-13 14 13z" fill="#e8503a"/>
<path d="M192 116h40l-8 14h-24z" fill="#e8503a"/><path d="M211 78v36h-20zM215 86v28h15z" fill="#fff"/>`;
const tile=(k,a='',o=80)=>`<svg viewBox="${(k-1)%3*80} ${k>3?80:0} ${o} ${o}" ${a}>${PH}</svg>`;
const vid=a=>`<svg viewBox="0 0 80 80" ${a}><rect width="80" height="80" fill="#fbd3e7"/><path d="M28 20v40l32-20z" fill="#1b1a1d"/></svg>`;
const CAP=trs([['On the web server','You ask for a photo','It is stored in one piece. Sent as one big block, it would hold up everyone else on the same line.'],
['On the web server','It is cut into pieces','Six here, to keep it simple. A real photo can need thousands.'],
['On the web server','Each piece gets a label','The label is the header. It says where the piece comes from and where it must go. The number shows its place in the photo.'],
['On the way','They share the line','Packets leave one by one and mix with other traffic. The pink ones are your neighbour’s video. Everyone takes turns.'],
['On the way','They can take different paths','Each packet travels on its own. Routers choose the way, and the lines on one route may be slower than on the other.'],
['At your laptop','They arrive out of order','Piece 3 overtook piece 2, and piece 5 overtook piece 4. That is normal.'],
['At your laptop','The photo is whole again','Your laptop uses the numbers to put the pieces in order, and takes the labels off.']]);
const DUR=[0,900,900,3600,2600,3800,1700],ORD=[1,3,2,5,4,6];
let st={step:0,placed:[],fixed:false,ans:[null,null,null]},G,t=0,raf=0;
const save=()=>{try{localStorage.setItem('net-course-packets',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-packets'));if(o&&Array.isArray(o.ans)&&Array.isArray(o.placed))st={step:Math.min(6,Math.max(0,o.step|0)),placed:[1,2,3,4,6].filter(k=>o.placed.includes(k)),fixed:!!o.fixed,ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}

const lerp=(a,b,u)=>a+(b-a)*u,cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2;
// Six photo packets and five video packets, in the order they join the shared line
const PK=[1,2,3,4,5,6].map(k=>({k,i:2*k-2,low:k%2==0})).concat([1,2,3,4,5].map(k=>({k:0,i:2*k-1,low:k%2==1})));
function draw(force){
 const e=$('p-scene'),W=drawWidth(e);if(!W||(!force&&G&&G.W===W))return;
 const sm=W<560,H=sm?400:W<760?410:470,k=sm?.55:W<760?.68:.88;
 const P=(u,v)=>sm?[v*W,u*H]:[u*W,v*H]; // on phones the network runs top to bottom
 const n=sm?{a:[.13,.24],b:[.13,.76],r1:[.3,.5],r2:[.52,.5],lo:[.67,.86],hi:[.67,.14],r3:[.8,.5],c:[.875,.24],d:[.875,.76]}
          :{a:[.08,.24],b:[.08,.78],r1:[.25,.5],r2:[.49,.5],lo:[.635,.86],hi:[.635,.14],r3:[.78,.5],c:[.91,.24],d:[.91,.78]};
 const seg=(p,q)=>`L${P(lerp(p[0],q[0],.28),p[1])}L${P(lerp(p[0],q[0],.72),q[1])}L${P(...q)}`; // metro-style bends
 const path=(...a)=>'M'+P(...a[0])+a.slice(1).map((q,i)=>seg(a[i],q)).join('');
 const at=q=>P(...n[q]),dev=(f,q,w,name)=>{const [x,y]=at(q);return `${flat(x-w*k/2+4,y-50*k-3,w*k-8,98*k,'var(--bg)',0)+f(x-w*k/2,y-50*k,k)}<text class="halo" x="${x}" y="${sm&&(q=='c'||q=='d')?y+50*k+13:y-50*k-(f==server?8:9)}" text-anchor="middle" font-size="${sm?13:15}">${name}</text>`};
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const full=(s,m,d)=>path(n[s],n.r1,n.r2,n[m],n.r3,n[d]),lw=sm?4:6;
 e.innerHTML=`<g id="p-net"><g fill="none" stroke="${INK}" stroke-width="${lw}" stroke-linejoin="round">${['ahic','aloc','bhid','blod'].map(q=>`<path id="p-${q}" d="${full(q[0],q.slice(1,3)=='hi'?'hi':'lo',q[3])}"/>`).join('')}</g><g id="p-pk"></g>
 ${['r1','r2','hi','lo','r3'].map(q=>router(...at(q),sm?.7:W<760?.8:1)).join('')}
 <text x="${at('hi')[0]}" y="${at('hi')[1]+(sm?28:38)}" text-anchor="middle" font-size="${sm?13:15}">${tr('Router')}</text>
 ${dev(server,'a',110,tr('Photo server'))}${dev(server,'b',110,tr('Video server'))}${dev(laptop,'c',156,tr('Your laptop'))}${dev(phone,'d',56,W<760?tr('Neighbour'):tr('Neighbour’s phone'))}</g><g id="p-big"></g>`;
 e.querySelectorAll('.halo').forEach(x=>twoLines(x,2*Math.min(+x.getAttribute('x'),W-x.getAttribute('x'))-4,1.1));
 const len=document.createElementNS('http://www.w3.org/2000/svg','path');len.setAttribute('d',path(n.a,n.r1,n.r2));
 const S3=len.getTotalLength();
 PK.forEach(p=>{p.path=$(`p-${p.k?'a':'b'}${p.low?'lo':'hi'}${p.k?'c':'d'}`);p.T=p.path.getTotalLength();
  const g=document.createElementNS('http://www.w3.org/2000/svg','g'),c=p.k?3:1;
  g.innerHTML=`<g class="h">${flat(-40,-58,80,116,col(c),8,`stroke="${INK}" stroke-width="6"`)}${p.k?`<text x="0" y="${W<760?-25:-28}" font-size="${W<760?44:34}" text-anchor="middle">${p.k}</text>`:''}</g>${p.k?tile(p.k,'x="-40" y="-22" width="80.7" height="80.7"',80.7):vid('x="-40" y="-22" width="80" height="80"')}`;
  p.g=g;p.h=g.firstChild});
 const T=PK[0].T;
 G={W,H,sm,S3,sc:sm?.23:W<760?.27:.34,sp:sm?25:W<760?32:40,T,A:at('a'),C:at('c')};
 G.S4=S3+(T-S3)*.72;G.S5=S3+(T-S3)/.72+11*G.sp;
 G.b0=Math.min(W*.8/240,H*.7/160,1.7);G.b2=Math.min(W*.94/290,H*.9/262,1.3);G.b5=sm?G.b2:Math.min(W*.98/(6*96),1.3);
 t=st.step;render();
}
// Where photo piece k sits when the pieces are shown large
function big(s,k){const c=(k-1)%3-1,r=(k>3?1:0)-.5,cx=G.W/2,cy=G.H/2;
 if(s==0||s==6)return{x:cx+c*80*G.b0,y:cy+(r*80-18)*G.b0,s:G.b0,h:0};
 if(s==1)return{x:cx+c*94*G.b2,y:cy+(r*94-18)*G.b2,s:G.b2,h:0};
 if(s==2)return{x:cx+c*96*G.b2,y:cy+r*132*G.b2,s:G.b2,h:1};
 const o=ORD.indexOf(k);return G.sm?{x:cx+(o%3-1)*96*G.b5,y:cy+((o/3|0)-.5)*132*G.b5,s:G.b5,h:1}:{x:cx+(o-2.5)*96*G.b5,y:cy,s:G.b5,h:1}}
const mid=(a,b,u)=>({x:lerp(a.x,b.x,u),y:lerp(a.y,b.y,u),s:lerp(a.s,b.s,u),h:lerp(a.h,b.h,u)});
function render(){
 const i=Math.min(5,Math.floor(t)),u=t-i,home=q=>({x:q[0],y:q[1],s:G.sc,h:1});
 let net=.13,head=-1,f; // head: how far the first packet has gone; f: large layout, if shown
 if(t<=2)f=k=>mid(big(i,k),big(i+1,k),ez(u));
 else if(i==2){const a=cl(u/.32);net=lerp(.13,1,a);if(a<1)f=k=>mid(big(2,k),home(G.A),ez(a));else head=(u-.32)/.68*G.S3}
 else if(i==3){net=1;head=lerp(G.S3,G.S4,u)}
 else if(i==4&&u<1){const a=cl((u-.62)/.38);net=lerp(1,.13,a);if(a>0)f=k=>mid(home(G.C),big(5,k),ez(a));else head=lerp(G.S4,G.S5,u/.62)}
 else f=k=>{const m=mid(big(5,k),big(6,k),ez(t-5));m.h=cl(1-(t-5)*1.5);return m};
 if(t==3)head=G.S3;
 $('p-net').style.opacity=net;
 PK.forEach(p=>{let q=null;
  if(f){if(p.k)q=f(p.k)}
  else{let s=head-p.i*G.sp;if(p.low&&s>G.S3)s=G.S3+(s-G.S3)*.72;if(s>0&&s<p.T){const z=p.path.getPointAtLength(s);q={x:z.x,y:z.y,s:G.sc,h:1}}}
  const par=$(f?'p-big':'p-pk');if(p.g.parentNode!==par)par.append(p.g);
  p.g.style.display=q?'':'none';if(q){p.g.setAttribute('transform',`translate(${q.x} ${q.y}) scale(${q.s})`);p.h.style.opacity=q.h}});
}
function go(s){s=Math.max(0,Math.min(6,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now();
 const f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+u:s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('p-',6,()=>st.step,s=>CAP[s],go);

// ---------- inside a packet, taking turns ----------
$('p-tile').innerHTML=tile(3);
const lane=a=>[...a].map((c,k)=>`<i class="${c=='M'?'m':''}"><small>${k+1}</small>${c=='M'?tr('Msg'):tr('Photo')}</i>`).join('');
$('p-l1').innerHTML=lane('PPPPPPMM');$('p-l2').innerHTML=lane('PMPMPPPP');

// ---------- practice: pick your packets, then ask for the missing one ----------
const ME='192.168.1.10',IN=[[4,ME],[0,'192.168.1.12'],[1,ME],[6,ME],[0,'192.168.1.11'],[3,ME],[2,ME],[0,'192.168.1.12']];
const FIX=trs([['Ask for the whole photo again','That works, but it wastes time. Five of the six pieces are already here.'],['Ask for piece 5 again','Correct. Only the missing piece is sent again, and the photo is complete.'],['Show the pieces that arrived','Then the photo would have a hole in it. The missing piece can be sent again.']]);
function game(msg){const n=st.placed.length,all=n==5;
 $('p-in').style.display=all?'none':'';
 $('p-in').innerHTML=IN.map(([k,to],i)=>`<button data-i="${i}" class="${st.placed.includes(k)?'used':''}"><span>${tr('To')}<br><b>${to}</b><br>${tr('Piece {0}',k||[0,7,0,0,2,0,0,8][i])}</span>${k?tile(k,'preserveAspectRatio="xMidYMid slice"'):vid('preserveAspectRatio="xMidYMid slice"')}</button>`).join('');
 $('p-board').className='board'+(st.fixed?' full':'');
 $('p-board').innerHTML=[1,2,3,4,5,6].map(k=>`<div>${st.placed.includes(k)||k==5&&st.fixed?tile(k):k}</div>`).join('');
 $('p-ask').innerHTML=all&&!st.fixed?FIX.map((o,i)=>`<button data-i="${i}">${o[0]}</button>`).join(''):'';
 $('p-hint').textContent=msg||(st.fixed?FIX[1][1]:all?tr('All your packets are in place, but piece 5 never arrived. What should the laptop do?'):n?tr('{0} placed. The order you pick them does not matter, because the number shows where each one goes.',n):tr('Look at the “To” line on each packet.'))}
$('p-in').onclick=e=>{const b=e.target.closest('button');if(!b)return;const [k,to]=IN[b.dataset.i];
 if(k){st.placed.push(k);save();game();($('p-ask').querySelector('button')||$('p-in').querySelector('button:not(.used)')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('p-hint').textContent=tr('That one is for {0}, not for you. Your address ends in 10.',to)}};
$('p-ask').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;if(i==1){st.fixed=true;save();game();$('p-again').focus({preventScroll:true})}else $('p-hint').textContent=FIX[i][1]};
$('p-again').onclick=()=>{st.placed=[];st.fixed=false;save();game()};

const Q=trs([{q:'Which part of a packet tells the network where to deliver it?',o:[['The payload','That is the data itself, like the page inside the envelope.'],['The piece number','That helps your laptop sort the pieces once they arrive.'],['The addresses in the header','Yes. The header is the outside of the envelope.']],a:2},
{q:'Pieces arrive in the order 1, 3, 2. What happens?',o:[['The laptop sorts them by number','Yes. Arriving out of order is normal.'],['The photo is broken','No. Every piece is there, and each one has a number.'],['The server sends everything again','There is no need. Nothing is missing.']],a:0},
{q:'How can your photo and a neighbour’s video share one line?',o:[['The video waits until the photo is done','That is what would happen without packets.'],['Their packets take turns','Yes. Small pieces from many people are mixed on the same line.'],['Each one gets its own cable','Not on a shared line. That would need far too many cables.']],a:1}]);
makeQuiz($('p-quiz'),Q,st,save);
lessons.packets={stop:pl.stop,done:()=>st.fixed&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();
const ro=new ResizeObserver(()=>draw());ro.observe($('p-scene'));
}

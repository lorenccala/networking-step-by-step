{ // Lesson 10: MAC addresses. The packet (final address, IP) travels in an envelope (next stop, MAC) that is replaced at every router.
const M={laptop:'0C:4E:1B:72:30:A7',phone:'58:6B:D4:09:5E:C2',tv:'94:1F:60:3A:B5:D8',home:'E0:7A:2C:81:46:F1',prov:'B8:2D:47:6E:90:3F',web:'70:3B:9D:14:E8:05'},WEB='203.0.113.10';
const CAP=trs([['The packet','One final address','Your packet is for the website, 203.0.113.10. But that is far away. Your laptop can only reach the devices in its own network.'],
['Envelope 1','To the home router','So your laptop puts the packet in an envelope for the next stop. On it is the MAC address of your home router.'],
['At the home router','This envelope has done its job','The router takes the packet out and throws the envelope away. It reads the final address: 203.0.113.10.'],
['Envelope 2','To the provider’s router','The home router uses a new envelope, with the MAC address of the next stop. The packet inside is still for 203.0.113.10.'],
['Envelope 3','To the website','The provider’s router does the same. This time the next stop is the website itself.'],
['Arrived','One packet, three envelopes','The final address (IP) stayed the same all the way. The next stop (MAC) was new on every part of the trip.']]);
const DUR=[0,2600,1500,2600,3600,1500];
// what is written on the envelope after each step: [who, address]
const ENV=[null,['your home router',M.home],null,[tr('the provider’s router'),M.prov],[tr('the website'),M.web],null];
let st={step:0,n:0,to:0,pair:2,place:0,ans:[null,null,null]},G,t=0,raf=0,shown=-1;
const save=()=>{try{localStorage.setItem('net-course-mac',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-mac')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,5),n:r(o.n,5),to:r(o.to,2),pair:r(o.pair,5),place:r(o.place,2),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2;
const T=(x,y,s,z,a='middle')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}">${s}</text>`;
// label with a MAC address; two lines on small screens
const tag=(x,y,a,sm)=>sm?flat(x-39,y,78,37,'var(--l2)',9)+T(x,y+16,a.slice(0,9),13)+T(x,y+31,a.slice(9),13):flat(x-76,y,152,25,'var(--l2)',12)+T(x,y+18,a,15);
const paper=`${flat(-16,-11,32,22,'#fff',4,`stroke="${INK}" stroke-width="3"`)}<path d="M-8-3H8M-8 4H3" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
 env=flat(-25,-18,50,36,'var(--l2)',5,`stroke="${INK}" stroke-width="3"`),flap=`<path d="M-24 17L-5 1H5L24 17M-24-16L-13-7M24-16L13-7" fill="none" stroke="${INK}" stroke-width="3"/>`;
// the packet written out: envelope outside, final address inside
const letter=(e,ip,who,all)=>`<div class="fr ${e?'':'open'}"><p>${e?tr('Envelope, next stop: {0}',e[0]):all?tr('All three envelopes, in order'):tr('No envelope at the moment')}${all?[M.home,M.prov,M.web].map((m,i)=>`<b class="us">${i+1}. ${m}</b>`).join(''):`<b>${e?e[1]:'–'}</b>`}</p><div><p>${tr('Packet inside, final address: {0}<b>{1}</b>',who,ip)}</p></div></div>`;

// ---------- the trip ----------
function draw(){
 const e=$('mac-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,k=sm?.44:mid?.66:.86,rk=sm?.85:mid?1.15:1.4,H=sm?212:mid?250:286,y=sm?98:mid?112:128,f=sm?13:16,x=(sm?[.125,.375,.625,.875]:[.12,.38,.635,.88]).map(u=>u*W),z1=x[1],z2=(x[2]+x[3])/2+(sm?0:14),b=y+(sm?34:mid?42:54);
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${flat(0,0,z1,H,'#d6eee2',14)}${flat(z2,0,W-z2,H,'#d9e7fd',14)}${T(sm?8:16,sm?20:28,tr('Your home'),sm?14:18,'start')}${T(W-(sm?8:16),sm?20:28,sm?tr('Website'):tr('Website’s network'),sm?14:mid?14:16,'end')}
 <path d="M${x[0]} ${y}H${x[3]}" stroke="${INK}" stroke-width="${sm?4:6}"/>
 ${flat(x[0]-70*k,y-48*k,140*k,94*k,'#d6eee2',0)}${laptop(x[0]-78*k,y-50*k,k)}${flat(x[3]-50*k,y-48*k,100*k,94*k,'#d9e7fd',0)}${server(x[3]-55*k,y-50*k,k)}
 ${[1,2].map(i=>`<circle class="mr" cx="${x[i]}" cy="${y}" r="${21*rk+5}" fill="none"/>${router(x[i],y,rk)}`).join('')}
 ${trs([sm?'Laptop':'Your laptop',sm?'Home router':'Home router',sm?'Provider':mid?'Provider':'Provider’s router','Website']).map((s,i)=>T(x[i],b+(sm?14:16),s,i==1&&sm?13:f)).join('')}${[M.laptop,M.home,M.prov,M.web].map((a,i)=>tag(x[i],b+(sm?23:27),a,sm)).join('')}
 <g id="mac-old">${env}${flap}</g><g id="mac-pk"><g id="mac-env">${env}</g>${paper}<g id="mac-flap">${flap}</g></g>`;
 const up=21*rk+(sm?17:24);
 G={W,sc:sm?.75:mid?.95:1.15,up,y,x,rt:e.querySelectorAll('.mr')};t=st.step;render()}
function render(){
 const {x,y,up}=G,top=i=>[x[i],y-up],hop=(i,u)=>along([top(i),[x[i],y],[x[i+1],y],top(i+1)],ez(u)),s=Math.max(1,Math.ceil(t)),u=t==0?0:t-s+1;
 let p=top(0),cover=0,old=null;
 if(t>0){
  if(s==1){cover=cl(u/.25);p=hop(0,cl((u-.3)/.7))}
  if(s==2){p=top(1);old=[top(1),u]}
  if(s==3){cover=cl(u/.25);p=hop(1,cl((u-.3)/.7))}
  if(s==4){p=top(2);if(u<.3)old=[top(2),u/.3];else{cover=cl((u-.3)/.15);p=hop(2,cl((u-.5)/.5))}}
  if(s==5){p=top(3);old=[top(3),u]}}
 if(t==1||t==3||t==4)cover=1;
 $('mac-pk').setAttribute('transform',`translate(${p[0]} ${p[1]}) scale(${G.sc})`);
 for(const g of['mac-env','mac-flap']){$(g).style.opacity=cover;$(g).setAttribute('transform',`scale(${1.6-.6*cover})`)}
 const o=$('mac-old');o.style.display=old&&old[1]<1?'':'none';if(old)o.setAttribute('transform',`translate(${old[0][0]+old[1]*34*G.sc} ${old[0][1]-old[1]*16}) rotate(${old[1]*28}) scale(${G.sc})`),o.style.opacity=1-old[1];
 G.rt.forEach((r,i)=>r.style.fill=s==2&&i==0||s==4&&u<.45&&u>0&&i==1?'var(--sun)':'none');
 const k=t==0?0:s==4&&u<.3?2:s;if(k!=shown){shown=k;$('mac-letter').innerHTML=letter(ENV[k],WEB,tr('the website'),k==5)}}
function go(s){s=Math.max(0,Math.min(5,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('mac-',5,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const badge=`${flat(-36,-20,72,48,INK,8)+flat(-9,-30,18,14,INK,4)+flat(-28,-11,24,31,'#fff',3)}<circle cx="-16" cy="0" r="6" fill="${INK}"/><path d="M-25 18a9 10 0 0 1 18 0z" fill="${INK}"/><path d="M4-4H27M4 6H27M4 16H18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
 house=`<path d="M0-32L36-2H28V30H-28V-2H-36z" fill="${INK}"/>${flat(-8,6,16,24,'#fff',2)}`,
 mail=`${flat(-36,-25,72,50,INK,7)}<path d="M-27-13L0 7 27-13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
$('mac-cast').innerHTML=trs([['var(--l2)',see('-38 -32 76 62',badge),'MAC address','Your name','Belongs to the device and normally stays the same, wherever it goes.',M.laptop],['var(--l4)',see('-38 -34 76 66',house),'IP address','Where you live','Says where the device is now. It changes when you join another network.','192.168.1.10'],['var(--sun)',see('-38 -28 76 56',mail),'Frame','The envelope for one stop','Carries the packet to the next device. Outside is a MAC address, inside is the packet.','From your laptop to your router'],['var(--bg)',see('-42 -30 84 62',homeRouter(0,0,1)),'Local network','Everyone in one house','The devices close enough to reach each other without a router in between.','Your devices on the home Wi-Fi']]).map(c=>`<div style="--c:${c[0]}">${c[1]}<h3>${c[2]}</h3><b>${c[3]}</b><p>${c[4]}</p><p class="by"><b>${tr('Example:')}</b> ${c[5]}</p></div>`).join('');

// ---------- at home ----------
const TO=trs([['To the phone',['the phone',M.phone],'192.168.1.11','the phone','The phone is in the same network. So the next stop is also the final destination: both addresses belong to the phone.'],
['To the TV',['the TV',M.tv],'192.168.1.12','the TV','Same again. The TV is in your home, so the envelope goes straight to it.'],
['To a website',['your home router',M.home],WEB,'the website','Look closely: the two addresses belong to different machines. The packet is for the website, but the envelope is for your router, because every trip to the internet starts there.']]);
let D,raf2=0;
function drawHome(){
 const e=$('mac-home'),W=drawWidth(e);if(!W||D&&D.W===W)return;
 const sm=W<560,mid=W<900,k=sm?.5:mid?.72:.88,edge=sm?92:116,bus=edge+(sm?64:84),dy=bus+(sm?52:78),H=dy+50*k+(sm?96:112),f=sm?13:16,cx=W/2,x=(sm?[.165,.5,.835]:[.17,.5,.83]).map(u=>u*W),HOME='#d6eee2',pw=sm?100:124,ty=dy+50*k+(sm?6:8),rk=sm?1.05:1.35;
 const dev=[laptop,phone,tv],dw=[156,56,130],nm=[M.laptop,M.phone,M.tv],sx=sm?W*.8:W*.72;
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${flat(0,0,W,edge,'#d9e7fd',0)}${flat(0,edge,W,H-edge,HOME,0)}${T(sm?8:16,sm?20:28,tr('The internet'),sm?14:18,'start')}${T(sm?8:16,edge+(sm?20:28),tr('Your home'),sm?14:18,'start')}
 <path d="M${sx} ${edge*.5}H${cx}V${bus}M${x[0]} ${dy}V${bus}H${x[2]}V${dy}M${cx} ${bus}V${dy}" fill="none" stroke="${INK}" stroke-width="${sm?4:6}" stroke-linejoin="round"/>
 ${flat(sx-46*k,edge*.5-44*k,92*k,86*k,'#d9e7fd',0)}${server(sx-49*k,edge*.5-44*k,k*.88)}${sm?T(sx,edge-7,WEB,13):flat(sx+54*k,edge*.5-13,118,25,'var(--l3)',12)+T(sx+54*k+59,edge*.5+5,WEB,15)+T(sx+54*k+59,edge*.5-21,tr('Website'),f)}
 ${homeRouter(cx,edge,rk)}${sm?tag(cx+82,edge+12,M.home,1):T(cx+rk*36+14,edge+22,tr('Home router'),f,'start')+tag(cx+rk*36+90,edge+30,M.home,0)}
 ${x.map((q,i)=>flat(q-dw[i]*k*.45,dy-48*k,dw[i]*k*.9,94*k,HOME,0)+dev[i](q-dw[i]*k/2,dy-50*k,k)+flat(q-pw/2,ty,pw,sm?21:25,'var(--l4)',12)+T(q,ty+(sm?15:18),'192.168.1.1'+i,sm?13:15)+tag(q,ty+(sm?26:31),nm[i],sm)).join('')}
 <g id="mac-e">${env}${paper}${flap}</g>`;
 const s=[x[0]+78*k+(sm?6:16),dy],off=sm?17:30,a=[[x[0],dy-50*k-(sm?6:12)],[x[0],bus]];
 D={W,ps:sm?.62:1,path:[[...a,[cx,bus],[cx,dy-50*k-(sm?4:10)]],[...a,[x[2],bus],[x[2],dy-50*k-(sm?4:10)]],[...a,[cx,bus],[cx,edge+26*rk+(sm?13:22)]]]};put(1)}
const put=u=>{const p=along(D.path[st.to],ez(u));$('mac-e').setAttribute('transform',`translate(${p[0]} ${p[1]}) scale(${D.ps})`)};
const send=(i,move)=>{st.to=i;const d=TO[i];$('mac-to').innerHTML=TO.map((q,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${q[0]}</button>`).join('');$('mac-hl').innerHTML=letter(d[1],d[2],d[3]);$('mac-why').textContent=d[4];cancelAnimationFrame(raf2);if(!D)return;
 if(!move||calm.matches)return put(1);const t0=performance.now(),f=n=>{const u=cl((n-t0)/1700);put(u);if(u<1)raf2=requestAnimationFrame(f)};raf2=requestAnimationFrame(f)};
$('mac-to').onclick=e=>{const b=e.target.closest('button');if(b){const i=+b.dataset.i;send(i,true);save();$('mac-to').children[i].focus({preventScroll:true})}};send(st.to);
const ro2=new ResizeObserver(drawHome);ro2.observe($('mac-home'));

// ---------- read a MAC address ----------
const PR=M.laptop.split(':'),bin=c=>parseInt(c,16).toString(2).padStart(4,'0');
const pair=i=>{$('mac-bits').innerHTML=PR.map((p,k)=>`<button data-i="${k}" aria-pressed="${k==i}" class="${k<3?'mk':''}" aria-label="${tr('Pair {0}: {1}',k+1,p)}"><b>${p}</b><span>${(bin(p[0])+bin(p[1])).split('').map(b=>`<i class="${b=='1'?'n':''}"></i>`).join('')}</span></button>`).join('');
 const p=PR[i];$('mac-pair').innerHTML=tr('<b>{0}</b> is {1} and {2}. Each character stands for four bits, so one pair is 8 bits. Six pairs make 48.',p,bin(p[0]),bin(p[1]))};
$('mac-bits').onclick=e=>{const b=e.target.closest('button');if(b){st.pair=+b.dataset.i;save();pair(st.pair);$('mac-bits').children[st.pair].focus({preventScroll:true})}};pair(st.pair);
// ---------- take the laptop somewhere else ----------
const PL=trs([['At home','192.168.1.10'],['At a café','10.0.0.23'],['At the office','172.16.4.8']]);
const place=i=>{$('mac-place').innerHTML=PL.map((p,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${p[0]}</button>`).join('');
 $('mac-both').innerHTML=`<div style="--c:var(--l4)"><h3>${tr('IP address: where it is')}</h3><p class="ad">${PL[i][1]}</p><p>${i?tr('New. DHCP in this network gave it another address.'):tr('Given by DHCP on your home router.')}</p></div><div style="--c:var(--l2)"><h3>${tr('MAC address: which device it is')}</h3><p class="ad">${M.laptop}</p><p>${i?tr('The same as at home. It is still the same laptop.'):tr('It came with the network card.')}</p></div>`};
$('mac-place').onclick=e=>{const b=e.target.closest('button');if(b){st.place=+b.dataset.i;save();place(st.place);$('mac-place').children[st.place].focus({preventScroll:true})}};place(st.place);

// ---------- practice ----------
const JOB=trs([{q:'Your packet is for the phone, 192.168.1.11. What do you write on the envelope?',o:[M.tv,M.phone,M.home,'192.168.1.11'],a:1,h:['That envelope would go to the TV. Check your list.','','The phone is in your own network, so the router is not needed.','That is an IP address. It is already on the packet inside.'],ok:'Correct. The phone is in your home, so the envelope goes straight to it.'},
{q:'This packet is for a website, 203.0.113.10. What do you write on the envelope?',o:[M.phone,'203.0.113.10',M.tv,M.home],a:3,h:['The phone cannot take your packet to the internet.','That is the final address. The envelope needs a MAC address from your own network.','The TV cannot take your packet to the internet.',''],ok:'Correct. The next stop is your router, and it takes care of the rest.'},
{q:'Now you are the router. The envelope with your name has arrived. What next?',o:['Send the same envelope on','Take the packet out and use a new envelope','Write a new final address on the packet'],a:1,h:['It has your own MAC address on it, so it would come straight back to you.','','Then the packet would never reach the website.'],ok:'Correct. Every part of the trip gets its own envelope.'},
{q:'Your laptop moves from your home to a café. Which address has to change?',o:['Only the IP address','Only the MAC address','Both of them'],a:0,h:['','Think of moving to another city. Does your name change?','One of them belongs to the laptop itself, so it can stay the same.'],ok:'Correct. It is in a new place, but it is the same device. (Some devices also change their MAC address in every Wi-Fi, for more privacy. They do not have to.)'},
{q:'Only one of these can be a MAC address. Which one?',o:['0C:4E:1B:72:30:G7','192.168.1.10','70:3B:9D:14:E8:05','58:6B:D4:09:5E'],a:2,h:['Look at the last pair. The letters only go from A to F.','Four numbers with dots: that is an IPv4 address.','','Count the pairs. A MAC address has six.'],ok:'Correct. Six pairs, with only 0 to 9 and A to F.'}]);
function game(){const n=st.n,end=n==5,j=JOB[n];
 $('mac-q').textContent=end?tr('Every envelope found its way'):j.q;
 $('mac-opt').innerHTML=end?'':j.o.map((o,i)=>`<button data-i="${i}">${o}</button>`).join('');
 $('mac-list').innerHTML=`<h3>${tr('Devices in your network')}</h3><div class="hd"><span>${tr('Device')}</span><span>${tr('MAC address')}</span></div>${trs([['Laptop (you)',M.laptop],['Phone',M.phone],['TV',M.tv],['Home router',M.home]]).map(r=>`<div><b>${r[0]}</b><b>${r[1]}</b></div>`).join('')}`;
 $('mac-hint').textContent=n?JOB[n-1].ok:tr('Ask yourself: what is the next stop?')}
$('mac-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,j=JOB[st.n];
 if(i==j.a){st.n++;save();game();($('mac-opt').children[0]||$('mac-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('mac-hint').textContent=j.h[i]}};
$('mac-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'What is a MAC address used for?',o:[['Finding a website by its name','That is the job of DNS.'],['Bringing data to the next device in the same network','Yes. It is written on the envelope for the next stop.'],['Choosing the right program on a device','That is the port number.']],a:1},
{q:'A packet passes through three routers. What happens to the MAC address on the envelope?',o:[['It is new after every router','Yes. Each part of the trip has its own next stop.'],['It stays the same all the way','That is the final IP address of the website.'],['It is only there at the very end','Every stop needs one, including the first.']],a:0},
{q:'Why does a device need both addresses?',o:[['One of them is a spare','Both are used for every packet you send.'],['One is for Wi-Fi and one is for cable','Each of them works with both.'],['One leads to the right network, the other to the right device nearby','Yes. IP is for the whole trip, MAC is for the next stop.']],a:2}]);
makeQuiz($('mac-quiz'),Q,st,save);
lessons.mac={stop:pl.stop,done:()=>st.n==5&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();$('mac-letter').innerHTML=letter(ENV[st.step],WEB,tr('the website'),st.step==5);
const ro=new ResizeObserver(draw);ro.observe($('mac-scene'));
}

{ // Lesson 15: HTTP and HTTPS. A request and its answer, then the same login once in the open and once encrypted. Drawn from one number, t = 0..5.
const CAP=trs([['The address','You open example.com/menu','DNS has found the server, and TCP has opened the connection. Now your browser can ask for the page.'],
['The request','“Please show me the menu”','Your browser sends an HTTP request. GET means “I would like to have this page”.'],
['The response','“Here you are”','The server answers with 200 OK and sends the page along. Your browser draws it on the screen.'],
['The problem','A stranger reads along','Now you log in from a café, still with HTTP. Somebody on the way can read everything, even your password.'],
['HTTPS','The same login, but encrypted','The address now starts with https. The request is the same, but on the line it is only scrambled characters.'],
['Both ends','Only you and the server can read it','The answer comes back encrypted too. The stranger still sees which website you visit, but not what you do there.']]);
const DUR=[0,1900,1900,3600,3600,3000];
const SCR=['7c e1 9a 04 b3 5f','d8 22 6e f1 0b 97','41 ac 38 c5 e0 7d'];
// what the message says, step by step: title, lines [name, text]
const MSG=trs([['The address has three parts',[['http://','The language: HTTP'],['example.com','The server'],['/menu','The page']]],
['Request',[['Method','GET'],['Page','/menu'],['Header','Host: example.com'],['Body','Empty']]],
['Response',[['Status','200 OK'],['Header','Content-Type: text/html'],['Body','The menu page']]],
['Request',[['Method','POST'],['Page','/login'],['Header','Host: example.com'],['Body','user=anna, password=blue42']]],
['Request',[['Method','POST'],['Page','/login'],['Header','Host: example.com'],['Body','user=anna, password=blue42']]],
['Response',[['Status','200 OK'],['Header','Content-Type: text/html'],['Body','Welcome, Anna']]]]);
let st={step:0,n:0,verb:0,code:0,ans:[null,null,null]},G,t=0,raf=0,shown=-1;
const save=()=>{try{localStorage.setItem('net-course-http',JSON.stringify(st))}catch{}};
try{const o=JSON.parse(localStorage.getItem('net-course-http')),r=(v,m)=>Math.min(m,Math.max(0,v|0));if(o&&Array.isArray(o.ans))st={step:r(o.step,5),n:r(o.n,5),verb:r(o.verb,3),code:r(o.code,4),ans:[0,1,2].map(i=>[0,1,2].includes(o.ans[i])?o.ans[i]:null)}}catch{}
const cl=u=>Math.max(0,Math.min(1,u)),ez=u=>u<.5?2*u*u:1-2*(1-u)**2,part=(u,a,b)=>ez(cl((u-a)/(b-a)));
const person=c=>`<circle cx="0" cy="-15" r="12" fill="${c}"/><path d="M-23 20a23 21 0 0 1 46 0z" fill="${c}"/>`;

function draw(){
 const e=$('http-scene'),W=drawWidth(e);if(!W||G&&G.W===W)return;
 const sm=W<560,mid=W<760,k=sm?.5:mid?.72:.92,y=(sm?62:76)+50*k,f=sm?13:16,x1=sm?44:mid?74:96,x2=W-(sm?34:mid?56:74),py=y+(sm?88:112),H=py+(sm?40:48),a=x1+78*k+(sm?4:8),b=x2-55*k-(sm?4:8),m=(a+b)/2,bw=Math.min(W-8,sm?300:370);
 const T=(x,yy,s,an='middle',id='')=>`<text ${id} x="${x}" y="${yy}" font-size="${f}" text-anchor="${an}">${s}</text>`;
 e.setAttribute('viewBox',`0 0 ${W} ${H}`);
 e.innerHTML=`${flat(W/2-bw/2,4,bw,sm?36:42,'#fff',sm?18:21,`stroke="${INK}" stroke-width="3"`)}<g id="http-lock">${lock(W/2-bw/2+(sm?25:30),sm?23:27,sm?.8:1,INK)}</g><text id="http-url" x="${W/2-bw/2+(sm?46:54)}" y="${sm?28:31}" font-size="${sm?15:18}"></text>
 <path d="M${a} ${y}H${b}" stroke="${INK}" stroke-width="${sm?4:6}" stroke-linecap="round"/>
 <path id="http-tap" d="M${m} ${y+8}V${py-32}" stroke="var(--l7)" stroke-width="${sm?4:5}" stroke-dasharray="2 9" stroke-linecap="round"/>
 ${laptop(x1-78*k,y-50*k,k)}${server(x2-55*k,y-50*k,k)}${T(sm?4:x1,y+50*k+(sm?20:26),tr('Your laptop'),sm?'start':'middle')}${T(sm?W-4:x2,y+50*k+(sm?20:26),tr('Server'),sm?'end':'middle')}
 <g id="http-who"><g transform="translate(${m} ${py})">${person('var(--l7)')}</g><g id="http-eye"><rect rx="8" y="${py-14}" height="28" fill="#fff" stroke="${INK}" stroke-width="3"/><text y="${py+5}" font-size="${sm?13:15}"></text></g></g>
 <g class="ck"><rect y="${sm?-15:-18}" height="${sm?30:36}" rx="8" stroke="${INK}" stroke-width="3"/><g class="lk">${lock(0,1,sm?.6:.75,'#fff')}</g><text y="5" font-size="${sm?14:16}" text-anchor="middle"></text></g>`;
 G={W,sm,a,b,m,y,py,ck:e.querySelector('.ck')};t=st.step;render()}
function card(u,s,c,locked){const g=G.ck;g.style.display=u==null?'none':'';if(u==null)return;const pad=locked?(G.sm?20:26):0,w=s.length*(G.sm?7.6:9)+(G.sm?20:28)+pad;g.setAttribute('transform',`translate(${G.a+w/2+(G.b-G.a-w)*u} ${G.y})`);
 const r=g.firstChild,x=g.lastChild,l=g.children[1];r.setAttribute('x',-w/2);r.setAttribute('width',w);r.style.fill=c;x.textContent=s;x.style.fill=locked?'#fff':INK;x.setAttribute('x',pad/2);l.style.display=locked?'':'none';l.setAttribute('transform',`translate(${-w/2+(G.sm?17:22)} 0)`)}
function eye(s){const g=$('http-eye');g.style.display=s?'':'none';if(!s)return;const r=g.firstChild,x=g.lastChild,w=s.length*(G.sm?6.9:7.9)+20,left=G.m+(G.sm?28:34),x0=Math.min(left,G.W-w-3);r.setAttribute('x',x0);r.setAttribute('width',w);x.setAttribute('x',x0+10);x.textContent=s}
function render(){
 const s=Math.max(1,Math.ceil(t)),u=t==0?0:t-s+1,Y='var(--sun)',far=t>2.02,sec=t>3.02;
 // the third and fourth message slow down in the middle, where the stranger is
 const via=u=>u<.42?.5*part(u,0,.36):u<.62?.5:.5+.5*part(u,.62,1);
 card(null);let look='';
 if(t>0){
  if(s==1)card(ez(u),'GET /menu','#fff');
  if(s==2)card(1-ez(u),'200 OK',Y);
  if(s==3){card(via(u),'POST /login','#fff');if(u>.36)look=G.sm?'password=blue42':tr('I can read: password=blue42')}
  if(s==4){card(via(u),'d8 22 6e f1',INK,1);if(u>.36)look=G.sm?tr('I see: d8 22 6e…'):tr('I only see: d8 22 6e f1')}
  if(s==5){card(1-ez(u),'41 ac 38 c5',INK,1);look=G.sm?tr('I see: 41 ac 38…'):tr('I only see: 41 ac 38 c5')}}
 $('http-who').style.display=$('http-tap').style.display=far?'':'none';eye(look);
 $('http-lock').style.display=sec?'':'none';const U=$('http-url');U.textContent=(sec?'https':'http')+'://example.com'+(far?'/login':'/menu');U.setAttribute('x',G.W/2-Math.min(G.W-8,G.sm?300:370)/2+(sec?(G.sm?46:54):(G.sm?18:22)));
 const k=t==0?0:s;if(k!=shown){shown=k;tell(k)}}
const rows=r=>r.map(l=>`<div><span>${l[0]}</span><b>${l[1]}</b></div>`).join('');
const tell=k=>{$('http-msg').innerHTML=`<h3>${MSG[k][0]}</h3>${rows(MSG[k][1])}`;const h=k>3;$('http-line').className='msg '+(h?'dark':k==3?'bad':'');
 $('http-line').innerHTML=k?`<h3>${h?tr('On the line: scrambled'):tr('On the line: easy to read')}</h3>${h?rows(SCR.map((x,i)=>['',x])):rows(MSG[k][1])}`:`<h3>${tr('On the line')}</h3><div class="one"><b>${tr('Nothing yet')}</b></div>`};
function go(s){s=Math.max(0,Math.min(5,s));const from=st.step;st.step=s;save();cancelAnimationFrame(raf);if(!G)return;
 if(calm.matches||s!==from+1){t=s;render();return}
 t=from;const t0=performance.now(),f=n=>{const u=cl((n-t0)/DUR[s]);t=u<1?from+Math.max(u,.0001):s;render();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const pl=player('http-',5,()=>st.step,s=>CAP[s],go);

// ---------- who is who ----------
const see=(b,s)=>`<svg viewBox="${b}" aria-hidden="true">${s}</svg>`;
const slip=`<path d="M-24-32H24V30l-8-6-8 6-8-6-8 6-8-6-8 6z" fill="${INK}"/><path d="M-13-18H13M-13-5H13M-13 8H2" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
 tray=`<path d="M-30 12a30 30 0 0 1 60 0z" fill="${INK}"/>${flat(-38,17,76,10,INK,5)}<circle cy="-22" r="6" fill="${INK}"/><path d="M-17 4q3-10 12-13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
 num=`${flat(-36,-22,72,44,INK,9)}<text y="8" font-size="25" font-weight="700" text-anchor="middle" fill="#fff" style="font-family:'Familjen Grotesk',sans-serif">200</text>`;
$('http-cast').innerHTML=trs([['var(--sun)',see('-30 -34 60 66',slip),'Request','Your order','Says what you want: a page, a picture, or to send something.','GET /menu'],['var(--l4)',see('-40 -30 80 60',tray),'Response','What the waiter brings','The page itself, together with a short answer.','The menu page'],['var(--l3)',see('-38 -26 76 52',num),'Status code','The short answer','Three digits that say whether it worked.','200 means “here you are”'],['var(--l2)',see('-26 -30 52 56',lock(0,4,1.9,INK)),'HTTPS','The order in a locked box','The same HTTP, but encrypted. Only you and the server have the key.','https://example.com']]).map(c=>`<div style="--c:${c[0]}">${c[1]}<h3>${c[2]}</h3><b>${c[3]}</b><p>${c[4]}</p><p class="by"><b>${tr('Example:')}</b> ${c[5]}</p></div>`).join('');

// ---------- methods ----------
const TAB=trs([['Table 1','Anna, 7 pm'],['Table 2','Ben, 8 pm']]),VERB=trs([['GET','Show me','GET /tables','Nothing changes. You only look at the list.',[...TAB]],['POST','Add something new','POST /tables','A new entry is added. The browser also uses POST when you send a form, for example a login.',[...TAB,['Table 3','Carla, 6 pm',1]]],['PUT or PATCH','Change something','PATCH /tables/2','Ben comes later. PUT replaces the whole entry, PATCH changes only a part of it.',[TAB[0],['Table 2','Ben, 9 pm',1]]],['DELETE','Remove something','DELETE /tables/1','Anna has cancelled. Her entry is gone.',[['Table 1','Free',1],TAB[1]]]]);
const verb=i=>{const v=VERB[i];$('http-verbs').innerHTML=VERB.map((d,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${d[0]}</button>`).join('');$('http-tables').innerHTML=`<h3>${v[1]}<span>${v[2]}</span></h3><div class="hd"><span>${tr('Table')}</span><span>${tr('Booked for')}</span></div>${v[4].map(r=>`<div class="${r[2]?'hit':''}"><b>${r[0]}</b><b>${r[1]}</b></div>`).join('')}`;$('http-verb').textContent=v[3]};
$('http-verbs').onclick=e=>{const b=e.target.closest('button');if(b){st.verb=+b.dataset.i;save();verb(st.verb);$('http-verbs').children[st.verb].focus({preventScroll:true})}};verb(st.verb);

// ---------- status codes ----------
const CODE=trs([['200','OK','“Here you are.”','Everything worked, and the page comes along.','var(--l4)'],['301','Moved Permanently','“We have moved. Here is the new address.”','Your browser goes to the new address by itself. This is also how many sites send you from http to https.','var(--l3)'],['403','Forbidden','“This room is only for our staff.”','The page may exist, but you are not allowed to see it.','var(--sun)'],['404','Not Found','“That dish is not on our menu.”','The server works, but it has no page with this name. Often there is a typing mistake in the address.','var(--sun)'],['500','Internal Server Error','“We have a problem in the kitchen.”','Your request was fine. Something went wrong on the server.','var(--l7)']]);
const code=i=>{const c=CODE[i];$('http-codes').innerHTML=CODE.map((d,k)=>`<button data-i="${k}" aria-pressed="${k==i}">${d[0]}</button>`).join('');$('http-code').style.setProperty('--c',c[4]);$('http-code').innerHTML=`<p class="big">${c[0]}</p><div><h3>${c[1]}</h3><b>${c[2]}</b><p>${c[3]}</p></div>`};
$('http-codes').onclick=e=>{const b=e.target.closest('button');if(b){st.code=+b.dataset.i;save();code(st.code);$('http-codes').children[st.code].focus({preventScroll:true})}};code(st.code);

// ---------- practice: be the server ----------
const JOB=trs([{q:'GET /menu',a:0,h:'This page is in your list, and nothing is wrong with it.',ok:'Correct. The page exists, so you send it.'},{q:'GET /pizza-2019',a:3,h:'Look for this page in your list. Is it there?',ok:'Correct. You have no page with this name.'},{q:'GET /old-menu',a:1,h:'Your list says what happened to this page.',ok:'Correct. The browser now goes to /menu by itself.'},{q:'GET /staff, from a guest who is not logged in as staff',a:2,h:'The page exists. But who may see it?',ok:'Correct. The page is there, but not for everyone.'},{q:'GET /menu, but your database has just crashed',a:4,h:'The request is fine. Whose problem is it?',ok:'Correct. Codes that start with 5 say: it is our fault, not yours.'}]);
function game(){const n=st.n,end=n==5;$('http-q').textContent=end?tr('Every guest got an answer'):JOB[n].q;
 $('http-opt').innerHTML=end?'':CODE.map((c,i)=>`<button data-i="${i}">${c[0]}</button>`).join('');
 $('http-list').innerHTML=`<h3>${tr('Your pages')}</h3><div class="hd"><span>${tr('Page')}</span><span>${tr('Note')}</span></div>${trs([['/menu','For everyone'],['/old-menu','Moved to /menu'],['/staff','Only for staff'],['/contact','For everyone']]).map(r=>`<div><b>${r[0]}</b><b>${r[1]}</b></div>`).join('')}`;
 $('http-hint').textContent=n?JOB[n-1].ok:tr('Look for the page in your list first.')}
$('http-opt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const j=JOB[st.n];
 if(+b.dataset.i==j.a){st.n++;save();game();($('http-opt').children[0]||$('http-again')).focus({preventScroll:true})}
 else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');$('http-hint').textContent=j.h}};
$('http-again').onclick=()=>{st.n=0;save();game()};

const Q=trs([{q:'You open a web page. Which method does your browser normally use?',o:[['GET','Yes. It asks for the page and changes nothing.'],['POST','POST sends something new, for example a form.'],['DELETE','That would remove something on the server.']],a:0},
{q:'You see “404 Not Found”. What does it tell you?',o:[['Your internet is down','Then you would get no answer from the server at all.'],['The server answered, but it does not have this page','Yes. Check the address for a typing mistake.'],['The server has crashed','That would be a code that starts with 5.']],a:1},
{q:'An address starts with https. What do you know for sure?',o:[['The website is honest','No. Fake websites can use HTTPS too. Always check the name in the address.'],['Nobody knows which website you visit','The name of the site is often still visible on the way.'],['Others on the way cannot read or change what you send','Yes. That is exactly what HTTPS protects.']],a:2}]);
makeQuiz($('http-quiz'),Q,st,save);
lessons.http={stop:pl.stop,done:()=>st.n==5&&st.ans.every((a,i)=>a===Q[i].a)};
pl.say();pl.stop();game();if(shown<0)tell(st.step);
const ro=new ResizeObserver(draw);ro.observe($('http-scene'));
}

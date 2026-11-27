/* motor de animação dos exercícios: boneco 2D por cinemática inversa */
const FIG=(()=>{
const L={th:40,sh:40,ua:28,fa:26,to:48,ft:12,hr:10,nk:6},W=220,H=200,G=192;
const rad=d=>d*Math.PI/180;
function ik(a,t,l1,l2,bend){let dx=t[0]-a[0],dy=t[1]-a[1],d=Math.hypot(dx,dy),mx=(l1+l2)*.999;if(d>mx){t=[a[0]+dx/d*mx,a[1]+dy/d*mx];dx=t[0]-a[0];dy=t[1]-a[1];d=mx}
 const c=Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))),ang=Math.atan2(dy,dx)+bend*Math.acos(c),j=[a[0]+l1*Math.cos(ang),a[1]+l1*Math.sin(ang)];
 const e=Math.atan2(t[1]-j[1],t[0]-j[0]);return[j,[j[0]+l2*Math.cos(e),j[1]+l2*Math.sin(e)]]}
const lerp=(a,b,k)=>a+(b-a)*k;
function mix(A,B,k){const o={};for(const p in A){const a=A[p],b=B[p]??a;o[p]=Array.isArray(a)?a.map((v,i)=>typeof v==='number'?lerp(v,b[i],k):v):typeof a==='number'?lerp(a,b,k):a}return o}
/* pose em coordenadas "para cima": x, altura acima do chão */
function solve(P){const hip=[P.h[0],P.h[1]],t=rad(P.t),sh=[hip[0]+L.to*Math.sin(t),hip[1]+L.to*Math.cos(t)],hd=[sh[0]+(L.nk+L.hr)*Math.sin(t+rad(P.hd||0)),sh[1]+(L.nk+L.hr)*Math.cos(t+rad(P.hd||0))];
 const hand=(v)=>v[2]==='h'?[hip[0]+v[0],hip[1]+v[1]]:v[2]==='a'?[v[0],v[1]]:[sh[0]+v[0],sh[1]+v[1]];
 const leg=(ank,b)=>{const[k,a]=ik(hip,ank,L.th,L.sh,b);return{k,a}},arm=(hv,b)=>{const[e,w]=ik(sh,hand(hv),L.ua,L.fa,b);return{e,w}};
 const nl=leg(P.na,-P.nb),fl=leg(P.fa,-P.fb),na=arm(P.nh,P.ne),fa=arm(P.fh,P.fe);
 const toe=(a,f)=>[a[0]+L.ft*Math.cos(rad(f)),a[1]-L.ft*Math.sin(rad(f))];
 return{hip,sh,hd,nl:{...nl,t:toe(nl.a,P.nf)},fl:{...fl,t:toe(fl.a,P.ff)},na,fa}}
const X=([x,y])=>[x,G-y];
function line(c,pts,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>{const[x,y]=X(p);i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()}
function rect(c,x,h,w,hh,col){c.fillStyle=col;c.fillRect(x,G-h,w,hh)}
function db(c,p,col,vert){const[x,y]=X(p);c.fillStyle=col;if(vert){c.fillRect(x-2,y-11,4,22);c.fillRect(x-6,y-14,12,6);c.fillRect(x-6,y+8,12,6)}else{c.fillRect(x-11,y-2,22,4);c.fillRect(x-14,y-6,6,12);c.fillRect(x+8,y-6,6,12)}}
function plate(c,p,col,r=13){const[x,y]=X(p);c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.arc(x,y,3,0,7);c.fill()}
function draw(c,ex,k,C){const P=solve(mix(ex.A,ex.B,k));c.clearRect(0,0,W,H);
 const ink=C.ink,far=C.far,acc=C.acc,eq=C.eq;
 (ex.props||[]).forEach(p=>{if(p[0]==='bench')rect(c,p[1],p[2],p[3],p[2],eq);else if(p[0]==='box')rect(c,p[1],p[2],p[3],p[2],eq);else if(p[0]==='wall')rect(c,p[1],200,6,200,eq);else if(p[0]==='cable'){line(c,[[p[1],200],[P.na.w[0],P.na.w[1]]],2,eq)}else if(p[0]==='seat')rect(c,p[1],p[2],p[3],p[2],eq)});
 line(c,[[0,0],[W,0]],2,eq);
 const lw=8;
 line(c,[P.sh,P.fa.e,P.fa.w],lw-1,far);line(c,[P.hip,P.fl.k,P.fl.a,P.fl.t],lw,far);
 line(c,[P.hip,P.sh],lw+3,ink);const[hx,hy]=X(P.hd);c.fillStyle=ink;c.beginPath();c.arc(hx,hy,L.hr,0,7);c.fill();
 line(c,[P.hip,P.nl.k,P.nl.a,P.nl.t],lw,ink);line(c,[P.sh,P.na.e,P.na.w],lw-1,ink);
 (ex.props||[]).forEach(p=>{if(p[0]==='db'){db(c,P.na.w,acc,p[1]);if(p[2])db(c,P.fa.w,acc,p[1])}else if(p[0]==='plate')plate(c,p[1]==='h'?[P.hip[0]+4,P.hip[1]+12]:P.na.w,acc,p[2]||13);else if(p[0]==='bar')line(c,[[P.na.w[0]-22,P.na.w[1]],[P.na.w[0]+22,P.na.w[1]]],4,acc)})}
const S=(o)=>Object.assign({h:[118,84],t:0,hd:0,na:[120,5],fa:[124,5],nb:-1,fb:-1,nf:20,ff:20,nh:[2,-52],fh:[4,-52],ne:1,fe:1},o);
const EX={
agach:{A:S({h:[118,84],t:2,nh:[16,-20],fh:[18,-20],ne:-1,fe:-1}),B:S({h:[84,44],t:38,nh:[22,-16],fh:[24,-16],ne:-1,fe:-1}),props:[['db',1]]},
rdl:{A:S({h:[116,84]}),B:S({h:[96,78],t:78,nh:[0,-52],fh:[2,-52]}),props:[['plate','n']]},
bulg:{A:S({h:[108,74],t:6,na:[140,5],fa:[62,40],fb:-1,ff:185}),B:S({h:[100,46],t:12,na:[140,5],fa:[62,40],fb:-1,ff:185}),props:[['bench',28,36,52],['db',0,1]]},
pant:{A:S({h:[126,85],t:4,na:[130,6],fa:[104,40],fb:-1,ff:110,nh:[184,128,'a'],fh:[184,122,'a'],ne:-1,fe:-1}),B:S({h:[131,92],t:4,na:[135.3,12.3],nf:60,fa:[109,47],fb:-1,ff:110,nh:[184,128,'a'],fh:[184,122,'a'],ne:-1,fe:-1}),props:[['wall',188]],dur:1800},
prancha:{A:S({h:[98,25],t:86,na:[16,9],fa:[20,9],nf:75,ff:75,nb:1,fb:1,nh:[170,3,'a'],fh:[174,3,'a'],ne:-1,fe:-1,hd:4}),B:S({h:[98,28],t:85,na:[16,9],fa:[20,9],nf:75,ff:75,nb:1,fb:1,nh:[170,3,'a'],fh:[174,3,'a'],ne:-1,fe:-1,hd:4}),dur:4000},
pogo:{A:S({h:[110,86],na:[112,9],fa:[116,9],nf:45,ff:45,nh:[14,-44],fh:[16,-44]}),B:S({h:[110,104],na:[112,26],fa:[116,26],nf:55,ff:55,nh:[16,-42],fh:[18,-42]}),dur:700},
hip:{A:S({h:[88,26],t:-65.6,hd:-10,na:[132,6],fa:[136,6],nb:-1,fb:-1,nf:15,ff:15,nh:[4,8,'h'],fh:[6,8,'h'],ne:1,fe:1}),B:S({h:[94,52],t:-90,hd:-10,na:[132,6],fa:[136,6],nb:-1,fb:-1,nf:15,ff:15,nh:[4,8,'h'],fh:[6,8,'h'],ne:1,fe:1}),props:[['bench',10,46,48],['plate','h',14]]},
remada:{A:S({h:[104,80],t:72,na:[118,5],fa:[122,5],nh:[0,-52],fh:[2,-52]}),B:S({h:[104,80],t:72,na:[118,5],fa:[122,5],nh:[-14,-24],fh:[-12,-24],ne:1,fe:1}),props:[['plate','n']]},
step:{A:S({h:[104,72],t:10,na:[136,35],fa:[96,5],nf:15}),B:S({h:[132,112],t:2,na:[136,35],fa:[142,66],fb:-1,ff:20,nf:15}),props:[['box',118,30,62],['db',0,1]]},
flexao:{A:S({h:[96,34],t:69,na:[18,9],fa:[22,9],nb:1,fb:1,nf:75,ff:75,nh:[148,2,'a'],fh:[152,2,'a'],ne:1,fe:1,hd:6}),B:S({h:[94,20],t:77.5,na:[18,9],fa:[22,9],nb:1,fb:1,nf:75,ff:75,nh:[148,2,'a'],fh:[152,2,'a'],ne:1,fe:1,hd:6}),dur:1800},
deadbug:{A:S({h:[96,12],t:90,hd:0,na:[56,52],fa:[60,52],nb:1,fb:1,nf:0,ff:0,nh:[2,54],fh:[4,54],ne:1,fe:1}),B:S({h:[96,12],t:90,na:[20,16],fa:[60,52],nb:1,fb:1,nf:0,ff:0,nh:[52,6],fh:[4,54],ne:1,fe:1}),dur:2400},
supino:{A:S({h:[72,48],t:90,na:[46,6],fa:[50,6],nb:1,fb:1,nf:15,ff:15,nh:[2,54],fh:[4,54],ne:1,fe:1}),B:S({h:[72,48],t:90,na:[46,6],fa:[50,6],nb:1,fb:1,nf:15,ff:15,nh:[-14,10],fh:[-12,10],ne:1,fe:1}),props:[['bench',40,40,112],['bar']]},
puxada:{A:S({h:[96,56],t:-10,na:[140,6],fa:[144,6],nb:1,fb:1,nf:15,ff:15,nh:[12,54],fh:[14,54],ne:1,fe:1}),B:S({h:[96,56],t:-14,na:[140,6],fa:[144,6],nb:1,fb:1,nf:15,ff:15,nh:[18,6],fh:[20,6],ne:-1,fe:-1}),props:[['seat',72,50,48],['cable',108],['bar']]},
desenv:{A:S({h:[110,84],na:[112,5],fa:[116,5],nh:[10,4],fh:[12,4],ne:-1,fe:-1}),B:S({h:[110,84],na:[112,5],fa:[116,5],nh:[2,54],fh:[4,54],ne:1,fe:1}),props:[['db',0,1]]},
remuni:{A:S({h:[86,86],t:86,na:[56,5],fa:[62,50],fb:-1,ff:180,nh:[0,-52],fh:[142,46,'a'],ne:1,fe:1}),B:S({h:[86,86],t:86,na:[56,5],fa:[62,50],fb:-1,ff:180,nh:[-14,-22],fh:[142,46,'a'],ne:1,fe:1}),props:[['bench',76,44,100],['db',1]]},
plat:{A:S({h:[96,20],t:78,na:[16,8],fa:[20,8],nb:1,fb:1,nf:70,ff:70,nh:[150,2,'a'],fh:[2,40],ne:-1,fe:-1,hd:4}),B:S({h:[96,28],t:76,na:[16,8],fa:[20,8],nb:1,fb:1,nf:70,ff:70,nh:[150,2,'a'],fh:[2,40],ne:-1,fe:-1,hd:4}),dur:3000},
tibial:{A:S({h:[76,82],t:-12,na:[120,5],fa:[124,5],nb:-1,fb:-1,nf:20,ff:20,nh:[6,-50],fh:[8,-50]}),B:S({h:[76,82],t:-12,na:[120,5],fa:[124,5],nb:-1,fb:-1,nf:-50,ff:-50,nh:[6,-50],fh:[8,-50]}),props:[['wall',54]],dur:1600}};
const live=new Set();let raf=0;
function res(el,v,d){const p=el.parentNode||document.body,s=document.createElement('span');s.style.cssText='display:none;color:var('+v+','+d+')';p.appendChild(s);const c=getComputedStyle(s).color;s.remove();return c||d}
function colors(el){return{ink:res(el,'--fig','#222'),far:res(el,'--fig2','#999'),acc:res(el,'--figacc','#f60'),eq:res(el,'--figeq','#ccc')}}
function loop(t){raf=0;for(const cv of live){if(!cv.isConnected){live.delete(cv);continue}const ex=EX[cv.dataset.ex];if(!ex)continue;const d=ex.dur||2400,ph=(t%d)/d,k=(1-Math.cos(ph*2*Math.PI))/2;if(!cv._c)cv._c=colors(cv);draw(cv.getContext('2d'),ex,k,cv._c)}if(live.size)raf=requestAnimationFrame(loop)}
const io=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)live.add(e.target);else live.delete(e.target)});if(live.size&&!raf)raf=requestAnimationFrame(loop)}):null;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function mount(root){(root||document).querySelectorAll('canvas[data-ex]').forEach(cv=>{if(cv._m)return;cv._m=1;const dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);cv._c=colors(cv);
 draw(c,EX[cv.dataset.ex],still?1:0,cv._c);if(still)return;if(io)io.observe(cv);else live.add(cv)});if(!still&&live.size&&!raf)raf=requestAnimationFrame(loop)}
function recolor(){document.querySelectorAll('canvas[data-ex]').forEach(cv=>cv._c=colors(cv))}
return{mount,recolor,EX,draw,W,H,solve}})();

{
/* ================= base ================= */
const START='2026-11-27',RACE='2027-01-16',W2='2026-11-30';
const HOSTED_URL='https://abnersouzads.github.io/sub30/';
const IN_FRAME=(()=>{try{return window.self!==window.top}catch(e){return true}})();
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c,12)};
const addD=(k,n)=>{const d=parse(k);d.setDate(d.getDate()+n);return key(d)};
const diff=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
const today=()=>key(new Date());
const DOW=['dom','seg','ter','qua','qui','sex','sáb'],DOWL=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const fmtD=k=>{const d=parse(k);return DOW[d.getDay()]+', '+d.getDate()+' '+MES[d.getMonth()]};
const mmss=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+pad(m):m)+':'+pad(x)};
const kmh=s=>(3600/s).toFixed(1).replace('.',',');
const kmf=(n,d=1)=>(Math.round(n*10**d)/10**d).toFixed(d).replace('.',',');
const num=s=>{s=String(s??'').trim();if(!s)return 0;if(/^-?\d+,\d+$/.test(s))s=s.replace(',','.');return parseFloat(s)||0};
const parseT=s=>{const p=String(s||'').trim().split(':').map(Number);if(!p.length||p.some(isNaN))return 0;return p.length===3?p[0]*3600+p[1]*60+p[2]:p.length===2?p[0]*60+p[1]:p[0]*60};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const clone=o=>JSON.parse(JSON.stringify(o));
const hm=min=>{min=Math.round(min);return Math.floor(min/60)+'h'+(min%60?' '+pad(min%60):'')};
const I=(d,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const IC={home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',cal:'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5',dumb:'M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12',chart:'M4 20V11M10 20V5M16 20v-7M22 20H2',moon:'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z',check:'M5 12.5l4.5 4.5L19 7.5',x:'M6 6l12 12M18 6L6 18',chev:'M9 6l6 6-6 6',back:'M15 6l-6 6 6 6',play:'M8 5.5v13l11-6.5z',pause:'M8 5v14M16 5v14',stop:'M6 6h12v12H6z',plus:'M12 5v14M5 12h14',minus:'M5 12h14',pin:'M12 21s-7-6.4-7-11.5a7 7 0 0 1 14 0C19 14.6 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',tread:'M3 17h13l5-9M6 17l-2 4M15 17l2 4M14 5a2 2 0 1 0 0-.1',video:'M3 6h12v12H3zM15 10.5l6-3.5v10l-6-3.5',clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',skip:'M6 5l9 7-9 7zM18 5v14',flame:'M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 2 1 3 2 3 0-3-1-5.5.5-8z',bolt:'M13 2L4 14h7l-1 8 9-12h-7z',lap:'M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4'};
const ic=(n,c)=>n==='play'?`<svg class="ic fill ${c||''}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC.play}"/></svg>`:I(IC[n],c);

/* ================= plano ================= */
const WU=['Aquecimento','t',600,'fac'],CD=['Desaquecimento','t',300,'fac'];
const rep=(n,d,z,r)=>{const a=[];for(let i=1;i<=n;i++){a.push([`Tiro ${i}/${n}`,'d',d,z]);if(r&&i<n)a.push(['Recuperação','t',r,'rec'])}return a};
const strd=n=>{const a=[];for(let i=1;i<=n;i++){a.push([`Educativo ${i}/${n}`,'t',20,'sol']);if(i<n)a.push(['Trote','t',60,'rec'])}return a};
const lim=(n,m,r)=>{const a=[];for(let i=1;i<=n;i++){a.push([n>1?`Limiar ${i}/${n}`:'Limiar','t',m*60,'lim']);if(i<n)a.push(['Trote','t',r,'rec'])}return a};
const TESTE=[WU,...strd(3),['5 km forte','d',5000,'teste'],CD];
const RUNS={
'1-6':{n:'Teste 5K',tag:'Teste',st:TESTE},
'2-2':{n:'6 × 400 m',tag:'Tiros',st:[WU,...rep(6,400,'cur',90),CD]},
'2-4':{n:'Limiar 2 × 8 min',tag:'Limiar',st:[WU,...lim(2,8,120),CD]},
'2-6':{n:'Longão 7 km',tag:'Longão',st:[['Longão','d',7000,'fac']]},
'3-2':{n:'5 × 600 m',tag:'Tiros',st:[WU,...rep(5,600,'int',120),CD]},
'3-4':{n:'Limiar 20 min',tag:'Limiar',st:[WU,...lim(1,20),CD]},
'3-6':{n:'Longão 8 km',tag:'Longão',st:[['Longão','d',8000,'fac']]},
'4-2':{n:'4 × 800 m',tag:'Tiros',st:[WU,...rep(4,800,'int',120),CD]},
'4-4':{n:'Limiar 3 × 10 min',tag:'Limiar',st:[WU,...lim(3,10,120),CD]},
'4-6':{n:'Progressivo 9 km',tag:'Longão',st:[['Parte leve','d',7000,'fac'],['Final no limiar','d',2000,'lim']]},
'5-2':{n:'6 × 400 m',tag:'Tiros',st:[WU,...rep(6,400,'cur',90),CD]},
'5-4':{n:'30 min leve + educativos',tag:'Leve',st:[['Corrida leve','t',1800,'fac'],...strd(4)]},
'5-6':{n:'Teste 5K',tag:'Teste',st:TESTE},
'6-2':{n:'5 × 1 km no ritmo de prova',tag:'Ritmo de prova',st:[WU,...rep(5,1000,'alvo',120),CD]},
'6-4':{n:'Limiar 25 min',tag:'Limiar',st:[WU,...lim(1,25),CD]},
'6-6':{n:'Longão 10 km',tag:'Longão',st:[['Longão','d',10000,'fac']]},
'7-2':{n:'6 × 800 m',tag:'Tiros',st:[WU,...rep(6,800,'int',120),CD]},
'7-4':{n:'2 × 2 km no ritmo de prova',tag:'Ritmo de prova',st:[WU,...rep(2,2000,'alvo',120),CD]},
'7-6':{n:'8 km com 3 km de prova',tag:'Longão',st:[['Leve','d',3000,'fac'],['Ritmo de prova','d',3000,'alvo'],['Leve','d',2000,'fac']]},
'8-2':{n:'4 × 1 km no ritmo de prova',tag:'Ritmo de prova',st:[WU,...rep(4,1000,'alvo',120),CD]},
'8-4':{n:'20 min leve + educativos',tag:'Leve',st:[['Corrida leve','t',1200,'fac'],...strd(4)]},
'8-6':{n:'Prova 5K',tag:'Prova',st:[WU,...strd(3),['5K abaixo de 30','d',5000,'alvo'],CD]}};
const WHY={Teste:'Calibra teus ritmos. Sai controlado no 1º km e aperta do 3º em diante.',Tiros:'Velocidade e economia de corrida. Recupera trotando ou andando, sem parar.',Limiar:'Confortavelmente difícil: dá pra falar frases curtas, não conversar.',Longão:'Base aeróbica. Ritmo de conversa, sem olhar muito pro relógio.','Ritmo de prova':'Ensina o corpo a segurar 6:00/km. Constância vale mais que velocidade.',Leve:'Recuperação ativa. Educativos no final: 20 s soltos e rápidos.',Extra:'Depois da musculação na esteira, ou indo correndo pra academia. Bem leve.',Prova:'Dia D. 1º km em 6:05, do 2º ao 4º em 6:00, o último no que sobrar.',Livre:'Sem estrutura. Só sair e correr.'};
const PHASES=[['Base','pB'],['Base','pB'],['Construção','pC'],['Construção','pC'],['Descarga','pD'],['Força','pF'],['Força','pF'],['Polimento','pP']];
const wk=k=>k<W2?1:2+Math.floor(diff(W2,k)/7);
const wkRange=w=>w===1?[START,addD(START,2)]:[addD(W2,(w-2)*7),addD(W2,(w-2)*7+6)];
function sessions(k){if(k<START||k>RACE)return[];const w=wk(k),d=parse(k).getDay(),o=[],run=RUNS[w+'-'+d];
 if(w===1){if(d===5)o.push({t:'str',id:'C'});if(run)o.push({t:'run',...run});if(d===0)o.push({t:'rest'});return o}
 if(d===1)o.push({t:'str',id:'A'});
 if(d===3){if(w===8)o.push({t:'mob'});else{o.push({t:'str',id:'B'});o.push({t:'run',n:'Extra na esteira',tag:'Extra',opt:true,st:[['Corrida leve','t',w===5?900:1500,'fac']]})}}
 if(d===5)o.push(w===8?{t:'rest',why:'Descanso total. Prova amanhã: hidrata, come bem e dorme cedo.'}:{t:'str',id:'C'});
 if(run)o.push({t:'run',...run});
 if(d===0)o.push({t:'rest'});
 return o}
const findRun=(k,id)=>sessions(k).find(s=>s.t==='run'&&(id==='extra'?s.opt:!s.opt));
const strOn=k=>sessions(k).find(s=>s.t==='str');

/* ================= força ================= */
const EXD={
agach:{n:'Agachamento goblet',t:'main',c:['Halter colado no peito, pés na largura dos ombros.','Desce sentando pra trás até a coxa ficar paralela ao chão.','Sobe empurrando o chão, joelhos na direção da ponta dos pés.'],q:'agachamento goblet execução correta'},
rdl:{n:'Levantamento terra romeno',t:'main',c:['Barra na frente das coxas, joelho levemente dobrado.','Leva o quadril pra trás com a coluna reta até alongar o posterior.','Volta contraindo o glúteo.'],q:'levantamento terra romeno execução correta'},
bulg:{n:'Agachamento búlgaro',t:'acc',u:1,c:['Peito do pé de trás apoiado no banco.','Desce reto até o joelho de trás quase tocar o chão.','Sobe empurrando pelo calcanhar da frente.'],q:'agachamento búlgaro execução correta'},
pant:{n:'Panturrilha unilateral',t:'acc',u:1,bw:1,c:['Mãos na parede, apoio em uma perna só.','Sobe na ponta do pé o mais alto que der.','Desce devagar, em 3 segundos.'],q:'panturrilha unilateral em pé corredor'},
prancha:{n:'Prancha',t:'core',bw:1,c:['Antebraços no chão, cotovelo embaixo do ombro.','Corpo reto da cabeça ao calcanhar.','Contrai glúteo e abdômen, sem afundar a lombar.'],q:'prancha abdominal execução correta'},
pogo:{n:'Saltitos (pogo jumps)',t:'plyo',bw:1,c:['Pernas quase estendidas, só o tornozelo trabalha.','Saltos curtos e rápidos, pouco tempo no chão.','Aterrissa na ponta dos pés.'],q:'pogo jumps corrida pliometria'},
hip:{n:'Elevação pélvica (hip thrust)',t:'main',c:['Escápulas no banco, peso apoiado no quadril.','Sobe o quadril até o tronco ficar reto.','Segura 1 s apertando o glúteo e desce controlado.'],q:'hip thrust execução correta'},
remada:{n:'Remada curvada',t:'main',c:['Tronco inclinado, coluna reta, joelho levemente dobrado.','Puxa a barra na direção do umbigo.','Junta as escápulas no alto e desce devagar.'],q:'remada curvada com barra execução correta'},
step:{n:'Subida no banco (step-up)',t:'acc',u:1,c:['Pé inteiro em cima do banco ou caixa.','Sobe empurrando pelo calcanhar de cima, sem impulso da perna de baixo.','Desce controlado.'],q:'step up com halteres execução'},
flexao:{n:'Flexão de braço',t:'acc',bw:1,c:['Mãos um pouco mais abertas que os ombros.','Corpo reto, desce até o peito quase tocar o chão.','Cotovelos a 45° do corpo. Se precisar, apoia os joelhos.'],q:'flexão de braço execução correta'},
deadbug:{n:'Dead bug',t:'core',bw:1,c:['Deitado, braços pra cima e pernas em 90°.','Estende braço e perna opostos sem tirar a lombar do chão.','Volta e alterna o lado.'],q:'dead bug exercício execução'},
supino:{n:'Supino reto',t:'main',c:['Escápulas presas no banco, pés firmes no chão.','Desce a barra até a linha do peito.','Empurra de volta sem tirar o quadril do banco.'],q:'supino reto execução correta'},
puxada:{n:'Puxada frontal',t:'main',c:['Pegada um pouco mais aberta que os ombros.','Puxa a barra até o queixo levando os cotovelos pra baixo.','Sobe controlado até esticar os braços.'],q:'puxada frontal execução correta'},
desenv:{n:'Desenvolvimento com halteres',t:'acc',c:['Halteres na altura dos ombros, abdômen travado.','Empurra pra cima até quase esticar os braços.','Desce até a altura das orelhas.'],q:'desenvolvimento com halteres em pé'},
remuni:{n:'Remada unilateral (serrote)',t:'acc',u:1,c:['Joelho e mão do mesmo lado apoiados no banco.','Puxa o halter até a lateral do quadril.','Desce até esticar o braço.'],q:'remada serrote unilateral execução'},
plat:{n:'Prancha lateral',t:'core',u:1,bw:1,c:['Antebraço no chão embaixo do ombro.','Quadril alto, corpo em linha reta.','Segura sem deixar o quadril cair.'],q:'prancha lateral execução correta'},
tibial:{n:'Elevação de ponta de pé',t:'acc',bw:1,c:['Costas na parede, pés um passo à frente.','Sobe a ponta dos pés mantendo o calcanhar no chão.','Desce devagar. Protege contra canelite.'],q:'tibialis raise na parede'}};
const STR={A:{n:'Inferior',ex:['agach','rdl','bulg','pant','prancha']},B:{n:'Corpo todo e potência',ex:['pogo','hip','remada','step','flexao','deadbug']},C:{n:'Superior e core',ex:['supino','puxada','desenv','remuni','plat','tibial']}};
const PH=w=>w<=2?{n:'Base',main:'3 × 12',acc:'3 × 12',plyo:'3 × 15',core:'3 × 30 s',rpe:'Carga em que sobram 3 repetições'}
 :w<=4?{n:'Construção',main:'4 × 8',acc:'3 × 10',plyo:'3 × 20',core:'3 × 40 s',rpe:'Carga em que sobram 2 repetições'}
 :w===5?{n:'Descarga',main:'2 × 10',acc:'2 × 10',plyo:'2 × 15',core:'2 × 30 s',rpe:'Leve, semana de recuperação'}
 :w<=7?{n:'Força',main:'4 × 5',acc:'3 × 8',plyo:'4 × 20',core:'3 × 45 s',rpe:'Carga alta, sobram 2 repetições'}
 :{n:'Polimento',main:'2 × 5',acc:'2 × 8',plyo:'2 × 10',core:'2 × 30 s',rpe:'Leve, sem cansar as pernas'};
function presc(e,w){const d=EXD[e],s=PH(w)[d.t],m=s.match(/(\d+) × (\d+)( s)?/);return{sets:+m[1],reps:m[3]?0:+m[2],secs:m[3]?+m[2]:0,txt:s+(d.u?' cada lado':''),rest:{main:120,acc:90,plyo:60,core:45}[d.t]}}
const estMin=(w,k)=>Math.round(STR[w].ex.reduce((a,e)=>{const p=presc(e,wk(k));return a+p.sets*((p.secs||p.reps*3.5)+p.rest)*(EXD[e].u?1.6:1)},0)/60)+5;

/* ================= ritmos ================= */
function Z(z){const F=S.settings.cur5k/5,G=S.settings.goal/5;
 return({fac:[F*1.15,F*1.22,'Leve',2],lim:[F*1.04,F*1.07,'Limiar',3],int:[F*.94,F*.97,'Intervalado',4],cur:[F*.89,F*.92,'Tiro curto',5],alvo:[G-4,G,'Ritmo de prova',4],teste:[F*.95,F*.99,'Teste',4],rec:[0,0,'Trote ou caminhada',1],sol:[0,0,'Solto e rápido',4]})[z]}
const mid=z=>{const r=Z(z);return r[0]?(r[0]+r[1])/2:(z==='rec'?540:Z('cur')[0])};
const stepSec=s=>s[1]==='t'?s[2]:s[2]/1000*mid(s[3]);
const stepKm=s=>s[1]==='d'?s[2]/1000:s[2]/mid(s[3]);
const totals=st=>st.reduce((a,s)=>({km:a.km+stepKm(s),sec:a.sec+stepSec(s)}),{km:0,sec:0});
const keyPace=st=>{let b=null;for(const s of st){const r=Z(s[3]);if(r[0]&&(!b||r[3]>Z(b[3])[3]))b=s}return b?Z(b[3]):Z('fac')};
const zTxt=z=>{const r=Z(z);return r[0]?mmss(r[0])+'–'+mmss(r[1])+'/km':r[2]};
function valTxt(k,v){return k==='t'?(v>=60?(v%60?mmss(v)+' min':v/60+' min'):v+' s'):(v>=1000?String(v/1000).replace('.',',')+' km':v+' m')}
const NUM=/^(.*) (\d+)\/(\d+)$/,PL={Tiro:'Tiros',Educativo:'Educativos'};
function lines(st){const out=[];let i=0;while(i<st.length){const s=st[i],m=s[0].match(NUM);if(!m){out.push({n:1,s});i++;continue}
 const base=m[1],same=x=>{const q=x[0].match(NUM);return q&&q[1]===base};let rec=null,j=i;
 while(j<st.length){if(same(st[j]))j++;else if(st[j][3]==='rec'&&j+1<st.length&&same(st[j+1])){rec=rec||st[j];j++}else break}
 out.push({n:+m[3],s,base,rec});i=j}return out}
function profile(st,dk){const T=totals(st).sec;return `<div class="prof ${dk?'dk':''}" aria-hidden="true">${st.map(s=>{const lv=Z(s[3])[3];return `<i style="flex:${stepSec(s)/T*100};height:${18+lv*16}%;opacity:${.45+lv*.11}"></i>`}).join('')}</div>`}

/* ================= estado ================= */
const DEF=()=>({v:2,settings:{cur5k:2100,goal:1799,base:2100,hist:[]},runs:[],strava:[],strength:{},sleep:{},t:0});
function migrate(o){const s=Object.assign(DEF(),o||{});s.settings=Object.assign(DEF().settings,s.settings||{});
 if(o&&o.logs){for(const[x,v]of Object.entries(o.logs)){const[k,id]=x.split('|');if(id==='str'){if(!s.strength[k])s.strength[k]={w:(strOn(k)||{id:'A'}).id,done:true,ex:{}}}else if(v&&v.km)s.runs.push({id:'m'+k+id,d:k,wid:k+'|'+id,n:(findRun(k,id)||{n:'Corrida'}).n,km:v.km,sec:v.sec,rpe:v.rpe||0,nota:v.nota||'',src:'manual',splits:[],route:[]})}delete s.logs}
 if(o&&o.lifts){for(const[k,m]of Object.entries(o.lifts)){if(!s.strength[k])s.strength[k]={w:(strOn(k)||{id:'A'}).id,done:false,ex:{}};for(const[e,kg]of Object.entries(m||{}))if(EXD[e]&&!s.strength[k].ex[e])s.strength[k].ex[e]=[{kg:num(kg),reps:0,secs:0,ok:true}]}delete s.lifts}
 s.v=2;return s}
let S=DEF();
try{const l=JSON.parse(localStorage.getItem('sub30')||'null');if(l)S=migrate(l)}catch(e){}
const IDB={db:null,open(){return new Promise(r=>{try{const q=indexedDB.open('sub30',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>{IDB.db=q.result;r(q.result)};q.onerror=()=>r(null)}catch(e){r(null)}})},
 async get(k){const d=IDB.db||await IDB.open();if(!d)return null;return new Promise(r=>{try{const g=d.transaction('kv').objectStore('kv').get(k);g.onsuccess=()=>r(g.result??null);g.onerror=()=>r(null)}catch(e){r(null)}})},
 async set(k,v){const d=IDB.db||await IDB.open();if(!d)return;try{d.transaction('kv','readwrite').objectStore('kv').put(v,k)}catch(e){}}};
let SY={};try{SY=JSON.parse(localStorage.getItem('sub30_sync')||'{}')}catch(e){}
const syOn=()=>!IN_FRAME&&SY.url&&SY.key&&SY.code;
const syH=()=>({apikey:SY.key,Authorization:'Bearer '+SY.key,'x-sync-key':SY.code,'Content-Type':'application/json'});
async function syPull(){const r=await fetch(SY.url.replace(/\/$/,'')+'/rest/v1/sub30_state?select=data&id=eq.'+encodeURIComponent(SY.code),{headers:syH()});if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();return j[0]?j[0].data:null}
async function syPush(){const r=await fetch(SY.url.replace(/\/$/,'')+'/rest/v1/sub30_state',{method:'POST',headers:{...syH(),Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify([{id:SY.code,data:S,updated_at:new Date().toISOString()}])});if(!r.ok)throw new Error('HTTP '+r.status)}
function newCode(){const b=new Uint8Array(16);crypto.getRandomValues(b);return[...b].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function boot(){if(!SY.url){const s=await IDB.get('sync');if(s&&s.url){SY=s;try{localStorage.setItem('sub30_sync',JSON.stringify(SY))}catch(e){}}}try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
 const v=await IDB.get('state');if(v&&(v.t||0)>(S.t||0)){S=migrate(v);try{localStorage.setItem('sub30',JSON.stringify(S))}catch(e){}if(!R&&!P)render()}
 if(syOn()){try{const d=await syPull();if(d&&(d.t||0)>(S.t||0)){S=migrate(d);persistLocal();if(!R&&!P)render()}else if(S.t&&(!d||(d.t||0)<S.t))await syPush();cloud='nuvem'}catch(e){cloud='erro'}}}
function persistLocal(){try{localStorage.setItem('sub30',JSON.stringify(S))}catch(e){}IDB.set('state',clone(S))}
let dbRef=null,saving=false,again=false,svT=null,cloud=IN_FRAME?'local':'aparelho';
const SYNC={local:'Salvo neste aparelho',aparelho:'Salvo neste iPhone (sem nuvem)',nuvem:'Sincronizado na nuvem',lento:'Conectando…',erro:'Erro ao sincronizar com a nuvem'};
function save(){S.t=Date.now();persistLocal();clearTimeout(svT);svT=setTimeout(flush,1200)}
async function flush(){if(!dbRef&&!syOn())return;if(saving){again=true;return}saving=true;try{if(dbRef)await dbRef.set(clone(S));else await syPush();cloud='nuvem'}catch(e){cloud='erro'}saving=false;if(again){again=false;flush()}}
async function initCloud(){if(!IN_FRAME)return;
 for(let i=0;i<30&&typeof window.claude==='undefined';i++)await new Promise(r=>setTimeout(r,100));
 if(typeof window.claude==='undefined'||!window.claude.use)return;
 try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
  dbRef=db.doc('data/users/'+id+'/state');
  const snap=await dbRef.get();
  if(snap.exists){const d=snap.data()||{};if((d.t||0)>=(S.t||0)){S=migrate(clone(d));try{localStorage.setItem('sub30',JSON.stringify(S))}catch(e){}if(!R&&!P)render()}else flush()}
  else if(S.t)flush();cloud='nuvem'}catch(e){}}

/* ================= dados derivados ================= */
const ownRuns=()=>S.runs;
function runFor(k,id){const o=S.runs.find(r=>r.wid===k+'|'+id);if(o)return o;const own=S.runs.filter(r=>r.d===k&&!r.wid);const st=S.strava.filter(a=>a.d===k).sort((a,b)=>b.km-a.km);const pool=[...own,...st];return id==='run'?pool[0]:pool[1]}
function allRuns(){const ownD=new Set(S.runs.map(r=>r.d+'|'+Math.round(r.km)));return[...S.runs,...S.strava.filter(a=>!ownD.has(a.d+'|'+Math.round(a.km))).map(a=>({...a,src:'strava'}))].sort((a,b)=>(b.d+(b.h||'')).localeCompare(a.d+(a.h||'')))}
const strDone=k=>!!(S.strength[k]&&S.strength[k].done);
function ready(r){if(!r)return null;return Math.round(Math.min(r.h/8,1)*40+(r.q-1)/4*20+(r.e-1)/4*25+(5-r.s)/4*15)}
const rcol=s=>s>=70?'var(--ok)':s>=50?'var(--warn)':'var(--bad)';
const planKm=w=>{const[a,b]=wkRange(w);let t=0;for(let k=a;k<=b&&k<=RACE;k=addD(k,1))sessions(k).forEach(s=>{if(s.t==='run'&&!s.opt)t+=totals(s.st).km});return t};
const weekKm=w=>{const[a,b]=wkRange(w);return allRuns().filter(r=>r.d>=a&&r.d<=b).reduce((x,r)=>x+r.km,0)};
function ring(p,col,size=84,sw=9){const r=(size-sw)/2,c=2*Math.PI*r;return `<svg viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--card2)" stroke-width="${sw}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${(clamp(p,0,1)*c).toFixed(1)} ${c.toFixed(1)}"/></svg>`}
function greet(){const h=new Date().getHours();return h<12?'Bom dia':h<18?'Boa tarde':'Boa noite'}

/* ================= componentes ================= */
let SEL=null;
function weekStrip(sel){const w=sel<START?1:Math.min(wk(sel),8);let a=w===1?addD(W2,-7):wkRange(w)[0];let h='<div class="week">';
 for(let i=0;i<7;i++){const k=addD(a,i),d=parse(k),ss=sessions(k),req=ss.filter(s=>(s.t==='run'&&!s.opt)||s.t==='str'),dn=req.length&&req.every(s=>s.t==='run'?runFor(k,'run'):strDone(k));
  const dots=dn?'<span class="dot ok"></span>':ss.map(s=>s.t==='run'?(s.opt?'':'<span class="dot r"></span>'):s.t==='str'?'<span class="dot s"></span>':'').join('')||(k>=START&&k<=RACE?'<span class="dot x"></span>':'');
  h+=`<button class="wd ${k===sel?'sel':''}" data-act="sel" data-k="${k}" aria-label="${fmtD(k)}"><small>${DOW[d.getDay()]}</small><b>${d.getDate()}</b><span class="dots">${dots}</span></button>`}
 return h+'</div>'}
function runCard(k,s,sc){const id=s.opt?'extra':'run',m=runFor(k,id),T=totals(s.st),kp=keyPace(s.st),hard=/Tiros|Limiar|Ritmo|Teste/.test(s.tag);
 return `<section class="hero run"><div class="row sp"><span class="chip">${ic('bolt')} ${esc(s.tag)}${s.opt?' · opcional':''}</span><span class="chip">${fmtD(k)}</span></div>
 <h2>${esc(s.n)}</h2><p class="why">${WHY[s.tag]||''}</p>
 ${m?`<div class="done">${ic('check')} Feito: ${kmf(m.km,2)} km em ${mmss(m.sec)} · ${mmss(m.sec/m.km)}/km</div>`:''}
 <div class="stats"><div><b class="num">${kmf(T.km)}</b><span>km</span></div><div><b class="num">${Math.round(T.sec/60)}</b><span>min</span></div><div><b class="num">${mmss(kp[0])}</b><span>ritmo alvo</span></div></div>
 ${profile(s.st)}
 ${sc!=null&&sc<50&&hard&&!m?`<div class="done">${ic('moon')} Check-in baixo. Hoje vale trocar por 30 min leve.</div>`:''}
 <div class="row nw"><button class="btn lt w" data-act="startrun" data-k="${k}" data-id="${id}">${ic('play')} Começar</button><button class="btn tr" data-act="rundetail" data-k="${k}" data-id="${id}" aria-label="Ver detalhes">${ic('chev')}</button></div></section>`}
function strCard(k,s){const w=s.id,d=STR[w],p=PH(wk(k)),ss=S.strength[k],done=strDone(k),prog=ss&&!done?Object.values(ss.ex).flat().filter(r=>r.ok).length:0;
 return `<section class="hero str"><div class="row sp"><span class="chip">${ic('dumb')} Força ${w}</span><span class="chip">Fase ${p.n}</span></div>
 <h2>${d.n}</h2><p class="why">${d.ex.length} exercícios · ~${estMin(w,k)} min · ${p.rpe.toLowerCase()}</p>
 ${done?`<div class="done">${ic('check')} Treino concluído</div>`:prog?`<div class="done">${ic('clock')} ${prog} séries feitas. Continua de onde parou.</div>`:''}
 <div class="thumbs">${d.ex.slice(0,3).map(e=>`<div class="thumb"><canvas data-ex="${e}" aria-label="${EXD[e].n}"></canvas></div>`).join('')}</div>
 <button class="btn lt w" data-act="stropen" data-k="${k}">${done?'Ver treino':prog?'Continuar treino':'Abrir treino'}</button></section>`}
function dayCards(k,sc){const ss=sessions(k);if(!ss.length)return `<section class="hero rest"><h3>Fora do plano</h3><p class="sub">O plano vai de 27 nov a 16 jan.</p></section>`;
 return ss.map(s=>s.t==='run'?runCard(k,s,sc):s.t==='str'?strCard(k,s):s.t==='mob'?`<section class="hero rest"><span class="chip">Mobilidade</span><h2>20 min de mobilidade</h2><p class="sub">Quadril, tornozelo e panturrilha. Sem carga, pernas frescas pra prova.</p></section>`
  :`<section class="hero rest"><span class="chip">Descanso</span><h2>Dia livre</h2><p class="sub">${esc(s.why||'Recuperação também é treino. Caminhada leve e alongamento liberados.')}</p></section>`).join('')}

/* ================= telas ================= */
function vHoje(){const t=today();if(!SEL)SEL=t<START?START:t;const sc=ready(S.sleep[t]),r=S.sleep[t];
 let h=`<div class="top"><div><div class="eyebrow">${DOWL[new Date().getDay()]}, ${new Date().getDate()} de ${MES[new Date().getMonth()]}</div><h1>${greet()}, Abner</h1></div>${t>=START&&t<=RACE?`<span class="chip">Semana ${Math.min(wk(t),8)}/8</span>`:''}</div>`;
 h+=weekStrip(SEL);
 if(SEL===t||(t<START&&SEL===START)){
  h+=sc==null?`<button class="card ready" data-act="sleep" style="width:100%;border:0;text-align:left;cursor:pointer"><div class="ring" style="color:var(--slp)">${ring(0,'var(--slp)')}<span class="num">${ic('moon')}</span></div><div><h3>Como foi a noite?</h3><p class="sub">Check-in de 20 segundos. Ajusta o treino de hoje.</p></div></button>`
  :`<button class="card ready" data-act="sleep" style="width:100%;border:0;text-align:left;cursor:pointer"><div class="ring">${ring(sc/100,rcol(sc))}<span class="num">${sc}</span></div><div><h3>${sc>=70?'Pronto pra treinar':sc>=50?'Treina com atenção':'Corpo pedindo descanso'}</h3><p class="sub">${hm(r.h*60)} de sono · energia ${['','esgotado','cansado','normal','disposto','voando'][r.e]} · ${sc>=70?'segue o plano':sc>=50?'não passa do ritmo alvo':'troca o forte por leve'}</p></div></button>`}
 if(t<START&&SEL===START)h+=`<p class="sub" style="margin-top:14px">O plano começa ${fmtD(START)}.</p>`;
 h+=dayCards(SEL,SEL===t?sc:null);
 const w=t<START?1:Math.min(wk(t),8),[a,b]=wkRange(w);let rp=0,rd=0,sp=0,sd=0;for(let k=a;k<=b;k=addD(k,1))sessions(k).forEach(s=>{if(s.t==='run'&&!s.opt){rp++;if(runFor(k,'run'))rd++}if(s.t==='str'){sp++;if(strDone(k))sd++}});
 const km=weekKm(w),pk=planKm(w);
 h+=`<h3 style="margin:22px 0 10px">Sua semana</h3><div class="mini"><div class="card"><div class="ring">${ring(rp?rd/rp:0,'var(--run)',64,8)}<span class="num">${rd}/${rp}</span></div><small>corridas</small></div><div class="card"><div class="ring">${ring(sp?sd/sp:0,'var(--str)',64,8)}<span class="num">${sd}/${sp}</span></div><small>força</small></div><div class="card"><div class="ring">${ring(pk?km/pk:0,'var(--run2)',64,8)}<span class="num">${kmf(km,0)}</span></div><small>de ${kmf(pk,0)} km</small></div></div>`;
 return `<div class="app">${h}</div>`}

let PW=null;
function vPlano(){const t=today();if(!PW)PW=t<START?1:Math.min(wk(t),8);const w=PW,[a,b]=wkRange(w),ph=PHASES[w-1];
 let h=`<div class="top"><div><div class="eyebrow">27 nov → 16 jan · 8 semanas</div><h1>Plano 5K sub 30</h1></div></div>
 <div class="legend"><span><i class="pB"></i>Base</span><span><i class="pC"></i>Construção</span><span><i class="pD"></i>Descarga</span><span><i class="pF"></i>Força</span><span><i class="pP"></i>Polimento</span></div>
 <div class="phase" role="tablist">${PHASES.map((p,i)=>`<button class="${p[1]} ${i+1===w?'on':''}" data-act="pw" data-w="${i+1}" role="tab" aria-selected="${i+1===w}">S${i+1}</button>`).join('')}</div>
 <div class="card"><div class="row sp"><div><div class="eyebrow">Semana ${w} · ${parse(a).getDate()} ${MES[parse(a).getMonth()]} a ${parse(b<RACE?b:RACE).getDate()} ${MES[parse(b<RACE?b:RACE).getMonth()]}</div><h2>${ph[0]}</h2></div><div class="right"><b class="num" style="font-size:28px">${kmf(planKm(w),0)}</b><div class="sub">km de corrida</div></div></div>
 <p class="sub">${{Base:'Volume confortável e técnica. Força com cargas moderadas e mais repetições.',Construção:'Tiros mais longos e limiar maior. Força com mais carga.',Descarga:'Semana mais leve pra absorver o treino. Teste de 5K no sábado.',Força:'Ritmo de prova entra forte. Força pesada e com poucas repetições.',Polimento:'Volume cai pra chegar descansado. Prova no sábado.'}[ph[0]]}</p></div>`;
 for(let k=a;k<=b&&k<=RACE;k=addD(k,1)){const d=parse(k),ss=sessions(k),req=ss.filter(s=>(s.t==='run'&&!s.opt)||s.t==='str'),dn=req.length&&req.every(s=>s.t==='run'?runFor(k,'run'):strDone(k));
  const run=ss.find(s=>s.t==='run'&&!s.opt);
  h+=`<button class="day ${k===t?'today':''}" data-act="day" data-k="${k}"><div class="dn"><small>${DOW[d.getDay()]}</small><b>${d.getDate()}</b></div><div class="ses">${ss.map(s=>`<span><i style="background:${s.t==='run'?'var(--run)':s.t==='str'?'var(--str)':'var(--line)'}"></i>${s.t==='run'?esc(s.n)+(s.opt?' <small class="sub">opcional</small>':''):s.t==='str'?'Força '+s.id+' · '+STR[s.id].n:s.t==='mob'?'Mobilidade':'Descanso'}</span>`).join('')}${run?profile(run.st,1).replace('class="prof dk"','class="prof dk" style="height:22px;margin:4px 0 0"'):''}</div><div>${dn?`<span style="color:var(--ok)">${ic('check')}</span>`:ic('chev')}</div></button>`}
 return `<div class="app">${h}</div>`}

function vForca(){const t=today(),days=[];for(let k=START;k<=RACE;k=addD(k,1))if(strOn(k))days.push(k);
 const next=days.find(d=>d>=t&&!strDone(d))||days[days.length-1];
 let h=`<div class="top"><div><div class="eyebrow">Seg, qua e sex · progressivo</div><h1>Força</h1></div></div>`;
 h+=strCard(next,strOn(next));
 h+=`<h3 style="margin:22px 0 6px">Os 3 treinos</h3><p class="sub">Toca num exercício pra ver a execução.</p>`;
 for(const w of ['A','B','C'])h+=`<div class="card"><div class="row sp"><h3>Força ${w} · ${STR[w].n}</h3><span class="chip">${{A:'seg',B:'qua',C:'sex'}[w]}</span></div>${STR[w].ex.map(e=>`<button class="li" data-act="exinfo" data-e="${e}"><div class="badge z" style="width:56px;height:52px;padding:0;overflow:hidden;background:light-dark(#f4f5f8,#12151b)"><canvas data-ex="${e}"></canvas></div><div class="grow"><b>${EXD[e].n}</b><span>${presc(e,Math.min(Math.max(wk(t),1),8)).txt}</span></div>${ic('chev')}</button>`).join('')}</div>`;
 const hist=Object.entries(S.strength).filter(([,v])=>v.done).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,8);
 if(hist.length)h+=`<h3 style="margin:22px 0 6px">Histórico</h3><div class="card">${hist.map(([k,v])=>{const vol=volume(v);return `<button class="li" data-act="stropen" data-k="${k}"><div class="badge s">${ic('dumb')}</div><div class="grow"><b>Força ${v.w} · ${STR[v.w].n}</b><span>${fmtD(k)}${v.end&&v.start?' · '+Math.round((v.end-v.start)/60000)+' min':''}</span></div><div class="right"><b>${vol>=100?kmf(vol/1000,1)+' t':''}</b></div></button>`}).join('')}</div>`;
 return `<div class="app">${h}</div>`}
const volume=v=>Object.values(v.ex||{}).flat().filter(r=>r.ok).reduce((a,r)=>a+(r.kg||0)*(r.reps||0),0);

function vProg(){const t=today(),runs=allRuns(),c=S.settings,pct=clamp((c.base-c.cur5k)/(c.base-c.goal),0,1);
 const hist=[{d:START,sec:c.base},...(c.hist||[])].sort((a,b)=>a.d.localeCompare(b.d));
 let h=`<div class="top"><div><div class="eyebrow">Meta: 5K abaixo de 30:00 em 16 jan</div><h1>Progresso</h1></div></div>`;
 h+=`<section class="card"><div class="eyebrow">Teu 5K hoje</div><div class="row sp" style="align-items:flex-end"><b class="num big5">${mmss(c.cur5k)}</b><div class="right"><div class="sub">faltam</div><b class="num" style="font-size:24px;color:var(--run)">${c.cur5k>c.goal?mmss(c.cur5k-c.goal):'0:00'}</b></div></div>
 <div class="pb"><i style="width:${pct*100}%"></i></div><div class="row sp sub"><span>${mmss(c.base)} início</span><span>${Math.round(pct*100)}%</span><span>meta ${mmss(c.goal+1)}</span></div>
 ${hist.length>1?trend(hist,c.goal):''}
 <p class="sub">Ritmos de treino calculados em cima desse tempo. Os testes de 5K atualizam sozinho.</p></section>`;
 const wk8=[];for(let w=1;w<=8;w++)wk8.push({w,p:planKm(w),a:weekKm(w)});const mx=Math.max(...wk8.map(x=>Math.max(x.p,x.a)),1);
 h+=`<section class="card"><div class="row sp"><h3>Km por semana</h3><span class="sub">feito / planejado</span></div><div class="cols">${wk8.map(x=>`<div class="c"><span class="v">${x.a>=.5?kmf(x.a,x.a<10?1:0):''}</span><div class="b" style="height:${x.p/mx*100}%"><i style="height:${x.p?Math.min(100,x.a/x.p*100):0}%"></i></div><small>S${x.w}</small></div>`).join('')}</div></section>`;
 const nights=[];for(let i=13;i>=0;i--){const k=addD(t,-i);nights.push({k,r:S.sleep[k]})}const sl=nights.filter(n=>n.r),avg=sl.length?sl.reduce((a,n)=>a+n.r.h,0)/sl.length:0;
 h+=`<section class="card"><div class="row sp"><h3>Sono</h3><button class="btn slp" data-act="sleep" style="min-height:40px;padding:8px 14px">${ic('moon')} Check-in</button></div><p class="sub">${sl.length?'Média de '+hm(avg*60)+' nos últimos 14 dias':'Faz o check-in toda manhã pra ver a tendência.'}</p><div class="cols s">${nights.map(n=>`<div class="c"><span class="v">${n.r?kmf(n.r.h,1):''}</span><div class="b" style="height:100%;background:none"><i style="height:${n.r?n.r.h/10*100:0}%;background:${n.r?rcol(ready(n.r)):'none'}"></i></div><small>${parse(n.k).getDate()}</small></div>`).join('')}</div></section>`;
 const sv=[];for(let w=1;w<=8;w++){const[a,b]=wkRange(w);sv.push({w,v:Object.entries(S.strength).filter(([k,v])=>k>=a&&k<=b&&v.done).reduce((x,[,v])=>x+volume(v),0)})}const mv=Math.max(...sv.map(x=>x.v),1);
 const prs={};Object.values(S.strength).forEach(v=>Object.entries(v.ex||{}).forEach(([e,a])=>a.filter(r=>r.ok&&r.kg).forEach(r=>{if(!prs[e]||r.kg>prs[e])prs[e]=r.kg})));
 h+=`<section class="card"><h3>Força</h3><p class="sub">Volume por semana (kg × repetições)</p><div class="cols v" style="height:110px">${sv.map(x=>`<div class="c"><div class="b" style="height:100%;background:none"><i style="height:${x.v/mv*100}%"></i></div><small>S${x.w}</small></div>`).join('')}</div>
 ${Object.keys(prs).length?`<h3 style="margin-top:16px;font-size:16px">Maiores cargas</h3>${Object.entries(prs).map(([e,kg])=>`<div class="li" style="cursor:default"><div class="grow"><b>${EXD[e].n}</b></div><div class="right"><b>${kmf(kg,kg%1?1:0)} kg</b></div></div>`).join('')}`:''}</section>`;
 h+=`<section class="card"><h3>Corridas</h3>${runs.length?runs.slice(0,15).map(r=>`<button class="li" data-act="runview" data-id="${esc(r.id)}"><div class="badge r">${r.src==='esteira'?ic('tread'):ic('pin')}</div><div class="grow"><b>${esc(r.n)}</b><span>${fmtD(r.d)} · ${{gps:'GPS',esteira:'esteira',manual:'manual',strava:'Strava'}[r.src]||''}</span></div><div class="right"><b>${kmf(r.km,2)} km</b><div class="sub">${mmss(r.sec/r.km)}/km</div></div></button>`).join(''):'<p class="sub">Nenhuma corrida ainda.</p>'}
 <button class="btn gh w" data-act="manual" style="margin-top:8px">${ic('plus')} Lançar corrida manual</button></section>`;
 h+=`<section class="card"><details><summary>Importar histórico do Strava</summary><p class="sub">${S.strava.length?S.strava.length+' corridas importadas. Importar de novo só adiciona as novas.':'Grátis, sem assinatura. O Strava só libera pelo site.'}</p><ol class="how"><li>No Safari, abre strava.com e entra na conta.</li><li>Configurações → Minha conta → Baixar ou excluir sua conta → Solicitar arquivo.</li><li>Chega um e-mail com um .zip.</li><li>Descompacta no app Arquivos e escolhe o activities.csv aqui.</li></ol><input class="f" type="file" id="sf" accept=".csv,.zip,text/csv,application/zip"><p class="sub" id="sfm"></p></details></section>`;
 h+=`<section class="card"><details><summary>Ajustes e backup</summary><label class="l" for="c5">Tempo atual nos 5K</label><input class="f" id="c5" value="${mmss(c.cur5k)}" inputmode="numeric"><label class="l" for="g5">Meta</label><input class="f" id="g5" value="${mmss(c.goal+1)}" inputmode="numeric"><button class="btn w" data-act="setsave" style="margin-top:12px">Salvar ajustes</button>
 ${IN_FRAME?'':`<h3 style="margin-top:18px;font-size:17px">Salvar na nuvem (Supabase)</h3><p class="sub">${syOn()?'Conectado. Tudo que você registra vai pra nuvem e volta se o iPhone apagar os dados.':'Os dados ficam no iPhone. Conecta teu Supabase pra ter cópia na nuvem e usar em mais de um aparelho.'}</p>
 <label class="l" for="syu">URL do projeto</label><input class="f" id="syu" placeholder="https://xxxx.supabase.co" value="${esc(SY.url||'')}" autocomplete="off">
 <label class="l" for="syk">Chave anon (public)</label><input class="f" id="syk" placeholder="eyJ..." value="${esc(SY.key||'')}" autocomplete="off">
 <label class="l" for="syc">Código de sincronização</label><input class="f" id="syc" value="${esc(SY.code||newCode())}" autocomplete="off"><p class="sub">Funciona como senha dos teus dados. Usa o mesmo código em outro aparelho pra puxar tudo.</p>
 <div class="row nw"><button class="btn w" data-act="syconn">${syOn()?'Salvar e sincronizar':'Conectar'}</button>${syOn()?'<button class="btn gh" data-act="syoff">Desligar</button>':''}</div>`}
 <p class="sub" style="margin-top:16px">Backup: copia teus dados pra levar pra outro aparelho ou versão do app.</p><div class="row nw"><button class="btn gh w" data-act="bkcopy">Copiar dados</button><button class="btn gh w" data-act="bkpaste">Colar dados</button></div><p class="sub">${SYNC[cloud]}</p></details></section>`;
 return `<div class="app">${h}</div>`}
function trend(hist,goal){const W=300,H=90,xs=hist.map(x=>parse(x.d).getTime()),x0=parse(START).getTime(),x1=parse(RACE).getTime(),ys=[...hist.map(x=>x.sec),goal],y0=Math.min(...ys)-30,y1=Math.max(...ys)+30;
 const X=v=>(v-x0)/(x1-x0)*W,Y=v=>H-(v-y0)/(y1-y0)*H,gy=Y(goal);
 return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:90px;margin:8px 0;overflow:visible"><line x1="0" x2="${W}" y1="${gy}" y2="${gy}" stroke="var(--ok)" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/><polyline fill="none" stroke="var(--run)" stroke-width="3" vector-effect="non-scaling-stroke" points="${hist.map((h,i)=>X(xs[i]).toFixed(1)+','+Y(h.sec).toFixed(1)).join(' ')}"/>${hist.map((h,i)=>`<circle cx="${X(xs[i]).toFixed(1)}" cy="${Y(h.sec).toFixed(1)}" r="3.5" fill="var(--run)"/>`).join('')}</svg>`}

const VIEWS={hoje:vHoje,plano:vPlano,forca:vForca,progresso:vProg};
const tab=()=>{const h=location.hash.slice(1);return VIEWS[h]?h:'hoje'};
function render(){const t=tab();$('#app').innerHTML=VIEWS[t]();document.querySelectorAll('nav [data-t]').forEach(b=>{if(b.dataset.t===t)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});FIG.mount($('#app'))}

/* ================= telas cheias, sheets, toast ================= */
/* ---- mapa (Leaflet + CARTO), só fora do Claude ---- */
let LL=null;
function loadLeaflet(){if(IN_FRAME)return Promise.reject(new Error('frame'));if(window.L)return Promise.resolve(window.L);if(LL)return LL;
 LL=new Promise((ok,no)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';document.head.appendChild(l);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';s.onload=()=>ok(window.L);s.onerror=()=>{LL=null;no(new Error('leaflet'))};document.head.appendChild(s)});return LL}
const darkMode=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
const TILES=[['https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}],['https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{maxZoom:19,subdomains:'abcd',attribution:'© OpenStreetMap © CARTO'}]];
function baseMap(L,el){el.innerHTML='';const m=L.map(el,{zoomControl:false,attributionControl:true,tap:true});m.attributionControl.setPrefix(false);if(darkMode())el.classList.add('dk');
 let i=0,errs=0,layer=null;const use=()=>{if(layer)m.removeLayer(layer);errs=0;layer=L.tileLayer(TILES[i][0],TILES[i][1]).addTo(m);layer.on('tileerror',()=>{if(++errs>=3&&i<TILES.length-1){i++;use()}})};use();
 setTimeout(()=>m.invalidateSize(),120);return m}
const meIcon=L=>({radius:8,color:'#fff',weight:3,fillColor:'#2b9ae6',fillOpacity:1});
function mapsInit(){document.querySelectorAll('[data-map]:not([data-mi])').forEach(el=>{el.dataset.mi=1;const t=el.dataset.map;
 loadLeaflet().then(L=>{
  if(t==='setup'||t==='live'){if(!R)return;const m=baseMap(L,el),f=R.kf;const c=f?[f.la,f.lo]:[-23.3045,-51.1696];m.setView(c,f?17:13);
   R.map=m;R.mAcc=L.circle(c,{radius:R.gps||30,stroke:false,fillColor:'#2b9ae6',fillOpacity:.15}).addTo(m);R.mMe=L.circleMarker(c,meIcon(L)).addTo(m);R.follow=true;
   if(t==='live'){R.mLine=L.polyline(R.route,{color:'#ff5a36',weight:6,opacity:.95,lineJoin:'round'}).addTo(m);m.on('dragstart',()=>{R.follow=false;const b=$('#mfol');if(b)b.style.display=''})}}
  else if(t==='route'){const r=el.dataset.src==='cur'?{route:R.route,splitPts:R.splitPts}:allRuns().find(x=>x.id===el.dataset.id);if(!r||!r.route||r.route.length<2)return;drawRoute(L,baseMap(L,el),r)}
 }).catch(()=>{})})}
function drawRoute(L,m,r){const ln=L.polyline(r.route,{color:'#ff5a36',weight:6,lineJoin:'round'}).addTo(m);
 L.circleMarker(r.route[0],{radius:7,color:'#fff',weight:3,fillColor:'#12a865',fillOpacity:1}).addTo(m);L.circleMarker(r.route[r.route.length-1],{radius:7,color:'#fff',weight:3,fillColor:'#11141a',fillOpacity:1}).addTo(m);
 (r.splitPts||[]).forEach((p,i)=>L.marker(p,{icon:L.divIcon({className:'kmk',html:String(i+1),iconSize:[24,24]})}).addTo(m));
 m.fitBounds(ln.getBounds(),{padding:[24,24]})}
function mapUpdate(pt,acc,added){if(!R||!R.map||!window.L)return;const c=[pt.la,pt.lo];R.mMe&&R.mMe.setLatLng(c);R.mAcc&&R.mAcc.setLatLng(c).setRadius(acc||10);if(added&&R.mLine)R.mLine.addLatLng(c);if(R.follow)R.map.panTo(c,{animate:true})}
function openScr(html){if(R)R.map=null;const s=$('#scr');s.innerHTML=html;s.classList.add('on');s.scrollTop=0;document.body.style.overflow='hidden';FIG.mount(s);setTimeout(mapsInit,0)}
function closeScr(){const s=$('#scr');s.classList.remove('on');s.innerHTML='';document.body.style.overflow='';render()}
function openSheet(html){const s=$('#sheet');s.innerHTML=`<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;s.classList.add('on');FIG.mount(s)}
function closeSheet(){const s=$('#sheet');s.classList.remove('on');s.innerHTML=''}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),3200)}
const bar=(title,act='close')=>`<div class="bar"><button class="ib" data-act="${act}" aria-label="Voltar">${ic('back')}</button><b>${title}</b><span style="width:44px"></span></div>`;

/* ================= áudio ================= */
let AC=null,WL=null;
function speak(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';u.rate=1.05;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function beep(f=880,d=.12,v=.2){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
async function wake(){try{if(!WL||WL.released)WL=await navigator.wakeLock.request('screen')}catch(e){}}
function unwake(){try{WL&&WL.release()}catch(e){}WL=null}
const spk=p=>{p=Math.round(p);return Math.floor(p/60)+' e '+pad(p%60)};

/* ================= detalhe da corrida planejada ================= */
function runDetail(k,id){const s=findRun(k,id);if(!s)return;const T=totals(s.st);
 openSheet(`<div class="row sp"><div><div class="eyebrow">${fmtD(k)} · ${esc(s.tag)}</div><h2>${esc(s.n)}</h2></div><button class="ib" data-act="sclose" aria-label="Fechar">${ic('x')}</button></div>
 <p class="sub">${WHY[s.tag]||''}</p>${profile(s.st,1)}
 ${lines(s.st).map(L=>{const st=L.s,r=Z(st[3]),nm=L.base?(PL[L.base]||L.base):st[0];return `<div class="li" style="cursor:default"><div class="badge" style="background:${['','var(--fig2)','#3a8dde','var(--str)','var(--run)','#e5383b'][r[3]]}">${L.n>1?L.n+'×':ic(st[1]==='t'?'clock':'pin')}</div><div class="grow"><b>${esc(nm)} · ${valTxt(st[1],st[2])}</b><span>${r[0]?mmss(r[0])+'–'+mmss(r[1])+'/km · esteira '+kmh(r[1])+'–'+kmh(r[0])+' km/h':esc(r[2])}${L.rec?' · recupera '+valTxt('t',L.rec[2]):''}</span></div></div>`}).join('')}
 <p class="sub">Total aproximado: ${kmf(T.km)} km em ${Math.round(T.sec/60)} min.</p>
 <div class="row nw" style="margin-top:12px"><button class="btn run w" data-act="startrun" data-k="${k}" data-id="${id}">${ic('play')} Começar</button><button class="btn gh" data-act="manual" data-k="${k}" data-id="${id}">Lançar</button></div>`)}

/* ================= corrida: setup, GPS, ao vivo ================= */
let R=null,RT=null;
const hav=(a,b)=>{const R0=6371e3,t=Math.PI/180,dl=(b.la-a.la)*t,dn=(b.lo-a.lo)*t,x=Math.sin(dl/2)**2+Math.cos(a.la*t)*Math.cos(b.la*t)*Math.sin(dn/2)**2;return 2*R0*Math.asin(Math.sqrt(x))};
function setupRun(k,id){const t=today(),s=k?findRun(k,id):(findRun(t,'run')||null);
 const opts=[];if(s)opts.push({k:k||t,id:id||'run',s});opts.push({k:t,id:'livre',s:{n:'Corrida livre',tag:'Livre',st:null}});
 R={sel:0,opts,mode:'gps',state:'setup',gps:null,gpsErr:null,fix:null,watch:null};
 openScr(setupHtml());startWatch()}
function setupHtml(){const o=R.opts[R.sel],s=o.s;
 return `<div class="scr">${bar('Correr','runcancel')}
 <h1 style="margin:8px 0 14px">${esc(s.n)}</h1>
 ${R.opts.length>1?`<div class="seg" style="margin-bottom:10px">${R.opts.map((x,i)=>`<button class="${i===R.sel?'on':''}" data-act="ropt" data-i="${i}">${i===0&&x.s.st?'Treino do dia':'Livre'}</button>`).join('')}</div>`:''}
 <div class="seg">${[['gps','pin','Rua (GPS)'],['tread','tread','Esteira']].map(m=>`<button class="${R.mode===m[0]?'on':''}" data-act="rmode" data-m="${m[0]}">${ic(m[1])} ${m[2]}</button>`).join('')}</div>
 ${s.st?`<div class="card">${profile(s.st,1)}${lines(s.st).map(L=>{const st=L.s;return `<div class="row sp" style="padding:4px 0"><span>${L.n>1?L.n+' × ':''}${esc(L.base?(PL[L.base]||L.base):st[0])} ${valTxt(st[1],st[2])}</span><b style="white-space:nowrap">${zTxt(st[3])}</b></div>`}).join('')}</div>`:`<div class="card"><p class="sub" style="margin:0">Corrida sem estrutura. Aviso por voz a cada km com parcial e ritmo médio.</p></div>`}
 ${R.mode==='gps'&&!IN_FRAME?'<div class="map sm" data-map="setup"></div>':''}<div class="card" id="gpsbox">${gpsBox()}</div>
 <button class="round" data-act="go" aria-label="Iniciar corrida" style="margin-top:18px;width:96px;height:96px">${ic('play')}</button>
 <p class="sub" style="text-align:center">Deixa o som ligado: o app fala as etapas, parciais e se você está no ritmo.</p></div>`}
function gpsBars(a){const n=a==null?0:a<=8?4:a<=15?3:a<=25?2:1;return `<span style="display:inline-flex;gap:2px;align-items:flex-end;height:14px">${[1,2,3,4].map(i=>`<i style="display:block;width:4px;height:${i*3+2}px;border-radius:2px;background:${i<=n?(n>=3?'var(--ok)':'var(--warn)'):'var(--line)'}"></i>`).join('')}</span>`}
function gpsBox(){if(R.mode==='tread')return `<div class="gps"><i class="ok"></i>Esteira: distância estimada pelo ritmo alvo. Ajusta no final se precisar.</div>`;
 if(R.gpsErr)return `<div class="gps"><i class="bad"></i>${R.gpsErr}</div>${IN_FRAME?`<p class="sub">Dentro do app do Claude a localização é bloqueada por segurança. Pra correr com GPS, usa a versão instalada na tela de início do iPhone.${HOSTED_URL?` <a href="${HOSTED_URL}">Abrir versão com GPS</a>`:''}</p><p class="sub">Aqui dá pra usar o modo esteira, ou gravar no Strava e lançar depois.</p>`:''}`;
 if(!R.gps)return `<div class="gps"><i></i>Procurando sinal de GPS…</div>`;
 const a=Math.round(R.gps);return `<div class="gps">${gpsBars(a)} ${a<=15?'GPS pronto':a<=25?'GPS ok, melhora em céu aberto':'Sinal fraco, espera uns segundos ao ar livre'} · ±${a} m</div><p class="sub" style="margin:6px 0 0">5 a 15 m é a precisão normal do iPhone. O app filtra o ruído e usa a velocidade do GPS pra medir a distância.</p>`}
function startWatch(){if(R.mode!=='gps'||R.watch!=null)return;if(!navigator.geolocation){R.gpsErr='Este navegador não tem GPS.';return}
 try{R.watch=navigator.geolocation.watchPosition(onPos,e=>{R.gpsErr=e.code===1?'Localização bloqueada':'Sem sinal de GPS';const b=$('#gpsbox');if(b)b.innerHTML=gpsBox()},{enableHighAccuracy:true,maximumAge:0,timeout:30000})}catch(e){R.gpsErr='Localização bloqueada'}}
function stopWatch(){if(R&&R.watch!=null){try{navigator.geolocation.clearWatch(R.watch)}catch(e){}R.watch=null}}
function kal(c,t){const a=Math.max(c.accuracy,3);if(!R.kf){R.kf={la:c.latitude,lo:c.longitude,v:a*a,t};return R.kf}const k=R.kf,dt=Math.max(0,(t-k.t)/1000);k.v+=dt*9;k.t=t;const K=k.v/(k.v+a*a);k.la+=K*(c.latitude-k.la);k.lo+=K*(c.longitude-k.lo);k.v*=(1-K);return k}
function onPos(p){if(!R)return;const c=p.coords;R.gps=c.accuracy;R.gpsErr=null;R.fixT=Date.now();
 if(R.state==='setup'||R.state==='count'){const f=kal(c,p.timestamp);mapUpdate(f,c.accuracy,false);const b=$('#gpsbox');if(b)b.innerHTML=gpsBox();return}
 if(R.state!=='run'){mapUpdate({la:c.latitude,lo:c.longitude},c.accuracy,false);return}
 const gap=R.last?(p.timestamp-R.last.t)/1000:0;
 if(c.accuracy>25&&!(gap>12&&c.accuracy<=50))return;
 const f=kal(c,p.timestamp),pt={la:f.la,lo:f.lo,t:p.timestamp};
 if(!R.last){R.last=pt;const nw=!R.rp;R.rp=pt;R.route.push([+pt.la.toFixed(5),+pt.lo.toFixed(5)]);mapUpdate(pt,c.accuracy,true);return}
 const dt=(pt.t-R.last.t)/1000;if(dt<=0)return;const dPos=hav(R.last,pt);let add=0;
 const spd=(c.speed!=null&&c.speed>=0&&!isNaN(c.speed))?c.speed:null;
 if(spd!=null&&dt<=8){add=Math.min(spd,8)*dt;R.spd.push({t:Date.now(),s:spd})}
 else{if(dPos/dt>8.5)return;if(dPos<Math.max(2.5,c.accuracy*.5))return;add=dPos}
 R.dist+=add;R.last=pt;
 let ad=false;if(hav(R.rp,pt)>=5){R.rp=pt;R.route.push([+pt.la.toFixed(5),+pt.lo.toFixed(5)]);ad=true}mapUpdate(pt,c.accuracy,ad);
 R.win.push({t:el(),d:R.dist});afterDist();draftRun()}
const el=()=>R.acc+(R.state==='run'?Date.now()-R.t0:0);
function startRun(){const o=R.opts[R.sel];
 Object.assign(R,{k:o.k,id:o.id,name:o.s.n,tag:o.s.tag,steps:o.s.st?o.s.st.map(x=>({l:x[0],k:x[1],v:x[2],z:x[3],km:stepKm(x),dur:stepSec(x)})):null,i:0,stepT:0,stepD:0,acc:0,t0:0,dist:0,route:[],splitPts:[],win:[],spd:[],last:null,rp:null,splits:[],bp:{},cue:0,stepsDone:false,started:Date.now()});
 if(R.mode==='tread')stopWatch();
 beep(.001,.01);wake();let n=3;R.state='count';
 const c=document.createElement('div');c.className='count';c.textContent=n;document.body.appendChild(c);speak('3');
 const iv=setInterval(()=>{n--;if(n>0){c.textContent=n;beep(660);speak(String(n))}else{clearInterval(iv);c.remove();beep(990,.35);R.state='run';R.t0=Date.now();R.lastTick=Date.now();openScr(liveHtml());speak(R.steps?say(R.steps[0]):'Vai!');clearInterval(RT);RT=setInterval(tickRun,250);tickRun()}},1000)}
function say(s){const l=s.l.replace(/(\d+)\/(\d+)/,'$1 de $2'),v=s.k==='d'?(s.v>=1000?String(s.v/1000).replace('.',' vírgula ')+' quilômetros':s.v+' metros'):(s.v>=60?Math.floor(s.v/60)+(s.v>=120?' minutos':' minuto')+(s.v%60?' e '+s.v%60+' segundos':''):s.v+' segundos'),r=Z(s.z);return `${l}. ${v}. ${r[0]?'Ritmo '+spk((r[0]+r[1])/2):r[2]}.`}
function curPace(){if(R.mode==='tread'){const s=R.steps&&!R.stepsDone?R.steps[R.i]:null;return mid(s?s.z:'fac')}const now=Date.now();while(R.spd.length&&now-R.spd[0].t>12000)R.spd.shift();if(R.spd.length>=3){const v=R.spd.reduce((a,x)=>a+x.s,0)/R.spd.length;return v>.7?1000/v:0}const w=R.win,e=el();while(w.length>2&&e-w[0].t>30000)w.shift();if(w.length<2)return 0;const dd=w[w.length-1].d-w[0].d,dt=(w[w.length-1].t-w[0].t)/1000;return dd>=15?dt/(dd/1000):0}
function afterDist(){const e=el();while(R.dist>=(R.splits.length+1)*1000){const prev=R.splits.reduce((a,b)=>a+b,0),sp=e/1000-prev;R.splits.push(sp);if(R.last)R.splitPts.push([+R.last.la.toFixed(5),+R.last.lo.toFixed(5)]);const n=R.splits.length;speak(`Quilômetro ${n}. Parcial ${spk(sp)}. Ritmo médio ${spk(e/1000/(R.dist/1000))}.`)}}
function tickRun(){if(!R||R.state==='done')return;const now=Date.now();
 if(R.state==='run'&&R.mode==='tread'){const dt=(now-R.lastTick)/1000;R.dist+=dt/curPace()*1000;afterDist()}R.lastTick=now;
 const e=el()/1000;
 if(R.steps&&!R.stepsDone&&R.state==='run'){const s=R.steps[R.i],prog=s.k==='t'?e-R.stepT:R.dist-R.stepD,rem=s.v-prog;
  if(s.k==='t'){const sec=Math.ceil(rem);if(sec<=3&&sec>=1&&!R.bp[sec]){R.bp[sec]=1;beep(660)}}else if(rem<=100&&!R.bp.h&&s.v>300){R.bp.h=1;speak('Faltam 100 metros')}
  if(rem<=0)nextStep();
  else if(R.mode==='gps'&&s.z!=='rec'&&s.z!=='sol'&&e-R.cue>60&&e-R.stepT>40){const r=Z(s.z),cp=curPace();if(cp&&r[0]){if(cp<r[0]-8){speak('Segura um pouco, tá rápido.');R.cue=e}else if(cp>r[1]+8){speak('Acelera um pouco.');R.cue=e}}}}
 draftRun();updLive()}
function nextStep(){const e=el()/1000;R.i++;R.stepT=e;R.stepD=R.dist;R.bp={};if(R.i>=R.steps.length){R.stepsDone=true;beep(990,.4);speak('Treino concluído. Pode finalizar quando quiser.');return}beep(990,.35);speak(say(R.steps[R.i]))}
function liveHtml(){return `<div class="live"><div class="row sp"><span class="chip" id="lvMode">${R.mode==='gps'?ic('pin')+' GPS':ic('tread')+' Esteira'}</span><b>${esc(R.name)}</b><span class="chip" id="lvGps"></span></div>
 <div id="lvStep"></div>
 <div class="num bigt" id="lvTime">0:00</div>
 <div class="lg"><div><b class="num" id="lvDist">0,00</b><span>km</span></div><div><b class="num" id="lvPace">--:--</b><span>ritmo atual /km</span></div><div><b class="num" id="lvAvg">--:--</b><span>ritmo médio /km</span></div><div><b class="num" id="lvSplit">--:--</b><span id="lvSplitL">último km</span></div></div>
 ${R.mode==='gps'?(IN_FRAME?`<svg class="route" id="lvRoute" viewBox="0 0 300 170" preserveAspectRatio="xMidYMid meet" style="margin-top:10px"></svg>`:`<div class="mapw"><div class="map lv" data-map="live"><svg class="route" id="lvRoute" viewBox="0 0 300 170"></svg></div><button class="ib mapbtn" id="mfol" data-act="mfollow" style="display:none" aria-label="Centralizar em mim">${ic('pin')}</button></div>`):''}
 <div class="ctlbar"><div class="ctl"><button class="btn gh" data-act="rnext" id="lvNext" ${R.steps?'':'style="visibility:hidden"'}>${ic('skip')} Etapa</button><button class="round" data-act="rpause" id="lvPause" aria-label="Pausar">${ic('pause')}</button><button class="btn gh" data-act="rfinish" id="lvFin">${ic('stop')} Fim</button></div><div class="sub" id="lvHint" style="text-align:center;margin:6px 0 0">Mantém a tela acesa: o iPhone pausa o GPS de apps web com a tela bloqueada</div></div></div>`}
function updLive(){if(!R||R.state==='setup')return;const e=el()/1000,km=R.dist/1000,cp=curPace();
 const T=(id,v)=>{const x=document.getElementById(id);if(x)x.textContent=v};
 T('lvTime',mmss(e));T('lvDist',kmf(km,2));T('lvPace',cp?mmss(cp):'--:--');T('lvAvg',km>.05?mmss(e/km):'--:--');
 if(R.splits.length)T('lvSplit',mmss(R.splits[R.splits.length-1]));
 
 const sb=document.getElementById('lvStep');if(sb){if(R.steps&&!R.stepsDone){const s=R.steps[R.i],prog=s.k==='t'?e-R.stepT:R.dist-R.stepD,rem=Math.max(0,s.v-prog),r=Z(s.z);
   let st='';if(r[0]&&cp&&R.mode==='gps'&&s.z!=='rec'){st=cp<r[0]-5?'Rápido demais':cp>r[1]+5?'Acelera':'No ritmo'}
   const nx=R.steps[R.i+1];
   sb.innerHTML=`<div class="stepbox ${s.z!=='rec'&&s.z!=='fac'?'hot':''}"><div class="row sp"><b>${esc(s.l)} · ${valTxt(s.k,s.v)}</b>${st?`<span class="status">${st}</span>`:''}</div><div class="row sp" style="margin-top:6px"><span class="num" style="font-size:30px">${s.k==='t'?mmss(rem):Math.round(rem)+' m'}</span><span style="font-weight:700">${r[0]?mmss(r[0])+'–'+mmss(r[1])+'/km':esc(r[2])}</span></div><div class="pbar"><i style="width:${clamp(prog/s.v*100,0,100)}%"></i></div><div class="sub" style="margin-top:6px;${s.z!=='rec'&&s.z!=='fac'?'color:rgba(255,255,255,.85)':''}">Etapa ${R.i+1} de ${R.steps.length}${nx?' · depois: '+esc(nx.l)+' '+valTxt(nx.k,nx.v):''}</div></div>`}
  else sb.innerHTML=R.steps?`<div class="stepbox"><b>${ic('check')} Etapas concluídas</b></div>`:''}
 const rt=document.getElementById('lvRoute');if(rt&&R.route.length>1&&(!R._rl||R._rl!==R.route.length)){R._rl=R.route.length;rt.innerHTML=routeSvg(R.route)}
 const pb=document.getElementById('lvPause');if(pb){pb.innerHTML=R.state==='run'?ic('pause'):ic('play');pb.setAttribute('aria-label',R.state==='run'?'Pausar':'Retomar')}
 const hn=document.getElementById('lvHint');if(hn)hn.textContent=R.state==='pause'?'Pausado. Toca no play pra retomar ou em Fim pra encerrar.':(R.mode==='gps'&&R.fixT&&Date.now()-R.fixT>15000?'Sem sinal de GPS há '+Math.round((Date.now()-R.fixT)/1000)+' s':'Mantém a tela acesa: o iPhone pausa o GPS de apps web com a tela bloqueada');
 const gp=document.getElementById('lvGps');if(gp&&R.mode==='gps')gp.innerHTML=gpsBars(R.gps)+' ±'+(R.gps?Math.round(R.gps):'?')+' m'}
function routeSvg(pts,W=300,H=170){if(pts.length<2)return '';const la0=pts[0][0]*Math.PI/180,xy=pts.map(p=>[p[1]*Math.cos(la0),-p[0]]);
 const xs=xy.map(p=>p[0]),ys=xy.map(p=>p[1]),mnx=Math.min(...xs),mxx=Math.max(...xs),mny=Math.min(...ys),mxy=Math.max(...ys),sc=Math.min((W-30)/((mxx-mnx)||1e-9),(H-30)/((mxy-mny)||1e-9)),ox=(W-(mxx-mnx)*sc)/2,oy=(H-(mxy-mny)*sc)/2;
 const P=xy.map(p=>[(p[0]-mnx)*sc+ox,(p[1]-mny)*sc+oy]),d=P.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');
 return `<path d="${d}" fill="none" stroke="var(--run)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${P[0][0]}" cy="${P[0][1]}" r="6" fill="var(--ok)" stroke="var(--card)" stroke-width="2"/><circle cx="${P[P.length-1][0]}" cy="${P[P.length-1][1]}" r="6" fill="var(--ink)" stroke="var(--card)" stroke-width="2"/>`}
let drT=0;function draftRun(force){if(!R||R.state==='setup'||R.state==='done')return;const now=Date.now();if(!force&&now-drT<5000)return;drT=now;
 try{localStorage.setItem('sub30_run',JSON.stringify({k:R.k,id:R.id,name:R.name,tag:R.tag,mode:R.mode,steps:R.steps,i:R.i,stepT:R.stepT,stepD:R.stepD,stepsDone:R.stepsDone,acc:el(),dist:R.dist,route:R.route,splitPts:R.splitPts,splits:R.splits,saved:now}))}catch(e){}}
function clearDraft(){try{localStorage.removeItem('sub30_run')}catch(e){}}
function getDraft(){try{const d=JSON.parse(localStorage.getItem('sub30_run')||'null');return d&&Date.now()-d.saved<12*3600e3?d:null}catch(e){return null}}
function checkRunDraft(){const d=getDraft();if(!d||R)return;openSheet(`<h2>Corrida não finalizada</h2><p class="sub">${esc(d.name)} · ${kmf(d.dist/1000,2)} km em ${mmss(d.acc/1000)}. O app foi fechado ou a página recarregou no meio da corrida.</p><div class="row nw" style="margin-top:12px"><button class="btn run w" data-act="drresume">Retomar</button><button class="btn gh w" data-act="drsave">Encerrar e salvar</button></div><button class="btn gh w" data-act="drdrop" style="margin-top:8px">Descartar</button>`)}
function restoreDraft(d){R={sel:0,opts:[],mode:d.mode,state:'pause',gps:null,gpsErr:null,watch:null,k:d.k,id:d.id,name:d.name,tag:d.tag,steps:d.steps,i:d.i,stepT:d.stepT,stepD:d.stepD,stepsDone:d.stepsDone,acc:d.acc,t0:0,dist:d.dist,route:d.route||[],splitPts:d.splitPts||[],win:[],spd:[],last:null,rp:null,splits:d.splits||[],bp:{},cue:0,started:Date.now()};if(R.mode==='gps')startWatch()}
function pauseRun(){if(R.state==='run'){R.acc+=Date.now()-R.t0;R.state='pause';speak('Pausado')}else if(R.state==='pause'){R.t0=Date.now();R.lastTick=Date.now();R.last=null;R.kf=null;R.state='run';speak('Retomando');wake();if(!RT){RT=setInterval(tickRun,250)}}draftRun(true);updLive()}
function finishRun(){if(R.state==='run'){R.acc+=Date.now()-R.t0}clearDraft();R.state='done';clearInterval(RT);stopWatch();unwake();speak('Corrida finalizada.');
 const sec=Math.round(R.acc/1000),km=R.dist/1000;R.sum={sec,km,rpe:0};openScr(summaryHtml())}
function summaryHtml(){const s=R.sum,mx=Math.max(...R.splits,1),mn=Math.min(...R.splits,mx);
 return `<div class="scr">${bar('Resumo','rdiscard')}
 <div class="eyebrow">${fmtD(R.k)} · ${R.mode==='gps'?'GPS':'esteira'}</div><h1 style="margin:4px 0 12px">${esc(R.name)}</h1>
 <div class="lg"><div><b class="num">${kmf(s.km,2)}</b><span>km</span></div><div><b class="num">${mmss(s.sec)}</b><span>tempo</span></div><div><b class="num">${s.km>.05?mmss(s.sec/s.km):'--'}</b><span>ritmo médio /km</span></div><div><b class="num">${s.km>4.8?mmss(s.sec*5/s.km):'--'}</b><span>projeção 5K</span></div></div>
 ${R.route.length>1?(IN_FRAME?`<svg class="route" viewBox="0 0 300 170" style="margin-top:10px">${routeSvg(R.route)}</svg>`:`<div class="map" data-map="route" data-src="cur"><svg class="route" viewBox="0 0 300 170">${routeSvg(R.route)}</svg></div>`):''}
 ${R.splits.length?`<div class="card splits"><h3>Parciais</h3>${R.splits.map((x,i)=>`<div class="li"><b style="width:44px">km ${i+1}</b><div class="grow"><div class="spb" style="width:${30+70*(mx-x)/((mx-mn)||1)}%"></div></div><b class="right num" style="font-size:16px">${mmss(x)}</b></div>`).join('')}</div>`:''}
 ${R.mode==='tread'?`<label class="l" for="tdk">Distância da esteira (km)</label><input class="f" id="tdk" inputmode="decimal" value="${kmf(s.km,2)}">`:''}
 <label class="l">Esforço percebido</label><div class="faces" style="grid-template-columns:repeat(5,minmax(0,1fr))">${['Muito leve','Leve','Moderado','Forte','Máximo'].map((l,i)=>`<button data-act="rrpe" data-v="${i+1}" class="${s.rpe===i+1?'on':''}" style="min-height:52px">${l}</button>`).join('')}</div>
 <label class="l" for="rnote">Nota</label><textarea id="rnote" rows="2" placeholder="Como foi?"></textarea>
 <button class="btn run w" data-act="rsave" style="margin-top:14px">Salvar corrida</button></div>`}
function saveRun(){const s=R.sum;let km=s.km;const td=$('#tdk');if(td)km=num(td.value)||km;if(km<.05){toast('Distância muito curta pra salvar');return}
 const run={id:'r'+Date.now().toString(36),d:R.k,h:pad(new Date().getHours())+':'+pad(new Date().getMinutes()),wid:R.id==='livre'?'':R.k+'|'+R.id,n:R.name,km:Math.round(km*1000)/1000,sec:s.sec,splits:R.splits.map(Math.round),splitPts:R.splitPts||[],route:simplify(R.route,400),src:R.mode==='gps'?'gps':'esteira',rpe:s.rpe,nota:($('#rnote')||{}).value||''};
 S.runs.push(run);let msg='Corrida salva';
 if(/Teste|Prova/.test(R.tag||'')&&km>=4.8&&km<=5.6){const est=Math.round(s.sec*5/km);S.settings.cur5k=est;S.settings.hist=[...(S.settings.hist||[]),{d:R.k,sec:est}];msg='Ritmos recalculados: 5K em '+mmss(est)}
 save();R=null;closeScr();toast(msg)}
function simplify(p,n){if(p.length<=n)return p;const st=p.length/n,o=[];for(let i=0;i<n;i++)o.push(p[Math.floor(i*st)]);o.push(p[p.length-1]);return o}
function runView(id){const r=allRuns().find(x=>x.id===id);if(!r)return;
 openScr(`<div class="scr">${bar(esc(r.n))}<div class="eyebrow">${fmtD(r.d)} · ${{gps:'GPS',esteira:'esteira',manual:'manual',strava:'Strava'}[r.src]||''}</div><h1 style="margin:4px 0 12px">${kmf(r.km,2)} km</h1>
 <div class="lg"><div><b class="num">${mmss(r.sec)}</b><span>tempo</span></div><div><b class="num">${mmss(r.sec/r.km)}</b><span>ritmo médio /km</span></div></div>
 ${r.route&&r.route.length>1?(IN_FRAME?`<svg class="route" viewBox="0 0 300 170" style="margin-top:10px">${routeSvg(r.route)}</svg>`:`<div class="map" data-map="route" data-id="${esc(r.id)}"><svg class="route" viewBox="0 0 300 170">${routeSvg(r.route)}</svg></div>`):''}
 ${r.splits&&r.splits.length?`<div class="card splits"><h3>Parciais</h3>${r.splits.map((x,i)=>`<div class="li"><b style="width:44px">km ${i+1}</b><div class="grow"></div><b class="num" style="font-size:16px">${mmss(x)}</b></div>`).join('')}</div>`:''}
 ${r.nota?`<p>${esc(r.nota)}</p>`:''}${r.src!=='strava'?`<button class="btn gh w" data-act="rdel" data-id="${esc(r.id)}" style="margin-top:12px">Apagar corrida</button>`:''}</div>`)}
function manualRun(k,id){const s=k?findRun(k,id):null;R=null;
 openSheet(`<div class="row sp"><h2>Lançar corrida</h2><button class="ib" data-act="sclose" aria-label="Fechar">${ic('x')}</button></div>
 <label class="l" for="md">Dia</label><input class="f" type="date" id="md" value="${k||today()}" max="${today()}">
 <label class="l" for="mk">Distância (km)</label><input class="f" id="mk" inputmode="decimal" placeholder="5,2">
 <label class="l" for="mt">Tempo (mm:ss ou h:mm:ss)</label><input class="f" id="mt" placeholder="32:40">
 <input type="hidden" id="mw" value="${k&&id?k+'|'+id:''}"><input type="hidden" id="mn" value="${esc(s?s.n:'Corrida')}"><input type="hidden" id="mg" value="${esc(s?s.tag:'')}">
 <p class="sub" id="merr"></p><button class="btn run w" data-act="msave">Salvar</button>`)}

/* ================= força: player ================= */
let P=null,RS=null;
function ensureSess(k,w){if(!S.strength[k])S.strength[k]={w,start:0,end:0,done:false,ex:{}};const s=S.strength[k];
 STR[s.w].ex.forEach(e=>{if(!s.ex[e]){const p=presc(e,wk(k)),l=lastSet(e,k);s.ex[e]=Array.from({length:p.sets},()=>({kg:l?l.kg:0,reps:p.reps,secs:p.secs,ok:false}))}});return s}
function lastSet(e,k){const ks=Object.keys(S.strength).filter(x=>x<k).sort().reverse();for(const x of ks){const a=S.strength[x].ex?.[e];if(a){const d=a.filter(r=>r.ok);if(d.length)return d[d.length-1]}}return null}
function strOverview(k){const so=strOn(k)||{id:(S.strength[k]||{}).w||'A'};const w=(S.strength[k]||{}).w||so.id,p=PH(wk(k)),ss=S.strength[k];
 openScr(`<div class="scr">${bar('Força '+w)}
 <div class="hero str" style="margin-top:4px"><div class="row sp"><span class="chip">${fmtD(k)}</span><span class="chip">Fase ${p.n}</span></div><h2>${STR[w].n}</h2><p class="why">${p.rpe}. Descanso entre séries já vem programado.</p>
 <div class="stats"><div><b class="num">${STR[w].ex.length}</b><span>exercícios</span></div><div><b class="num">${STR[w].ex.reduce((a,e)=>a+presc(e,wk(k)).sets,0)}</b><span>séries</span></div><div><b class="num">~${estMin(w,k)}</b><span>min</span></div></div>
 <button class="btn lt w" data-act="strgo" data-k="${k}" data-w="${w}">${ic('play')} ${ss&&ss.done?'Rever e editar':ss&&Object.values(ss.ex).flat().some(r=>r.ok)?'Continuar treino':'Começar treino'}</button></div>
 <div class="card">${STR[w].ex.map((e,i)=>{const l=lastSet(e,k),pr=presc(e,wk(k)),done=ss&&ss.ex[e]?ss.ex[e].filter(r=>r.ok).length:0;return `<button class="li" data-act="strgo" data-k="${k}" data-w="${w}" data-i="${i}"><div class="badge z" style="width:64px;height:58px;padding:0;overflow:hidden;background:light-dark(#f4f5f8,#12151b)"><canvas data-ex="${e}"></canvas></div><div class="grow"><b>${EXD[e].n}</b><span>${pr.txt}${l&&l.kg?' · última '+kmf(l.kg,l.kg%1?1:0)+' kg':''}</span></div>${done?`<span style="color:var(--ok);font-weight:800">${done}/${ss.ex[e].length}</span>`:ic('chev')}</button>`}).join('')}</div></div>`)}
function strStart(k,w,i){const s=ensureSess(k,w);if(!s.start)s.start=Date.now();save();P={k,w,i:i||0};
 if(i==null){const ex=STR[w].ex;const f=ex.findIndex(e=>s.ex[e].some(r=>!r.ok));P.i=f<0?0:f}
 drawPlayer();clearInterval(P.iv);P.iv=setInterval(()=>{const x=document.getElementById('plT');if(x&&P)x.textContent=mmss((Date.now()-S.strength[P.k].start)/1000)},1000)}
function drawPlayer(){const s=S.strength[P.k],ex=STR[P.w].ex,e=ex[P.i],d=EXD[e],pr=presc(e,wk(P.k)),rows=s.ex[e],l=lastSet(e,P.k),bw=d.bw,timed=pr.secs>0;
 openScr(`<div class="scr">
 <div class="bar"><button class="ib" data-act="pclose" aria-label="Sair">${ic('x')}</button><div style="text-align:center"><b class="num" id="plT" style="font-size:20px">${mmss((Date.now()-s.start)/1000)}</b><div class="sub" style="margin:0">Força ${P.w} · ${P.i+1} de ${ex.length}</div></div><button class="ib" data-act="pfinish" aria-label="Finalizar treino" style="background:var(--str);color:#fff">${ic('check')}</button></div>
 <div class="exnav">${ex.map((x,j)=>`<button class="${j===P.i?'on':''} ${s.ex[x].every(r=>r.ok)?'ok':''}" data-act="pgo" data-i="${j}">${j+1}. ${EXD[x].n.split(' (')[0]}</button>`).join('')}</div>
 <div class="exh"><div class="cv"><canvas data-ex="${e}" aria-label="Animação: ${esc(d.n)}"></canvas></div><div class="pad">
 <div class="row sp nw"><h2>${d.n}</h2><span class="chip" style="background:var(--str);color:#fff">${pr.txt}</span></div>
 <ol class="cues">${d.c.map(x=>`<li>${x}</li>`).join('')}</ol>
 <a class="btn gh" style="margin-top:12px;text-decoration:none" href="https://www.youtube.com/results?search_query=${encodeURIComponent(d.q)}" target="_blank" rel="noopener">${ic('video')} Ver vídeos no YouTube</a></div></div>
 <div class="card"><div class="row sp"><h3>Séries</h3><span class="sub">${PH(wk(P.k)).rpe}</span></div>
 <table class="sets"><thead><tr><th>Série</th><th>Anterior</th>${bw?'':'<th>kg</th>'}<th>${timed?'Seg':'Reps'}</th><th></th></tr></thead><tbody>
 ${rows.map((r,j)=>`<tr class="${r.ok?'ok':''}"><td class="sn">${j+1}</td><td class="prev">${l?(bw?'':kmf(l.kg,l.kg%1?1:0)+'×')+(timed?l.secs+'s':l.reps):'-'}</td>${bw?'':`<td>${stepper('kg',j,r.kg)}</td>`}<td>${stepper(timed?'secs':'reps',j,timed?r.secs:r.reps)}</td><td>${timed&&!r.ok?`<button class="chk" data-act="ptimer" data-j="${j}" aria-label="Iniciar cronômetro">${ic('play')}</button>`:`<button class="chk" data-act="pdone" data-j="${j}" aria-label="Marcar série">${ic('check')}</button>`}</td></tr>`).join('')}
 </tbody></table><div class="row sp"><button class="addset" data-act="padd">${ic('plus')} Série</button>${rows.length>1?`<button class="addset" data-act="prem" style="color:var(--mut)">${ic('minus')} Remover</button>`:''}</div></div>
 <div class="row nw" style="margin-top:6px"><button class="btn gh w" data-act="pgo" data-i="${P.i-1}" ${P.i?'':'disabled'}>${ic('back')} Anterior</button>${P.i<ex.length-1?`<button class="btn str w" data-act="pgo" data-i="${P.i+1}">Próximo ${ic('chev')}</button>`:`<button class="btn str w" data-act="pfinish">${ic('check')} Finalizar</button>`}</div></div>`)}
const stepper=(f,j,v)=>`<span class="step"><button data-act="pst" data-f="${f}" data-j="${j}" data-d="-1" aria-label="Diminuir">−</button><input inputmode="decimal" data-pin="${f}" data-j="${j}" value="${f==='kg'?(v?kmf(v,v%1?1:0):''):v}" placeholder="0" aria-label="${f}"><button data-act="pst" data-f="${f}" data-j="${j}" data-d="1" aria-label="Aumentar">+</button></span>`;
function pRows(){return S.strength[P.k].ex[STR[P.w].ex[P.i]]}
function setDone(j){const rows=pRows(),r=rows[j];r.ok=!r.ok;save();if(r.ok){const e=STR[P.w].ex[P.i],pr=presc(e,wk(P.k));beep(880,.1);startRest(pr.rest,rows.every(x=>x.ok)?(P.i<STR[P.w].ex.length-1?'Próximo: '+EXD[STR[P.w].ex[P.i+1]].n:'Último exercício feito'):'Próxima série')}drawPlayer()}
function startRest(sec,next){clearInterval(RS&&RS.iv);RS={end:Date.now()+sec*1000,total:sec,next};const b=$('#rest');b.classList.add('on');
 const up=()=>{const left=Math.ceil((RS.end-Date.now())/1000);b.innerHTML=`<div class="in"><div class="row sp nw"><div><div style="font-weight:700;opacity:.85">Descanso</div><b class="num">${mmss(Math.max(0,left))}</b><div style="opacity:.9">${esc(RS.next)}</div></div><div class="row nw" style="gap:6px"><button class="btn tr" data-act="radj" data-d="-15">−15</button><button class="btn tr" data-act="radj" data-d="15">+15</button><button class="btn lt" data-act="rskip">Pular</button></div></div><div class="pbar" style="background:rgba(255,255,255,.3)"><i style="background:#fff;width:${clamp(left/RS.total*100,0,100)}%"></i></div></div>`;
  if(left<=3&&left>=1&&RS.bp!==left){RS.bp=left;beep(660)}if(left<=0){beep(990,.4);speak(RS.next);endRest()}};up();RS.iv=setInterval(up,250)}
function endRest(){if(RS)clearInterval(RS.iv);RS=null;const b=$('#rest');b.classList.remove('on');b.innerHTML=''}
function setTimer(j){const r=pRows()[j],e=STR[P.w].ex[P.i];beep(.001,.01);wake();let left=r.secs,c=document.createElement('div');c.className='count';c.style.background='var(--str)';c.style.flexDirection='column';
 c.innerHTML=`<div style="text-align:center"><div style="font-size:20px;font-weight:700">${esc(EXD[e].n)}</div><div id="tmL">${left}</div><button class="btn lt" id="tmS" style="font-size:16px">Parar</button></div>`;document.body.appendChild(c);speak('Valendo');
 const iv=setInterval(()=>{left--;const x=document.getElementById('tmL');if(x)x.textContent=left;if(left<=3&&left>0)beep(660);if(left<=0){clearInterval(iv);c.remove();beep(990,.4);setDone(j)}},1000);
 c.querySelector('#tmS').onclick=()=>{clearInterval(iv);c.remove()}}
function finishStr(){const s=S.strength[P.k],vol=volume(s),sets=Object.values(s.ex).flat().filter(r=>r.ok).length;s.done=true;s.end=Date.now();save();clearInterval(P.iv);endRest();
 const prs=STR[P.w].ex.filter(e=>{const best=Math.max(0,...s.ex[e].filter(r=>r.ok).map(r=>r.kg||0)),prev=Object.entries(S.strength).filter(([k])=>k<P.k).flatMap(([,v])=>(v.ex[e]||[]).filter(r=>r.ok).map(r=>r.kg||0));return best>0&&best>Math.max(0,...prev)&&prev.length});
 speak('Treino de força concluído.');const k=P.k;P=null;
 openScr(`<div class="scr">${bar('Treino concluído')}<div class="hero str"><span class="chip">${ic('check')} ${fmtD(k)}</span><h2>Mandou bem</h2><div class="stats"><div><b class="num">${s.start?Math.round((s.end-s.start)/60000):0}</b><span>min</span></div><div><b class="num">${sets}</b><span>séries</span></div><div><b class="num">${kmf(vol/1000,1)}</b><span>toneladas</span></div></div>${prs.length?`<div class="done">${ic('flame')} Recorde de carga: ${prs.map(e=>EXD[e].n).join(', ')}</div>`:''}</div><button class="btn w" data-act="close">Fechar</button></div>`)}
function exInfo(e){const d=EXD[e],w=Math.min(Math.max(wk(today()),1),8);openSheet(`<div class="row sp nw"><h2>${d.n}</h2><button class="ib" data-act="sclose" aria-label="Fechar">${ic('x')}</button></div><div class="exh" style="background:var(--card)"><div class="cv"><canvas data-ex="${e}"></canvas></div><div class="pad"><span class="chip" style="background:var(--str);color:#fff">${presc(e,w).txt} nesta semana</span><ol class="cues">${d.c.map(x=>`<li>${x}</li>`).join('')}</ol><a class="btn gh" style="margin-top:12px;text-decoration:none" href="https://www.youtube.com/results?search_query=${encodeURIComponent(d.q)}" target="_blank" rel="noopener">${ic('video')} Ver vídeos no YouTube</a></div></div>`)}

/* ================= sono ================= */
let SL=null;
const face=(lv)=>{const m=[-5,-2.5,0,3,6][lv-1];return `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="11.5" cy="13" r="1.8" fill="currentColor"/><circle cx="20.5" cy="13" r="1.8" fill="currentColor"/><path d="M10 ${20.5-m/3} Q16 ${20.5+m} 22 ${20.5-m/3}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`};
const batt=lv=>`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="9" width="22" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="27" y="13" width="2.5" height="6" rx="1" fill="currentColor"/><rect x="7" y="12" width="${16*lv/5}" height="8" rx="1.5" fill="currentColor"/></svg>`;
const sore=lv=>`<svg viewBox="0 0 32 32" aria-hidden="true">${[0,1,2,3,4].map(i=>`<rect x="${4+i*5.4}" y="${24-(i+1)*3.6}" width="3.6" height="${(i+1)*3.6}" rx="1" fill="currentColor" opacity="${i<lv?1:.25}"/>`).join('')}</svg>`;
function sleepScr(k){k=k||today();const r=S.sleep[k]||{};SL={k,bed:r.bed||'23:00',wake:r.wake||'06:30',q:r.q||0,e:r.e||0,s:r.s||0,n:r.n||''};openScr(sleepHtml())}
const hrs=(b,w)=>{let m=parseT(w)-parseT(b);if(m<=0)m+=1440;return m/60};
function sleepHtml(){const h=hrs(SL.bed,SL.wake);const grp=(f,lab,fn,names)=>`<label class="l">${lab}</label><div class="faces">${[1,2,3,4,5].map(v=>`<button class="${SL[f]===v?'on':''}" data-act="spick" data-f="${f}" data-v="${v}" aria-pressed="${SL[f]===v}">${fn(v)}${names[v-1]}</button>`).join('')}</div>`;
 return `<div class="scr">${bar('Check-in de sono')}
 <div class="hero" style="background:linear-gradient(140deg,var(--slp),var(--slp2));margin-top:4px"><span class="chip">${ic('moon')} ${fmtD(SL.k)}</span><div class="num" id="slH" style="font-size:56px;margin:12px 0 4px">${hm(h*60)}</div><div style="opacity:.9">de sono</div></div>
 <div class="tm"><label>Dormiu às<input type="time" id="sbed" value="${SL.bed}"></label><label>Acordou às<input type="time" id="swake" value="${SL.wake}"></label></div>
 ${grp('q','Qualidade do sono',face,['Péssimo','Ruim','Ok','Bom','Ótimo'])}
 ${grp('e','Energia agora',batt,['Esgotado','Cansado','Normal','Disposto','Voando'])}
 ${grp('s','Dor muscular',sore,['Nenhuma','Leve','Média','Forte','Muita'])}
 <label class="l" for="snote">Como está se sentindo?</label><textarea id="snote" rows="2" placeholder="Opcional">${esc(SL.n)}</textarea>
 <button class="btn slp w" data-act="ssave" style="margin-top:16px">Salvar check-in</button></div>`}

/* ================= strava ================= */
function csv(t){const rows=[];let r=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===','){r.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;r.push(f);rows.push(r);r=[];f=''}else f+=c}if(f||r.length){r.push(f);rows.push(r)}return rows}
const MO={jan:0,feb:1,fev:1,mar:2,apr:3,abr:3,may:4,mai:4,jun:5,jul:6,aug:7,ago:7,sep:8,set:8,oct:9,out:9,nov:10,dec:11,dez:11};
function pDate(s){s=String(s||'').trim();let m,y,mo,d,h,mi,se=0;
 if(m=s.match(/^([A-Za-z]{3})[a-z]*\.? (\d{1,2}), (\d{4}),? (\d{1,2}):(\d{2}):(\d{2})\s*(AM|PM)?/i)){mo=MO[m[1].toLowerCase()];d=+m[2];y=+m[3];h=+m[4];mi=+m[5];se=+m[6];if(m[7]){const pm=/pm/i.test(m[7]);if(h===12)h=pm?12:0;else if(pm)h+=12}}
 else if(m=s.match(/^(\d{1,2}) de ([a-zç]{3})[a-zç]*\.? de (\d{4}),? (\d{1,2}):(\d{2})(?::(\d{2}))?/i)){d=+m[1];mo=MO[m[2].toLowerCase()];y=+m[3];h=+m[4];mi=+m[5];se=+(m[6]||0)}
 else if(m=s.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2}):(\d{2})/)){y=+m[1];mo=m[2]-1;d=+m[3];h=+m[4];mi=+m[5];se=+m[6]}
 else if(m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4}),? (\d{1,2}):(\d{2})(?::(\d{2}))?/)){d=+m[1];mo=m[2]-1;y=+m[3];h=+m[4];mi=+m[5];se=+(m[6]||0)}
 else{const t=Date.parse(s);return isNaN(t)?null:new Date(t)}
 if(mo==null||isNaN(y))return null;return new Date(Date.UTC(y,mo,d,h,mi,se))}
function importCsv(text){const rows=csv(text.replace(/^﻿/,''));const h=(rows[0]||[]).map(x=>x.trim()),ix=n=>h.indexOf(n),all=n=>h.reduce((a,x,i)=>(x===n&&a.push(i),a),[]);
 const iD=ix('Activity Date'),iT=ix('Activity Type'),iN=ix('Activity Name'),iId=ix('Activity ID'),ds=all('Distance'),iMv=ix('Moving Time'),els=all('Elapsed Time'),iHr=ix('Average Heart Rate');
 if(iD<0||iT<0)throw new Error('Esse arquivo não parece o activities.csv do Strava.');
 const map=new Map(S.strava.map(a=>[a.id,a]));let n=0;
 for(const r of rows.slice(1)){if(r.length<5||!/run|corr/i.test(r[iT]||''))continue;const dt=pDate(r[iD]);if(!dt)continue;
  let km=ds.length>1?num(r[ds[1]])/1000:0;if(!km){km=num(r[ds[0]]);if(km>100)km/=1000}
  const sec=num(iMv>=0?r[iMv]:'')||num(r[els[els.length-1]])||num(r[els[0]]);if(!km||!sec)continue;
  const id='s'+String(r[iId]||key(dt)+'-'+Math.round(sec));if(!map.has(id))n++;
  map.set(id,{id,d:key(dt),h:pad(dt.getHours())+':'+pad(dt.getMinutes()),n:String(r[iN]||'Corrida').slice(0,60),km:Math.round(km*100)/100,sec:Math.round(sec),hr:iHr>=0?Math.round(num(r[iHr])):0,splits:[],route:[]})}
 S.strava=[...map.values()].sort((a,b)=>a.d<b.d?-1:1).slice(-2000);
 const t=today(),b5=S.strava.filter(r=>r.km>=4.8&&r.km<=5.6&&r.d>addD(t,-120)).map(r=>r.sec*5/r.km).sort((a,b)=>a-b)[0];
 if(b5&&b5<S.settings.cur5k-5){S.settings.cur5k=Math.round(b5);S.settings.hist=[...(S.settings.hist||[]),{d:t,sec:Math.round(b5)}]}
 save();return n}
function loadZip(){return new Promise((ok,no)=>{if(window.JSZip)return ok(window.JSZip);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';s.onload=()=>ok(window.JSZip);s.onerror=()=>no(new Error('Não consegui abrir o .zip. Descompacta no app Arquivos e escolhe só o activities.csv.'));document.head.appendChild(s)})}
async function onFile(f){const m=$('#sfm');m.textContent='Lendo…';try{let txt;if(/\.zip$/i.test(f.name)){const Zp=await loadZip(),z=await Zp.loadAsync(f),e=z.file(/(^|\/)activities\.csv$/)[0];if(!e)throw new Error('Não achei o activities.csv dentro do zip.');txt=await e.async('string')}else txt=await f.text();
 const n=importCsv(txt);render();toast(n?n+' corridas importadas do Strava':'Nada novo pra importar')}catch(e){m.textContent=e.message||'Erro ao importar.'}}

/* ================= eventos ================= */
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b){if(ev.target.id==='sheet')closeSheet();return}const a=b.dataset.act,k=b.dataset.k,id=b.dataset.id;
 switch(a){
 case 'tab':closeSheet();if(b.dataset.t==='correr'){setupRun();break}if(location.hash==='#'+b.dataset.t)render();else location.hash=b.dataset.t;window.scrollTo(0,0);break;
 case 'sel':SEL=k;render();break;
 case 'pw':PW=+b.dataset.w;render();break;
 case 'day':openSheet(`<div class="row sp"><h2>${fmtD(k)}</h2><button class="ib" data-act="sclose" aria-label="Fechar">${ic('x')}</button></div>`+dayCards(k,null));break;
 case 'sclose':closeSheet();break;
 case 'close':closeScr();break;
 case 'rundetail':runDetail(k,id);break;
 case 'startrun':closeSheet();setupRun(k,id);break;
 case 'ropt':R.sel=+b.dataset.i;openScr(setupHtml());break;
 case 'rmode':R.mode=b.dataset.m;if(R.mode==='gps')startWatch();openScr(setupHtml());break;
 case 'runcancel':stopWatch();R=null;closeScr();break;
 case 'go':startRun();break;
 case 'rpause':pauseRun();break;
 case 'rnext':if(R&&R.steps&&!R.stepsDone)nextStep();break;
 case 'rfinish':if(b.dataset.c){finishRun()}else{b.dataset.c=1;b.innerHTML='Toca de novo';setTimeout(()=>{if(b.isConnected){delete b.dataset.c;b.innerHTML=ic('stop')+' Fim'}},3000)}break;
 case 'rrpe':R.sum.rpe=+b.dataset.v;b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));break;
 case 'rsave':saveRun();break;
 case 'mfollow':if(R&&R.map){R.follow=true;b.style.display='none';if(R.last)R.map.panTo([R.last.la,R.last.lo])}break;
 case 'drresume':{const d=getDraft();closeSheet();if(!d)break;restoreDraft(d);openScr(liveHtml());clearInterval(RT);RT=setInterval(tickRun,250);updLive();break}
 case 'drsave':{const d=getDraft();closeSheet();if(!d)break;restoreDraft(d);stopWatch();R.state='done';clearDraft();R.sum={sec:Math.round(d.acc/1000),km:d.dist/1000,rpe:0};openScr(summaryHtml());break}
 case 'drdrop':clearDraft();closeSheet();break;
 case 'rdiscard':if(b.dataset.c){R=null;clearDraft();closeScr()}else{b.dataset.c=1;toast('Toca de novo pra descartar a corrida')}break;
 case 'runview':runView(id);break;
 case 'rdel':S.runs=S.runs.filter(r=>r.id!==id);save();closeScr();toast('Corrida apagada');break;
 case 'manual':closeSheet();manualRun(k,id);break;
 case 'msave':{const km=num($('#mk').value),sec=parseT($('#mt').value),d=$('#md').value||today();if(!km||!sec){$('#merr').textContent='Preenche distância e tempo.';return}
  const wid=$('#mw').value,tag=$('#mg').value;S.runs.push({id:'m'+Date.now().toString(36),d,wid,n:$('#mn').value||'Corrida',km,sec,splits:[],route:[],src:'manual',rpe:0,nota:''});let msg='Corrida lançada';
  if(/Teste|Prova/.test(tag)&&km>=4.8&&km<=5.6){const e=Math.round(sec*5/km);S.settings.cur5k=e;S.settings.hist=[...(S.settings.hist||[]),{d,sec:e}];msg='Ritmos recalculados: 5K em '+mmss(e)}
  save();closeSheet();render();toast(msg);break}
 case 'stropen':closeSheet();strOverview(k);break;
 case 'strgo':strStart(k,b.dataset.w,b.dataset.i!=null?+b.dataset.i:null);break;
 case 'pgo':{const i=+b.dataset.i;if(i>=0&&i<STR[P.w].ex.length){P.i=i;drawPlayer()}break}
 case 'pst':{const rows=pRows(),r=rows[+b.dataset.j],f=b.dataset.f,dl=+b.dataset.d;r[f]=Math.max(0,(r[f]||0)+dl*(f==='kg'?2:f==='secs'?5:1));if(f==='kg')rows.forEach((x,j)=>{if(j>+b.dataset.j&&!x.ok)x.kg=r.kg});save();drawPlayer();break}
 case 'pdone':setDone(+b.dataset.j);break;
 case 'ptimer':setTimer(+b.dataset.j);break;
 case 'padd':{const rows=pRows(),l=rows[rows.length-1];rows.push({kg:l.kg,reps:l.reps,secs:l.secs,ok:false});save();drawPlayer();break}
 case 'prem':{const rows=pRows();if(rows.length>1)rows.pop();save();drawPlayer();break}
 case 'pclose':{clearInterval(P&&P.iv);endRest();const kk=P.k;P=null;strOverview(kk);break}
 case 'pfinish':if(b.dataset.c||!Object.values(S.strength[P.k].ex).flat().some(r=>!r.ok))finishStr();else{b.dataset.c=1;toast('Ainda tem série aberta. Toca de novo pra finalizar assim mesmo.')}break;
 case 'radj':if(RS){RS.end+=+b.dataset.d*1000;RS.total=Math.max(RS.total,(RS.end-Date.now())/1000)}break;
 case 'rskip':endRest();break;
 case 'exinfo':exInfo(b.dataset.e);break;
 case 'sleep':sleepScr();break;
 case 'spick':SL[b.dataset.f]=+b.dataset.v;b.parentElement.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});break;
 case 'ssave':{if(!SL.q||!SL.e||!SL.s){toast('Marca qualidade, energia e dor');return}const r={bed:SL.bed,wake:SL.wake,h:Math.round(hrs(SL.bed,SL.wake)*100)/100,q:SL.q,e:SL.e,s:SL.s,n:($('#snote').value||'').slice(0,300)};S.sleep[SL.k]=r;save();SL=null;location.hash='hoje';closeScr();toast('Check-in salvo · prontidão '+ready(r));break}
 case 'setsave':{const c=parseT($('#c5').value),g=parseT($('#g5').value);if(c<900||g<900){toast('Usa o formato mm:ss');return}S.settings.cur5k=c;S.settings.goal=g-1;save();render();toast('Ajustes salvos');break}
 case 'bkcopy':navigator.clipboard.writeText(JSON.stringify(S)).then(()=>toast('Dados copiados'),()=>toast('Não consegui copiar'));break;
 case 'bkpaste':openSheet(`<div class="row sp"><h2>Colar dados</h2><button class="ib" data-act="sclose" aria-label="Fechar">${ic('x')}</button></div><p class="sub">Cola o texto copiado na outra versão. Substitui os dados daqui.</p><textarea id="bkt" rows="6"></textarea><button class="btn w" data-act="bkload" style="margin-top:10px">Importar</button>`);break;
 case 'syconn':{const u=$('#syu').value.trim(),k=$('#syk').value.trim(),c=$('#syc').value.trim();if(!/^https:\/\/.+/.test(u)||k.length<20||c.length<20){toast('Confere URL, chave e código (mín. 20 caracteres)');return}SY={url:u,key:k,code:c};try{localStorage.setItem('sub30_sync',JSON.stringify(SY))}catch(e){}IDB.set('sync',SY);toast('Conectando…');boot().then(()=>{render();toast(cloud==='nuvem'?'Nuvem conectada':'Não conectou. Confere os dados e o SQL.')});break}
 case 'syoff':SY={};try{localStorage.removeItem('sub30_sync')}catch(e){}IDB.set('sync',{});cloud='aparelho';render();toast('Nuvem desligada');break;
 case 'bkload':try{const o=JSON.parse($('#bkt').value);if(!o||!o.settings)throw 0;S=migrate(o);save();closeSheet();render();toast('Dados importados')}catch(e){toast('Texto inválido')}break;
 }});
document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset.pin&&P){const r=pRows()[+t.dataset.j];r[t.dataset.pin]=num(t.value);if(t.dataset.pin==='kg')pRows().forEach((x,j)=>{if(j>+t.dataset.j&&!x.ok)x.kg=r.kg});save()}
 else if((t.id==='sbed'||t.id==='swake')&&SL){SL[t.id==='sbed'?'bed':'wake']=t.value;const x=$('#slH');if(x)x.textContent=hm(hrs(SL.bed,SL.wake)*60)}});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='sf'&&t.files[0])onFile(t.files[0]);if(t.dataset.pin&&P)drawPlayer()});
window.addEventListener('hashchange',()=>{if(!$('#scr').classList.contains('on'))render()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&R&&R.state==='run')wake()});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>setTimeout(FIG.recolor,50));
new MutationObserver(()=>setTimeout(FIG.recolor,50)).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
render();initCloud();boot();checkRunDraft();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&syOn()&&!R&&!P)syPull().then(d=>{if(d&&(d.t||0)>(S.t||0)){S=migrate(d);persistLocal();render()}}).catch(()=>{})});
}

/* Núcleo do Sub 30: datas, plano, ritmos, força e estado. Sem DOM.
   Usado pelo PWA (o build.py inlina e tira o "export") e pelo app nativo em native/ (import direto).
   createCore(getS) recebe uma função que devolve o estado atual S. */
export function createCore(getS){
const st=()=>getS();

/* ---------- datas e formatos ---------- */
const START='2026-11-27',RACE='2027-01-16',W2='2026-11-30';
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

/* ---------- plano de corrida ---------- */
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
/* treinos de corrida que pedem perna descansada na véspera */
const HARD=new Set(['Tiros','Limiar','Ritmo de prova','Teste','Prova','Longão']);
function hardRun(k){if(k<START||k>RACE)return null;const r=RUNS[wk(k)+'-'+parse(k).getDay()];return r&&HARD.has(r.tag)?r:null}

/* ---------- força: catálogo, máquinas e divisão ---------- */
/* exercícios com animação (fig.js) e dicas de execução; prancha e prancha lateral ficam só pro histórico */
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
const GRUPOS={peito:'Peito',costas:'Costas',ombro:'Ombros',biceps:'Bíceps',triceps:'Tríceps',perna:'Pernas',gluteo:'Glúteos',pant:'Panturrilha e canela',core:'Core'};
const LEG=new Set(['perna','gluteo','pant']);
const TIPOS={main:'Principal (mais carga, menos repetição)',acc:'Acessório',core:'Core por tempo',plyo:'Pliometria'};
/* máquinas Cimerian numeradas (o vídeo é o do QR code da máquina) */
const MAQ0=[
{no:'01',n:'Supino reto articulado',v:'https://youtu.be/QunzWT5NoII'},
{no:'40',n:'Supino reto horizontal articulado',v:'https://youtu.be/n-YjQfJNdos'},
{no:'55',n:'Voador peitoral / dorsal',v:'https://youtu.be/mAwb524ErRo'},
{no:'62',n:'Cross over angular',v:'https://youtu.be/fIndxW0XI1I'}];
/* catálogo inicial de exercícios. m = nº da máquina, g = grupo, t = tipo, inc = incremento de carga */
const EX0=[
{id:'sup40',n:'Supino reto horizontal articulado',m:'40',g:'peito',t:'main',inc:5},
{id:'sup01',n:'Supino reto articulado',m:'01',g:'peito',t:'main',inc:5},
{id:'voador',n:'Voador peitoral',m:'55',g:'peito',t:'acc',inc:5},
{id:'tricorda',n:'Tríceps na polia com corda',m:'62',g:'triceps',t:'acc',inc:5},
{id:'tricoice',n:'Tríceps coice na polia',m:'62',g:'triceps',t:'acc',inc:2.5,u:1},
{id:'puxada',n:'Puxada frontal',m:'',g:'costas',t:'main',inc:5},
{id:'remmaq',n:'Remada sentada na máquina',m:'',g:'costas',t:'main',inc:5},
{id:'remuni',n:'Remada unilateral (serrote)',m:'',g:'costas',t:'acc',inc:2.5,u:1},
{id:'voadordor',n:'Crucifixo invertido no voador',m:'55',g:'costas',t:'acc',inc:5,c:['Sentado de frente pro encosto, peito apoiado.','Abre os braços pra trás com o cotovelo levemente dobrado.','Junta as escápulas no fim e volta devagar.']},
{id:'desenv',n:'Desenvolvimento com halteres',m:'',g:'ombro',t:'main',inc:2.5},
{id:'elevlat',n:'Elevação lateral',m:'',g:'ombro',t:'acc',inc:2.5,c:['Halteres do lado do corpo, cotovelo levemente dobrado.','Sobe os braços até a altura dos ombros.','Desce em 2 segundos, sem balançar o tronco.']},
{id:'rosca',n:'Rosca direta',m:'',g:'biceps',t:'acc',inc:2.5,c:['Cotovelos colados no corpo.','Sobe a carga sem jogar o tronco pra trás.','Desce até esticar o braço.']},
{id:'roscam',n:'Rosca martelo',m:'',g:'biceps',t:'acc',inc:2.5,c:['Pegada neutra, palmas viradas pro corpo.','Sobe alternando ou junto, cotovelo parado.','Desce controlado.']},
{id:'legpress',n:'Leg press',m:'',g:'perna',t:'main',inc:5,c:['Pés no meio da plataforma, na largura do quadril.','Desce até o joelho chegar perto de 90°, sem tirar a lombar do encosto.','Empurra sem travar o joelho no alto.']},
{id:'extensora',n:'Cadeira extensora',m:'',g:'perna',t:'acc',inc:5,c:['Joelho alinhado com o eixo da máquina.','Estende a perna inteira e segura 1 s.','Desce em 2 segundos.']},
{id:'flexora',n:'Mesa flexora',m:'',g:'perna',t:'acc',inc:5,c:['Quadril colado no banco.','Puxa o calcanhar na direção do glúteo.','Volta devagar, sem deixar o peso bater.']},
{id:'agach',n:'Agachamento goblet',m:'',g:'perna',t:'main',inc:2.5},
{id:'rdl',n:'Levantamento terra romeno',m:'',g:'perna',t:'main',inc:5},
{id:'bulg',n:'Agachamento búlgaro',m:'',g:'perna',t:'acc',inc:2.5,u:1},
{id:'step',n:'Subida no banco (step-up)',m:'',g:'perna',t:'acc',inc:2.5,u:1},
{id:'hip',n:'Elevação pélvica (hip thrust)',m:'',g:'gluteo',t:'main',inc:5},
{id:'pogo',n:'Saltitos (pogo jumps)',m:'',g:'perna',t:'plyo',bw:1},
{id:'pant',n:'Panturrilha unilateral',m:'',g:'pant',t:'acc',bw:1,u:1},
{id:'tibial',n:'Elevação de ponta de pé',m:'',g:'pant',t:'acc',bw:1},
{id:'abdmaq',n:'Abdominal na máquina',m:'',g:'core',t:'acc',inc:5,c:['Ajusta o banco: peito no apoio, pés presos.','Enrola o tronco levando as costelas na direção do quadril.','Volta devagar sem soltar o peso.']},
{id:'elevpernas',n:'Elevação de pernas',m:'',g:'core',t:'acc',bw:1,c:['Antebraços no apoio (ou pendurado na barra), costas coladas no encosto.','Sobe os joelhos até a altura do quadril sem balançar.','Desce em 2 segundos.']},
{id:'deadbug',n:'Dead bug',m:'',g:'core',t:'core',bw:1},
{id:'flexao',n:'Flexão de braço',m:'',g:'peito',t:'acc',bw:1}];
/* divisão inicial por dia da semana (0 = domingo). Perna na terça, depois do tiro: nunca na véspera de longão ou tiro */
const SPLIT0={
1:{n:'Ombros e bíceps',ex:['desenv','elevlat','voadordor','rosca','roscam','abdmaq']},
2:{n:'Pernas',ex:['legpress','bulg','flexora','pant','tibial']},
3:{n:'Costas',ex:['puxada','remmaq','remuni','elevpernas']},
5:{n:'Peito e tríceps',ex:['sup40','sup01','voador','tricorda','tricoice','abdmaq']}};
const OLD={A:'Inferior',B:'Corpo todo e potência',C:'Superior e core'};
const gym=()=>(st()&&st().gym)||{maq:MAQ0,ex:EX0};
const maq=no=>no?gym().maq.find(m=>m.no===no)||null:null;
/* definição completa de um exercício: catálogo do usuário + dicas e animação embutidas */
function exd(id){const c=gym().ex.find(e=>e.id===id),b=EXD[id];if(!c&&!b)return{id,n:id,t:'acc',g:'',c:[]};
 const o=Object.assign({id,m:'',g:'',inc:2.5},b||{},c||{});o.c=(c&&c.c)||(b&&b.c)||[];o.q=o.q||(o.n+' execução correta');o.fig=!!b;return o}
const isLegDay=day=>!!day&&(day.ex||[]).some(e=>LEG.has(exd(e).g));
/* conflito de perna num dia da semana: devolve o 1º treino forte que cairia no dia seguinte */
function legConflict(d){for(let k=START;k<=RACE;k=addD(k,1))if(parse(k).getDay()===+d){const r=hardRun(addD(k,1));if(r)return r}return null}

/* ---------- sessões do dia ---------- */
function sessions(k){if(k<START||k>RACE)return[];const w=wk(k),d=parse(k).getDay(),o=[],run=RUNS[w+'-'+d],day=((st()&&st().split)||SPLIT0)[d];
 if(run)o.push({t:'run',...run});
 if(w===8&&d===3)o.push({t:'mob'});
 else if(w===8&&d===5)o.push({t:'rest',why:'Descanso total. Prova amanhã: hidrata, come bem e dorme cedo.'});
 else if(day&&day.ex&&day.ex.length){const leg=isLegDay(day),nx=leg?hardRun(addD(k,1)):null;
  if(leg&&w===8)o.push({t:'note',n:day.n,why:'Semana de polimento: sem treino de perna, pra chegar com as pernas frescas.'});
  else if(nx)o.push({t:'note',n:day.n,why:`${day.n} fica de fora: amanhã tem ${nx.n} e perna nunca vai na véspera.`});
  else o.push({t:'str',d,n:day.n||'Força'})}
 if(d===3&&w>1&&w<8)o.push({t:'run',n:'Extra na esteira',tag:'Extra',opt:true,st:[['Corrida leve','t',w===5?900:1500,'fac']]});
 if(!o.some(s=>s.t!=='note'))o.push({t:'rest'});
 return o}
const findRun=(k,id)=>sessions(k).find(s=>s.t==='run'&&(id==='extra'?s.opt:!s.opt));
const strOn=k=>sessions(k).find(s=>s.t==='str');
const anyOk=v=>Object.values((v&&v.ex)||{}).flat().some(r=>r.ok);
const sessName=v=>v.n||(OLD[v.w]?'Força '+v.w+' · '+OLD[v.w]:'Força');
const sessList=v=>v.list||Object.keys(v.ex||{});
/* lista de exercícios de um dia: o que já foi feito vale; senão a divisão atual */
function planList(k){const ss=st().strength[k],so=strOn(k);
 if((ss&&(ss.done||anyOk(ss)))||!so)return{n:ss?sessName(ss):'Força',list:ss?sessList(ss):[]};
 return{n:so.n,list:[...(((st().split||SPLIT0)[so.d]||{}).ex||[])]}}

const PH=w=>w<=2?{n:'Base',main:'3 × 12',acc:'3 × 12',plyo:'3 × 15',core:'3 × 30 s',rpe:'Carga em que sobram 3 repetições'}
 :w<=4?{n:'Construção',main:'4 × 8',acc:'3 × 10',plyo:'3 × 20',core:'3 × 40 s',rpe:'Carga em que sobram 2 repetições'}
 :w===5?{n:'Descarga',main:'2 × 10',acc:'2 × 10',plyo:'2 × 15',core:'2 × 30 s',rpe:'Leve, semana de recuperação'}
 :w<=7?{n:'Força',main:'4 × 5',acc:'3 × 8',plyo:'4 × 20',core:'3 × 45 s',rpe:'Carga alta, sobram 2 repetições'}
 :{n:'Polimento',main:'2 × 5',acc:'2 × 8',plyo:'2 × 10',core:'2 × 30 s',rpe:'Leve, sem cansar as pernas'};
function presc(e,w){const d=exd(e),t=PH(w)[d.t]?d.t:'acc',s=PH(w)[t],m=s.match(/(\d+) × (\d+)( s)?/);return{sets:+m[1],reps:m[3]?0:+m[2],secs:m[3]?+m[2]:0,txt:s+(d.u?' cada lado':''),rest:{main:120,acc:90,plyo:60,core:45}[t]}}
const estMin=(list,k)=>Math.round(list.reduce((a,e)=>{const p=presc(e,wk(k));return a+p.sets*((p.secs||p.reps*3.5)+p.rest)*(exd(e).u?1.6:1)},0)/60)+5;

/* ---------- ritmos ---------- */
function Z(z){const s=st().settings,F=s.cur5k/5,G=s.goal/5;
 return({fac:[F*1.15,F*1.22,'Leve',2],lim:[F*1.04,F*1.07,'Limiar',3],int:[F*.94,F*.97,'Intervalado',4],cur:[F*.89,F*.92,'Tiro curto',5],alvo:[G-4,G,'Ritmo de prova',4],teste:[F*.95,F*.99,'Teste',4],rec:[0,0,'Trote ou caminhada',1],sol:[0,0,'Solto e rápido',4]})[z]}
const mid=z=>{const r=Z(z);return r[0]?(r[0]+r[1])/2:(z==='rec'?540:Z('cur')[0])};
const stepSec=s=>s[1]==='t'?s[2]:s[2]/1000*mid(s[3]);
const stepKm=s=>s[1]==='d'?s[2]/1000:s[2]/mid(s[3]);
const totals=steps=>steps.reduce((a,s)=>({km:a.km+stepKm(s),sec:a.sec+stepSec(s)}),{km:0,sec:0});
const keyPace=steps=>{let b=null;for(const s of steps){const r=Z(s[3]);if(r[0]&&(!b||r[3]>Z(b[3])[3]))b=s}return b?Z(b[3]):Z('fac')};
const zTxt=z=>{const r=Z(z);return r[0]?mmss(r[0])+'–'+mmss(r[1])+'/km':r[2]};
function valTxt(k,v){return k==='t'?(v>=60?(v%60?mmss(v)+' min':v/60+' min'):v+' s'):(v>=1000?String(v/1000).replace('.',',')+' km':v+' m')}

/* ---------- estado ---------- */
const DEF=()=>({v:3,settings:{cur5k:2100,goal:1799,base:2100,hist:[]},runs:[],strava:[],strength:{},sleep:{},gym:clone({maq:MAQ0,ex:EX0}),split:clone(SPLIT0),t:0});
function migrate(o){const s=Object.assign(DEF(),o||{});s.settings=Object.assign(DEF().settings,s.settings||{});
 if(o&&o.logs){for(const[x,v]of Object.entries(o.logs)){const[k,id]=x.split('|');if(id==='str'){if(!s.strength[k])s.strength[k]={w:'A',done:true,ex:{}}}else if(v&&v.km)s.runs.push({id:'m'+k+id,d:k,wid:k+'|'+id,n:'Corrida',km:v.km,sec:v.sec,rpe:v.rpe||0,nota:v.nota||'',src:'manual',splits:[],route:[]})}delete s.logs}
 if(o&&o.lifts){for(const[k,m]of Object.entries(o.lifts)){if(!s.strength[k])s.strength[k]={w:'A',done:false,ex:{}};for(const[e,kg]of Object.entries(m||{}))if(EXD[e]&&!s.strength[k].ex[e])s.strength[k].ex[e]=[{kg:num(kg),reps:0,secs:0,ok:true}]}delete s.lifts}
 if(!s.gym||!Array.isArray(s.gym.maq)||!Array.isArray(s.gym.ex))s.gym=clone({maq:MAQ0,ex:EX0});
 if(!s.split||typeof s.split!=='object')s.split=clone(SPLIT0);
 s.v=3;return s}
function ready(r){if(!r)return null;return Math.round(Math.min(r.h/8,1)*40+(r.q-1)/4*20+(r.e-1)/4*25+(5-r.s)/4*15)}

return{START,RACE,W2,pad,key,parse,addD,diff,today,DOW,DOWL,MES,fmtD,mmss,kmh,kmf,num,parseT,clamp,clone,hm,
 RUNS,WHY,PHASES,HARD,wk,wkRange,hardRun,sessions,findRun,strOn,
 EXD,GRUPOS,LEG,TIPOS,MAQ0,EX0,SPLIT0,OLD,maq,exd,isLegDay,legConflict,anyOk,sessName,sessList,planList,PH,presc,estMin,
 Z,mid,stepSec,stepKm,totals,keyPace,zTxt,valTxt,DEF,migrate,ready}}

/* 환영의 잔: 손님은 사슴 잔을 비워야 나갈 수 있다. room.js 가 부르는 자리(place, what, click, target, did, draw, start)만 채운다.
   흐름과 근거는 03_시안/방탈출/index.html, 대역 그림은 대역.py */
(()=>{
const D='img/cup/',STAG='met_193544',GOA='met_454738',ASSAY='wellcome_L0058375',ROOT='wellcome_L0058458',KEY='met_190455',EYES='commons_wellcome_L0035633',CAB='met_823123',DRAGON='met_188900',NAIL='nail';
const $=s=>document.querySelector(s),wait=ms=>new Promise(r=>setTimeout(r,ms));
// 들어올 때는 낮이다. 술에 쓰러졌다 깨면 밤이 되고, 옳게 마셔 문이 열리면 문에서 든 빛이 번져 낮으로 돌아온다. 낮 그림은 굽기/day.py
const DAY='img/day/',views=[],SUN='met_188849',SUNDAY='펴면 팽팽해지는 실이 그림자를 드리워 시각을 알려 준다.';
// 약은 나를(cured) 고친다. 술은 조각이 빠지고 가루가 들어가야(treated) 낫는다. 흐름과 규칙은 03_시안/단서흐름_감별잔/설계.md
// piece 조각이 있는 곳(stag cup root), cup 감별 잔에 든 술(0 없음 1 그대로의 술 2 가루 든 술), low 조각과 함께 따른 얕은 술, lid pow wat 고아석의 뚜껑과 찻잔의 가루와 물, capped 사슴 머리가 씌워져 있음
// note 약장 쪽지(0 넣어 둠 1 앞면 2 뒷면), noted 쪽지를 봄, sunk 가라앉은 것을 봄, rooted 맨드레이크의 잘린 자리를 봄, near 그 자리를 가까이 보는 중, fitting 조각을 뿌리에 가져옴
const st={piece:'stag',cup:0,low:false,lid:false,pow:false,wat:false,capped:true,note:0,noted:false,sunk:false,rooted:false,near:false,fitting:false,cured:false,treated:false,slept:false,drained:false,open:false,busy:false,opening:false};let R=null,info=null,info_=null,box_=null,light=0;
const el=(tag,id,more={})=>{const e=Object.assign(document.createElement(tag),{id,...more});document.body.append(e);return e};
document.head.append(Object.assign(document.createElement('style'),{textContent:`
#dark{position:fixed;inset:0;background:#0a0810;pointer-events:none;opacity:0;z-index:5}
#dark.stop{pointer-events:auto}
#gloom:empty{display:none}
#line{position:fixed;left:0;right:0;bottom:26px;margin:0;text-align:center;pointer-events:none;z-index:4;word-break:keep-all;text-shadow:2px 0 #120c14,-2px 0 #120c14,0 2px #120c14,0 -2px #120c14}
#note{white-space:pre-line;scroll-margin-bottom:16px}
#hall{position:fixed;inset:0;z-index:6;display:none;background:#0a0810;width:100%;height:100%}
#hall.on{display:block}#hall img{width:100%;height:100%;object-fit:cover;image-rendering:pixelated;display:block}
#hall p{position:absolute;left:32px;bottom:22px;margin:0;color:#ead9b0;text-shadow:2px 0 #120c14,-2px 0 #120c14,0 2px #120c14,0 -2px #120c14}`}));
// 느낀 것만 한 줄로 말하고 몇 초 뒤 사라진다. 같은 문구는 한 번만 나온다. 막힌 까닭을 알리는 문구(again)는 그때마다 나온다
const line=el('p','line');line.setAttribute('role','status');line.setAttribute('aria-live','polite');const told=new Set;let saying=0;
async function say(t,again){if(!again&&told.has(t))return;told.add(t);const me=++saying;line.textContent=t;line.style.opacity=1;await wait(5200);for(let i=5;i>=0&&me==saying;i--){line.style.opacity=i/6;if(!R.still)await wait(60)}if(me==saying)line.textContent=''}
function hush(){saying++;line.textContent=''}
const good=()=>st.piece!='stag'&&st.treated;   // 다 고친 술
const dark=el('div','dark'),hall=el('button','hall',{className:'on',innerHTML:'<img alt=""><p></p>'});
async function dim(to,ms){dark.classList.toggle('stop',to>0);const a=+dark.style.opacity||0,n=R?.still?1:8;for(let i=1;i<=n;i++){dark.style.opacity=a+(to-a)*i/n;await wait(ms/n)}}
// 복도: 뒷장부터 거꾸로 보여 주면 나가는 길이 된다
const step=(n,say)=>new Promise(async r=>{const im=hall.querySelector('img');im.src=n=='문'?DAY+'door.png':`img/hall/${n}.png`;await im.decode().catch(()=>{});hall.querySelector('p').textContent=say;hall.setAttribute('aria-label',say);hall.classList.add('on');hall.focus({preventScroll:true});hall.onclick=()=>r()});
const home=new URLSearchParams(location.search).has('in')&&parent!==window&&parent.__door?.back;   // 비밀 문으로 온 손님은 원본 방으로 돌려보낸다
const DYE=home&&parent.__door.tint?parent.__door:{tint:im=>im,shade:c=>c};   // 원본 방에서 고른 벽색. 따로 열면 연두색 그대로
const glass=l=>R.load(D+`mirror_${l}.png`).then(im=>DYE.tint(im,'mirror_'+l));
async function leave(list){st.busy=true;for(const n of list){const p=step(n,n==1?'다시 들어가기':'나가기');await dim(0,240);await p;await dim(1,240)}location.reload()}
// 묶인 커튼이 풀려 드리워지고 그 천이 가운데로 닫힌다. 장면 32개(4칸씩), 그림은 굽기/hand_closed.py. 방 그림 위에 얹으므로 어긋난 눈에는 커튼도 어긋나 보인다
let cloth=null;const cloths=(...l)=>{for(const n of l)R.pics["curtain_"+n]??=R.load(D+`curtain_${n}.png`).then(im=>createImageBitmap(im))};   // 큰 그림이라 미리 풀어 둔다. 당길 때 풀면 첫 장면이 멈칫한다
async function curtain(){st.busy=true;R.land();const im=await R.pics['curtain_'+(window.GUEST.day?'day':R.lit?'lit':'moon')];
 for(let k=R.still?31:0;k<32;k++){cloth=[im,k%4*720,(k>>2)*450];R.redraw();await wait(55)}
 await wait(500);await dim(1,400);cloth=null;R.redraw();home?home(true):location.href='../wunderkammer/'}   // 링크로 바로 온 손님은 원본 사이트로 나간다
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});   // 나간 뒤 브라우저의 뒤로 가기로 오면 새로 시작한다
async function sleep(woke){st.busy=true;hush();await wait(700);await dim(1,2600);R.shut();R.dark();night();EYE.set(1);R.left.cameo={s:0,f:20};st.cured=false;R.go('case');for(let i=0;i<40&&R.view!='case';i++)await wait(100);await wait(900);
 // 깨어나면 어긋난 진열장만 보인다. 달라진 것은 선반의 의안 상자가 열려 있는 것뿐이고, 꺼내 볼지는 손님이 정한다
 await dim(0,1300);st.busy=false;say(woke,true)}
function night(){window.GUEST.day=false;delete R.pics.curtain_day;cloths('moon','lit');for(const v of views)v.a=v.dusk;R.pics.mirror_lit=glass('lit');R.PLAY[SUN][1]=sun;R.redraw()}
let sun='',dawn=0,reels=null,toe=null,toes=null,bowls=null;   // toe: 작은 그림의 자리(toe.json), toes: 조각과 손에 든 돌, bowls: 찻잔 칸
// 유물마다 누르면 할 일(next)과 놓여 있는 모습(rest). 손님이 한 일(st)로만 정한다. 이름은 화면 낭독기가 읽는다
const SIP='단숨에 비우기',BAD='덜 고친 술 비우기',DOFF='머리 떼기',DRY='빈 잔의 머리 떼기',CAP='머리 씌우기',NECK='술에 손 넣어 보기',POWDER='고아석 가루를 긁어 넣기';
const LID='뚜껑 열기',SCRAPE='돌을 긁어 찻잔에 타기',SHUTLID='뚜껑 덮기',MED='마시기',STONE='돌 들기',FILL='꼬리로 물 채우기',REFILL='물 다시 채우기',WATER='찻잔에 물 따르기';
const POUR='사슴 잔의 술을 따라 보기',PALE='가루 든 술 따라 보기',WITH='사슴 잔의 술을 조각째 따라 보기',PICK='조각 집기',PICKPALE='가루 든 술에서 조각 집기',BLUR='흐린 눈으로 따라 보기',WIPE='비우고 닦기';
const LOOK='잘린 자리 들여다보기',FIT='조각 맞대어 보기',BACK='물러나 보기',RISE='병 뒤져 보기',SINK='쪽지 넣어 두기',SINK2='뒤집힌 쪽지 넣어 두기',FLIP='쪽지 뒤집어 보기',FLOP='쪽지 앞면 보기';
const inHand=k=>carry?.k==k,horn=()=>st.cup&&(st.cup==1||st.piece=='cup'&&!inHand('piece')?'red':'pale');
const next=n=>{const day=window.GUEST.day;
 if(n=='stag')return st.capped?st.drained?DRY:DOFF:st.drained?CAP:!day&&st.cured&&st.piece=='stag'?NECK:'';
 if(n=='goa')return!st.lid?LID:st.pow?SHUTLID:SCRAPE;
 if(n=='assay')return day?'':st.piece=='cup'?st.cup==2?PICKPALE:PICK:st.cup?WIPE:!st.cured?BLUR:st.piece=='stag'?WITH:st.treated?PALE:POUR;
 if(n=='root')return st.fitting?FIT:st.near?BACK:LOOK;
 if(n=='cab')return[RISE,SINK,SINK2][st.note];
 if(n=='pour')return''};
const rest=n=>{if(n=='stag')return st.drained?st.capped?0:24:st.capped?0:st.treated?powdered:8;if(n=='goa')return st.lid?7:0;
 if(n=='assay')return!st.cup||window.GUEST.day?0:st.piece=='cup'?17:horn()=='red'?st.low?20:9:st.low?21:4;
 if(n=='root'){st.near=false;return st.fitting?4:0}if(n=='cab')return[0,SLIP,BACKF][st.note]};
let powdered=0;
function stagReel(o,J){return{...o,keep:0,states:[''],still:{[SIP]:o.still[SIP],[POWDER]:[[J.stone,1100]]},seq:{[DOFF]:o.seq[DOFF],[CAP]:o.seq[CAP],[DRY]:[[25,110],[26,70],[27,60],[28,60],[29,60],[30,60],[31,70],[24,0]],[SIP]:o.seq[SIP],[BAD]:o.bad,[POWDER]:J.powder,[NECK]:[[8,0]]}}}
// 약장에는 약 대신 쪽지가 있다. 병을 뒤지면 뒷줄에서 솟고 다시 만지면 들어간다(그림은 작은것.py, 36~41). 낮과 밤이 같다. 글은 다 솟아 있는 동안만 카드에 보인다
const SLIP=41,BACKF=45,SLIPTEXT='유니콘 뿔 (열병에). 조금 남음.\n베조아르 (해독에). 떨어짐. 대체품을 사용할 것.',BACKTEXT='베조아르는 조금 갈아 포도주에 탈 것.';
const cabinet=o=>{const down=[[40,70],[39,90],[38,70],[37,70],[36,90],[0,260],[24,70],[22,90],[0,0]];return{...o,keep:0,first:0,still:{},states:[''],seq:{
 [RISE]:[[0,160],...[1,2,3,4,5,6,7].map(f=>[f,80]),[0,320],[22,80],[23,90],[24,80],[0,260],[36,110],[37,80],[38,80],[39,110],[40,80],[SLIP,0]],
 [SINK]:down,[SINK2]:[[44,70],[43,60],[42,70],[SLIP,90],...down],[FLIP]:[[42,80],[43,70],[44,80],[BACKF,0]],[FLOP]:[[44,80],[43,70],[42,80],[SLIP,0]]}}};
function slip(f){if(f>SLIP&&f<BACKF)return;if(f==SLIP)st.noted=true;const n=$('#note'),t=f==SLIP?SLIPTEXT:f==BACKF?BACKTEXT:'';if(n.textContent==t)return;n.textContent=t;if(t&&window.__dot.held?.busy)n.scrollIntoView({block:'nearest'})}   // 좁은 화면에서는 글이 카드 아래로 넘치므로 방금 솟았으면 거기까지 내린다

// ---- 손에 들고 옮기기. 쓸 수 없는 곳을 누르면 제자리로 돌아간다. 든 것: stone 고아석의 돌, dragon 용 물병, piece 맨드레이크 조각
let carry=null,P=[innerWidth/2,innerHeight/2];const hand=el('canvas','hand');hand.setAttribute('aria-hidden','true');
const HOME={stone:GOA,dragon:DRAGON,piece:ASSAY},usable=id=>id&&id=={stone:!st.treated&&STAG,dragon:!st.wat&&GOA,piece:ROOT}[carry?.k];
const sheet=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}),kase=()=>views.find(v=>v.n=='case');
// 선반의 물병을 오려 들고, 비운 자리는 같은 줄의 빈 벽으로 채운다(WALL 은 물병 양옆의 벽 칸)
const WALL=[121,122,123,124,187,188,189];let bare=null;
function lift(){const v=kase(),n=num(DRAGON),[,X0,Y0,X1,Y1]=v.boxes[n],l=R.lit?1:0,m=3,x=v.a.getContext('2d',{willReadFrequently:true}),w=X1-X0,h=Y1-Y0,d=x.getImageData(X0,Y0+l*450,w,h),is=(a,b)=>v.id[b*720+a]==n,cells=[];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(is(X0+i,Y0+j))cells.push((Y0+j)*720+X0+i);else d.data[(j*w+i)*4+3]=0;
 const im=sheet(w,h);im.getContext('2d').putImageData(d,0,0);const W=w+2*m,H=h+m,c=sheet(W,H),y=c.getContext('2d'),o=y.createImageData(W,H);
 for(let j=0;j<H;j++){const Y=Y0-m+j,row=x.getImageData(0,Y+l*450,720,1).data;for(let i=0;i<W;i++){const X=X0-m+i;let near=false;for(let a=-m;a<=m&&!near;a++)for(let b=-m;b<=m;b++)if(Math.abs(a)+Math.abs(b)<=m&&is(X+a,Y+b)){near=true;break}
  if(near){const s=WALL[(X*7+Y*13+(X*Y)%5)%WALL.length]*4;o.data.set([row[s],row[s+1],row[s+2],255],(j*W+i)*4)}}}
 y.putImageData(o,0,0);bare=[c,X0-m,Y0-m];return{im,cells,grip:[w>>1,h>>1],at:[X0,Y0]}}
const sprite=k=>{if(k=='dragon')return lift();const im=(k=='stone'?toes.stone:toes.case)[R.lit?1:0],b=kase().boxes[num(HOME[k])];return{im,cells:[],grip:k=='stone'?[7,7]:[im.width+1,im.height+1],at:[Math.round((b[1]+b[3]-im.width)/2),b[2]+(k=='stone'?6:0)]}};
const under=()=>{const z=R.scale;return[Math.floor((P[0]-innerWidth/2)/z)+360-carry.c.grip[0],Math.floor((P[1]-innerHeight/2)/z)+225-carry.c.grip[1]]};
function put([x,y]){const z=R.scale;carry.p=[x,y];hand.style.left=innerWidth/2+(x-360)*z+'px';hand.style.top=innerHeight/2+(y-225)*z+'px'}
function showHand(){const{im}=carry.c,z=R.scale;hand.width=im.width;hand.height=im.height;hand.style.width=im.width*z+'px';hand.style.height=im.height*z+'px';hand.getContext('2d').drawImage(im,0,0);hand.style.display='block'}
function take(k){R.shut();const c=sprite(k);carry={k,c};const v=kase();for(const i of c.cells)v.id[i]=0;showHand();put(under());R.redraw()}
function drop(){if(!carry)return;const v=kase(),n=num(HOME[carry.k]);for(const i of carry.c.cells)v.id[i]=n;carry=null;hand.style.display='none';R.redraw()}
async function back(){if(st.busy)return;st.busy=true;const[a,b]=carry.p,[x,y]=carry.c.at,n=R.still?1:6;for(let i=1;i<=n&&carry;i++){put([Math.round(a+(x-a)*i/n),Math.round(b+(y-b)*i/n)]);await wait(40)}drop();st.busy=false}
addEventListener('pointermove',e=>{P=[e.clientX,e.clientY];if(carry&&!st.busy)put(under())});addEventListener('pointerdown',e=>{P=[e.clientX,e.clientY]});
addEventListener('resize',()=>{if(carry)setTimeout(()=>{if(carry){showHand();put(under())}})});
addEventListener('keydown',e=>{if(e.key!='Escape'||!carry)return;e.stopImmediatePropagation();back()},true);$('#back').addEventListener('click',drop,true);
// 든 것을 쓸 유물의 카드를 열고 장면을 이어서 보여 준다. 유물이 넘어간 다음에는 도중에 닫아도 한 것이다
async function bring(id){const k=carry.k;drop();
 if(k=='piece'){st.fitting=true;R.card(ROOT);return}
 st.busy=true;const[n,w]=k=='stone'?['stag',POWDER]:['pour',WATER];if(k=='dragon')R.PLAY[GOA]=['pour',''];R.card(id);
 const on=()=>window.__dot.held?.n==n;for(let i=0;i<60&&!on()&&$('#card').classList.contains('on');i++)await wait(50);if(on())await wait(R.still?0:350);
 st.busy=false;if(on())R.act(w);else window.GUEST.did(n,w,true)}

// ---- 카드의 손가락표. 손님이 하는 일(들기, 마시기, 따르기, 비우기)은 여기서 고른다. 옛 책의 여백에 찍던 손 모양이다
const FIST=['......kkkk...........','kkkk.kffffk..........','kccckffffffkkkkkkkkk.','kcgckffffffffffffnnfk','kccckfffffkdddddddkk.','kccckffffkffffkkkk...','kcgckffffkdddfk......','kccckfffffkffffk.....','kccckffffkdddfk......','kcgckfffffkfffk......','kccckffffkdddk.......','kkkk.kffffkkk........','......kkkk...........'],INK={k:'#2c1a16',f:'#f4e6c2',d:'#a9814c',c:'#7b2c22',g:'#c08a3a',n:'#fffaf0'};
function fist(){const c=sheet(21,13),x=c.getContext('2d');FIST.forEach((l,j)=>[...l].forEach((q,i)=>{if(INK[q]){x.fillStyle=INK[q];x.fillRect(i,j,1,1)}}));c.setAttribute('aria-hidden','true');return c}
const bar=Object.assign(document.createElement('div'),{id:'does'});$('#card dl').before(bar);
document.head.append(Object.assign(document.createElement('style'),{textContent:`#hand{position:fixed;inset:auto;display:none;pointer-events:none;z-index:4;image-rendering:pixelated}
#does:empty{display:none}#does.off{visibility:hidden}#does{margin:20px 0 22px;display:grid;gap:12px}
#card #does button{position:static;display:flex;align-items:center;gap:14px;width:max-content;max-width:100%;font-size:26px;line-height:1.3;word-break:keep-all}#card #does button:hover{color:#2c1a16}
#does canvas{position:static;width:42px;height:26px;flex:none;image-rendering:pixelated}`}));
function fingers(n){const night=!window.GUEST.day,o=[];if(n=='stag'&&!st.capped&&!st.drained)o.push([SIP,()=>R.act(good()?SIP:BAD)]);if(!night)return o;
 if(n=='cab'&&st.note)o.push(['뒤집어 보기',()=>R.act(st.note==1?FLIP:FLOP)]);
 if(n=='goa'&&st.lid){if(st.pow&&st.wat)o.push([MED,()=>R.act(MED)]);o.push(['손에 들기',()=>R.act(STONE)])}
 if(n=='dragon'){const s=window.__dot.held.s;o.push(s==1?['손에 들기',()=>take('dragon')]:[FILL,()=>R.act(s?REFILL:FILL)])}
 if(n=='assay'&&!st.cup&&st.piece!='cup')o.push([POUR,()=>R.act(next('assay'))]);return o}
function tools(){const g=window.__dot?.held,h=$('#held');if(!g)st.fitting=false;const wait=!!g?.busy||st.busy;if(g&&wait&&bar.childElementCount){bar.className='off';return}
 bar.className='';bar.replaceChildren(...(g&&!g.eyes&&!wait?fingers(g.n):[]).map(([t,f])=>{const b=document.createElement('button');b.append(fist(),t);b.onclick=f;return b}));
 const mute=!!g&&!g.eyes&&!g.busy&&(next(g.n)??g.o.states[g.s])==='';h.style.cursor=mute?'default':'';h.tabIndex=mute?-1:0;mute?h.setAttribute('role','img'):h.removeAttribute('role')}   // 만져도 아무 일 없는 유물은 누르는 것처럼 보이지 않게
// 한 일은 선반의 작은 모습에도 남는다: 머리를 떼어 둔 사슴 잔, 붉어진 감별 잔. r 머리가 있는 칸, bg 옆의 빈 벽을 베껴 올 거리, to 떼어 둔 머리의 자리, neck 열린 목
const HEAD={case:{r:[581,96,27,32],bg:50,to:[-17,45],neck:[591,128,8]},room:{r:[439,190,14,14],bg:18,to:[-6,15],neck:[443,204,3]}},memo=new Map();
const num=id=>META.objs.findIndex(o=>o?.id==id);
function piece(v,a,l,k,make){const key=v.n+k+l+(a==v.noon);if(!memo.has(key))memo.set(key,make(a.getContext('2d')));return memo.get(key)}
function pull(v,box,id,l,f){return x=>{const[X,Y,w,h]=box,d=x.getImageData(X,Y+l*450,w,h),c=Object.assign(document.createElement('canvas'),{width:w,height:h});for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=(j*w+i)*4;if(v.id0[(Y+j)*720+X+i]!=id)d.data[o+3]=0;else f?.(d.data,o,i,j)}c.getContext('2d').putImageData(d,0,0);return c}}
// 의안 상자는 낮에 닫혀 있고 밤에 열려 있다(그림은 작은것.py). 닫혔을 때 누르는 칸은 닫힌 상자(LIDBOX: 왼쪽 위 오른쪽 아래)뿐이다. id0 boxes0 은 상자가 열리고 머리가 제자리인 처음 값
const LIDBOX={};
// noon: 날이 밝는 동안 위에 겹칠 낮 그림에도 같은 모습을 그린다
function shelf(x,n,noon){const v=views.find(v=>v.n==n),h=HEAD[n];if(!v||!h)return;const A=noon?v.noon:v.a,bright=noon||R.lit||window.GUEST.day;v.id0??=v.id.slice();v.boxes0??={...v.boxes};const l=R.lit?1:0,s=num(STAG),off=!st.capped,shut=window.GUEST.day,[X,Y,w,H]=h.r;
 if(v.off!=off||v.shut!=shut){v.off=off;v.shut=shut;v.id.set(v.id0);const e=num(EYES),q=v.boxes0[e],b=v.boxes0[s];const c=LIDBOX[n];v.boxes[e]=shut?[q[0],...c.slice(0,4),0]:q;
  if(shut){for(let i=0;i<v.id.length;i++)if(v.id[i]==e)v.id[i]=0;for(let y=c[1];y<c[3];y++)v.id.fill(e,y*720+c[0],y*720+c[2])}
  v.boxes[s]=off?[b[0],b[1]+h.to[0],b[2]+H-6,b[3],b[4],b[5]]:b;
  if(off){for(let j=0;j<H;j++)for(let i=0;i<w;i++)if(v.id0[(Y+j)*720+X+i]==s)v.id[(Y+j)*720+X+i]=0;for(let j=0;j<H;j++)for(let i=0;i<w;i++)if(v.id0[(Y+j)*720+X+i]==s)v.id[(Y+j+h.to[1])*720+X+i+h.to[0]]=s}}
 if(off){x.drawImage(A,X+h.bg,Y+l*450,w,H,X,Y,w,H);x.drawImage(piece(v,A,l,'head',pull(v,h.r,s,l)),X+h.to[0],Y+h.to[1]);x.fillStyle=st.drained?'#17100f':bright?'#8a1626':'#4a1a28';x.fillRect(h.neck[0],h.neck[1],h.neck[2],1)}
 const lone=bright?1:0;if(toes&&st.piece=='root')x.drawImage(toes[n][lone],...toe.put[n]);   // 맞춰 본 조각은 뿌리 옆에 남는다
 if(inHand('dragon')&&n=='case'&&bare)x.drawImage(...bare);
 if(toes&&st.piece=='cup'&&!inHand('piece')&&!st.fitting){const b=v.boxes[num(ASSAY)];if(b)x.drawImage(toes['peek_'+n][lone],b[1]+toe.peek[n][0],b[2]+toe.peek[n][1])}   // 감별 잔에 든 조각은 끝을 내민다
 if(horn()=='red'&&R.lit&&!noon){const a=num(ASSAY),b=v.boxes[a];if(b)x.drawImage(piece(v,A,l,'horn',pull(v,[b[1],b[2],b[3]-b[1],b[4]-b[2]],a,l,(d,o,i,j)=>{if(d[o]-d[o+2]<22||j<(b[4]-b[2])*.36)return;const t=n=='case'&&(i*5+j*3)%17==0?1.7:1;d[o]=Math.min(255,d[o]*.92*t);d[o+1]*=.52*t;d[o+2]*=.8*t})),b[1],b[2])}}
// 방에 걸린 작은 볼록 거울 속의 문. 가까이 본 거울(play_mirror.py)과 같은 문을 같은 자리에 한 칸씩 찍었다. 닫힌 문은 어렴풋이, 열리면(light) 복도의 낮빛이 든다
// F 문틀 d 문짝 p 판 k 손잡이 / a b c 복도 벽 w 맨 끝 문 r 벽 아래 t T 타일 / s S 마루에 닿은 빛. 색은 낮, 달빛, 촛불 순서
const PANE=[540,219],SHUT=['.FFFFF.','.FpdpF.','.FpdpF.','.FpdpF.','.FpdpF.','.Fdddk.','.FpdpF.','.FpdpF.','.FdddF.'],OPEN=['.FFFFF.','.FaaaF.','.FbbbF.','.FbwbF.','.FcwcF.','.FcwcF.','.FrwrF.','.FTtTF.','.FtTtF.','.sssss.','SSSSSSS'];
const HALL={a:DYE.shade('#98a07c'),b:DYE.shade('#b3ba94'),c:DYE.shade('#c8cda9'),w:'#f3efd2',r:'#80503a',t:'#d9cfb8',T:'#b98f72'},WOODS=[
 [{F:'#71432e',d:'#4b2c1f',p:'#281713',k:'#b8914a'},{F:'#8a5a3c',s:'#a39e80',S:'#86826a'}],
 [{F:'#40363e',d:'#30282f',p:'#120d13',k:'#7d6c4e'},{F:'#6a5148',s:'#8b9290',S:'#6a6e70'}],
 [{F:'#593526',d:'#3d261b',p:'#1a0e0c',k:'#a8853f'},{F:'#8a5a3c',s:'#a39e80',S:'#86826a'}]];
function mirror(x,noon){const[shut,open]=WOODS[noon||window.GUEST.day?0:R.lit?2:1],put=(rows,C)=>rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(C[c]){x.fillStyle=C[c];x.fillRect(PANE[0]+i,PANE[1]+j,1,1)}}));
 put(SHUT,shut);if(light){x.globalAlpha=light;put(OPEN,{...HALL,...open});x.globalAlpha=1}}
const veil=Object.assign(document.createElement('canvas'),{width:720,height:450});
function morning(){window.GUEST.day=true;st.cup=0;st.low=false;if(st.piece=='cup')st.piece='out';EYE.set(0);for(const v of views)v.a=v.noon;R.pics.mirror_lit=glass('day');R.PLAY[SUN][1]=SUNDAY;R.dark();dawn=0;R.redraw()}
async function opened(){if(st.opening)return;st.opening=st.busy=true;await wait(900);st.open=true;R.shut();st.drained=true;st.capped=false;R.go('room');await wait(700);say('등 뒤에서 바람이 분다.');for(let i=1;i<=6;i++){light=i/6;R.redraw();await wait(R.still?0:130)}
 if(!window.GUEST.day){await wait(R.still?0:500);for(let i=1;i<=10;i++){dawn=i/10;R.redraw();await wait(R.still?0:170)}morning()}st.busy=false}
// 깬 뒤에 여는 의안 상자는 눈이 보는 유물을 가리지 않게 비켜선다. 넓은 화면은 상자를 가운데, 카드를 오른쪽 아래(사슴 잔 밑)에 둔다.
// 휴대폰은 그 유물이 보이도록 방을 옆으로 밀고, 위 칸 유물이면 상자와 카드를 아래로, 아래 칸 유물이면 위로 보낸다. 숫자 64 40 232 316 은 room.js 의 BX BY 와 상자 크기
let seated=null;
const gloom=Object.assign(document.createElement('p'),{id:'gloom'});gloom.setAttribute('aria-live','polite');$('#card h2').after(gloom);
function seat(id){seated=id;const h=$('#held'),c=$('#card'),iw=innerWidth,ih=innerHeight,z=R.scale,X=x=>iw/2+(x-360)*z,Y=y=>ih/2+(y-225)*z;let k=h.offsetWidth/360;
 h.style.clipPath='inset(10% 17% 4.5% 17%)';   // 상자 둘레의 빈 곳은 뒤의 유물이 눌리게
 if(iw>960){const q=id==CAB?BOX[CAB]:null,l=q?X(q[0])-12-232*k:X(288)+4,r=q?X(q[2])+8:l+232*k+8;   // 약장은 가운데 아래에 있어 상자를 그 왼쪽에 둔다
  h.style.left=l-64*k+'px';Object.assign(c.style,{top:'auto',bottom:'26px',right:'20px',transform:'none',width:Math.min(430,iw-20-r)+'px',maxHeight:ih-26-Y(176)-12+'px'});return}
 const b=BOX[id],w=iw/z;if(w<719)R.pan=((b[0]+b[2])/2-w/2)/(720-w)-.5;
 const low=b[1]>225,a=low?8:Y(b[3])+10,e=low?Y(b[1])-10:ih-12,n=Math.min(k,(e-a-138)/316);
 Object.assign(h.style,{width:360*n+'px',height:375*n+'px',left:(iw-360*n)/2+'px',top:a-40*n+'px',bottom:'auto'});
 const t=a+316*n+8;Object.assign(c.style,{top:t+'px',bottom:'auto',transform:'none',maxHeight:e-t+'px'})}
new MutationObserver(()=>{
 if(!document.body.classList.contains('held'))gloom.textContent='';if(seated&&!document.body.classList.contains('held')){seated=null;$('#card').style.cssText='';$('#held').style.clipPath=''}}).observe(document.body,{attributes:true,attributeFilter:['class']});
const BOX={[ASSAY]:[152,140,174,174],[GOA]:[256,373,287,413],[STAG]:[581,97,635,174],[ROOT]:[544,110,568,174],[CAB]:[327,339,395,413],[DRAGON]:[128,344,185,413]};
window.GUEST={
 day:true,
 tint:(im,n)=>DYE.tint(im,n),see:low=>EYE.see(low),tools,next,rest,
 // 든 채로는 쓸 수 있는 유물에만 테두리와 이름이 보인다
 unslip(x,y){x=EYE.unslip(x,y);return carry&&!usable(META.objs[kase()?.id[y*720+x]]?.id)?-1:x},
 async place(v,m){META=m.meta;
  info??=m.json(D+'cup.json');const I=await info;
  // 낮 그림은 위아래(촛불 꺼짐, 켜짐)가 같다
  const dc=m.sheet(m.W,m.H*2),dx=dc.getContext('2d'),turn=()=>{v.dusk=v.a;v.noon=dc;if(this.day)v.a=dc;views.push(v);return v};
  const di=await m.load(DAY+{room:'room',case:'case'}[v.n]+'.png').then(im=>DYE.tint(im,v.n+'_day'));v.a=await DYE.tint(v.a,v.n);for(const y of[0,m.H])dx.drawImage(di,0,y);
  const c=m.sheet(m.W,m.H*2),x=c.getContext('2d');x.drawImage(v.a,0,0);v.boxes={...v.boxes};
  const nth=(id,kind)=>{let n=m.meta.objs.findIndex(o=>o?.id==id);if(n<0){n=m.meta.objs.length;while(n in m.meta.objs)n++;m.meta.objs[n]={id,kind}}return n};
  for(const[vn,id,px,py,w,h]of I.put){if(vn!=v.n)continue;const n=nth(id,'item'),im=await Promise.all(['moon','lit'].map(l=>m.load(D+`${vn}_${id}_${l}.png`)));
   im.forEach((a,l)=>{x.drawImage(a,px,py+l*m.H);dx.drawImage(im[1],px,py+l*m.H)});const t=m.sheet(w,h),tx=t.getContext('2d');tx.drawImage(im[0],0,0);const d=tx.getImageData(0,0,w,h).data;
   for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3])v.id[(py+j)*m.W+px+i]=n;v.boxes[n]=[0,px,py,px+w,py+h,0]}
  const B=(await(box_??=m.json(D+'box.json')))[v.n],[bx,by]=B.r,[no,mo,li]=await Promise.all(['noon','moon','lit'].map(l=>m.load(D+`box_${v.n}_${l}.png`)));LIDBOX[v.n]=B.box;
  x.drawImage(mo,bx,by);x.drawImage(li,bx,by+m.H);for(const y of[0,m.H])dx.drawImage(no,bx,by+y);
  if(v.n=='room'){   // 왕관 열쇠를 떼고 못만 남긴다
   const k=m.meta.objs.findIndex(o=>o?.id==KEY),n=nth(NAIL,'pic');delete v.boxes[k];v.boxes[n]=[0,121,286,131,296,0];
   for(const x of[c.getContext('2d'),dx])for(let l=0;l<2;l++){const y=l*m.H;for(let j=287;j<311;j++){const p=x.getImageData(134,y+j,1,1).data;x.fillStyle=`rgb(${p[0]},${p[1]},${p[2]})`;x.fillRect(119,y+j,14,1)}x.fillStyle='#141012';x.fillRect(124,y+289,3,3);x.fillStyle=l?'#d8b46a':'#96825a';x.fillRect(125,y+289,2,1)}
   for(let j=280;j<312;j++)for(let i=117;i<134;i++)if(v.id[j*m.W+i]==k)v.id[j*m.W+i]=0;for(let j=286;j<296;j++)for(let i=121;i<131;i++)v.id[j*m.W+i]||=n;
   m.items.oMirror={title:'볼록 거울',date:'1480년 무렵',medium:'회반죽, 금칠, 볼록 유리',cm:54.5,museum_short:'The Metropolitan Museum of Art',licence:'Public domain (CC0, Met Open Access)'};
   m.items.oHow={title:'손님께',story:'사슴 잔을 비워 아침을 맞은 손님만 나갈 수 있다. 그만두고 싶으면 커튼 줄을 당길 것.',cm:'',date:'',medium:''};
   m.items.oBell={title:'커튼 줄',story:'아직 밤이다. 그래도 나가겠는가?',cm:'',date:'',medium:''}}
  v.a=c;return turn()},
 what(o){if(st.busy)return'';if(this.day&&o?.kind=='candle')return'불이 꺼진 초';return{[NAIL]:'벽에 박힌 못',oMirror:'거울 들여다보기',oHow:'안내 쪽지 읽기',oBell:'커튼을 닫고 돌아가기'}[o?.id]},
 click(o){if(st.busy)return true;ask.hidden=true;if(carry){usable(o?.id)?bring(o.id):back();return true}if(o?.id==NAIL||this.day&&o?.kind=='candle')return true;if(o?.id=='oBell'){if(this.day)curtain();else{out.hidden=true;R.card('oBell');$('#card dl').textContent='';ask.hidden=false}return true}
  if(o?.id=='oMirror'){const f=st.open?2:0;R.left.mirror={s:0,f};info.then(I=>{I.mirror.seq={'거울 속 들여다보기':[[f+1,0]],'물러나 보기':[[f,0]]}});R.card('oMirror');$('#story').textContent=st.open?'등 뒤의 문이 비친다. 문이 열려 있고, 복도에는 햇살이 들었다.':'등 뒤의 문이 비친다. 닫혀 있다.';out.hidden=!st.open;return true}
  out.hidden=true;if(o?.id=='oHow'){R.card('oHow');$('#card dl').textContent='';return true}},
 frame(n,f){if(n=='cab')slip(f);if(n=='root'&&f&&st.slept&&!st.rooted){st.rooted=true;say('발끝이 없다.')}return n=='stag'&&f==8&&st.treated?powdered:f},
 // 찻잔은 장면 뒤에 깐다. 칸의 앞 여덟은 빈 잔과 마른 가루, 뒤 여덟은 물과 가루를 탄 물
 under(x,n,f,l){const pour=n=='pour';if(!pour&&n!='goa'||!pour&&f>30)return;const g=window.__dot.held;if(pour&&f>=g.o.wet){st.wat=true;R.left.dragon={s:0,f:0}}
  const d=g.busy&&g.w==SCRAPE?f<13?0:Math.min(f-12,7):st.pow?7:0,[X,Y,w,h]=info_.goa.bowl,at=pour?g.o.at:[X,Y];x.drawImage(bowls[l],d*w,st.wat?h:0,w,h,...at,w,h)},
 // 꺼내 든 사슴 잔 위에 얹는 조각. 눈이 맑을 때만 가라앉은 것이 보인다
 top(x,n,f,l){if(n!='stag')return;const c=st.cured&&st.piece=='stag'?toe.sunk[this.frame(n,f)]:null;if(c==null)return;const[X,Y,w,h]=toe.box;x.drawImage(toes.cup[l],c%toe.cols*w,Math.floor(c/toe.cols)*h,w,h,X,Y,w,h);
  if(!st.sunk){st.sunk=true;say('잔 바닥에 무언가 가라앉아 있다.')}},
 // 첫 힌트는 안내 쪽지다. 눈은 한 번 잠들었다 깬 뒤에야 다음에 만질 유물을 본다. 그 전과 문이 열린 뒤에는 커서만 따라본다
 target(){const t=!st.slept||st.drained?null:!st.noted?CAB:st.piece=='stag'?!st.cured?st.pow&&!st.wat?DRAGON:GOA:st.sunk?ASSAY:STAG:st.piece=='cup'?st.rooted?ASSAY:ROOT:st.treated?STAG:GOA;if(t)seat(t);return t},
 // 한 일을 적는다. shut 은 도중에 카드를 닫은 것
 did(n,w,shut){let grab='';
  if(n=='stag'){if(w==DOFF){st.capped=false;if(!st.slept)R.left.cameo??={s:1,f:16}}if(w==DRY)st.capped=false;if(w==CAP)st.capped=true;if(w==POWDER)st.treated=true;if(w==NECK)say('목이 좁아 손이 닿지 않는다.',true);
   if(w==SIP){st.drained=true;R.left.cameo={s:2,f:27};opened()}
   if(w==BAD){const woke=!st.slept?'눈앞이 흐릿하게 보인다. 술 때문인가?':st.treated?'가루를 넣었는데도 또 그 술이다.':st.piece!='stag'?'조각을 꺼냈는데도 또 그 술이다.':'또 그 술이다.';st.slept=true;sleep(woke)}}
  if(n=='goa'){if(w==LID)st.lid=true;if(w==SHUTLID)st.lid=false;if(w==SCRAPE){st.pow=true;if(!st.wat)say('찻잔이 비어 있다.',true)}if(w==STONE)grab='stone';
   if(w==MED){st.pow=st.wat=false;st.cured=true;EYE.cure().then(()=>st.cured&&say('이제 또렷하게 보인다. 술은 아직 남아 있다.'))}}
  if(n=='pour'){st.wat=true;R.left.dragon={s:0,f:0};R.PLAY[GOA]=['goa',''];if(!shut)return R.card(GOA)}
  if(n=='dragon'&&w==REFILL){const g=window.__dot.held;if(shut)R.left.dragon={s:1,f:0};else g.s=1}
  if(n=='assay'){if([POUR,PALE,WITH].includes(w)){st.cup=st.treated?2:1;st.low=w==WITH;if(w==WITH)st.piece='cup';gloom.textContent=R.lit?'':'아직 밤이다. 어두워서 뿔의 색이 보이지 않는다.'}
   if(w==WIPE){st.cup=0;st.low=false;gloom.textContent=''}if(w==BLUR)say('눈이 흐려 잔 속이 잘 보이지 않는다.',true);if(w==PICK||w==PICKPALE)grab='piece'}
  if(n=='root'){if(w==LOOK)st.near=true;if(w==BACK)st.near=false;if(w==FIT){st.near=true;st.fitting=false;st.piece='root'}}
  if(n=='cab')st.note={[RISE]:1,[FLOP]:1,[FLIP]:2}[w]??0;
  if(shut)return R.redraw();if(grab)return take(grab);R.show()},
 // 움직이는 도중에 카드를 닫아도 한 일은 한 것으로 친다. 돌이나 조각을 막 들었을 때만 도로 놓은 것으로 친다
 cut(n,w){this.did(n,w,true)},
 asleep(){return st.busy},
 over(x,n){if(cloth&&n=='room')x.drawImage(...cloth,720,450,0,0,720,450)},
 draw(x,n){shelf(x,n);if(n=='room')mirror(x);if(n=='room'&&dawn){const y=veil.getContext('2d');y.drawImage(views.find(v=>v.n=='room').noon,0,0);shelf(y,n,true);mirror(y,true);x.globalAlpha=dawn;x.drawImage(veil,0,0);x.globalAlpha=1}
  if(n!='room'||!light)return;   // 열린 문에서 들어온 낮빛이 바닥과 장식장 아래에 닿는다
  x.fillStyle='#e6dcae';for(const[a,g]of[[.10,0],[.13,9]]){for(let y=310;y<450;y++){x.globalAlpha=a*light*(y<408?.4:1.1);const s=y<408?0:(y-408)*.9,w=(y<408?62:62+s)-g;x.fillRect(Math.round(360-w),y,Math.round(w*2),1)}}x.globalAlpha=1},
 async start(r){R=r;EYE.start(r);cloths('day');addEventListener('resize',()=>seated&&seat(seated));const I=await info,F=await r.reel();for(const k of['assay','root','mirror','goa']){F[k]=I[k];for(const l of['moon','lit'])r.pics[k+'_'+l]=k=='mirror'?glass(l):r.load(D+k+'_'+l+'.png')}
  reels=F;info_=I;
  if(this.day){r.pics.mirror_lit=glass('day');sun=r.PLAY[SUN][1];r.PLAY[SUN][1]=SUNDAY}
  // 가루를 넣는 장면은 잇기.py, 물병이 찻잔에 따르는 장면은 play_dragon.py, 조각과 돌은 play_toe.py
  const[J,T,Q]=await Promise.all(['joined','toe','pour'].map(n=>r.json(D+n+'.json'))),pair=n=>Promise.all(['moon','lit'].map(l=>r.load(D+n+'_'+l+'.png'))),t={};toe=T;powdered=J.treated;
  await Promise.all([['cup','toe'],['case','case_toe'],['room','room_toe'],['peek_case','case_peek'],['peek_room','room_peek'],['stone','stone']].map(async([k,n])=>t[k]=await pair(n)));toes=t;bowls=await pair('bowl');
  F.stag=stagReel(F.stag,J);F.cab=cabinet(F.cab);F.pour=Q;const L=F.dragon.seq,dry=L['젖은 발 털기'].slice(-4,-1);F.dragon={...F.dragon,seq:{...L,[REFILL]:[...dry,...L[FILL]]}};$('#note').setAttribute('aria-live','polite');
  for(const l of['moon','lit']){r.pics['cab_'+l]=r.load(D+'note_cab_'+l+'.png');r.pics['stag_'+l]=r.load(D+'joined_stag_'+l+'.png');r.pics['pour_'+l]=r.load(D+'pour_'+l+'.png')}
  // 고아석을 고를 까닭과 다듬은 카드 글. data/ko.js 는 01 사이트의 복사본이라 여기서만 바꾼다
  const g=window.KO.items[GOA];g[2]=g[2].replace('약으로 마셨다.','약으로 마셨다. 베조아르처럼 해독 효과가 있다고 믿었다.').replace('호박,','호박(琥珀),');
  const h=window.KO.items[ASSAY];h[2]=h[2].replace('땀을 흘린다는 말이 있었다.','표면에 물방울이 맺힌다고 믿었다.');const po=window.KO.items.met_196980;po[2]=po[2].replace('호박,','호박(琥珀),');
  r.PLAY[ASSAY]=['assay','사진: Wellcome Collection, CC BY 4.0'];
  r.PLAY[ROOT]=['root','사진: Wellcome Collection, CC BY 4.0'];r.PLAY.oMirror=['mirror',''];
  this.view=()=>r.low;
  hall.classList.remove('on')}};
const out=Object.assign(document.createElement('button'),{textContent:'열린 문으로 나가기',hidden:true});out.id='out';$('#card').append(out);
document.head.append(Object.assign(document.createElement('style'),{textContent:'#card #out{position:static;display:block;margin-top:16px;font-size:22px}#card #out[hidden]{display:none}'}));
// 밤에 커튼 줄을 당기면 한 번 묻는다. 낮에는 묻지 않는다. 닫기, Esc, 바깥을 눌러 카드를 닫는 것은 머무르기와 같다
const ask=Object.assign(document.createElement('div'),{id:'ask',hidden:true,innerHTML:'<button>머무르기</button><button>나가기</button>'});$('#card').append(ask);
document.head.append(Object.assign(document.createElement('style'),{textContent:'#card #ask{display:flex;gap:36px;margin-top:16px}#card #ask[hidden]{display:none}#card #ask button{position:static;font-size:22px}'}));
ask.firstChild.onclick=()=>R.shut();ask.lastChild.onclick=()=>{if(st.busy)return;R.shut();curtain()};
out.onclick=async()=>{if(st.busy)return;st.busy=true;if(home){R.shut();return home(false)}await dim(1,400);R.shut();leave(['문',5,4,3,2,1])};   // 방을 나와 돌아본 열린 문(낮). 6 은 닫힌 문이라 쓰지 않는다
})();

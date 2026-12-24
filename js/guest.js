/* 환영의 잔: 손님은 사슴 잔을 비워야 나갈 수 있다. room.js 가 부르는 자리(place, what, click, target, did, draw, start)만 채운다.
   흐름과 근거는 03_시안/방탈출/index.html, 대역 그림은 대역.py */
(()=>{
const D='img/cup/',STAG='met_193544',GOA='met_454738',ASSAY='wellcome_L0058375',ROOT='wellcome_L0058458',KEY='met_190455',EYES='commons_wellcome_L0035633',NAIL='nail';
const $=s=>document.querySelector(s),wait=ms=>new Promise(r=>setTimeout(r,ms));
// 들어올 때는 낮이다. 술에 쓰러졌다 깨면 밤이 되고, 옳게 마셔 문이 열리면 문에서 든 빛이 번져 낮으로 돌아온다. 낮 그림은 굽기/day.py
const DAY='img/day/',views=[],SUN='met_188849',SUNDAY='펴면 팽팽해지는 실이 그림자를 드리워 시각을 알려 준다.';
// 술 한 잔이 단서를 잇는다. 차는 나를(cured), 가루는 술을(treated) 고친다. horn: 감별 잔에 술이 들어 있을 때 뿔의 색(red 독, pale 괜찮음)
const st={horn:null,rooted:false,tested:false,passed:false,cured:false,treated:false,drained:false,open:false,busy:false,opening:false};let R=null,info=null,info_=null,box_=null,light=0;
const el=(tag,id,more={})=>{const e=Object.assign(document.createElement(tag),{id,...more});document.body.append(e);return e};
document.head.append(Object.assign(document.createElement('style'),{textContent:`
#dark{position:fixed;inset:0;background:#0a0810;pointer-events:none;opacity:0;z-index:5}
#dark.stop{pointer-events:auto}
#gloom:empty{display:none}
#note{white-space:pre-line;scroll-margin-bottom:16px}
#hall{position:fixed;inset:0;z-index:6;display:none;background:#0a0810;width:100%;height:100%}
#hall.on{display:block}#hall img{width:100%;height:100%;object-fit:cover;image-rendering:pixelated;display:block}
#hall p{position:absolute;left:32px;bottom:22px;margin:0;color:#ead9b0;text-shadow:2px 0 #120c14,-2px 0 #120c14,0 2px #120c14,0 -2px #120c14}
#drape{position:fixed;inset:0;width:100%;height:100%;z-index:5;display:none}#drape.on{display:block}`}));
const dark=el('div','dark'),drape=el('canvas','drape'),hall=el('button','hall',{className:'on',innerHTML:'<img alt=""><p></p>'});
async function dim(to,ms){dark.classList.toggle('stop',to>0);const a=+dark.style.opacity||0,n=R?.still?1:8;for(let i=1;i<=n;i++){dark.style.opacity=a+(to-a)*i/n;await wait(ms/n)}}
// 복도: 뒷장부터 거꾸로 보여 주면 나가는 길이 된다
const step=(n,say)=>new Promise(async r=>{const im=hall.querySelector('img');im.src=n=='문'?DAY+'door.png':`img/hall/${n}.png`;await im.decode().catch(()=>{});hall.querySelector('p').textContent=say;hall.setAttribute('aria-label',say);hall.classList.add('on');hall.focus({preventScroll:true});hall.onclick=()=>r()});
const home=new URLSearchParams(location.search).has('in')&&parent!==window&&parent.__door?.back;   // 비밀 문으로 온 손님은 원본 방으로 돌려보낸다
const DYE=home&&parent.__door.tint?parent.__door:{tint:im=>im,shade:c=>c};   // 원본 방에서 고른 벽색. 따로 열면 연두색 그대로
const glass=l=>R.load(D+`mirror_${l}.png`).then(im=>DYE.tint(im,'mirror_'+l));
async function leave(list){st.busy=true;for(const n of list){const p=step(n,n==1?'다시 들어가기':'나가기');await dim(0,240);await p;await dim(1,240)}location.reload()}
// 닫힌 커튼 두 자락이 양쪽에서 들어와 가운데서 만난다. 그림은 굽기/hand_closed.py (위에서부터 낮, 달빛, 촛불)
async function curtain(){st.busy=true;const w=720,h=450,c=w/2,im=await R.pics.closed,y=h*(window.GUEST.day?0:R.lit?2:1);drape.width=w;drape.height=h;const x=drape.getContext('2d');
 drape.style.objectFit=R.fitRoom?'contain':'cover';drape.style.imageRendering='pixelated';drape.classList.add('on');
 for(let k=2;k<=24;k+=R.still?22:1){x.clearRect(0,0,w,h);const e=k*15;x.drawImage(im,0,y,c,h,e-c,0,c,h);x.drawImage(im,c,y,c,h,w-e,0,c,h);await wait(45)}
 await wait(500);await dim(1,400);drape.classList.remove('on');home?home(true):leave([1])}
async function sleep(){st.busy=true;await wait(700);await dim(1,2600);R.shut();R.dark();night();EYE.set(1);R.left.cameo={s:0,f:20};st.cured=st.drained=false;reels.stag=stag.bad;R.left.stag={s:1,f:8};R.go('case');for(let i=0;i<40&&R.view!='case';i++)await wait(100);await wait(900);
 // 깨어나면 어긋난 진열장만 보인다. 달라진 것은 선반의 의안 상자가 열려 있는 것뿐이고, 꺼내 볼지는 손님이 정한다
 await dim(0,1300);st.busy=false}
function night(){window.GUEST.day=false;reels.goa=info_.goa;reels.assay=info_.assay;delete R.left.goa;for(const v of views)v.a=v.dusk;R.pics.mirror_lit=glass('lit');R.PLAY[SUN][1]=sun;R.redraw()}
let sun='',dawn=0,reels=null,stag=null,META=null;
// 사슴 잔의 세 가지 놀이. bad: 약 든 술은 다 비우기 전에, 잔을 기울인 채 쓰러진다(술이 남는다. 순서는 play.json 의 bad). cured: 가루를 넣은 술(넣는 장면은 고아석에서 scrape() 가 넘어와 튼다). dry: 비운 뒤에는 빈 잔
function stags(o,J){const[off,sip,on]=o.states,q=o.seq;return{
 bad:{...o,keep:1,still:{},seq:{...q,[sip]:o.bad}},
 cured:{...o,keep:1,still:{...o.still,'고아석 가루를 긁어 넣기':[[J.stone,1100]]},states:[off,'고아석 가루를 긁어 넣기',sip,on],seq:{...q,'고아석 가루를 긁어 넣기':J.powder}},
 dry:{...o,keep:1,states:[on,off],seq:{[on]:q[on],[off]:[[25,110],[26,70],[27,60],[28,60],[29,60],[30,60],[31,70],[24,0]]}}}}
// 약장에는 약 대신 쪽지가 있다. 병을 뒤지면 뒷줄에서 솟고 다시 만지면 들어간다(그림은 작은것.py, 36~41). 낮과 밤이 같다. 글은 다 솟아 있는 동안만 카드에 보인다
const SLIP=41,SLIPTEXT='유니콘 뿔 (열병에). 조금 남음.\n베조아르 (해독에). 떨어짐. 대체품을 사용할 것.';
const cabinet=o=>({...o,keep:1,first:0,still:{},states:['병 뒤져 보기','쪽지 넣어 두기'],seq:{
 '병 뒤져 보기':[[0,160],...[1,2,3,4,5,6,7].map(f=>[f,80]),[0,320],[22,80],[23,90],[24,80],[0,260],[36,110],[37,80],[38,80],[39,110],[40,80],[SLIP,0]],
 '쪽지 넣어 두기':[[40,70],[39,90],[38,70],[37,70],[36,90],[0,260],[24,70],[22,90],[0,0]]}});
function slip(f){const n=$('#note'),t=f==SLIP?SLIPTEXT:'';if(n.textContent==t)return;n.textContent=t;if(t&&window.__dot.held?.busy)n.scrollIntoView({block:'nearest'})}   // 좁은 화면에서는 글이 카드 아래로 넘치므로 방금 솟았으면 거기까지 내린다
// 고아석에서 돌을 들면 사슴 잔으로 넘어가 가루를 긁어 넣는다. 돌이 넘어간 다음에는 도중에 닫아도 넣은 것이다. 가루는 한 번만 넣는다
const SCRAPE='사슴 잔에 긁어 넣기',TEA={s:3,f:38};let powdered=0;   // TEA 는 차를 마시고 난 고아석
async function scrape(){st.busy=st.treated=true;R.shut();const g=reels.goa;reels.goa={...g,states:g.states.filter(w=>w!=SCRAPE)};R.left.goa={...TEA};reels.stag=stag.cured;R.left.stag={s:1,f:8};R.card(STAG);
 const on=()=>window.__dot.held?.n=='stag';for(let i=0;i<60&&!on()&&$('#card').classList.contains('on');i++)await wait(50);if(on())await wait(R.still?0:350);st.busy=false;if(on())$('#held').click();else R.left.stag={s:2,f:powdered}}
const empty=a=>({...a,states:[''],seq:{'':[[0,0]]}});   // 낮의 감별 잔. 빈 잔을 보기만 한다. 따라 보는 것은 밤에만(night)
function seen(lit=R.lit){if(lit){if(st.horn=='red')st.tested=true;if(st.horn=='pale'&&st.treated)st.passed=true}}
// 한 일은 선반의 작은 모습에도 남는다: 머리를 떼어 둔 사슴 잔, 붉어진 감별 잔. r 머리가 있는 칸, bg 옆의 빈 벽을 베껴 올 거리, to 떼어 둔 머리의 자리, neck 열린 목
const HEAD={case:{r:[581,96,27,32],bg:50,to:[-17,45],neck:[591,128,8]},room:{r:[439,190,14,14],bg:18,to:[-6,15],neck:[443,204,3]}},memo=new Map();
const num=id=>META.objs.findIndex(o=>o?.id==id),OFF=[8,24];
function piece(v,a,l,k,make){const key=v.n+k+l+(a==v.noon);if(!memo.has(key))memo.set(key,make(a.getContext('2d')));return memo.get(key)}
function pull(v,box,id,l,f){return x=>{const[X,Y,w,h]=box,d=x.getImageData(X,Y+l*450,w,h),c=Object.assign(document.createElement('canvas'),{width:w,height:h});for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=(j*w+i)*4;if(v.id0[(Y+j)*720+X+i]!=id)d.data[o+3]=0;else f?.(d.data,o,i,j)}c.getContext('2d').putImageData(d,0,0);return c}}
// 의안 상자는 낮에 닫혀 있고 밤에 열려 있다(그림은 작은것.py). 닫혔을 때 누르는 칸은 닫힌 상자(LID: 왼쪽 위 오른쪽 아래)뿐이다. id0 boxes0 은 상자가 열리고 머리가 제자리인 처음 값
const LID={};
// noon: 날이 밝는 동안 위에 겹칠 낮 그림에도 같은 모습을 그린다
function shelf(x,n,noon){const v=views.find(v=>v.n==n),h=HEAD[n];if(!v||!h)return;const A=noon?v.noon:v.a,bright=noon||R.lit||window.GUEST.day;v.id0??=v.id.slice();v.boxes0??={...v.boxes};const l=R.lit?1:0,s=num(STAG),f=R.left.stag?.f,off=OFF.includes(f)||f>31,shut=window.GUEST.day,[X,Y,w,H]=h.r;
 if(v.off!=off||v.shut!=shut){v.off=off;v.shut=shut;v.id.set(v.id0);const e=num(EYES),q=v.boxes0[e],b=v.boxes0[s];const c=LID[n];v.boxes[e]=shut?[q[0],...c.slice(0,4),0]:q;
  if(shut){for(let i=0;i<v.id.length;i++)if(v.id[i]==e)v.id[i]=0;for(let y=c[1];y<c[3];y++)v.id.fill(e,y*720+c[0],y*720+c[2])}
  v.boxes[s]=off?[b[0],b[1]+h.to[0],b[2]+H-6,b[3],b[4],b[5]]:b;
  if(off){for(let j=0;j<H;j++)for(let i=0;i<w;i++)if(v.id0[(Y+j)*720+X+i]==s)v.id[(Y+j)*720+X+i]=0;for(let j=0;j<H;j++)for(let i=0;i<w;i++)if(v.id0[(Y+j)*720+X+i]==s)v.id[(Y+j+h.to[1])*720+X+i+h.to[0]]=s}}
 if(off){x.drawImage(A,X+h.bg,Y+l*450,w,H,X,Y,w,H);x.drawImage(piece(v,A,l,'head',pull(v,h.r,s,l)),X+h.to[0],Y+h.to[1]);x.fillStyle=f==24?'#17100f':bright?'#8a1626':'#4a1a28';x.fillRect(h.neck[0],h.neck[1],h.neck[2],1)}
 if(st.horn=='red'&&R.lit&&!noon){const a=num(ASSAY),b=v.boxes[a];if(b)x.drawImage(piece(v,A,l,'horn',pull(v,[b[1],b[2],b[3]-b[1],b[4]-b[2]],a,l,(d,o,i,j)=>{if(d[o]-d[o+2]<22||j<(b[4]-b[2])*.36)return;const t=n=='case'&&(i*5+j*3)%17==0?1.7:1;d[o]=Math.min(255,d[o]*.92*t);d[o+1]*=.52*t;d[o+2]*=.8*t})),b[1],b[2])}}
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
function morning(){window.GUEST.day=true;st.horn=null;reels.assay=empty(reels.assay);delete R.left.assay;EYE.set(0);for(const v of views)v.a=v.noon;R.pics.mirror_lit=glass('day');R.PLAY[SUN][1]=SUNDAY;R.dark();dawn=0;R.redraw()}
async function opened(){if(st.opening)return;st.opening=st.busy=true;await wait(900);st.open=true;R.shut();reels.stag=stag.dry;R.left.stag={s:0,f:24};R.go('room');await wait(700);for(let i=1;i<=6;i++){light=i/6;R.redraw();await wait(R.still?0:130)}
 if(!window.GUEST.day){await wait(R.still?0:500);for(let i=1;i<=10;i++){dawn=i/10;R.redraw();await wait(R.still?0:170)}morning()}st.busy=false}
// 깬 뒤에 여는 의안 상자는 눈이 보는 유물을 가리지 않게 비켜선다. 넓은 화면은 상자를 가운데, 카드를 오른쪽 아래(사슴 잔 밑)에 둔다.
// 휴대폰은 그 유물이 보이도록 방을 옆으로 밀고, 위 칸 유물이면 상자와 카드를 아래로, 아래 칸 유물이면 위로 보낸다. 숫자 64 40 232 316 은 room.js 의 BX BY 와 상자 크기
let seated=null;
const gloom=Object.assign(document.createElement('p'),{id:'gloom'});gloom.setAttribute('aria-live','polite');$('#card h2').after(gloom);
function seat(id){seated=id;const h=$('#held'),c=$('#card'),iw=innerWidth,ih=innerHeight,z=R.scale,X=x=>iw/2+(x-360)*z,Y=y=>ih/2+(y-225)*z;let k=h.offsetWidth/360;
 h.style.clipPath='inset(10% 17% 4.5% 17%)';   // 상자 둘레의 빈 곳은 뒤의 유물이 눌리게
 if(iw>960){const l=X(288)+4,r=l+232*k+8;h.style.left=l-64*k+'px';Object.assign(c.style,{top:'auto',bottom:'26px',right:'20px',transform:'none',width:Math.min(430,iw-20-r)+'px',maxHeight:ih-26-Y(176)-12+'px'});return}
 const b=BOX[id],w=iw/z;if(w<719)R.pan=((b[0]+b[2])/2-w/2)/(720-w)-.5;
 const low=b[1]>225,a=low?8:Y(b[3])+10,e=low?Y(b[1])-10:ih-12,n=Math.min(k,(e-a-138)/316);
 Object.assign(h.style,{width:360*n+'px',height:375*n+'px',left:(iw-360*n)/2+'px',top:a-40*n+'px',bottom:'auto'});
 const t=a+316*n+8;Object.assign(c.style,{top:t+'px',bottom:'auto',transform:'none',maxHeight:e-t+'px'})}
new MutationObserver(()=>{const o=window.__dot?.held?.o,h=$('#held'),mute=o?.states[0]==='';h.style.cursor=mute?'default':'';h.tabIndex=mute?-1:0;mute?h.setAttribute('role','img'):h.removeAttribute('role');   // 만져도 아무 일 없는 유물은 누르는 것처럼 보이지 않게
 if(!document.body.classList.contains('held'))gloom.textContent='';if(seated&&!document.body.classList.contains('held')){seated=null;$('#card').style.cssText='';$('#held').style.clipPath=''}}).observe(document.body,{attributes:true,attributeFilter:['class']});
const BOX={[ASSAY]:[152,140,174,174],[GOA]:[256,373,287,413],[STAG]:[581,97,635,174],[ROOT]:[544,110,568,174]};
window.GUEST={
 day:true,
 see:low=>EYE.see(low),unslip:(x,y)=>EYE.unslip(x,y),
 async place(v,m){META=m.meta;
  info??=m.json(D+'cup.json');const I=await info;
  // 낮 그림은 위아래(촛불 꺼짐, 켜짐)가 같다. 서랍 속은 촛불 켠 그림이 제 색이라 그것을 쓴다
  const dc=m.sheet(m.W,m.H*2),dx=dc.getContext('2d'),turn=()=>{v.dusk=v.a;v.noon=dc;if(this.day)v.a=dc;views.push(v);return v};
  if(v.n=='bones'){for(const y of[0,m.H])dx.drawImage(v.a,0,m.H,m.W,m.H,0,y,m.W,m.H);return turn()}
  const di=await m.load(DAY+{room:'room',case:'case'}[v.n]+'.png').then(im=>DYE.tint(im,v.n+'_day'));v.a=await DYE.tint(v.a,v.n);for(const y of[0,m.H])dx.drawImage(di,0,y);
  const c=m.sheet(m.W,m.H*2),x=c.getContext('2d');x.drawImage(v.a,0,0);v.boxes={...v.boxes};
  const nth=(id,kind)=>{let n=m.meta.objs.findIndex(o=>o?.id==id);if(n<0){n=m.meta.objs.length;while(n in m.meta.objs)n++;m.meta.objs[n]={id,kind}}return n};
  for(const[vn,id,px,py,w,h]of I.put){if(vn!=v.n)continue;const n=nth(id,'item'),im=await Promise.all(['moon','lit'].map(l=>m.load(D+`${vn}_${id}_${l}.png`)));
   im.forEach((a,l)=>{x.drawImage(a,px,py+l*m.H);dx.drawImage(im[1],px,py+l*m.H)});const t=m.sheet(w,h),tx=t.getContext('2d');tx.drawImage(im[0],0,0);const d=tx.getImageData(0,0,w,h).data;
   for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3])v.id[(py+j)*m.W+px+i]=n;v.boxes[n]=[0,px,py,px+w,py+h,0]}
  const B=(await(box_??=m.json(D+'box.json')))[v.n],[bx,by]=B.r,[no,mo,li]=await Promise.all(['noon','moon','lit'].map(l=>m.load(D+`box_${v.n}_${l}.png`)));LID[v.n]=B.box;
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
 click(o){if(st.busy)return true;ask.hidden=true;if(o?.kind=='candle'&&!R.lit)seen(true);if(o?.id==NAIL||this.day&&o?.kind=='candle')return true;if(o?.id=='oBell'){if(this.day)curtain();else{out.hidden=true;R.card('oBell');$('#card dl').textContent='';ask.hidden=false}return true}
  if(o?.id=='oMirror'){const f=st.open?2:0;R.left.mirror={s:0,f};info.then(I=>{I.mirror.seq={'거울 속 들여다보기':[[f+1,0]],'물러나 보기':[[f,0]]}});R.card('oMirror');$('#story').textContent=st.open?'등 뒤의 문이 비친다. 문이 열려 있고, 복도에는 낮빛이 들었다.':'등 뒤의 문이 비친다. 닫혀 있다.';out.hidden=!st.open;return true}
  out.hidden=true;if(o?.id=='oHow'){R.card('oHow');$('#card dl').textContent='';return true}},
 // 가루를 넣은 술은 뿔에 땀이 맺히지 않고, 술이 차오른 데서 멈춘다
 frame(n,f){if(n=='cab')slip(f);return n=='assay'&&(st.horn=='pale'||!st.horn&&st.treated)?Math.min(f,4):f},
 // 첫 힌트는 안내 쪽지다. 눈은 한 번 잠들었다 깬 뒤에야 다음에 만질 유물을 본다. 그 전과 문이 열린 뒤에는 커서만 따라본다
 target(){seen();const t=!st.slept||st.drained?null:st.treated?st.passed?STAG:ASSAY:st.cured||st.tested?GOA:st.rooted?ASSAY:ROOT;if(t)seat(t);return t},
 did(n,w){
  if(n=='assay'&&w){const pour=w.startsWith('사슴');seen();st.horn=!pour?null:st.treated?'pale':'red';seen();gloom.textContent=pour&&!R.lit?'아직 밤이다. 어두워서 뿔의 색이 보이지 않는다.':''}
  if(n=='goa'&&w=='차 마시기'){st.cured=true;EYE.cure()}
  if(n=='goa'&&w==SCRAPE)scrape();
  if(n=='root'&&w.startsWith('잘린')&&st.slept)st.rooted=true;   // 깬 뒤에 잘린 자리를 들여다보면 의안은 감별 잔으로 넘어간다
  if(n=='stag'){if(w=='머리 떼기'&&!st.slept)R.left.cameo??={s:1,f:16};
   if(w=='단숨에 비우기'){if(st.treated||st.open){st.drained=true;R.left.cameo={s:2,f:27};opened()}else{st.slept=true;sleep()}}}},
 // 움직이는 도중에 카드를 닫아도 한 일은 한 것으로 친다. 돌을 막 들었을 때만 도로 놓은 것으로 친다
 cut(n,w){if(w==SCRAPE)R.left.goa={...TEA};else if(['stag','goa','assay','root'].includes(n))this.did(n,w)},
 asleep(){return st.busy},
 draw(x,n){shelf(x,n);if(n=='room')mirror(x);if(n=='room'&&dawn){const y=veil.getContext('2d');y.drawImage(views.find(v=>v.n=='room').noon,0,0);shelf(y,n,true);mirror(y,true);x.globalAlpha=dawn;x.drawImage(veil,0,0);x.globalAlpha=1}
  if(n!='room'||!light)return;   // 열린 문에서 들어온 낮빛이 바닥과 장식장 아래에 닿는다
  x.fillStyle='#e6dcae';for(const[a,g]of[[.10,0],[.13,9]]){for(let y=310;y<450;y++){x.globalAlpha=a*light*(y<408?.4:1.1);const s=y<408?0:(y-408)*.9,w=(y<408?62:62+s)-g;x.fillRect(Math.round(360-w),y,Math.round(w*2),1)}}x.globalAlpha=1},
 async start(r){R=r;EYE.start(r);r.pics.closed=r.load(D+'curtain.png');addEventListener('resize',()=>seated&&seat(seated));const I=await info,F=await r.reel(),tea=F.goa;for(const k of['assay','root','mirror','goa']){F[k]=I[k];for(const l of['moon','lit'])r.pics[k+'_'+l]=k=='mirror'?glass(l):r.load(D+k+'_'+l+'.png')}
  // 낮에는 차를 마실 수 없다(긁어 타 보기만). 마시게 두면 밤을 거치지 않고 나갈 수 있다. 밤이 되면 night() 가 마시는 장면을 넣는다
  reels=F;info_=I;if(this.day)F.goa={...tea,keep:1};
  if(this.day){r.pics.mirror_lit=glass('day');sun=r.PLAY[SUN][1];r.PLAY[SUN][1]=SUNDAY}
  // 유물은 두고 간 모습 그대로 있다(keep). 가루를 타는 장면은 잇기.py
  const J=await r.json(D+'joined.json');stag=stags(F.stag,J);powdered=J.treated;F.stag=stag.bad;I.goa.keep=I.assay.keep=1;F.assay=empty(I.assay);F.cab=cabinet(F.cab);for(const l of['moon','lit'])r.pics['cab_'+l]=r.load(D+'note_cab_'+l+'.png');$('#note').setAttribute('aria-live','polite');for(const l of['moon','lit'])r.pics['stag_'+l]=r.load(D+'joined_stag_'+l+'.png');
  // 고아석을 고를 까닭과 다듬은 카드 글. data/ko.js 는 01 사이트의 복사본이라 여기서만 바꾼다
  const g=window.KO.items[GOA];g[2]=g[2].replace('약으로 마셨다.','약으로 마셨다. 베조아르처럼 해독 효과가 있다고 믿었다.').replace('호박,','호박(琥珀),');
  const h=window.KO.items[ASSAY];h[2]=h[2].replace('땀을 흘린다는 말이 있었다.','표면에 물방울이 맺힌다고 믿었다.');const po=window.KO.items.met_196980;po[2]=po[2].replace('호박,','호박(琥珀),');
  r.PLAY[ASSAY]=['assay','사진: Wellcome Collection, CC BY 4.0'];
  r.PLAY[ROOT]=['root','사진: Wellcome Collection, CC BY 4.0'];r.PLAY.oMirror=['mirror',''];
  this.view=()=>r.low;
  if(new URLSearchParams(location.search).has('in')){hall.classList.remove('on');return}   // 비밀 문으로 이미 걸어 들어온 손님(비밀문.js)
  const p=step('문','들어가기');await p;dark.style.opacity=1;hall.classList.remove('on');light=1;r.redraw();await dim(0,500);
  for(let i=5;i>=0;i--){light=i/6;if(!i)light=0;r.redraw();await wait(r.still?0:110)}}};
const out=Object.assign(document.createElement('button'),{textContent:'열린 문으로 나가기',hidden:true});out.id='out';$('#card').append(out);
document.head.append(Object.assign(document.createElement('style'),{textContent:'#card #out{position:static;display:block;margin-top:16px;font-size:22px}#card #out[hidden]{display:none}'}));
// 밤에 커튼 줄을 당기면 한 번 묻는다. 낮에는 묻지 않는다. 닫기, Esc, 바깥을 눌러 카드를 닫는 것은 머무르기와 같다
const ask=Object.assign(document.createElement('div'),{id:'ask',hidden:true,innerHTML:'<button>머무르기</button><button>나가기</button>'});$('#card').append(ask);
document.head.append(Object.assign(document.createElement('style'),{textContent:'#card #ask{display:flex;gap:36px;margin-top:16px}#card #ask[hidden]{display:none}#card #ask button{position:static;font-size:22px}'}));
ask.firstChild.onclick=()=>R.shut();ask.lastChild.onclick=()=>{if(st.busy)return;R.shut();curtain()};
out.onclick=async()=>{if(st.busy)return;st.busy=true;if(home){R.shut();return home(false)}await dim(1,400);R.shut();leave(['문',5,4,3,2,1])};   // 방을 나와 돌아본 열린 문(낮). 6 은 닫힌 문이라 쓰지 않는다
})();

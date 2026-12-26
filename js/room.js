/* 도트 방. 미리 그린 도트 그림(bake3)을 그대로 보여 준다. 저절로 움직이는 것은 켜 둔 촛불의 불꽃과, 시계에서 꺼낸 지구(js/orb.js)뿐.
   PLAY 의 유물은 가까이 들고 누를 때만 움직인다(장면은 bake3/play, 굽기/play.py 가 만든다). 의안 상자의 눈만 커서를 따라 움직인다 */
(async()=>{
const $=s=>document.querySelector(s),cv=$('#c'),out=cv.getContext('2d',{alpha:false}),Q=new URLSearchParams(location.search);
const GU=window.GUEST;   // 환영의 잔(js/guest.js). 따로 연 페이지에서만 있다
const calm=Q.has('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const desktop=matchMedia('(min-width:900px) and (min-height:560px) and (hover:hover) and (pointer:fine)');
const load=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=u}),json=async u=>(await fetch(u)).json();
const [meta,names,data]=await Promise.all([json('img/meta.json'),json('data/names.json'),json('data/items.json')]);
const W=meta.W,H=meta.H,items={};for(const x of data.items)items[x.id]=x;
const bright=()=>lit||!!GU?.day;   // 낮(환영의 잔)에는 유물을 제 색 그림으로 보여 준다
const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const V={};
// 다 만든 화면이 아니라 만드는 약속을 담아 둔다. 읽히는 중에 다시 불러도 한 벌만 생긴다
function view(n){if(!V[n]){V[n]=build(n);V[n].catch(()=>delete V[n])}return V[n]}
async function build(n){const a=await load(`img/${n}.png`),c=sheet(W,H),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(a,0,-2*H);
 const d=x.getImageData(0,0,W,H).data,id=new Uint8Array(W*H);for(let i=0;i<id.length;i++)id[i]=d[i*4];const v={n,a,id,...meta.views[n]};return await GU?.place(v,{W,H,meta,items,names,sheet,load,json})??v}
// 흰올빼미 박제(굽기/play_snowy_fly.py). 큰 그림을 꺼내지 않고 방 안에서 움직인다. 낮에는 졸고(doze), 밤에는 날아간다(fly). 밤에 한 번 누르면 화면 위로 날아간 뒤 창빛에 그림자가 지나가고, 남은 통나무를 누르면 그림자가 거꾸로 지나간 뒤 돌아와 앉는다
const OWL='nml_liv-2013-14',owl={away:false,to:false,busy:false,now:null,run:null,Q:null,set:null},owlTmp=sheet(W,H),ot=owlTmp.getContext('2d'),isOwl=n=>meta.objs[n]?.id==OWL&&cur.n=='room';
const wings=()=>owl.set??=Promise.all([json('img/fly/fly.json'),load('img/fly/bird.png'),...['perch','shade'].map(n=>load(`img/fly/${n}.png`).then(im=>GU?.tint(im,n)??im))]).then(([Q,...I])=>{owl.I=I;owl.Q=Q;dirty=true},e=>{owl.set=null;throw e});
async function fly(){if(owl.busy)return;const me=owl.run={},wait=ms=>new Promise(r=>setTimeout(r,ms));owl.busy=true;owl.to=!owl.away;hov=0;dirty=true;
 const show=async(f,ms)=>{if(owl.run==me){owl.now=f;dirty=true;await wait(ms)}},play=async l=>{for(const f of l)await show(f,f.at(-1))};
 try{await wings()}catch{owl.away=owl.busy=false;owl.run=null;return}
 const Q=owl.Q;if(!calm){if(owl.to){await play(Q.go);await show(null,650);await play(Q.pas)}else{await play(Q.rev);await show(null,450);await play(Q.back)}}
 if(owl.run==me)land()}
// 화면이 바뀌면 나는 도중이라도 다 날아간(또는 다 돌아온) 상태로 둔다
function land(){settle();if(!owl.busy)return;owl.run=owl.now=null;owl.busy=false;owl.away=owl.to;dirty=true}
// 낮에 조는 올빼미(굽기/play_snowy_doze.py). 누르면 꾸벅꾸벅 졸다 잠들고, 잠든 것을 누르면 깬다. 장면 0 은 방 그림 그대로다
const nap={on:false,busy:false,f:0,run:null,Q:null,im:null,set:null},pillow=()=>nap.set??=Promise.all([json('img/fly/doze.json'),load('img/fly/doze.png').then(im=>GU.tint(im,'doze'))]).then(([Q,im])=>{nap.im=im;nap.Q=Q},e=>{nap.set=null;throw e});
async function doze(){if(nap.busy)return;const me=nap.run={};nap.busy=true;nap.on=!nap.on;hov=0;dirty=true;
 try{await pillow()}catch{return settle()}
 const l=nap.on?nap.Q.go:nap.Q.wake;for(const[f,ms]of calm?l.slice(-1):l){if(nap.run!=me)return;nap.f=f;dirty=true;if(ms)await new Promise(r=>setTimeout(r,ms))}
 if(nap.run==me)settle()}
function settle(){if(!nap.busy)return;nap.run=null;nap.busy=false;nap.on&&=!!nap.Q;nap.f=nap.on?nap.Q.go.at(-1)[0]:0;dirty=true}
const restAt=(x,y)=>{const[a,b,w,h]=nap.Q.box;return x<a||y<b||x>=a+w||y>=b+h?null:nap.Q.rest[y-b][x-a]=='#'};   // 잠든 동안 테두리가 생기는 칸
function bird(c,i,X,Y,flip,l){const{C,N}=owl.Q,h=owl.I[0].height/2;c.save();c.translate(X,Y);if(flip)c.scale(-1,1);c.drawImage(owl.I[0],i%N*C,Math.floor(i/N)*C+l*h,C,C,-C/2,-C/2,C,C);c.restore()}
// 통나무만 남은 자리를 덮고, 올빼미 모양 안에서 창빛이 든 벽만 그늘진 벽으로 바꾼 다음, 올빼미를 놓는다
function perch(c){if(nap.f){const[x,y,w,h]=nap.Q.box;c.drawImage(nap.im,nap.f*w,0,w,h,x,y,w,h)}if(!owl.Q||!owl.busy&&!owl.away)return;const l=lit?1:0,[x,y,w,h]=owl.Q.box,q=owl.now;c.drawImage(owl.I[1],0,l*h,w,h,x,y,w,h);if(!q)return;
 const s=q.length==8,[f,X,Y]=q,[i,a,b,flip]=s?q.slice(3):[f,...q.slice(3)];
 ot.globalCompositeOperation='source-over';ot.clearRect(0,0,W,H);bird(ot,i,a,b,flip,l);ot.globalCompositeOperation='source-in';ot.drawImage(owl.I[2],0,l*H,W,H,0,0,W,H);c.drawImage(owlTmp,0,0);if(f!=null)bird(c,f,X,Y,flip,l)}
const logAt=(x,y)=>owl.Q?.log[y-owl.Q.y-owl.Q.top]?.[x-owl.Q.x]=='#';   // 날아간 동안 테두리가 생기는 칸
let cur=await view('room'),next=null,fade=1,hov=0,lit=Q.has('lit'),pan=0,box={},drag=null,dirty=true;view('case');
const low=sheet(W,H),lx=low.getContext('2d'),big=sheet(1,1),bx=big.getContext('2d');
function size(){const r=devicePixelRatio||1;cv.width=Math.round(innerWidth*r);cv.height=Math.round(innerHeight*r);
 const k=(desktop.matches?Math.min:Math.max)(cv.width/W,cv.height/H);box={k,w:cv.width/k,h:cv.height/k,r};big.width=W*Math.ceil(k);big.height=H*Math.ceil(k);dirty=true}
addEventListener('resize',()=>{size();fit()});size();
const off=()=>[(W-box.w)*(.5+(box.w<W?pan:0)),(H-box.h)/2];                    // 좁은 화면에서는 옆으로 끌어서 본다
function pick(e){const[ox,oy]=off(),y=Math.floor(oy+e.clientY*box.r/box.k),x0=Math.floor(ox+e.clientX*box.r/box.k),x=GU?.unslip?.(x0,y)??x0;let id=x<0||y<0||x>=W||y>=H?0:cur.id[y*W+x];
 if(!id)for(const n in cur.boxes){const b=cur.boxes[n];if(meta.objs[n].kind=='candle'&&x>=b[1]-3&&x<b[3]+3&&y>=b[2]-8&&y<b[4]+3)id=+n}   // 촛대는 가늘어서 둘레까지 누를 수 있게
 if(isOwl(id)&&(nap.busy||owl.busy||owl.away&&!(y>=owl.Q?.y+30)))id=0;   // 졸거나 나는 동안은 눌리지 않고, 날아간 뒤에는 통나무만 눌린다
 return{x,y,id}}
const inCase=h=>cur.n=='room'&&h.x>230&&h.x<490&&h.y>160&&h.y<308&&(!h.id||meta.objs[h.id]?.kind=='item');
const nm=id=>(window.KO?.items?.[id]?.[0]||items[id]?.title||'').replace(/ \(.*\)$/,'');
const what=h=>{const o=meta.objs[h.id],g=GU?.what(o);if(g)return g;if(o?.kind=='candle')return lit?'촛불 끄기':'촛불 켜기';if(inCase(h))return'진열장으로 다가가기';if(o?.kind=='item')return nm(o.id);return o?names[o.id]?.[0]||'':''};
const tip=$('#tip');
function move(e){
 if(held){tip.classList.remove('on');cv.classList.remove('on');return}
 if(drag){const s=W-box.w;if(s>4){pan=Math.max(-.5,Math.min(.5,drag.p-(e.clientX-drag.x)*box.r/box.k/s));dirty=true}if(Math.abs(e.clientX-drag.x)>6)drag.moved=1}
 const h=pick(e),s=what(h),n=s&&!inCase(h)?h.id:0;if(isOwl(n))(GU?.day?pillow:wings)().catch(()=>{});if(n!=hov){hov=n;dirty=true}cv.classList.toggle('on',!!s);tip.textContent=s;tip.classList.toggle('on',!!s&&e.pointerType=='mouse');
 tip.style.left=Math.min(e.clientX+18,innerWidth-tip.offsetWidth-10)+'px';tip.style.top=Math.max(e.clientY-40,6)+'px'}
cv.addEventListener('pointermove',move);cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,p:pan};move(e)});
addEventListener('pointerup',e=>{const d=drag;drag=null;if(!d||d.moved||e.target!=cv||next||fade<1)return;if(held)return held.eyes&&spot(e)||shut();const h=pick(e),o=meta.objs[h.id];
 if($('#card').classList.contains('on')){shut();if(o?.kind!='item'||cur.n=='room'&&!((owl.away||nap.on)&&isOwl(h.id)))return}
 if(GU?.click(o))return;if(o?.kind=='candle'){lit=!lit;dirty=true;move(e)}else if(inCase(h))go('case');else if(isOwl(h.id)){if(!owl.away&&!nap.on)card(o.id);GU?.day?doze():fly()}else if(o?.kind=='item')card(o.id)});
function go(n){land();next=n;hov=0;dirty=true;tip.classList.remove('on');shut()}
function shut(){$('#card').classList.remove('on');putBack()}
const link=(t,u)=>{const a=document.createElement('a');a.textContent=t;a.href=u;a.target='_blank';a.rel='noopener';return a};   // CC BY 유물은 출처와 라이선스로 이어 주고 고쳤다고 밝힌다
function card(id){const i=items[id],k=window.KO?.items?.[id];if(!i)return;$('#card h2').textContent=k?.[0]||i.title;$('#story').textContent=k?.[2]||i.story||'';
 const d=$('#card dl');d.textContent='';for(const[a,b]of[['연대',i.date],['재질',i.medium],['크기',i.cm+' cm'],['소장처',i.museum_short],['이용',i.licence]])if(b&&!/^(not applicable|unknown)/i.test(b)){const t=document.createElement('dt'),v=document.createElement('dd');t.textContent=a;v.textContent=b;if(/^CC BY/.test(i.licence)){if(a=='소장처')v.replaceChildren(link(b,i.object_page_url));if(a=='이용')v.replaceChildren(link(b,'https://creativecommons.org/licenses/by/4.0/'),', 도트로 다시 그림')}d.append(t,v)}
 $('#card').classList.add('on');$('#card').scrollTop=0;tip.classList.remove('on');hold(id)}
$('#x').onclick=shut;$('#back').onclick=()=>go('room');addEventListener('keydown',e=>{if(e.key=='Escape')$('#card').classList.contains('on')?shut():cur.n!='room'&&$('#back').click()});
// 가까이 들고 만져 보는 유물. 카드를 닫으면 제자리로 돌아간다
const PLAY={met_188900:['dragon',''],met_207268:['cameo','입을 벌리고 노려보는 얼굴이 원래 새겨진 표정이다.'],commons_wellcome_L0035633:['eyes','런던의 W. 핼퍼드가 만든 유리 눈이다. 흰 유리에 붉은 핏줄까지 넣었고, 눈동자 색도 여러 가지다.'],met_194166:['watch','바늘은 하나뿐이고 지금 시각을 가리킨다.'],si_nmnheducation_11038228:['butterfly','날개를 접으면 뒷면이 마른 잎처럼 보인다.'],met_193544:['stag',''],
 nml_d545:['fox','소장처 사진에는 이빨이 보이도록 뒤집힌 두개골 옆에 아래턱이 따로 놓여 있다. 살아 있을 때는 이렇게 맞물려 있었다.'],
 si_nmnheducation_10845051:['monkey',''],
 si_nmnheducation_10026786:['bat','따로 놓인 V자 뼈가 아래턱이다. 뒤집어 머리뼈 밑에 넣으면 제자리에 맞는다.'],
 si_lamprey:['lamprey','온몸을 물결처럼 굽혀 헤엄친다.'],
 met_454738:['goa',''],
 wellcome_L0058319:['uni',''],
 met_823123:['cab',''],
 met_679525:['urania',''],
 met_207039:['cox',''],
 met_193606:['globe',''],
 met_825954:['ibex',''],
 met_464299:['bead',''],
 met_196980:['pomander',''],
 met_207549:['microscope',''],
 met_843878:['orpheus',''],
 met_188849:['sundial','펴면 팽팽해지는 실이 그림자를 드리워 시각을 알려 준다. 달밤에는 쓸모가 없지만, 촛불을 켜면 그림자가 생긴다.'],
 met_923639:['astrolabe','맨 앞의 별자리판이 한 바퀴 돌면 하루가 지난다. 그 밑에는 위도에 맞춰 갈아 끼우는 판이 겹쳐 있다.'],
 naturalis_dodo:['dodo','살아 있는 도도가 어떻게 움직였는지는 아무도 모른다.'],
 'fmnh_larus-marinus':['gull','날개는 위팔뼈, 가는 노뼈와 굵은 자뼈, 손바닥뼈, 구멍 뚫린 손가락뼈로 이어진다. 손목에 달린 뾰족한 것은 엄지뼈다.'],
 'nml_1980-244':['armadillo',''],
 met_785846:['orrery','렌즈가 없어도, 날씨가 흐려도 방 안에서 하늘의 움직임을 볼 수 있는 기계다. 오를레앙 공작의 시계공이 1790년에 만들었다. 공작은 사촌 루이 16세의 처형에 찬성했고, 1793년에 자신도 단두대에서 처형되었다.'],
 'nml_1979-95':['echidna','긴 주둥이로 흙을 뒤져 개미를 찾는다.'],
 'fmnh_aegolius-funereus':['owl','올빼미는 눈을 굴리지 못하는 대신 고개를 뒤로 돌린다.']};
const hv=$('#held'),hc=hv.querySelector('canvas'),hx=hc.getContext('2d'),pics={};let held=null,left={},film=null,want=0;
const pic=n=>pics[n]??=load(`img/play/${n}.png`).catch(e=>{delete pics[n];throw e}),reel=()=>film??=json('img/play/play.json').catch(e=>{film=null;throw e});   // 못 받은 것은 담아 두지 않고 다음에 누를 때 다시 받는다
const OB=ORB({load,calm,bright,held:()=>held,view:()=>cur.n,scale:()=>box.k/box.r,redraw(){dirty=true},show:()=>paint(),shelf:()=>spotAt(meta.objs.findIndex(o=>o?.id=='met_785846'))});   // 태양계 모형 시계의 지구(js/orb.js)
function paint(){show();if(held?.o.orb){const q=hc.width/held.F.w;hx.setTransform(q,0,0,q,0,0);OB.patch(hx,held,bright()?1:0)}}
function fit(){if(!held)return;const F=held.F,narrow=innerWidth<=960,w=narrow?innerWidth:innerWidth-510,h=narrow?innerHeight*.44*F.h/(held.o.low||300):innerHeight,k=Math.min(box.k/box.r,w/F.w,h/F.h),q=Math.ceil(k*box.r);
 hc.width=F.w*q;hc.height=F.h*q;hv.style.width=F.w*k+'px';hv.style.height=F.h*k+'px';hv.style.left=(w-F.w*k)/2+'px';hv.style.top=narrow?'0':'auto';hv.style.bottom=narrow?'auto':'0';paint()}
async function hold(id){const p=PLAY[id],me=++want;$('#note').textContent=p?.[1]||'';if(!p)return;if(p[0]=='eyes')return holdEyes(id,me);
 const[F,a,b,c,d]=await Promise.all([reel(),...['moon','lit'].flatMap(l=>[pic(p[0]+'_'+l),pic('shelf_'+l)])]);if(me!=want)return;
 const B=F[p[0]].ball&&await Promise.all(['moon','lit'].map(l=>pic(p[0]+'_ball_'+l)));if(me!=want)return;
 const K=F[p[0]].sky&&await Promise.all(['moon','lit'].map(l=>Promise.all(['ball','hand','sun'].map(q=>pic(p[0]+'_'+q+'_'+l)))));if(me!=want)return;
 if(F[p[0]].orb)await OB.ready(F[p[0]].orb);if(me!=want)return;
 held={B,K,day:0,year:0,n:p[0],oid:meta.objs.findIndex(o=>o?.id==id),F,o:F[p[0]],f:GU?.rest?.(p[0])??left[p[0]]?.f??F[p[0]].first,s:left[p[0]]?.s??0,dx:0,flip:0,busy:false,a:[a,c],shelf:[b,d]};hov=0;document.body.classList.add('held');fit();word();dirty=true}
function putBack(){want++;if(!held)return;const o=held.o;if(o.keep)left[held.n]={s:held.s,f:held.busy?held.q.at(-1)[0]:held.f};   // 카메오는 마지막 표정이 남는다
 const n_=held.n,w=held.busy&&held.w;held=null;GU?.tools?.();document.body.classList.remove('held');dirty=true;if(w&&o.orb)OB.cut(o,w);if(w)GU?.cut?.(n_,w)}   // cut: 움직이는 도중에 카드를 닫았다
const todo=()=>GU?.next?.(held.n)??held.o.states[held.s];   // 다음에 누르면 할 일. 놀이판에서는 손님이 한 일에 따라 guest.js 가 정한다
function word(){GU?.tools?.();const w=todo();if(!held.busy)hv.setAttribute('aria-label',$('#card h2').textContent+(w?', '+w:''))}   // 누르면 무엇이 되는지는 화면에 적지 않고 화면 낭독기에만 알린다
function show(){if(held.eyes)return showEyes();const{F,o,n,a,shelf}=held,S=o.sky&&heaven(o.sky),f=S?.f??GU?.frame?.(held.n,held.f)??held.f,L=bright()?1:0,q=hc.width/F.w;hx.setTransform(1,0,0,1,0,0);hx.clearRect(0,0,hc.width,hc.height);hx.setTransform(q,0,0,q,0,0);hx.imageSmoothingEnabled=false;
 if(o.shelf)hx.drawImage(shelf[L],0,0);if(o.ball)ball(o.ball,held.B[L],held.dx);S?.under(held.K[L]);GU?.under?.(hx,n,held.f,L);if(held.flip)hx.transform(-1,0,0,1,F.w,0);hx.drawImage(a[L],f%o.cols*F.w,Math.floor(f/o.cols)*F.h,F.w,F.h,o.ball?0:held.flip?-held.dx:held.dx,0,F.w,F.h);GU?.top?.(hx,n,held.f,L);if(o.hand&&f in o.hand)hand(o.dial,o.hand[f],bright()?['#2a1a12','#eccb72','#b07f30']:['#211a1c','#c3b184','#8a7550']);S?.over(held.K[L]);if(o.clock)hands(o.clock,held.dx,bright()?['#3a2a26','#8a4a18']:['#2e2a34','#685450'])}
// 우라니아의 천구. 10분에 한 칸(72칸에 한 바퀴)이고 지금 시각이 지시봉 끝에 온다. 장면의 셋째 수(d)는 거기서 더 돌아간 칸
function ball(b,im,d){const t=new Date,p=(t.getHours()%12*6+Math.floor(t.getMinutes()/10)+d)%b.n;hx.drawImage(im,p%b.cols*b.w,Math.floor(p/b.cols)*b.w,b.w,b.w,b.x,b.y,b.w,b.w)}
// 천구의의 하늘(굽기/play_globe.py). 별과 해와 시각판의 바늘이 지금 날짜와 시각에 놓인다. held.day 는 하루, held.year 는 한 해에서 지나간 몫(0~1)
const RAD=Math.PI/180,mod=(a,n)=>(a%n+n)%n;
function heaven(K){const t=new Date,n=t/864e5-10957.5,g=(357.528+.9856003*n)*RAD,sun=280.46+.9856474*n+1.915*Math.sin(g)+.02*Math.sin(2*g),h=t.getHours()+t.getMinutes()/60,   // sun 해의 황경(도)
 eq=l=>[Math.atan2(Math.sin(l*RAD)*Math.cos(23.44*RAD),Math.cos(l*RAD))/RAD,Math.asin(Math.sin(l*RAD)*Math.sin(23.44*RAD))],                          // 황경 -> 적경(도), 적위
 b=mod(Math.round((eq(sun)[0]+(h-12)*15+held.day*360)/5),K.n),m=mod(Math.floor((h+held.day*24)*3),K.n),[a,d]=eq(sun+held.day+held.year*360),H=(b*5-a)*RAD,
 v=[0,1,2].map(i=>Math.cos(d)*(Math.cos(H)*K.south[i]-Math.sin(H)*K.east[i])+Math.sin(d)*K.pole[i]),cell=(im,i,w,x,y)=>hx.drawImage(im,i%K.cols*w,Math.floor(i/K.cols)*w,w,w,x,y,w,w);
 return{f:Math.floor(held.year*72)%6,under([ball,,su]){cell(ball,b,K.w,K.x,K.y);if(v[2]>.06)hx.drawImage(su,(v[2]>.75?0:v[2]>.5?1:v[2]>.28?2:3)*K.sun,0,K.sun,K.sun,Math.floor(K.c[0]+v[0]*K.r)-5,Math.floor(K.c[1]-v[1]*K.r)-5,K.sun,K.sun)},over([,hand]){cell(hand,m,K.hand.w,K.hand.x,K.hand.y)}}}
// 처음과 끝은 천천히. 한 바퀴를 돌면 지금으로 돌아온다
async function spin(g,k){if(calm){g[k]=.5;show();await wait(1200)}else for(const T=k=='day'?7000:9000,t0=performance.now(),e=.12;held==g;){const u=Math.min(1,(performance.now()-t0)/T);if(u==1)break;g[k]=(u<e?u*u/2/e:u>1-e?1-e-(1-u)**2/2/e:u-e/2)/(1-e);show();await new Promise(requestAnimationFrame)}g[k]=0;if(held==g)show()}
// 전차 시계의 두 바늘. 긴 것이 분, 짧고 굵은 것이 시. X Y 는 바늘의 축, d 는 전차가 굴러간 칸
function hands([X,Y],d,[ink,red]){const t=new Date,m=t.getMinutes()/60,h=(t.getHours()%12+m)/12,p=(a,b,c)=>{hx.fillStyle=c;hx.fillRect(X+a+d,Y+b,1,1)};
 for(const[a,n,k]of[[m,13,red],[h,8,ink]]){const u=Math.sin(a*2*Math.PI),v=-Math.cos(a*2*Math.PI),w=Math.abs(v)>.7;for(let i=-2;i<=n;i++){const A=Math.round(u*i),B=Math.round(v*i);p(A,B,k);if(k==ink&&i>2&&i<7)p(A+w,B+!w,k)}}
 for(const[a,b]of[[0,0],[1,0],[0,1],[-1,0],[0,-1]])p(a,b,red)}
// 바늘 하나. 시각은 보는 순간의 실제 시각
function hand(m,dy,[ink,hi,lo]){const d=new Date,t=(d.getHours()%12+d.getMinutes()/60)/6*Math.PI,L=[],dot=(x,y,c)=>{hx.fillStyle=c;hx.fillRect(Math.round(x),Math.round(y),1,1)},P=(r,s)=>{const u=Math.sin(t)*r+Math.cos(t)*s,v=-Math.cos(t)*r+Math.sin(t)*s;return[m[0][0]*u+m[0][1]*v+m[0][2],m[1][0]*u+m[1][1]*v+m[1][2]+dy]};
 for(let r=-.34;r<.7;r+=.008){const w=r<-.22?.045:r<.12?.075:r<.5?.03:r<.6?.07:.7-r;for(let s=-w;s<=w;s+=.012)L.push([P(r,s),s])}
 for(const[p]of L)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])dot(p[0]+a,p[1]+b,ink);for(const[p,s]of L)dot(p[0],p[1],s>.01?hi:lo);
 const c=P(0,0);for(let a=-4;a<5;a++)for(let b=-3;b<4;b++){const e=a*a/16+b*b/9;if(e<=1)dot(c[0]+a,c[1]+b,e>.6?ink:a+b<0?hi:lo)}}
// --- 의안 상자(굽기/play_eyes.py). 다섯은 커서를 따라보고, 하나(ODD)는 진열장에서 움직이는 다른 유물을 본다. 커서가 멈추면 눈도 멈춘다
const ODD=4,LAG=[0,90,40,150,0,70],BX=64,BY=40,wait=ms=>new Promise(r=>setTimeout(r,ms));let P=[innerWidth/2,innerHeight/2],turn=0,tail=0,seen=0;
async function holdEyes(id,me){const[d,a,b]=await Promise.all([json('img/play/eyes.json'),pic('eyes_moon'),pic('eyes_lit')]);if(me!=want)return;
 held={eyes:d.eyes,d,oid:meta.objs.findIndex(o=>o?.id==id),F:{w:360,h:375},o:{states:['여섯 눈이 이쪽을 본다']},s:0,a:[a,b],G:d.eyes.map(()=>[0,0]),to:[],stare:false};hov=0;document.body.classList.add('held');fit();
 held.at=target();if(GU&&held.at>=0)held.from=P;held.G=held.eyes.map((_,i)=>odd(i)?aim(i,spotAt(held.at)):held.from?[0,0]:aim(i,P));show();word();dirty=true}
const odd=i=>i==ODD&&held.at>=0;   // 볼 유물이 없으면(at<0) 여섯이 모두 커서를 본다
const spotAt=n=>{const b=cur.boxes[n],[ox,oy]=off(),q=box.k/box.r;return b?[((b[1]+b[3])/2-ox)*q,((b[2]+b[4])/2-oy)*q]:[innerWidth*.9,innerHeight*.2]};
// 카드나 상자에 가리지 않은 유물부터 차례로
function target(){if(GU){const g=GU.target();return g?meta.objs.findIndex(o=>o?.id==g):-1}const L=Object.keys(PLAY).map(id=>meta.objs.findIndex(o=>o?.id==id)).filter(n=>n>0&&n!=held.oid&&cur.boxes[n]),r=hc.getBoundingClientRect(),q=r.width/360,c=$('#card').getBoundingClientRect(),
 open=L.filter(n=>{const[x,y]=spotAt(n);return x>0&&y>0&&x<innerWidth&&y<innerHeight&&!(x>c.left&&x<c.right&&y>c.top&&y<c.bottom)&&!(x>r.left+BX*q&&x<r.left+(BX+232)*q&&y>r.top+BY*q&&y<r.top+(BY+316)*q)}),A=open.length?open:L;return A[turn%A.length]}
function aim(i,[x,y]){const r=hc.getBoundingClientRect(),q=r.width/360,e=held.eyes[i],u=(x-r.left)/q-BX-e[0],v=(y-r.top)/q-BY-e[1],d=Math.hypot(u,v)||1,s=Math.sin(Math.min(.82,Math.atan(d/120))),n=z=>Math.round(z*14)/14;return[n(u/d*s),n(v/d*s)]}
function look(i,p,ms=LAG[i]){const g=held;clearTimeout(g.to[i]);g.to[i]=setTimeout(()=>{if(held!=g)return;const a=p?aim(i,p):[0,0];if(a[0]!=g.G[i][0]||a[1]!=g.G[i][1]){g.G[i]=a;show()}},ms)}
// from: 환영의 잔에서 힌트를 주는 동안은 커서가 정말 움직일 때까지 다섯 눈이 이쪽을 본다(커서가 힌트 유물 곁에 있으면 여섯이 한데 쏠려 보인다)
function follow(){if(!held?.eyes||held.stare||held.from)return;clearTimeout(tail);const d=performance.now()-seen;if(d<170){tail=setTimeout(follow,170-d);return}seen=performance.now();held.eyes.forEach((_,i)=>odd(i)||look(i,P))}
addEventListener('pointermove',e=>{P=[e.clientX,e.clientY];const f=held?.from;if(f){if(GU.asleep())held.from=P;else if(Math.hypot(P[0]-f[0],P[1]-f[1])>8)held.from=null}follow()});addEventListener('pointerdown',e=>{P=[e.clientX,e.clientY]});
async function stare(){const g=held;if(g.stare)return;g.stare=true;g.eyes.forEach((_,i)=>look(i,null,odd(i)?420:i*35));await wait(1500);if(held!=g)return;if(odd(ODD))look(ODD,spotAt(g.at),0);await wait(260);if(held!=g)return;g.stare=false;follow()}
// 딴 데 보는 눈이 보던 유물을 누르면 여섯 눈이 모두 돌아보고, 그 유물을 꺼내 든다. 다음에 열면 다른 유물을 본다
function spot(e){const g=held;if(g.found)return true;const h=pick(e),b=cur.boxes[g.at];if(!b||h.x<b[1]-4||h.x>b[3]+4||h.y<b[2]-4||h.y>b[4]+4)return false;
 g.found=g.stare=true;g.eyes.forEach((_,i)=>look(i,spotAt(g.at),i*45));wait(1300).then(()=>{if(held!=g)return;turn++;shut();card(meta.objs[g.at].id)});return true}
function showEyes(){const{eyes,d,G,a}=held,q=hc.width/360,C=d[bright()?'lit':'moon'];hx.setTransform(1,0,0,1,0,0);hx.clearRect(0,0,hc.width,hc.height);hx.setTransform(q,0,0,q,BX*q,BY*q);hx.imageSmoothingEnabled=false;hx.drawImage(a[bright()?1:0],0,0);eyes.forEach((e,i)=>eye(e,G[i],C,C['i'+i],i))}
function eye([cx,cy,r],[gx,gy],C,I,i){const gz=Math.sqrt(1-gx*gx-gy*gy),l=Math.hypot(gz,gx),U=[gz/l,0,-gx/l],V=[gy*U[2],gz*U[0]-gx*U[2],-gy*U[0]],dot=(a,b,c)=>{hx.fillStyle=c;hx.fillRect(cx+a,cy+b,1,1)};   // U V: 보는 쪽을 축으로 한 옆 방향. 핏줄과 홍채 결이 함께 돈다
 for(let b=-r-1;b<=r;b++)for(let a=-r-1;a<=r;a++){const X=(a+.5)/r,Y=(b+.5)/r,q=X*X+Y*Y;if(q>1){if(Math.hypot(a+.5,b+.5)-r<1)dot(a,b,C.ink[0]);continue}
  const Z=Math.sqrt(1-q),A=Math.acos(Math.min(1,X*gx+Y*gy+Z*gz)),ph=Math.atan2(X*V[0]+Y*V[1]+Z*V[2],X*U[0]+Z*U[2]),s=-.5*X-.6*Y+.62*Z,w=s>.80?4:s>.48?3:s>.12?2:s>-.2?1:0;let c=C.white[w];
  if(A<.19)c=C.pupil[0];else if(A<.27)c=I[1];else if(A<.44)c=I[(Math.floor((ph+4)*3.5+i)%2?2:1)-(w<2?1:0)];else if(A<.52)c=I[0];
  else if(A>.72)for(let n=0;n<7;n++){const h=n*.9+i*.37+Math.sin(A*7+n*2)*.13,m=Math.abs(((ph-h)%6.283+9.425)%6.283-3.1416);if(m*Math.sin(A)*r<.5&&A>.72+(n%3)*.16){c=C.vein[0];break}}
  dot(a,b,c)}
 const h=Math.round(r*.36);for(const[a,b]of[[0,0],[1,0],[0,1],[1,1],[2,0],[-1,1]])dot(a-h,b-h-2,C.glint[0])}
hv.onclick=()=>{if(held)held.eyes?held.busy||stare():act(todo())};
async function act(w){const g=held;if(!g||g.busy||!w||g.o.orb&&OB.flying())return;const q=g.o.seq[w],n=g.o.states.length,i=g.o.states.indexOf(w);g.busy=true;g.w=w;g.q=q;if(w==g.o.states[g.s])g.s=(g.s+1)%n;else if(i>=0)g.s=(i+1)%n;word();
 if(g.o.orb)await OB.play(g,w,()=>held==g);else if(g.o.sky)await spin(g,g.s?'day':'year');else for(const[f,ms,dx=0,flip=0]of calm?[...g.o.still?.[w]??[],q.at(-1)]:q){if(held!=g)return;g.f=f;g.dx=dx;g.flip=flip;show();if(ms)await new Promise(r=>setTimeout(r,ms))}if(held==g){g.busy=false;word();GU?.did(g.n,w)}}
// 불꽃 세 장. 1 붉은 끝, 2 주황, 3 노란 심
const FL=[['..1..','..1..','.12..','.122.','.232.','.232.','..2..'],['.....','..1..','..21.','.122.','.232.','.232.','..2..'],['..1..','..1..','..21.','.221.','.232.','.232.','..2..']],FC=[,'#b8481c','#f0962e','#fff0b4'];
function draw(t){
 lx.globalAlpha=1;lx.drawImage(cur.a,0,lit?-H:0);
 if(cur.n=='room')perch(lx);OB.shelf(lx,cur.n,GU?.day?2:lit?1:0);
 GU?.draw(lx,cur.n);
 if(hov>0){lx.fillStyle='#f2cf78';const b=cur.boxes[hov],gone=owl.away&&isOwl(hov),down=nap.on&&isOwl(hov),is=i=>gone?logAt(i%W,Math.floor(i/W)):(down?restAt(i%W,Math.floor(i/W)):null)??cur.id[i]==hov;if(b)for(let y=Math.max(0,b[2]-1);y<Math.min(H,b[4]+1);y++)for(let x=Math.max(0,b[1]-1);x<Math.min(W,b[3]+1);x++){const i=y*W+x;
  if(!is(i)&&((x&&is(i-1))||(x<W-1&&is(i+1))||(y&&is(i-W))||(y<H-1&&is(i+W))))lx.fillRect(x,y,1,1)}}
 if(lit)cur.flames.forEach((f,n)=>{const p=FL[calm?0:(t+n*2)%3];p.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!='.'){lx.fillStyle=FC[c];lx.fillRect(Math.round(f[0])-2+x,Math.round(f[1])-7+y,1,1)}}))});
 GU?.over?.(lx,cur.n);
 if(held){const b=cur.boxes[held.oid],I=cur.id;lx.fillStyle='#0d0a10';if(b)for(let y=b[2];y<b[4];y++)for(let x=b[1];x<b[3];x++)if(I[y*W+x]==held.oid)lx.fillRect(x,y,1,1);   // 꺼내 든 동안 놓여 있던 자리는 비운다
  lx.fillStyle='#0a0810';lx.globalAlpha=held.eyes?.5:.72;lx.fillRect(0,0,W,H);lx.globalAlpha=1}
 if(fade<1){lx.fillStyle='#0a0810';lx.globalAlpha=1-fade;lx.fillRect(0,0,W,H)}
 // 도트가 고르게 보이도록 정수배로 키운 다음 화면 크기로 맞춘다
 bx.imageSmoothingEnabled=false;bx.drawImage(GU?.see?.(low)??low,0,0,big.width,big.height);const[ox,oy]=off(),q=Math.ceil(box.k);
 out.fillStyle='#0a0810';out.fillRect(0,0,cv.width,cv.height);
 out.imageSmoothingEnabled=q!=box.k;out.imageSmoothingQuality='high';out.drawImage(big,ox*q,oy*q,box.w*q,box.h*q,0,0,cv.width,cv.height)}
let last=0,step=-1,busy=false;
async function frame(ms){requestAnimationFrame(frame);if(ms-last<45||busy)return;const df=Math.min(1,Math.ceil((ms-last)/50)*.25);last=ms;
 if(next){fade-=df;dirty=true;if(fade<=0){const n=next;fade=0;busy=true;cur=await view(n);busy=false;next=null;pan=0;document.body.classList.toggle('case',n!='room');}}else if(fade<1){fade=Math.min(1,fade+df);dirty=true}
 const t=Math.floor(ms/170);if(lit&&!calm&&cur.flames.length&&t!=step)dirty=true;step=t;if(dirty){dirty=false;draw(t)}}
requestAnimationFrame(frame);window.__dot={go,card,get held(){return held},get cur(){return cur.n},pick,meta,owl,nap};
GU?.start({go,card,shut,PLAY,pics,reel,load,json,left,still:calm,act,show(){if(held&&!held.eyes){show();word()}},redraw(){dirty=true},land,dark(){land();owl.away=nap.on=false;nap.f=0;lit=false;dirty=true},set pan(v){pan=Math.max(-.5,Math.min(.5,v));dirty=true},get view(){return cur.n},get lit(){return lit},get low(){return low},get scale(){return box.k/box.r},get fitRoom(){return desktop.matches}});
if(Q.get('view'))go(Q.get('view'));
})();

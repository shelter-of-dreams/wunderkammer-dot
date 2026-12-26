/* Draw the passage over the live room or the framed preview. */
/* 원본 방의 왕관 열쇠를 누르면 굽에서부터 문이 그어지고, 열쇠가 꽂혀 열리고, 콜라주 복도를 지나 낮의 도트 방(환영의 잔 놀이판)에 닿는다.
   원본 방 또는 시안의 틀(iframe) 위에 그린다. 조각은 굽기/secret.py, 복도의 멈춘 장면은 굽기/collage.py.
   길이는 cm, 복도는 문에서 z cm 떨어진 눈으로 본다. 겹 p 는 문 뒤 330*p cm */
(()=>{
const DOOR={x:265,floor:852,k:.486},KEY='met_190455',base=new URL('../',document.currentScript.src),GO=new URL('index.html?in',base).href;   // 원본 방 좌표: 문의 가운데, 바닥선, 1cm 의 크기
const Q=new URLSearchParams(location.search),still=matchMedia('(prefers-reduced-motion: reduce)').matches||Q.has('reduced');
const preview=document.querySelector('iframe#room'),frame=preview||document.body;
const roomDoc=()=>preview?preview.contentDocument:document;
let root=document;
if(!preview){
 // Keep fixed room layers together. The overlay must escape both the transform and inert.
 const host=document.createElement('div');
 host.style.cssText='position:fixed;inset:0;z-index:2147483647;pointer-events:none';
 root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 iframe,canvas{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none}
 iframe{visibility:hidden}iframe.on{visibility:visible}.on{pointer-events:auto}
 </style><iframe id="dot" title="도트로 그린 호기심의 방"></iframe><canvas id="pass" tabindex="-1" aria-hidden="true"></canvas>`;
 document.documentElement.append(host);
}
const dot=root.querySelector('#dot'),cv=root.querySelector('#pass'),x=cv.getContext('2d'),P='img/door/';
cv.tabIndex=-1;
const veil=document.createElement('div'),advance=document.createElement('button'),hint=document.createElement('span');
veil.style.cssText='position:fixed;inset:0;background:#0a0810;opacity:0;pointer-events:none';
advance.type='button';advance.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:none;align-items:flex-end;justify-content:center;pointer-events:auto;cursor:pointer;border:0;background:transparent;padding:0 0 28px;color:#ead9b0;font:15px/1.5 system-ui,sans-serif';
hint.style.cssText='padding:6px 16px;background:rgba(16,12,10,.78);border:1px solid #9a8054;text-shadow:0 1px 2px #000';
advance.append(hint);(preview?document.body:root).append(veil,advance);
const load=u=>new Promise((r,e)=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>e(new Error(u));i.src=new URL(u,base)});
const twice=i=>{const c=document.createElement('canvas');c.width=1440;c.height=900;const q=c.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(i,0,0,1440,900);return c};   // 도트 하나 = 2점
const smooth=t=>(t=Math.min(1,Math.max(0,t)),t*t*(3-2*t)),lerp=(a,b,t)=>a+(b-a)*t,part=(t,a,b)=>smooth((t-a)/(b-a));
const HOLE=[57,115.6],S0=1000/345;
let I={},busy=false,cam=null,V=null,pic=null;

/* ---- 자리 ---- */
function measure(){const w=innerWidth,h=innerHeight,d=Math.min(2,devicePixelRatio||1);cv.width=w*d;cv.height=h*d;
 const b=roomDoc().querySelector('#world').getBoundingClientRect(),s=b.width/1440,Z=Math.max(w/1440,h/900);
 V={w,h,d,s,Z,tx:b.x,ty:b.y,a0:[b.x+DOOR.x*s,b.y+(DOOR.floor-150*DOOR.k)*s],a1:[w/2,h/2-18*Z],z0:1000*Z/(DOOR.k*s)}}
const anchor=z=>{const u=1-smooth(Math.log(V.z0/Math.max(z,60))/Math.log(V.z0/60));return[lerp(V.a1[0],V.a0[0],u),lerp(V.a1[1],V.a0[1],u)]};

/* ---- 그은 문 ---- */
const rnd=(n=>()=>(n=(n*16807)%2147483647)/2147483647)(71);
function hand(p){const o=[];for(let i=0;i<p.length-1;i++){const[a,b]=[p[i],p[i+1]],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/14));for(let j=i?1:0;j<=n;j++)o.push([lerp(a[0],b[0],j/n)+(rnd()-.5)*.7,lerp(a[1],b[1],j/n)+(rnd()-.5)*.7])}return o}
const LINES=[],both=(p,a,b,w=1)=>{for(const m of[1,-1])LINES.push([hand(p.map(q=>[q[0]*m,q[1]])),a,b,w])};
both([[79,0],[79,267],[0,267]],0,.6,1.25);both([[66,0],[66,254],[0,254]],.1,.68);
for(const[u0,v0,u1,v1]of[[.145,.055,.465,.63],[.145,.70,.465,.915]])for(const[i,w]of[[0,.9],[11,.7]]){   // 아래에서 위로 갈라져 오르는 네 칸
 const l=-66+132*u0+i,r=-66+132*u1-i,t=254*(1-v0)-i,b=254*(1-v1)+i,c=(l+r)/2,k=v0>.5?.42:.55;both([[c,b],[l,b],[l,t],[c,t]],k,k+.38,w);both([[c,b],[r,b],[r,t],[c,t]],k,k+.38,w)}
{const c=[];for(let i=0;i<=16;i++)c.push([72.5+4*Math.cos(i*Math.PI/8),260.5+4*Math.sin(i*Math.PI/8)]);both(c,.68,.9,.8);both([[66,254],[66,267]],.6,.75,.8);both([[66,254],[79,254]],.6,.75,.8)}
function line(p,t,X,Y){let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);L*=t;x.beginPath();x.moveTo(X(p[0][0]),Y(p[0][1]));
 for(let i=1;i<p.length&&L>0;i++){const n=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]),f=Math.min(1,L/n);x.lineTo(X(lerp(p[i-1][0],p[i][0],f)),Y(lerp(p[i-1][1],p[i][1],f)));L-=n}x.stroke()}
function drawn(t,X,Y,u){x.lineCap=x.lineJoin='round';   // 벽지를 칼로 그은 금: 어두운 골과 그 옆의 밝은 턱. 어느 벽색에서도 보인다
 for(const[c,o,w]of[['rgba(255,240,208,.62)',.75,.8],['#1a0f0a',0,1.15]])for(const[p,a,b,k]of LINES){const f=part(t,a,b);if(!f)continue;x.strokeStyle=c;x.lineWidth=w*k*V.s;line(p,f,v=>X(v)+o*V.s,v=>Y(v)+o*V.s)}
 hole(part(t,.88,1),X,Y,u)}
function hole(a,X,Y,u){if(!a)return;x.globalAlpha=a;x.fillStyle='#0d0705';const hx=X(HOLE[0]),hy=Y(HOLE[1]),r=2.3*u;x.beginPath();x.arc(hx,hy,r,0,7);x.fill();x.beginPath();x.moveTo(hx-r*.45,hy);x.lineTo(hx+r*.45,hy);x.lineTo(hx+r*.85,hy+r*2.9);x.lineTo(hx-r*.85,hy+r*2.9);x.fill();x.globalAlpha=1}

/* ---- 나무 문 ---- */
const shade=(a,b,d,c)=>{x.shadowColor=c;x.shadowOffsetX=a*V.d;x.shadowOffsetY=b*V.d;x.shadowBlur=d*V.d},flat=()=>shade(0,0,0,'transparent');
function casing(X,Y,u){shade(.7*u,1.7*u,2.6*u,'rgba(20,12,6,.42)');x.drawImage(I.casing,X(-79.12),Y(267),158.24*u,267*u);flat()}
function leaf(o,X,Y,u,key){   // o 0 닫힘 → 1 벽에 납작하게 젖혀짐. 투시 없이 종이를 접듯 폭만 준다
 const c=Math.cos(o*Math.PI),h=lerp(-66,-80.5,part(o,.35,.8)),w=132*c;if(Math.abs(w)<1)return;
 if(o>.5)shade(1.2*u,2*u,3*u,'rgba(20,12,6,.5)');x.drawImage(I.leaf,X(Math.min(h,h+w)),Y(254),Math.abs(w)*u,254*u);flat();
 const k=.55*Math.sin(o*Math.PI);if(k>.01){x.fillStyle=`rgba(16,9,5,${k})`;x.fillRect(X(Math.min(h,h+w)),Y(254),Math.abs(w)*u,254*u)}
 if(o<.5){const KX=v=>X(h+(v+66)*c);hole(1,KX,Y,u);if(key)keyIn(KX(HOLE[0]),Y(HOLE[1]),1,1,c)}}

/* ---- 열쇠 (165×420, 고리는 위 168줄) ---- */
const kw=()=>V.key.w/165;
function keyAt(cx,top,rot){const k=kw(),w=165*k,h=420*k;x.save();x.translate(cx,top+h/2);x.rotate(rot);shade(1.5*V.s,3.5*V.s,3*V.s,'rgba(20,12,6,.4)');x.drawImage(I.key,-w/2,-h/2,w,h);x.restore();flat()}
function keyIn(hx,hy,inn,turn,sx=1){   // 대가 구멍으로 들어가 짧아지고 고리가 구멍 앞에 선 뒤 돈다
 const k=kw(),L=252*k*(1-inn);x.save();x.translate(hx,hy);x.scale(sx,1);x.rotate(turn*Math.PI/2);shade(.8*V.s,1.6*V.s,1.6*V.s,'rgba(10,6,3,.5)');
 const b=-L+lerp(0,84*k,inn);if(L>.3)x.drawImage(I.key,0,168,165,252,-82.5*k,b,165*k,-b);x.drawImage(I.key,0,0,165,168,-82.5*k,b-168*k,165*k,168*k);x.restore();flat()}

/* ---- 복도 ---- */
function hall(z,A){   // 먼 겹부터. 바닥은 타일 한 장이 끝까지 이어지므로 겹의 크기를 따르지 않는다
 const F=1000*V.Z,ts=V.Z*Math.min(1,345/Math.max(z,1)),roll=120*Math.max(0,345-z)/330;
 for(let p=5;p>0;p--){const d=z+330*p;if(d<13)continue;const u=F/d,r=u/S0,by=A[1]+150*u;
  x.save();const f=d-330;if(f>=13){const q=F/f,o=66;x.beginPath();x.rect(A[0]-o*q-1,A[1]-104*q-1,2*o*q+2,255*q+2);x.clip()}   // 앞 겹의 문틀 안으로 보이는 만큼만
  if(by<V.h){x.save();x.beginPath();x.rect(0,by,V.w,V.h-by);x.clip();x.translate(A[0],A[1]+(288+roll%120)*ts);x.scale(ts,ts);x.imageSmoothingEnabled=p<2||ts<V.Z;x.fillStyle=I.tile[p];x.fillRect(-A[0]/ts,(by-A[1])/ts-288-roll%120,V.w/ts,(V.h-by)/ts+1);x.restore()}
  x.imageSmoothingEnabled=p<2||r<V.Z*.999;x.imageSmoothingQuality='medium';x.drawImage(I.lay[p],A[0]-960*r,A[1]-872*r,1920*r,1307*r);x.imageSmoothingEnabled=true;
  if(p<5)paper(A[0]-66*u,A[1]-104*u,132*u,255*u,u);x.restore()}}
function paper(l,t,w,h,u){   // 앞 겹이 뒤에 드리우는 종이 그림자
 const e=Math.min(9*u,w/3);x.save();x.beginPath();x.rect(l,t,w,h);x.clip();for(const[x0,y0,x1,y1]of[[l,t,l,t+e*1.4],[l,t,l+e,t]]){const g=x.createLinearGradient(x0,y0,x1,y1),v=x0===x1;g.addColorStop(0,'rgba(22,15,9,.42)');g.addColorStop(1,'rgba(22,15,9,0)');x.fillStyle=g;x.fillRect(l,t,v?w:e,v?e*1.4:h)}x.restore()}
const stage=(im,a=1)=>{x.globalAlpha=a;x.imageSmoothingEnabled=V.Z%1!==0;x.drawImage(im,V.a1[0]-720*V.Z,V.a1[1]-432*V.Z,1440*V.Z,900*V.Z);x.globalAlpha=1;x.imageSmoothingEnabled=true};

/* ---- 한 장면 그리기 ---- */
// 원본 방은 복도에서도 숨기지 않는다(그림이 화면을 다 덮는다). 숨겼다가 크게 키운 채 다시 켜면 브라우저가 방을 처음부터 다시 그리느라 멎는다
function paint(){if(!cam)return;const c=cam;x.setTransform(V.d,0,0,V.d,0,0);x.clearRect(0,0,V.w,V.h);
 if(c.layer!=null)return stage(I.still[c.layer]);
 if(c.end!=null)return finish(c);
 const n=Math.round((15-(c.z??9e9))/330),near=n>=0&&n<=4?Math.abs(15-330*n-c.z):99;if(near<.01)return stage(I.still[n+2]);
 const z=c.z??V.z0,A=anchor(z),u=1000*V.Z/z,X=v=>A[0]+v*u,Y=v=>A[1]+(150-v)*u;
 if(z>16){const m=V.z0/z;frame.style.transformOrigin=V.a0[0]+'px '+V.a0[1]+'px';frame.style.transform=m>1.0001?`translate(${A[0]-V.a0[0]}px,${A[1]-V.a0[1]}px) scale(${m})`:'';
  if(c.wood<1)drawn(c.line??0,X,Y,u);
  if(c.wood){x.save();if(c.wood<1){x.beginPath();x.arc(X(HOLE[0]),Y(HOLE[1]),c.wood*225*u,0,7);x.clip()}
   if(c.open){x.save();x.beginPath();x.rect(X(-66),Y(254),132*u,255*u);x.clip();x.fillStyle='#1e160f';x.fillRect(0,0,V.w,V.h);hall(z,A);paper(X(-66),Y(254),132*u,255*u,u);x.restore()}
   casing(X,Y,u);leaf(c.open||0,X,Y,u,c.wood===1);x.restore()}
  if(c.key)c.key(X,Y)}
 else{x.fillStyle='#1e160f';x.fillRect(0,0,V.w,V.h);hall(z,A)}
 if(near<3)stage(I.still[n+2],1-smooth(near/3))}
function finish(c){   // 끝 문이 도트 칸에 맞춰 뚝뚝 열리고, 문틀이 지나가면 도트 방이다
 const px=(im,sx,sy,sw,sh,dx,dy,dw,dh)=>x.drawImage(im,sx,sy,sw,sh,Math.round(dx),dy,Math.round(dw),dh),Z=V.Z;
 x.save();x.translate(V.a1[0]-720*Z,V.a1[1]-432*Z);x.scale(Z,Z);x.imageSmoothingEnabled=false;
 if(c.end<=1){x.drawImage(I.still[c.end<1?6:7],0,0);
  if(c.end>0&&c.end<1){px(I.still[7],528,130,384,736,528,130,384,736);x.globalAlpha=Math.round(c.end*4)/4;px(I.still[7],0,866,1440,34,0,866,1440,34);x.globalAlpha=1;
   const q=Math.cos(c.end*Math.PI),w=Math.max(2,Math.round(Math.abs(q)*192)*2);if(q>0)px(I.still[6],528,130,384,736,528,130,w,736);else px(I.still[7],104,130,384,736,488-w+2*Math.round(20*(1+q)),130,w,736);
   x.fillStyle=`rgba(16,9,5,${Math.round(Math.sin(c.end*Math.PI)*4)/8})`;x.fillRect(q>0?528:488-w+2*Math.round(20*(1+q)),130,w,736)}}
 else{const t=c.end-1,r=345/lerp(345,15,t);x.save();x.translate(720,432);x.scale(r,r);x.drawImage(I.still[7],-720,-432);x.restore();
  x.beginPath();x.rect(720-192*r,432-302*r,384*r,736*r);x.clip();
  const fit=lerp(1,V.s/Z,smooth(t));
  x.fillStyle='#0a0810';x.fillRect(720-192*r,432-302*r,384*r,736*r);
  x.drawImage(I.room,0,0,720,450,720*(1-fit)-2*Math.round(52*(1-t)),450*(1-fit)+2*Math.round(1-t),1440*fit,900*fit)}
 x.restore()}

/* ---- 차례 ---- */
let session=null,returning=false;
function scheduled(next){
 const id=session;
 return new Promise((resolve,reject)=>next(()=>id===session?resolve():reject('cancelled')))}
const wait=ms=>scheduled(done=>setTimeout(done,ms));
const nextFrame=()=>scheduled(requestAnimationFrame);
function hideAdvance(){advance.style.display='none';advance.disabled=false}
function showAdvance(label,enabled=true){hint.textContent=label;advance.disabled=!enabled;advance.style.display='flex';advance.style.cursor=enabled?'pointer':'wait';if(enabled)advance.focus({preventScroll:true})}
function waitAdvance(label){
 const id=session;
 return new Promise((resolve,reject)=>{
  const clear=()=>{id.advance=id.cancelAdvance=null;hideAdvance()};
  id.advance=()=>{clear();cv.focus({preventScroll:true});resolve()};
  id.cancelAdvance=()=>{clear();reject('cancelled')};
  showAdvance(label)
 })}
advance.addEventListener('click',()=>session?.advance?.());
advance.addEventListener('keydown',e=>{if(e.repeat&&(e.key==='Enter'||e.key===' '))e.preventDefault()});
// The corridor is a sequence of still pictures. Only the dark veil animates, so the room never zooms past the guest.
async function fadeTo(scene){
 veil.style.transition=still?'none':'opacity 150ms ease';veil.style.opacity='1';await wait(still?0:180);
 cam=scene;paint();veil.style.opacity='0';await wait(still?0:180)
}
function captureRoom(){
 const G=dot.contentWindow.GUEST?.view?.();if(!G||!G.getContext('2d').getImageData(360,300,1,1).data[3])return;
 const snapshot=document.createElement('canvas');snapshot.width=720;snapshot.height=450;snapshot.getContext('2d').drawImage(G,0,0);I.room=snapshot
}
function reset(){
 const old=session;if(!old)return;
 session=null;busy=returning=false;cam=V=null;old.cancelAdvance?.();hideAdvance();veil.style.transition='none';veil.style.opacity='0';
 dot.classList.remove('on');cv.classList.remove('on');dot.style.opacity=cv.style.opacity='';
 dot.onload=null;if(dot.hasAttribute('src'))dot.removeAttribute('src');
 cv.width=0;
 if(old.quiet)roomDoc().defaultView.Gramophone?.passage?.(false);
 if(!old.restore)return;
 old.restore();old.piece.focus({preventScroll:true})}
async function begin(piece){
 if(busy||roomDoc().body.classList.contains('zoomed'))return;
 const id=session={piece};busy=true;
 try{
  await prepare();if(session!==id)return;
  if(!preview){
   // The game (some 15 MB) loads while the door is drawn and the hall is walked; arrived() waits for it at the last door.
   dot.onload=()=>{
    if(session!==id)return;
    try{if(!dot.contentWindow.GUEST)reset()}catch(err){reset()}
   };
   dot.src=GO;
  }
  if(piece.closest('[inert]')||roomDoc().body.classList.contains('zoomed'))return reset();
  const tag=piece.querySelector('.tag'),display=tag.style.display,visibility=piece.style.visibility;
  const {transform,transformOrigin,willChange}=frame.style,inert=frame.inert;
  id.restore=()=>{Object.assign(frame.style,{transform,transformOrigin,willChange});frame.inert=inert;
   tag.style.display=display;piece.style.visibility=visibility};
  await forward(piece)
 }catch(err){if(session===id)reset()}}
async function back(cord){
 if(!session||returning||!dot.classList.contains('on'))return;
 const id=session;returning=true;
 try{await reverse(cord)}catch(err){if(session===id)reset()}}

function run(ms,f){if(still){f(1);paint();return wait(260)}const id=session;return new Promise((done,reject)=>{let t=0,l=performance.now();(function tick(n){if(session!==id)return reject("cancelled");try{t+=Math.min(60,Math.max(0,n-l))/ms;l=n;f(Math.min(1,t));paint();t<1?requestAnimationFrame(tick):done()}catch(err){reject(err)}})(l)})}
async function arrived(){if(preview)return;
 const deadline=performance.now()+90000;
 while(!dot.contentWindow.GUEST?.view?.()){if(performance.now()>deadline)throw Error('late');await scheduled(done=>setTimeout(done,50))}
 dot.onload=null}
async function forward(piece){piece.querySelector('.tag').style.display='none';measure();
 const im=piece.querySelector('img').getBoundingClientRect();V.key={x:im.x,y:im.y,w:im.width,h:im.height};
 cv.classList.add('on');frame.inert=true;cam={line:0,wood:0,open:0};if(preview)dot.src=GO;cv.focus?.();
 // inert restyles and repaints the whole room, which stalls the screen for about 0.1s; let that pass before the first line is drawn.
 await wait(200);
 await run(2600,t=>cam.line=t);await wait(200);
 const k0=[V.key.x+V.key.w/2,V.key.y],h=V.key.h;cam.key=()=>keyAt(...k0,0);paint();piece.style.visibility='hidden';
 await run(1100,t=>{const e=smooth(t);cam.key=(X,Y)=>keyAt(lerp(k0[0],X(HOLE[0]),e),lerp(k0[1],Y(HOLE[1])-h,e)-Math.sin(t*Math.PI)*9*V.s,Math.sin(e*Math.PI)*.22)});
 await run(520,t=>cam.key=(X,Y)=>keyIn(X(HOLE[0]),Y(HOLE[1]),smooth(t),0));await wait(140);
 await run(420,t=>cam.key=(X,Y)=>keyIn(X(HOLE[0]),Y(HOLE[1]),1,smooth(t)));
 await run(900,t=>cam.wood=Math.max(.001,smooth(t)));cam.key=null;await wait(160);
 await run(1100,t=>cam.open=smooth(t));
 await waitAdvance('복도로 들어가기');
 session.quiet=true;roomDoc().defaultView.Gramophone?.passage?.(true);
 await fadeTo({layer:2});
 for(let layer=3;layer<=6;layer++){await waitAdvance('한 걸음 더 들어가기');await fadeTo({layer})}
 await waitAdvance('문 열기');
 if(!preview&&!dot.contentWindow.GUEST?.view?.())showAdvance('방을 준비하는 중…',false);
 await arrived();hideAdvance();cam={end:0};await run(1000,t=>cam.end=still?1:Math.round(smooth(t)*14)/14);cam={layer:7};paint();
 await waitAdvance('방으로 들어가기');captureRoom();await fadeTo({end:2});
 dot.classList.add('on');cv.classList.remove('on');cam=null;frame.style.transform='';x.clearRect(0,0,V.w,V.h);dot.focus()}
/* 돌아오는 길: 온 길을 거꾸로. cord 는 커튼 줄을 당겨 그만둔 때로, 복도 없이 원본 방의 열린 문 앞에서 깬다 */
async function reverse(cord){const piece=session.piece;
 frame.style.transform='';measure();const im=piece.querySelector('img').getBoundingClientRect();V.key={x:im.x,y:im.y,w:im.width,h:im.height};cv.classList.add('on');
 const k0=[V.key.x+V.key.w/2,V.key.y],h=V.key.h,room=()=>({line:1,wood:1,open:1});
 if(cord){cam=room();paint();cv.style.opacity=0;await run(900,t=>{dot.style.opacity=1-t;cv.style.opacity=t})}
 else{for(let i=0;i<3;i++)await nextFrame();captureRoom();cam={end:2};paint()}
 dot.classList.remove('on');dot.style.opacity=cv.style.opacity='';dot.src='about:blank';cv.focus();
 if(!cord){await fadeTo({layer:7});await waitAdvance('문 닫기');cam={end:1};await run(1000,t=>cam.end=still?0:1-Math.round(smooth(t)*14)/14);cam={layer:6};paint();
  for(let layer=5;layer>=2;layer--){await waitAdvance('한 걸음 뒤로');await fadeTo({layer})}
  await waitAdvance('처음 방으로 돌아가기');await fadeTo(room())}
 roomDoc().defaultView.Gramophone?.passage?.(false);session.quiet=false;
 await wait(200);await run(1000,t=>cam.open=1-smooth(t));
 cam.key=(X,Y)=>keyIn(X(HOLE[0]),Y(HOLE[1]),1,1);await run(800,t=>cam.wood=t<1?Math.min(.999,1-smooth(t)):0);
 await run(400,t=>cam.key=(X,Y)=>keyIn(X(HOLE[0]),Y(HOLE[1]),1,1-smooth(t)));await run(480,t=>cam.key=(X,Y)=>keyIn(X(HOLE[0]),Y(HOLE[1]),1-smooth(t),0));
 await run(1000,t=>{const e=1-smooth(t);cam.key=(X,Y)=>keyAt(lerp(k0[0],X(HOLE[0]),e),lerp(k0[1],Y(HOLE[1])-h,e)-Math.sin(t*Math.PI)*9*V.s,Math.sin(e*Math.PI)*.22)});
 piece.style.visibility='';cam.key=null;await run(1500,t=>cam.line=1-t);
 reset()}
addEventListener('keydown',e=>{if(e.key==='Escape'&&busy){if(preview)return location.reload();e.preventDefault();e.stopImmediatePropagation();reset()}},true);
addEventListener('resize',()=>{if(!busy||!V||!cam)return;const k=V.key,o=V;frame.style.transform='';measure();V.key={x:V.tx+(k.x-o.tx)/o.s*V.s,y:V.ty+(k.y-o.ty)/o.s*V.s,w:k.w/o.s*V.s,h:k.h/o.s*V.s};paint()});

/* ---- 벽색: 복도와 끝 문 안의 도트 방이 원본 방에서 고른 벽색을 따른다 ---- */
// The pictures are painted on the sage wall. img/hall/wall*.png and img/door/wall*.png (hall_wall.py) say how much of each pixel is wall.
// A veil of plaster lies over the room's wall: four fifths of the chosen colour comes through, and sage is seen as SEEN.
const SAGE='#c1c6a4',SEEN=[178,184,152],rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const wallColour=()=>{const c=roomDoc().documentElement.style.getPropertyValue('--w2').trim().toLowerCase();return/^#[0-9a-f]{6}$/.test(c)?c:SAGE};
const pixels=(im,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d',{willReadFrequently:true});q.imageSmoothingEnabled=false;q.drawImage(im,0,0,w,h);return[c,q,q.getImageData(0,0,w,h)]};
const ratio=colour=>rgb(colour).map((v,i)=>1+.8*(v-rgb(SAGE)[i])/SEEN[i]);
async function dye(im,mask,colour){
 if(colour===SAGE)return im;
 const w=im.width,h=im.height,[c,q,a]=pixels(im,w,h),m=pixels(await load(mask),w,h)[2].data,d=a.data,k=ratio(colour).map(v=>v-1);
 for(let i=0;i<d.length;i+=4){const t=m[i]/255;if(t){d[i]*=1+t*k[0];d[i+1]*=1+t*k[1];d[i+2]*=1+t*k[2]}}
 q.putImageData(a,0,0);return c}
// The dot room is not multiplied: moonlight and candlelight change each wall differently. img/wall/<name>.png numbers the wall's paints
// and wall.json holds what each paint becomes under each of the room's walls (room_wall.py). A colour it does not know leaves the picture alone.
let paints=null;
async function tint(im,name,colour){
 if(!colour||colour===SAGE)return im;
 const t=(await(paints??=fetch(new URL('img/wall/wall.json',base)).then(r=>r.json())))[colour]?.[name];if(!t)return im;
 const n=await load(`img/wall/${name}.png`),[c,q]=pixels(im,im.width,im.height),a=q.getImageData(0,0,n.width,n.height),d=a.data,m=pixels(n,n.width,n.height)[2].data,p=[[],...t.match(/.{6}/g).map(h=>rgb('#'+h))];
 for(let i=0;i<d.length;i+=4)if(m[i])[d[i],d[i+1],d[i+2]]=p[m[i]];
 q.putImageData(a,0,0);return c}
// What the last door shows: the day room, cut at the same place as in day.py
const beyond=(door,room)=>{if(!door.getContext)return door;door.getContext('2d').drawImage(room,316,64,192,368,264,65,192,368);return door};
const wallTools={tint:(im,name)=>tint(im,name,pic?.colour),shade:c=>{const k=ratio(pic?.colour??SAGE);return`rgb(${rgb(c).map((v,i)=>Math.round(v*k[i]))})`}};   // for the dot room's own page (guest.js)
function prepare(){
 const colour=wallColour();if(pic?.colour===colour)return pic;
 const job=(async()=>{
  const room=load('img/day/room.png').then(i=>tint(i,'room_day',colour)),L=n=>load(P+n),n=[1,2,3,4,5],bitmap=i=>createImageBitmap(i),wall=(u,m)=>load(u).then(i=>dye(i,m,colour));
  const[a,b,c,lay,tl,st,rm]=await Promise.all([L('leaf.webp'),L('casing.webp'),L('key.png'),
   Promise.all(n.map(i=>wall(`${P}layer${i}.webp`,`${P}wall${i}.png`).then(bitmap))),Promise.all(n.map(i=>L(`floor${i}.png`))),
   Promise.all([...[2,3,4,5,6].map(i=>wall(`img/hall/${i}.png`,`img/hall/wall${i}.png`).then(bitmap)),wall('img/day/door.png','img/hall/wall7.png').then(async d=>twice(beyond(d,await room)))]),room]);
  if(pic===job)I={leaf:a,casing:b,key:c,lay:[,...lay],tile:[,...tl.map(i=>x.createPattern(i,'repeat'))],still:[,,...st],room:rm}})();
 job.colour=colour;pic=job;job.catch(()=>{if(pic===job)pic=null});return job}
function hook(){const D=roomDoc(),p=D?.querySelector(`.piece img[src*="${KEY}"]`)?.closest('.piece');if(!p)return setTimeout(hook,200);
 const u=new URL('../wunderkammer/img/cursor/pointer.svg',location.href).href;
 const hit=D.createElement('span');hit.style.cssText='position:absolute;inset:-18px -12px -45px -8px';p.append(hit);for(const e of[p,hit,...p.querySelectorAll('img')])e.style.setProperty('cursor',`url("${u}") 8 8,pointer`,'important');
 p.setAttribute('role','button');p.tabIndex=0;p.addEventListener('click',()=>begin(p));p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();begin(p)}})}
if(preview){prepare().catch(()=>{});hook()}
// 검사용: 한 장면만 세워 본다
window.__door=preview?{...wallTools,begin,back,prepare,async at(c){await prepare();if(!V||!cam){measure();const im=roomDoc().querySelector(`img[src*="${KEY}"]`).getBoundingClientRect();V.key={x:im.x,y:im.y,w:im.width,h:im.height}}cam=c;paint()},keyIn,keyAt,HOLE,get V(){return V}}:{...wallTools,begin,back,prepare};
})();

/* 중독된 눈: 화면이 가로 띠로 끊겨 옆으로 밀려 보인다(12-23 사용자가 셋 중 고르고, 약하게 고친 것). guest.js 가 켜고 끈다.
   깨는 순간만 크게 어긋나고 3초쯤 걸려 가라앉는다. 그 뒤로는 띠 셋 중 하나만 조금 밀리고, 커서를 움직일 때만 바뀐다.
   차를 마시면 한 번 크게 흔들린 뒤 맑아진다 */
(()=>{
const ROOM=[2,3],HELD=[1,2],WIDE=26;   // 가라앉은 뒤에 밀리는 도트 수(방, 꺼내 든 유물). WIDE 는 깨는 순간의 폭(좌우 13씩)
let rows=null,sick=0,surge=0,R=null,run=0,px=0,py=0,over=null,last=0,was=false;   // sick: 남아 있는 정도, surge: 크게 흔들리는 정도
const wait=ms=>new Promise(r=>setTimeout(r,ms)),sheet=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const rnd=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)},phase=()=>R?.still?0:Math.floor(px/70)+Math.floor(py/70)*3;
function slip(x,src,w,h,[a,b2],fill){const D=new Int8Array(h);x.clearRect(0,0,w,h);if(fill)x.drawImage(src,0,0);const f=phase();
 for(let y=0,n=0;y<h;n++){const b=5+Math.floor(rnd(n)*20),u=rnd(n+40+(n%3?0:f))-.5,calm=rnd(n+90)<1/3?Math.sign(u)*(Math.abs(u)<.25?a:b2):0,d=Math.round((u*WIDE*surge+calm*(1-surge))*sick);
  x.drawImage(src,0,y,w,b,d,y,w,b);D.fill(d,y,y+b);y+=b}return D}
const room=sheet(1,1),small=sheet(1,1),size=(c,w,h)=>{if(c.width!=w||c.height!=h){c.width=w;c.height=h}return c.getContext('2d')};
function tick(t){requestAnimationFrame(tick);if(t-last<70||!sick&&!was)return;last=t;was=sick>0;const g=window.__dot?.held,H=document.querySelector('#held'),hc=H.querySelector('canvas');
 if(!over){over=sheet(1,1);over.setAttribute('aria-hidden','true');over.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated';H.append(over)}
 const on=!!g&&sick>0;hc.style.opacity=on?0:1;over.style.display=on?'block':'none';if(!on)return;
 const w=g.F.w,h=g.F.h,s=size(small,w,h);s.imageSmoothingEnabled=false;s.clearRect(0,0,w,h);s.drawImage(hc,0,0,hc.width,hc.height,0,0,w,h);slip(size(over,w,h),small,w,h,HELD)}
let pf=0;addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;if(sick&&phase()!=pf){pf=phase();R.redraw()}});
// 어둠이 걷힌 뒤에 가라앉기 시작한다
async function settle(me){const dark=document.querySelector('#dark');do await wait(100);while(me==run&&+dark?.style.opacity>.3);await wait(500);
 for(let i=23;i>=0;i--){if(me!=run)return;surge=(i/24)**1.5;R.redraw();await wait(125)}}
window.EYE={start(r){R=r;requestAnimationFrame(tick)},set(v){const me=++run;sick=v;surge=v&&!R.still?1:0;R.redraw();if(surge)settle(me)},
 see(low){if(!sick){rows=null;return low}rows=slip(size(room,low.width,low.height),low,low.width,low.height,ROOM,true);return room},
 unslip(x,y){const u=x-(rows?.[y]??0);return u<0||u>=room.width?x:u},
 async cure(){if(!sick)return;const me=++run,from=surge;await wait(500);
  if(!R.still){for(let i=1;i<=4;i++){if(me!=run)return;surge=Math.max(from,.6*i/4);R.redraw();await wait(70)}await wait(250)}
  const s=sick;for(let i=11;i>=0;i--){if(me!=run)return;sick=s*i/12;R.redraw();if(!R.still)await wait(130)}surge=0}};
})();

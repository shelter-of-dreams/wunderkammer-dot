/* 중독된 눈: 화면이 가로 띠로 끊겨 옆으로 밀려 보인다(12-23 사용자가 셋 중 고름). guest.js 가 켜고 끈다.
   저절로 움직이지 않는다. 커서를 움직일 때만 띠의 일부가 옮겨 가고, 나을 때는 띠가 하나씩 제자리로 돌아온다 */
(()=>{
let rows=null,sick=0,R=null,run=0,px=0,py=0,over=null,last=0,was=0;
const wait=ms=>new Promise(r=>setTimeout(r,ms)),sheet=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const rnd=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)},phase=()=>R?.still?0:Math.floor(px/70)+Math.floor(py/70)*3;
function slip(x,src,w,h,fill){const D=new Int8Array(h);x.clearRect(0,0,w,h);if(fill)x.drawImage(src,0,0);const f=phase();   // fill: 띠가 밀려난 화면 끝이 비지 않게
 for(let y=0,n=0;y<h;n++){const b=5+Math.floor(rnd(n)*20),d=rnd(n+90)<sick?Math.round((rnd(n+40+(n%3?0:f))-.5)*26):0;x.drawImage(src,0,y,w,b,d,y,w,b);D.fill(d,y,y+b);y+=b}return D}
const room=sheet(1,1),small=sheet(1,1),size=(c,w,h)=>{if(c.width!=w||c.height!=h){c.width=w;c.height=h}return c.getContext('2d')};
// 꺼내 든 유물은 따로 된 캔버스라 위에 한 장을 덮는다
function tick(t){requestAnimationFrame(tick);if(t-last<70||!sick&&!was)return;last=t;was=sick;const g=window.__dot?.held,H=document.querySelector('#held'),hc=H.querySelector('canvas');
 if(!over){over=sheet(1,1);over.setAttribute('aria-hidden','true');over.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated';H.append(over)}
 const on=!!g&&sick>0;hc.style.opacity=on?0:1;over.style.display=on?'block':'none';if(!on)return;
 const w=g.F.w,h=g.F.h,s=size(small,w,h);s.imageSmoothingEnabled=false;s.clearRect(0,0,w,h);s.drawImage(hc,0,0,hc.width,hc.height,0,0,w,h);slip(size(over,w,h),small,w,h)}
let pf=0;addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;if(sick&&phase()!=pf){pf=phase();R.redraw()}});
window.EYE={start(r){R=r;requestAnimationFrame(tick)},set(v){run++;sick=v;R.redraw()},
 see(low){if(!sick){rows=null;return low}rows=slip(size(room,low.width,low.height),low,low.width,low.height,true);return room},
 // 화면에서 누른 칸을 밀리기 전 칸으로 되돌린다. 마지막에 그린 띠의 값을 쓰고, 띠가 밀려난 끝(제 그림이 비치는 곳)은 그대로 둔다
 unslip(x,y){const u=x-(rows?.[y]??0);return u<0||u>=room.width?x:u},
 // 이미 나았으면 아무 일도 없다. 낫는 도중이면 지금 어긋난 만큼에서 이어 줄인다
 async cure(){if(!sick)return;const me=++run,from=sick;await wait(500);for(let i=11;i>=0;i--){if(me!=run)return;sick=from*i/12;R.redraw();if(!R.still)await wait(130)}}};
})();

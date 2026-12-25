/* 태양계 모형 시계(굽기/play_orrery.py)의 지구와 달. 시계에서 빠져나온 지구는 방 그림이 아니라 화면 위의 작은 캔버스(#orb)에 그린다.
   한 번 나오면 카드를 닫아도 방에 떠서 천천히 돈다. 저절로 움직이는 것은 촛불과 이것뿐이다. room.js 가 부른다 */
window.ORB=R=>{
const $=s=>document.querySelector(s),wait=ms=>new Promise(r=>setTimeout(r,ms)),mod=(a,n)=>(a%n+n)%n,mix=(a,b,t)=>a+(b-a)*t,smooth=u=>u*u*(3-2*u);
const S=[210,150],el=document.createElement('canvas'),x=el.getContext('2d');el.id='orb';el.setAttribute('aria-hidden','true');el.style.cssText='inset:auto;display:none;pointer-events:none';$('#tip').before(el);
let D=null,I=null,set=null,out=false,mode='',phi=0,moon=0,rot=0,speed=0,u=0,L=null,from=null,done=null,last=0,drawn=0;
const ready=o=>set??=Promise.all(['go_moon','go_lit','orb_moon','orb_lit','away'].map(n=>R.load(`img/play/orrery_${n}.png`))).then(im=>{D=o;I=im},e=>{set=null;throw e});
// 단위는 방의 도트. 시계를 들고 있으면 시계를 가운데 두고, 아니면 방 전체를 크게 돈다. 방 전체 화면에서는 작다
function room(){const q=R.scale(),W=innerWidth/q,H=innerHeight/q,h=R.held()?.o.orb&&innerWidth>960;return{x:h?(innerWidth-510)/2/q:W/2,y:H*(h?.46:.42),a:h?(innerWidth-510)/2/q-46:Math.min(W/2-70,290),b:H*(h?.25:.26),t:H*.07,k:R.view()=='room'&&!R.held()?.62:1}}
// 지구가 드나드는 자리: 들고 있는 시계의 고리 앞. 시계를 내려놓았으면 진열장의 시계
function gate(){const q=R.scale();if(R.held()?.o.orb){const r=$('#held canvas').getBoundingClientRect(),k=r.width/360/q,e=D.end;return[r.left/q+e[0]*k,r.top/q+e[1]*k,e[2]*k,(e[3]-e[0])*k,(e[4]-e[1])*k]}const p=R.shelf();return[p[0]/q,p[1]/q-20,8,-14,-4]}
function step(ms){if(!out)return;requestAnimationFrame(step);const gap=mode||speed>.5?42:85;if(ms-drawn<gap)return;const dt=Math.min(.12,(ms-last)/1000);last=drawn=ms;
 if(mode=='back'){speed=Math.max(-2.6,speed-dt*3.4);const s=mod(phi,2*Math.PI);if(from||speed<-1.6&&s>.5&&s<2.4){from=1;u=Math.min(1,u+dt/1.1);speed*=1-dt}}
 else{speed=.15+(speed-.15)*Math.exp(-dt/3);if(u<1){u=Math.min(1,u+dt/1.3);if(u==1)mode=''}}
 phi+=speed*dt;moon+=(.5+Math.abs(speed)*.9)*Math.sign(speed)*dt;rot+=(26+Math.abs(speed)*60)*Math.sign(speed)*dt;
 const T=room();for(const k in T)L[k]+=(T[k]-L[k])*Math.min(1,dt*1.6);
 paint();if(mode=='back'&&u==1)land()}
function paint(){const c=Math.cos(phi),s=Math.sin(phi),g=mode?gate():null,w=mode=='back'?1-smooth(u):smooth(u),near=(s+1)/2;
 let X=L.x+L.a*c,Y=L.y+L.b*s-L.t*c,r=mix(19,35,near)*L.k,mx=Math.cos(moon)*r*2.2,my=Math.sin(moon)*r*.75-Math.cos(moon)*r*.5;
 if(g){X=mix(g[0],X,w);Y=mix(g[1],Y,w);r=mix(g[2],r,w);mx=mix(g[3],mx,w);my=mix(g[4],my,w)}
 const h=R.held(),front=h?.o.orb&&(s>0||mode&&w<.75),q=R.scale(),Q=Math.ceil(q*(devicePixelRatio||1)),im=I[2+(R.bright()?1:0)],row=D.rows.reduce((a,b)=>Math.abs(b[0]-r)<Math.abs(a[0]-r)?b:a),n=2*row[0]+4,m=2*row[2]+4;
 if(el.width!=S[0]*Q){el.width=S[0]*Q;el.height=S[1]*Q}
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,el.width,el.height);x.setTransform(Q,0,0,Q,0,0);x.imageSmoothingEnabled=false;
 const E=()=>x.drawImage(im,mod(Math.round(rot*D.turn/360),D.turn)*n,row[1],n,n,S[0]/2-n/2,S[1]/2-n/2,n,n),M=()=>x.drawImage(im,D.turn*n,row[1],m,m,Math.round(S[0]/2+mx-m/2),Math.round(S[1]/2+my-m/2),m,m);
 if(Math.sin(moon)<0){M();E()}else{E();M()}
 const at=front?$('#card'):$('#tip');if(el.nextElementSibling!=at)at.before(el);
 el.style.filter=h&&!h.o.orb?'brightness(.3)':'';el.style.width=S[0]*q+'px';el.style.height=S[1]*q+'px';el.style.left=(Math.round(X)-S[0]/2)*q+'px';el.style.top=(Math.round(Y)-S[1]/2)*q+'px'}
function fly(){out=true;mode='go';u=0;phi=.1;moon=3.5;rot=100;speed=1.9;L=room();from=null;last=drawn=performance.now();el.style.display='block';R.redraw();if(R.calm){mode='';u=1;phi=.7;speed=0;paint()}else requestAnimationFrame(step)}
function land(){out=false;mode='';el.style.display='none';R.redraw();done?.();done=null}
function home(){if(!out)return Promise.resolve();const p=new Promise(r=>done=r);if(R.calm)land();else{mode='back';u=0;from=null}return p}
addEventListener('resize',()=>{if(out&&R.calm){L=room();paint()}});
// 시계를 n 바퀴 돌린다. w 는 시간의 몫(0~1)을 돌아간 몫으로 바꾼다
async function turn(g,ok,n,ms,w){const f=g.f,t0=performance.now();for(;ok();){const t=Math.min(1,(performance.now()-t0)/ms);g.f=mod(Math.round(f+w(t)*n*D.n),D.n);R.show();if(t==1)return;await new Promise(requestAnimationFrame)}}
const up=t=>t*t*(1.6-.6*t),slow=t=>1-(1-t)**2,rush=t=>t<.8?t**2.2/.8**2.2*.84:.84+.16*(1-((1-t)/.2)**2);
async function gateway(g,ok,L){for(const i of L){if(!ok())return;g.p=D.n+i;R.show();await wait(62)}}
const steps=()=>[...Array(D.out).keys()];
async function play(g,w,ok){const o=g.o.states,part=D.go/D.n;
 if(R.calm){if(w==o[0]){g.f=9;R.show();await wait(1200);if(ok()){g.f=0;R.show()}}else if(w==o[1]){g.f=D.go;fly();R.show()}else{home();g.f=0;R.show()}return}
 if(w==o[0])return turn(g,ok,3,6200,rush);
 if(w==o[1]){await turn(g,ok,1+part,2000,t=>t<.75?up(t/.75)*.8:.8+.2*slow((t-.75)/.25));await gateway(g,ok,steps());if(!ok())return;delete g.p;fly();return turn(g,ok,1,2300,slow)}
 let back=false;home().then(()=>back=true);await turn(g,ok,-1,1500,up);while(ok()&&!back)await turn(g,ok,-1,900,t=>t);if(!ok())return;
 await gateway(g,ok,steps().reverse());if(!ok())return;delete g.p;await turn(g,ok,-1-part,2400,slow)}
return{ready,play,flying:()=>mode!='',get out(){return out},
 // 도는 도중에 카드를 닫았다. 하던 일은 방에서 마저 한다
 cut(o,w){if(w==o.states[1]&&!out)fly();if(w==o.states[2]&&out&&mode!='back')home()},
 // 고리 속의 지구와 달. 나가고 없으면 그리지 않는다
 patch(c,g,l){const i=g.p??(out?-1:g.f);if(i<0)return;const[a,b]=D.at[i];c.drawImage(I[l],i%D.cols*D.w,Math.floor(i/D.cols)*D.h,D.w,D.h,a,b,D.w,D.h)},
 // 진열장의 작은 시계에서도 지구가 빠진다
 shelf(c,v,l){if(!out||v!='case')return;const[a,b,w,h]=D.away;c.drawImage(I[4],l*w,0,w,h,a,b,w,h)}}};

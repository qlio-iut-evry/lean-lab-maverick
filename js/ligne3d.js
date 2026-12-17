// Vue 3D de la ligne Lean Lab : modules Vention repris de la visite virtuelle usine 4.0 (Porte ouverte QLIO)
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const R=new THREE.WebGLRenderer({antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;
R.domElement.style.cssText='width:100%;height:100%;display:block;touch-action:none';
const scene=new THREE.Scene();scene.background=new THREE.Color(0xeceef3);
scene.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
const cam=new THREE.PerspectiveCamera(38,2,.1,200);
const ctl=new OrbitControls(cam,R.domElement);ctl.enableDamping=true;ctl.maxPolarAngle=Math.PI/2.05;ctl.minDistance=2;ctl.maxDistance=40;
scene.add(new THREE.HemisphereLight(0xdfe8ff,0x8a7f70,.7));
const sun=new THREE.DirectionalLight(0xfff3e0,2.2);sun.position.set(6,12,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,far:40});sun.shadow.bias=-.0004;scene.add(sun);

const mat=(c,r=.5,m=0,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
const AL=mat(0x1c2b4a,.38,.55),AD=mat(0x243659,.4,.5),BK=mat(0x1b1c1e,.5,.2),RL=mat(0xd8dde2,.2,.9),TOP=mat(0x161718,.42,.25),
 PL=mat(0xb9bec4,.35,.75),LED=mat(0xffffff,.3,0,{emissive:0xffffff,emissiveIntensity:1.2}),
 BLUE=mat(0x1f63c6,.5),RED=mat(0xd32f2f,.45),YEL=mat(0xf2c200,.5),HV=mat(0xf6d21a,.55),SKIN=mat(0xe0b08f,.7),PANTS=mat(0x2b3442,.8),KART=mat(0xd0181c,.42,.05),TIRE=mat(0x141416,.85),ALU=mat(0xd9dde2,.3,.75);
const box=(w,h,d,m,x,y,z,p,sh=true)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;p.add(o);return o};
const rbox=(w,h,d,m,x,y,z,p,r=.02)=>{const o=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,r),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const cyl=(rt,rb,h,m,x,y,z,p,seg=18)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};
const caster=(p,x,z)=>{cyl(.03,.03,.025,BK,x,.03,z,p,12).rotation.z=Math.PI/2;box(.04,.04,.04,AD,x,.07,z,p,false)};
const bin=(p,w,h,d,m,x,y,z)=>{const t=.008;box(w,t,d,m,x,y-h/2,z,p);[-1,1].forEach(a=>{box(t,h,d,m,x+a*w/2,y,z,p);box(w,h*(a<0?1:.5),t,m,x,y-(a<0?0:h/4),z+a*d/2,p)})};
const cvTex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t};

// sol béton + quadrillage
const floor=new THREE.Mesh(new THREE.PlaneGeometry(60,60),mat(0xd9d6cf,.9));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const grid=new THREE.GridHelper(60,60,0xbab6ad,0xc9c5bc);grid.position.y=.002;scene.add(grid);
const zone=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat(0x2f9e6e,.6,0,{transparent:true,opacity:.14,depthWrite:false}));zone.rotation.x=-Math.PI/2;zone.position.y=.006;scene.add(zone);
const zoneEdge=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1,1)),new THREE.LineBasicMaterial({color:0x2f9e6e}));zoneEdge.rotation.x=-Math.PI/2;zoneEdge.position.y=.01;scene.add(zoneEdge);

const label=(t,col='#0b0b10',fg='#fff',sc=.9)=>{const mc=document.createElement('canvas').getContext('2d');mc.font='bold 46px Inter,Arial';const W=Math.ceil(mc.measureText(t).width+60);
 const tex=cvTex(W,96,(c,w,h)=>{c.font='bold 46px Inter,Arial';c.fillStyle=col;c.beginPath();c.roundRect(4,14,w-8,68,34);c.fill();c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,50)});
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,depthTest:false}));s.scale.set(sc*W/96*.42,sc*.42,1);s.renderOrder=10;return s};

// ---------- modules ----------
function conveyor(full){const m=new THREE.Group(),W=.81,D=.63;
 [-1,1].forEach(a=>box(W,.08,.04,AL,0,.96,a*(D/2-.02),m));
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{box(.04,.9,.04,AL,a*(W/2-.05),.48,b*(D/2-.05),m);caster(m,a*(W/2-.05),b*(D/2-.05))});
 box(W-.1,.04,.04,AL,0,.25,0,m);
 for(let i=0;i<10;i++){const r=cyl(.022,.022,D-.07,RL,-W/2+.05+i*(W-.1)/9,.985,0,m,10);r.rotation.x=Math.PI/2}
 if(full!==undefined){const t=new THREE.Group();t.position.y=1.007;m.add(t);rbox(.77,.02,.59,PL,0,0,0,t,.008);
  [[-.3,-.16],[-.3,.16]].forEach(([x,z])=>box(.06,.05,.06,AD,x,.035,z,t));
  if(full){box(.5,.04,.04,ALU,0,.04,-.08,t);box(.5,.04,.04,ALU,0,.04,.12,t);rbox(.16,.05,.24,KART,-.05,.1,.02,t,.02);
   [[-.24,-.16],[.24,-.16],[-.24,.2],[.24,.2]].forEach(([a,b])=>{const w=cyl(.07,.07,.04,TIRE,a,.08,b,t,18);w.rotation.x=Math.PI/2})}}
 return m}
function turntable(){const m=new THREE.Group(),W=.63;
 [-1,1].forEach(a=>{box(W,.08,.04,AL,0,.96,a*(W/2-.02),m);box(.04,.08,W,AL,a*(W/2-.02),.96,0,m)});
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{box(.04,.9,.04,AL,a*(W/2-.05),.48,b*(W/2-.05),m);caster(m,a*(W/2-.05),b*(W/2-.05))});
 cyl(.06,.08,.06,BK,0,.93,0,m,20);const tt=new THREE.Group();tt.position.y=.975;m.add(tt);cyl(.29,.29,.02,TOP,0,0,0,tt,40);
 for(let i=0;i<9;i++){const r=cyl(.02,.02,.5,RL,0,.022,-.24+i*.06,tt,10);r.rotation.z=Math.PI/2}
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.29,.012,8,40),YEL);ring.rotation.x=Math.PI/2;ring.position.y=.012;tt.add(ring);m.userData.spin=tt;return m}
const loader=new THREE.TextureLoader();
const kpiTex=k=>cvTex(512,330,(c,w,h)=>{c.fillStyle='#0d1420';c.fillRect(0,0,w,h);c.fillStyle='#2563ff';c.fillRect(0,0,w,44);c.fillStyle='#fff';c.font='bold 26px Inter,Arial';c.fillText('INDICATEURS · P'+k,14,31);
 [['Takt','15:00'],['Cycle',['14:15','13:18','14:15','14:15','13:18','13:18','14:15','15:12'][k-1]],['Bon 1er coup',['96 %','92 %','88 %','95 %','90 %','97 %','93 %','89 %'][k-1]]].forEach(([n,v],i)=>{const y=70+i*86;c.fillStyle='#9fb0c8';c.font='22px Inter,Arial';c.fillText(n,14,y+20);c.fillStyle='#fff';c.font='bold 40px Inter,Arial';c.fillText(v,14,y+62);
  c.fillStyle='#1f2a3c';c.fillRect(220,y+30,270,26);c.fillStyle=(k==8&&i==1)?'#e8175d':'#00a862';c.fillRect(220,y+30,270*(.6+((k*7+i*3)%4)/10),26)})});
function potence(k,img){const m=new THREE.Group(),L=.8;
 [-1,1].forEach(a=>{box(.045,1.755,.045,AL,a*L/2,.8775,0,m);box(.05,.04,.5,AL,a*L/2,.05,0,m);caster(m,a*L/2,.22);caster(m,a*L/2,-.22)});
 box(L+.05,.045,.045,AL,0,1.755,0,m);box(L-.04,.025,.06,AD,0,1.73,.05,m);box(L-.1,.006,.05,LED,0,1.715,.05,m,false);
 const sh=new THREE.Group();sh.position.set(0,1.12,.14);sh.rotation.x=.35;m.add(sh);box(.675,.015,.33,TOP,0,0,0,sh);
 [BLUE,RED,BLUE,YEL].forEach((c,q)=>bin(sh,.14,.08,.2,c,-.24+q*.16,.045,0));
 box(.45,.02,.02,AD,0,1.35,.05,m);box(.45,.02,.02,AD,0,1.47,.05,m);
 const mes=loader.load(img);mes.colorSpace=THREE.SRGBColorSpace;
 [[-.2,mes],[.2,kpiTex(k)]].forEach(([sx,t])=>{const sc=new THREE.Group();sc.position.set(sx,1.5,.08);sc.rotation.x=-.15;sc.rotation.y=-sx*.5;m.add(sc);box(.36,.24,.025,BK,0,0,0,sc);
  const sm=new THREE.Mesh(new THREE.PlaneGeometry(.33,.21),new THREE.MeshBasicMaterial({map:t}));sm.position.z=.013;sc.add(sm)});
 return m}
function rack(){const m=new THREE.Group(),W=.9,D=1.107;
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{box(.04,1.35,.04,AL,a*(W/2-.02),.675,b*(D/2-.02),m);caster(m,a*(W/2-.05),b*(D/2-.05))});
 [.35,.75,1.15].forEach((y,k)=>{const s=new THREE.Group();s.position.set(0,y,0);s.rotation.z=-.16;m.add(s);box(W-.04,.02,D-.04,TOP,0,0,0,s);
  for(let i=0;i<4;i++)bin(s,.28,.12,.24,[BLUE,RED,YEL][k],0,.07,-D/2+.16+i*.26)});return m}
function table(k){const m=new THREE.Group();rbox(1,.03,1,TOP,0,.975,0,m,.01);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{box(.04,.95,.04,AL,a*.46,.48,b*.46,m);caster(m,a*.46,b*.46)});box(.92,.03,.92,AD,0,.25,0,m);
 if(k==1){box(.3,.004,.21,mat(0xf8f8f4,.8),-.15,.993,.1,m,false);for(let i=0;i<3;i++)rbox(.62,.02,.8,PL,.05,.25+.04+i*.035,0,m,.005)}
 else{const g=new THREE.Group();g.position.set(0,1.0,0);m.add(g);rbox(.55,.06,.22,KART,0,.12,0,g,.03);rbox(.2,.22,.2,KART,-.12,.25,0,g,.04);
  [[-.25,-.16],[.25,-.16],[-.25,.16],[.25,.16]].forEach(([a,b])=>{const w=cyl(.1,.1,.06,TIRE,a,.1,b,g,20);w.rotation.x=Math.PI/2});box(.04,.35,.04,ALU,.24,.3,0,g)}
 return m}
function person(){const g=new THREE.Group();
 [-1,1].forEach(a=>{box(.13,.82,.15,PANTS,a*.09,.41,0,g);box(.14,.07,.26,BK,a*.09,.035,.04,g)});
 rbox(.42,.6,.24,HV,0,1.12,0,g,.06);box(.43,.035,.25,mat(0xe0e4ea,.3,.6),0,1.0,0,g);box(.43,.035,.25,mat(0xe0e4ea,.3,.6),0,1.25,0,g);
 [-1,1].forEach(a=>{const ar=rbox(.1,.55,.11,HV,a*.26,1.1,.06,g,.04);ar.rotation.x=-.5});
 cyl(.05,.05,.08,SKIN,0,1.47,0,g);const hd=new THREE.Mesh(new THREE.SphereGeometry(.11,20,16),SKIN);hd.position.y=1.6;hd.castShadow=true;g.add(hd);
 const cap=new THREE.Mesh(new THREE.SphereGeometry(.115,20,10,0,Math.PI*2,0,Math.PI/2),mat(0x2563ff,.5));cap.position.y=1.62;g.add(cap);
 box(.16,.03,.04,mat(0x111111,.2,.2,{transparent:true,opacity:.6}),0,1.61,.1,g);return g}

// ---------- registre des modules ----------
const ROOT=new THREE.Group();scene.add(ROOT);const MOD={};
const IMG=p=>{const first={1:1,2:11,3:20,4:28,5:38,6:45,7:51,8:61}[p];return 'img/etapes/'+String(first).padStart(2,'0')+'.jpg'};
function get(id,mk){if(!MOD[id]){const o=mk();o.userData.id=o.userData.id||id;o.traverse(x=>x.userData.pick=id);ROOT.add(o);MOD[id]=o;o.userData.t=null}return MOD[id]}
for(let p=1;p<=8;p++){get('P'+p,()=>conveyor(p%3!=0));get('F'+p,()=>conveyor(p%2==0?false:undefined));get('pot'+p,()=>potence(p,IMG(p)));get('op'+p,person);
 const l=label('P'+p,'#2563ff');l.position.y=2.15;MOD['pot'+p].add(l)}
['A1','A2'].forEach(id=>get(id,turntable));['R1','R2','R3'].forEach(id=>get(id,rack));get('T1',()=>table(1));get('T3',()=>table(3));
const riskL={};
// sélection : anneau jaune au sol + flèche
const selRing=new THREE.Mesh(new THREE.RingGeometry(.62,.72,48),new THREE.MeshBasicMaterial({color:0xffc21a,side:THREE.DoubleSide}));selRing.rotation.x=-Math.PI/2;selRing.position.y=.015;selRing.visible=false;scene.add(selRing);
const arrow=new THREE.Mesh(new THREE.ConeGeometry(.12,.3,20),mat(0xffc21a,.4,0,{emissive:0xffb000,emissiveIntensity:.4}));arrow.rotation.x=Math.PI;arrow.visible=false;scene.add(arrow);

let ST={shape:null,sel:null,risk:false,view:null},host=null,first=true;
function apply(S){const L=window.LAY3D(S.shape),on=new Set();
 const [cx,cz]=L.center;
 const put=(id,x,z,ry)=>{const o=MOD[id];if(!o)return;on.add(id);o.userData.t=[x-cx,z-cz,ry];if(first||!o.visible){o.position.set(x-cx,0,z-cz);o.rotation.y=ry}o.visible=true};
 L.forEach(m=>{if(m.kind=='work'){put(m.id,m.x,m.z,m.ry);put('pot'+m.poste,m.x-m.nx*.62,m.z-m.nz*.62,m.ry+(Math.PI));put('op'+m.poste,m.x+m.nx*.7,m.z+m.nz*.7,m.ry+Math.PI)}
  else put(m.id,m.x,m.z,m.ry)});
 // la potence regarde l'opérateur : son avant (z+) pointe vers la normale
 L.forEach(m=>{if(m.kind=='work'){const a=Math.atan2(m.nx,m.nz);MOD['pot'+m.poste].userData.t[2]=a;MOD['op'+m.poste].userData.t[2]=a+Math.PI;if(first){MOD['pot'+m.poste].rotation.y=a;MOD['op'+m.poste].rotation.y=a+Math.PI}}});
 Object.keys(MOD).forEach(id=>{if(!on.has(id))MOD[id].visible=false});
 zone.scale.set(L.size[0],L.size[1],1);zoneEdge.scale.set(L.size[0],L.size[1],1);
 // risques
 Object.entries(window.RISK3D||{}).forEach(([p,t])=>{if(!riskL[p]){riskL[p]=label('! '+t,'#e8175d','#fff',.8);riskL[p].position.y=2.55;MOD['pot'+p.slice(1)].add(riskL[p])}riskL[p].visible=!!S.risk});
 // sélection
 const sm=L.find(m=>m.id==S.sel);if(sm){selRing.visible=arrow.visible=true;const r=Math.max(sm.w,sm.d)*.62+.12;selRing.scale.setScalar(r/.67);selRing.position.set(sm.x-cx,.015,sm.z-cz);arrow.position.set(sm.x-cx,2.0,sm.z-cz)}else selRing.visible=arrow.visible=false;
 if(S.view!=ST.view||S.shape!=ST.shape){const s=Math.max(L.size[0],L.size[1]);
  if(S.view=='top'){tw={p:new THREE.Vector3(0,s*1.35+2,.01),t:new THREE.Vector3(0,0,0)}}
  else if(S.view=='op'){const w=L.find(m=>m.id=='P2');tw={p:new THREE.Vector3(w.x-cx+w.nx*2.6+w.dx*1.2,1.85,w.z-cz+w.nz*2.6+w.dz*1.2),t:new THREE.Vector3(w.x-cx,1.1,w.z-cz)}}
  else tw={p:new THREE.Vector3(s*.55,s*.62+1.5,s*.75+1),t:new THREE.Vector3(0,.5,0)};
  if(first){cam.position.copy(tw.p);ctl.target.copy(tw.t);tw=null}}
 first=false;ST={...S};}
let tw=null;
function resize(){if(!host)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
new ResizeObserver(resize).observe(document.body);
// clic : sélection d'un module
const ray=new THREE.Raycaster(),ptr=new THREE.Vector2();let down=null;
R.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
R.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;const r=R.domElement.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ptr,cam);
 const hit=ray.intersectObjects(ROOT.children,true).find(i=>i.object.visible&&i.object.userData.pick);if(!hit)return;let id=hit.object.userData.pick;
 if(/^pot|^op/.test(id))id='P'+id.replace(/\D/g,'');window.onPick3D?.(id)});
const clock=new THREE.Clock();
function loop(){requestAnimationFrame(loop);if(!R.domElement.isConnected)return;const dt=Math.min(clock.getDelta(),.05);
 Object.values(MOD).forEach(o=>{const t=o.userData.t;if(!t||!o.visible)return;const k=1-Math.pow(.002,dt);o.position.x+=(t[0]-o.position.x)*k;o.position.z+=(t[1]-o.position.z)*k;let d=t[2]-o.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));o.rotation.y+=d*k;if(o.userData.spin)o.userData.spin.rotation.y+=dt*.6});
 if(tw){const k=1-Math.pow(.01,dt);cam.position.lerp(tw.p,k);ctl.target.lerp(tw.t,k);if(cam.position.distanceTo(tw.p)<.02)tw=null}
 if(arrow.visible)arrow.position.y=2.0+Math.sin(clock.elapsedTime*4)*.08;
 ctl.update();R.render(scene,cam)}
loop();
window.L3D={mount(el,S){if(!el)return;host=el;el.textContent='';el.appendChild(R.domElement);resize();apply(S)}};
const el=document.getElementById('l3d');if(el&&window.OB3D)window.L3D.mount(el,window.OB3D);

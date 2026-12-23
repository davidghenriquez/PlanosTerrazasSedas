/* Terrazas de las Sedas · visor 3D de viviendas (three.js r147) */
{
const WH=2.6;let W=1,H=1,CX=0,CZ=0,U=null;

const view=document.getElementById('view'),labels=document.getElementById('labels');
const R=new THREE.WebGLRenderer({antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
R.outputEncoding=THREE.sRGBEncoding;
view.appendChild(R.domElement);
const S=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(45,1,0.05,200);
const ctl=new THREE.OrbitControls(cam,R.domElement);
ctl.enableDamping=true;ctl.screenSpacePanning=false;ctl.keys={};ctl.maxPolarAngle=Math.PI*0.495;ctl.minDistance=0.5;ctl.maxDistance=90;

const hemi=new THREE.HemisphereLight(0xffffff,0xb8b2a4,0.75);S.add(hemi);
const sun=new THREE.DirectionalLight(0xfff3df,0.85);
sun.position.set(CX-9,16,CZ+9);sun.target.position.set(CX,0,CZ);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:50});
sun.shadow.bias=-0.0006;
S.add(sun,sun.target);

/* Base: losa, plano en el suelo y suelos por estancia (se rehacen al cambiar de vivienda) */
const slab=new THREE.Mesh(new THREE.BoxGeometry(1,0.2,1),new THREE.MeshStandardMaterial({color:0xd6d3ca,roughness:1}));
slab.receiveShadow=true;S.add(slab);
const planMat=new THREE.MeshStandardMaterial({roughness:1});
const plan=new THREE.Mesh(new THREE.PlaneGeometry(1,1),planMat);
plan.rotation.x=-Math.PI/2;plan.receiveShadow=true;S.add(plan);
let fl=new THREE.Group();S.add(fl);fl.visible=false;
const loader=new THREE.TextureLoader(),texCache={};

const parts={w:[[0,WH,'wall']],v:[[0,.95,'wall'],[.95,2.15,'glass'],[2.15,2.33,'alu'],[2.33,WH,'wall']],g:[[0,2.25,'glass'],[2.25,2.45,'alu'],[2.45,WH,'wall']],
  d:[[2.1,WH,'wall']],e:[[0,2.1,'door'],[2.1,WH,'wall']],r:[[0,.25,'wall'],[.25,1.05,'glass']],c:[[0,1.8,'slat']],f:[[0,2.25,'frost'],[2.25,2.3,'alu']],t:[[0,2.42,'glass'],[2.42,2.46,'alu']],k:[[0,WH,'wall']]};
let openK=false,cut=WH;
/* Suelos con textura: tarima de roble y baldosa con junta */
const tileCache={};
function floorTile(c){return tileCache[c]||(tileCache[c]=canvasTex((x,S)=>{x.fillStyle=c;x.fillRect(0,0,S,S);const r=rnd(c.length*97);
  for(let i=0;i<3000;i++){x.globalAlpha=.06;x.fillStyle=r()<.5?'#ffffff':'#000000';x.fillRect(r()*S,r()*S,2,2)}
  x.globalAlpha=.35;x.strokeStyle='#9c978d';x.lineWidth=3;x.strokeRect(0,0,S,S);x.globalAlpha=1},256))}

function box(g,x1,z1,x2,z2,y0,y1,mat,edges){
  const geo=new THREE.BoxGeometry(x2-x1,y1-y0,z2-z1);
  const m=new THREE.Mesh(geo,mat);m.position.set((x1+x2)/2,(y0+y1)/2,(z1+z2)/2);
  m.castShadow=mat!==M.glass;m.receiveShadow=true;g.add(m);
  if(edges){const e=new THREE.LineSegments(new THREE.EdgesGeometry(geo),M.edge);e.position.copy(m.position);g.add(e)}
}
let walls=new THREE.Group();S.add(walls);
function build(){
  S.remove(walls);walls.traverse(o=>o.geometry&&o.geometry.dispose());
  walls=new THREE.Group();
  for(const[t0,x1,z1,x2,z2,hg,sd,an]of U.segs){if(t0==='k'&&openK)continue;const t=t0==='kd'?(openK?'w':'d'):t0;
    const ax=(x2-x1)>=(z2-z1),A=ax?x1:z1,Bn=ax?x2:z2,N0=ax?z1:x1,N1=ax?z2:x2,NC=(N0+N1)/2;
    /* pieza a lo largo del eje del muro: a..b en el eje, n0..n1 en el grosor */
    const P=(a,b,n0,n1,y0,y1,m,e)=>{y1=Math.min(y1,cut);if(y1-y0>0.005)ax?box(walls,a,n0,b,n1,y0,y1,m,e):box(walls,n0,a,n1,b,y0,y1,m,e)};
    for(const[a,b,k]of parts[t]){
      if(k==='glass'){P(A,Bn,NC-.012,NC+.012,a,b,M.glass,false);
        /* carpintería de aluminio negro: marco, travesaños y hojas correderas */
        const F=.055,D=.04,n=Math.max(2,Math.round((Bn-A)/1.15));
        P(A,A+F,NC-D,NC+D,a,b,M.alu);P(Bn-F,Bn,NC-D,NC+D,a,b,M.alu);
        P(A,Bn,NC-D,NC+D,b-F,b,M.alu);P(A,Bn,NC-D,NC+D,a,a+F*(a<.1?.6:1),M.alu);
        for(let i=1;i<n;i++){const m=A+(Bn-A)*i/n;P(m-.035,m+.035,NC-D,NC+D,a,b,M.alu)}
        if(t==='v'||t==='g')for(let i=0;i<n;i++){const m=A+(Bn-A)*(i+.5)/n,s=i%2?1:-1;P(m-.01,m+.01,NC+s*D,NC+s*(D+.025),a+(b-a)*.42,a+(b-a)*.58,M.alu)}
      } else P(A,Bn,N0,N1,a,b,M[k],k!=='alu');
    }
    if(t==='d'||t==='e'){
      /* premarco y tapajuntas lacados en blanco */
      const W=.07,o=.015;
      P(A-W,A+.01,N0-o,N1+o,0,2.12,M.lac,true);P(Bn-.01,Bn+W,N0-o,N1+o,0,2.12,M.lac,true);P(A-W,Bn+W,N0-o,N1+o,2.05,2.12,M.lac,true);
      P(A+.01,Bn-.01,N0-o,N1+o,2.05,2.12,M.lac,false);
    }
    if(t==='d'&&cut>0.3){
      /* hoja abierta */
      const L=Bn-A-.03,h=Math.min(2.03,cut),gL=new THREE.BoxGeometry(L,h,.04);gL.translate(L/2,h/2,0);
      const leaf=new THREE.Mesh(gL,M.lac);leaf.castShadow=leaf.receiveShadow=true;
      const u=hg==='b'?-1:1,rad=(an||80)*Math.PI/180,hp=hg==='b'?Bn-.015:A+.015;
      let dx,dz;if(ax){dx=u*Math.cos(rad);dz=(sd||1)*Math.sin(rad)}else{dz=u*Math.cos(rad);dx=(sd||1)*Math.sin(rad)}
      const hn=NC+(sd||1)*((N1-N0)/2+.02);
      ax?leaf.position.set(hp,0,hn):leaf.position.set(hn,0,hp);leaf.rotation.y=Math.atan2(-dz,dx);walls.add(leaf);
      if(h>1.1){const kn=new THREE.Mesh(new THREE.BoxGeometry(.14,.025,.06),M.chrome);kn.position.set(L-.08,1.02,0);leaf.add(kn)}
    }
    if(t==='e'&&cut>1.1){P(Bn-.18,Bn-.04,N0-.03,N1+.03,1.0,1.03,M.chrome)}
  }
  for(const[x1,z1,x2,z2]of U.robes){const top=Math.min(2.4,cut);box(walls,x1,z1,x2,z2,0,top,M.robe,true);
    /* puertas del armario: juntas y tiradores */
    const ax=(x2-x1)>=(z2-z1),A=ax?x1:z1,Bn=ax?x2:z2,n=Math.max(2,Math.round((Bn-A)/.6));
    for(let i=1;i<n;i++){const m=A+(Bn-A)*i/n;for(const s of[-1,1]){const nn=s<0?(ax?z1:x1)-.004:(ax?z2:x2);
      ax?box(walls,m-.003,nn,m+.003,nn+.004,.03,top-.03,M.gap):box(walls,nn,m-.003,nn+.004,m+.003,.03,top-.03,M.gap);
      if(top>1.3&&i%2){const hh=[m-.06,m+.06];ax?box(walls,hh[0]-.01,nn+(s<0?-.015:0),hh[0]+.01,nn+(s<0?0:.019),.9,1.3,M.chrome):box(walls,nn+(s<0?-.015:0),hh[0]-.01,nn+(s<0?0:.019),hh[0]+.01,.9,1.3,M.chrome);
        ax?box(walls,hh[1]-.01,nn+(s<0?-.015:0),hh[1]+.01,nn+(s<0?0:.019),.9,1.3,M.chrome):box(walls,nn+(s<0?-.015:0),hh[1]-.01,nn+(s<0?0:.019),hh[1]+.01,.9,1.3,M.chrome)}}}
  }
  S.add(walls);
}

let fg=new THREE.Group();S.add(fg);let kv={c:[],a:[]};
function variant(v,fn){const g=new THREE.Group();fn(g);fg.add(g);kv[v].push(g);g.visible=(v==='a')===openK}
function dispose(g){S.remove(g);g.traverse(o=>{if(o.geometry)o.geometry.dispose()})}

/* Vistas */
let V={},lbs=[];const v3=new THREE.Vector3();
let tw=null;
function go(k){
  const[p,t]=V[k];tw={p0:cam.position.clone(),t0:ctl.target.clone(),p1:new THREE.Vector3(...p),t1:new THREE.Vector3(...t),s:performance.now()};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){cam.position.copy(tw.p1);ctl.target.copy(tw.t1);tw=null}
  document.querySelectorAll('#views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===k));
}
document.getElementById('views').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.v==='in'){setInside(true);return}if(inside)setInside(false);go(b.dataset.v)});
ctl.addEventListener('start',()=>{tw=null});

const $=i=>document.getElementById(i);
function esc(s){return String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')}
function load(key){
  U=UNITS[key]||UNITS.p6a;W=U.W;H=U.H;CX=W/2;CZ=H/2;
  $('uTitle').textContent=U.title;
  $('facts').innerHTML=U.facts.map(f=>`<div><strong>${esc(f[0])}</strong>${esc(f[1])}</div>`).join('');
  document.title='Modelo 3D '+U.title;
  slab.geometry.dispose();slab.geometry=new THREE.BoxGeometry(W+0.6,0.2,H+0.6);slab.position.set(CX,-0.101,CZ);
  plan.geometry.dispose();plan.geometry=new THREE.PlaneGeometry(W,H);plan.position.set(CX,0.002,CZ);
  if(!texCache[U.tex]){const t=loader.load(U.tex,()=>{const l=$('loading');if(l)l.remove()});t.encoding=THREE.sRGBEncoding;t.anisotropy=R.capabilities.getMaxAnisotropy();texCache[U.tex]=t}
  planMat.map=texCache[U.tex];planMat.needsUpdate=true;
  if(typeof inside!=='undefined'&&inside)setInside(false);
  const flOn=fl.visible;dispose(fl);fl=new THREE.Group();fl.visible=flOn;S.add(fl);
  for(const[x1,z1,x2,z2,c]of U.floors){
    const wood=c==='#cdb894',kit=c==='#d9d9d4',geo=new THREE.PlaneGeometry(x2-x1,z2-z1);let mt;
    if(wood||kit)mt=wood?FM.wood:FM.kit;
    else if(c==='grass'){if(!window.__grass){const S=256,cv=document.createElement('canvas');cv.width=cv.height=S;const x=cv.getContext('2d');x.fillStyle='#6f8f4e';x.fillRect(0,0,S,S);
      for(let i=0;i<5000;i++){x.fillStyle=['#5f7f40','#7fa05a','#86a762','#678a47'][i%4];x.fillRect(Math.random()*S,Math.random()*S,1.5,3)}
      const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;window.__grass=t}
      const ft=window.__grass.clone();ft.needsUpdate=true;ft.repeat.set((x2-x1)/1.5,(z2-z1)/1.5);mt=new THREE.MeshStandardMaterial({map:ft,roughness:1})}
    else{const ft=floorTile(c).clone();ft.needsUpdate=true;ft.repeat.set((x2-x1)/.9,(z2-z1)/.9);mt=new THREE.MeshStandardMaterial({map:ft,roughness:.4})}
    const m=new THREE.Mesh(geo,mt);
    m.rotation.x=-Math.PI/2;m.position.set((x1+x2)/2,kit?0.005:0.004,(z1+z2)/2);m.receiveShadow=true;fl.add(m);
    if(wood||kit)worldUV(geo,m,{userData:{size:[1,1]}});
  }
  const R2=Math.max(W,H)/2+2;sun.position.set(CX-9,16,CZ+9);sun.target.position.set(CX,0,CZ);
  Object.assign(sun.shadow.camera,{left:-R2,right:R2,top:R2,bottom:-R2});sun.shadow.camera.updateProjectionMatrix();
  /* cocina abierta solo donde hay opción */
  openK=!!U.kitchen;$('kit').hidden=!U.kitchen;
  document.querySelectorAll('#kit button').forEach(x=>x.setAttribute('aria-pressed',(x.dataset.k==='a')===openK));
  build();
  const furnOn=fg.visible;dispose(fg);fg=new THREE.Group();fg.visible=furnOn;S.add(fg);kv={c:[],a:[]};
  U.furn(fg,variant);
  labels.innerHTML=U.rooms.map(r=>`<div class="lb${r[4]?' t':''}">${esc(r[0])}${r[1]?`<span>${esc(r[1])}</span>`:''}</div>`).join('');
  lbs=[...labels.children];
  fitCeil();fillRooms();placeLamps();if(typeof setEnv==='function'&&typeof envOn!=='undefined')setEnv(envOn);
  const D=Math.max(W,H)*Math.max(1,1.1/cam.aspect);
  V={iso:[[CX-D*.36,D*.82,CZ+D*.78],[CX,0,CZ]],top:[[CX,D*1.25+3,CZ+0.01],[CX,0,CZ]],...U.views};
  cam.position.set(...V.iso[0]);ctl.target.set(...V.iso[1]);tw=null;
  document.querySelectorAll('#views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==='iso'));
  try{localStorage.setItem('sedas-unit',key)}catch(e){}
  if(location.hash.slice(1)!==key)history.replaceState(null,'','#'+key);
}
const sel=$('unit');
sel.innerHTML=Object.entries(UNITS).map(([k,u])=>`<option value="${k}">${esc(u.label)}</option>`).join('');
sel.addEventListener('change',()=>load(sel.value));
addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(UNITS[k]&&k!==sel.value){sel.value=k;load(k)}});
let start=location.hash.slice(1);if(!UNITS[start]){try{start=localStorage.getItem('sedas-unit')}catch(e){}}
if(!UNITS[start])start='p6a';sel.value=start;

function tog(id,fn){const b=document.getElementById(id);b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);fn(on)})}
tog('bFloor',on=>{plan.visible=on;fl.visible=!on});
tog('bFurn',on=>{fg.visible=on});
tog('bLab',on=>{labels.style.display=on?'':'none'});
const hCut=document.getElementById('hCut'),hOut=document.getElementById('hOut');
hCut.addEventListener('input',()=>{const v=+hCut.value;hOut.textContent=v.toFixed(1).replace('.',',')+' m';cut=v;build()});
document.getElementById('kit').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;openK=b.dataset.k==='a';
  document.querySelectorAll('#kit button').forEach(x=>x.setAttribute('aria-pressed',x===b));kv.c.forEach(g=>g.visible=!openK);kv.a.forEach(g=>g.visible=openK);build()});

/* Desplazamiento */
const mv={f:0,b:0,l:0,r:0};
const keymap={ArrowUp:'f',KeyW:'f',ArrowDown:'b',KeyS:'b',ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r'};
addEventListener('keydown',e=>{const k=keymap[e.code];if(k&&!/INPUT|TEXTAREA/.test(e.target.tagName)){mv[k]=1;tw=null;e.preventDefault()}});
addEventListener('keyup',e=>{const k=keymap[e.code];if(k)mv[k]=0});
addEventListener('blur',()=>{for(const k in mv)mv[k]=0});
document.querySelectorAll('.pad button').forEach(b=>{const k=b.dataset.m;
  b.addEventListener('pointerdown',e=>{mv[k]=1;tw=null;b.setPointerCapture(e.pointerId)});
  for(const ev of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>mv[k]=0)});
const bMode=document.getElementById('bMode');
bMode.addEventListener('click',()=>{const on=bMode.getAttribute('aria-pressed')!=='true';bMode.setAttribute('aria-pressed',on);
  ctl.mouseButtons.LEFT=on?THREE.MOUSE.PAN:THREE.MOUSE.ROTATE;ctl.mouseButtons.RIGHT=on?THREE.MOUSE.ROTATE:THREE.MOUSE.PAN;
  ctl.touches.ONE=on?THREE.TOUCH.PAN:THREE.TOUCH.ROTATE});
const fw=new THREE.Vector3(),rt=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);let last=performance.now();
function walk(dt){
  const f=mv.f-mv.b,s=mv.r-mv.l;if(!f&&!s)return;
  cam.getWorldDirection(fw);fw.y=0;if(fw.lengthSq()<1e-6)fw.set(0,0,-1);fw.normalize();rt.crossVectors(fw,up);
  const sp=Math.max(1.2,Math.min(6,cam.position.distanceTo(ctl.target)*0.6))*dt;
  const d=fw.multiplyScalar(f*sp).add(rt.multiplyScalar(s*sp));cam.position.add(d);ctl.target.add(d);
}
function size(){const w=view.clientWidth,h=view.clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
const ro=new ResizeObserver(size);ro.observe(view);size();

function loop(now){
  const dt=Math.min(0.05,(now-last)/1000);last=now;walk(dt);
  if(tw){let k=Math.min(1,(now-tw.s)/900);k=k<.5?2*k*k:1-(-2*k+2)**2/2;
    cam.position.lerpVectors(tw.p0,tw.p1,k);ctl.target.lerpVectors(tw.t0,tw.t1,k);if(k>=1)tw=null}
  ctl.update();R.render(S,cam);
  if(labels.style.display!=='none'){const w=view.clientWidth,h=view.clientHeight;
    U.rooms.forEach((r,i)=>{v3.set(r[2],0.9,r[3]).project(cam);const s=lbs[i].style;
      if(v3.z>1||Math.abs(v3.x)>1.1||Math.abs(v3.y)>1.1){s.display='none';return}
      s.display='';s.left=((v3.x+1)/2*w)+'px';s.top=((1-v3.y)/2*h)+'px'})}
  requestAnimationFrame(loop);
}
/* ---------- Diseños, acabado realista, vista desde dentro y fotos ---------- */
let envOn=false,ENV=null,wasPlan=true,inside=false,real=false,envTex=null,design={m:'blanco',e:'motiongrey',s:'viggoarce',c:'igual'};
try{Object.assign(design,JSON.parse(localStorage.getItem('sedas-design')||'{}'))}catch(e){}
const ceil=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshStandardMaterial({color:0xfbfaf7,roughness:.95,side:THREE.DoubleSide}));
ceil.rotation.x=Math.PI/2;ceil.visible=false;ceil.castShadow=true;S.add(ceil);
const lamps=new THREE.Group();S.add(lamps);
const skyTex=canvasTex((x,S)=>{const gr=x.createLinearGradient(0,0,0,S);gr.addColorStop(0,'#9cc3e6');gr.addColorStop(.62,'#d8e6ef');gr.addColorStop(1,'#f4e3cc');x.fillStyle=gr;x.fillRect(0,0,S,S)},256);
function setEnv(on){envOn=!!(on&&U.env);if(ENV){S.remove(ENV.g);S.remove(ENV.up);ENV.g.traverse(o=>o.geometry&&o.geometry.dispose());ENV.up.traverse(o=>o.geometry&&o.geometry.dispose());ENV=null}
  if(envOn){ENV=U.env();S.add(ENV.g,ENV.up);ENV.up.visible=inside}
  S.background=envOn?skyTex:null;$('bEnv').setAttribute('aria-pressed',envOn);$('bEnv').hidden=!U.env}
function fitCeil(){ceil.geometry.dispose();ceil.geometry=new THREE.PlaneGeometry(W,H);ceil.position.set(CX,WH,CZ)}
function placeLamps(){lamps.clear();if(!(real&&inside))return;
  U.rooms.filter(r=>r[1]).slice(0,8).forEach(r=>{const l=new THREE.PointLight(0xffe2b8,.32,6,2);l.position.set(r[2],2.35,r[3]);lamps.add(l)})}
function setReal(on){
  real=on;
  if(on&&!envTex){const pm=new THREE.PMREMGenerator(R);envTex=pm.fromScene(new THREE.RoomEnvironment(),0.04).texture;pm.dispose()}
  S.environment=on?envTex:null;
  R.toneMapping=on?THREE.ACESFilmicToneMapping:THREE.NoToneMapping;R.toneMappingExposure=on?.82:1;
  hemi.intensity=on?.22:.75;sun.intensity=on?1.5:.85;
  sun.shadow.mapSize.set(on?4096:2048,on?4096:2048);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
  S.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>{m.needsUpdate=true;if('envMapIntensity'in m)m.envMapIntensity=.55})});
  placeLamps();$('bReal').setAttribute('aria-pressed',on);
}
function poseTo(p,t,anim){
  const P=new THREE.Vector3(...p),T=new THREE.Vector3(...t);
  const tgt=inside?P.clone().add(T.clone().sub(P).normalize().multiplyScalar(.1)):T;
  if(anim&&!matchMedia('(prefers-reduced-motion:reduce)').matches)tw={p0:cam.position.clone(),t0:ctl.target.clone(),p1:P,t1:tgt,s:performance.now()};
  else{tw=null;cam.position.copy(P);ctl.target.copy(tgt)}
}
function roomPose(r){const p=[r[2],1.6,r[3]];let dx=CX-r[2],dz=CZ-r[3];if(dx*dx+dz*dz<1){dx=0;dz=-3}return[p,[r[2]+dx,1.1,r[3]+dz]]}
function kitchenPose(){return(U.kitchen&&!openK?U.views.kitchenClosed:U.views.kitchenOpen)||U.views.salon}
function setInside(on,pose){
  inside=on;
  Object.assign(ctl,on?{minDistance:.01,maxDistance:.2,enableZoom:false,enablePan:false,rotateSpeed:-.35,maxPolarAngle:Math.PI*.9,minPolarAngle:Math.PI*.1}
    :{minDistance:.5,maxDistance:45,enableZoom:true,enablePan:true,rotateSpeed:1,maxPolarAngle:Math.PI*.495,minPolarAngle:0});
  ceil.visible=on;if(ENV)ENV.up.visible=on;
  if(on){wasPlan=plan.visible;plan.visible=false;fl.visible=true}else{const pv=wasPlan&&$('dis').hidden;plan.visible=pv;fl.visible=!pv}
  $('bFloor').setAttribute('aria-pressed',plan.visible);
  if(on&&cut<WH){cut=WH;hCut.value=WH;hOut.textContent='2,6 m';build()}
  hCut.disabled=on;
  $('vIn').setAttribute('aria-pressed',on);$('vOut').setAttribute('aria-pressed',!on);
  $('goRoom').disabled=!on;
  document.querySelectorAll('#views button').forEach(b=>b.setAttribute('aria-pressed',on?b.dataset.v==='in':b.dataset.v==='iso'));
  if(on){if(!real)setReal(true);poseTo(...(pose||U.views.salon),true)}else poseTo(...V.iso,true);
  placeLamps();
}
function fillRooms(){$('goRoom').innerHTML='<option value="">Ir a…</option>'+(U.kitchen||U.views.kitchenOpen?'<option value="k">Cocina (vista)</option>':'')+
  U.rooms.map((r,i)=>`<option value="${i}">${esc(r[0])}</option>`).join('')}
$('goRoom').addEventListener('change',e=>{const v=e.target.value;if(v==='')return;poseTo(...(v==='k'?kitchenPose():roomPose(U.rooms[+v])),true);e.target.value=''});
/* Paleta de diseños */
function swatches(list,key){return list.map(d=>`<button class="sw" data-g="${key}" data-id="${d.id}" aria-pressed="${design[key]===d.id}"><i style="background:${d.swatch}"></i><b>${esc(d.name)}</b><small>${esc(d.code)}</small></button>`).join('')}
function drawSw(){$('swM').innerHTML=swatches(DESIGNS.mueble,'m');$('swE').innerHTML=swatches(DESIGNS.encimera,'e');$('swS').innerHTML=swatches(DESIGNS.suelo,'s');$('swC').innerHTML=swatches(DESIGNS.cocina,'c')}
function useDesign(){applyDesign(design.m,design.e);applyFloors(design.s,design.c);drawSw();try{localStorage.setItem('sedas-design',JSON.stringify(design))}catch(e){}}
function showFloors(){if(plan.visible){plan.visible=false;fl.visible=true;wasPlan=false;$('bFloor').setAttribute('aria-pressed',false)}}
$('dis').addEventListener('click',e=>{const b=e.target.closest('.sw');if(!b)return;design[b.dataset.g]=b.dataset.id;useDesign();showFloors()});
$('bDis').addEventListener('click',()=>{const p=$('dis'),on=p.hidden;p.hidden=!on;$('bDis').setAttribute('aria-pressed',on);if(on)showFloors()});
$('disX').addEventListener('click',()=>{$('dis').hidden=true;$('bDis').setAttribute('aria-pressed',false)});
$('vIn').addEventListener('click',()=>setInside(true));
$('vOut').addEventListener('click',()=>{setInside(false);showFloors()});
$('bReal').addEventListener('click',()=>setReal(!real));
$('bEnv').addEventListener('click',()=>setEnv(!envOn));
/* Fotos */
const shots=[];
const dName=()=>DESIGNS.mueble.find(d=>d.id===design.m).name+' + '+DESIGNS.encimera.find(d=>d.id===design.e).name+' · suelo '+DESIGNS.suelo.find(d=>d.id===design.s).name;
function snap(label){
  const pr=R.getPixelRatio();R.setPixelRatio(Math.min(3,Math.max(2,pr)));size();ctl.update();R.render(S,cam);
  const url=R.domElement.toDataURL('image/jpeg',.92);R.setPixelRatio(pr);size();
  shots.unshift({url,label:label||(U.title+' · '+dName())});showShots();
}
function showShots(){$('shots').hidden=false;
  $('shotGrid').innerHTML=shots.map((s,i)=>`<figure><img src="${s.url}" alt="${esc(s.label)}" data-i="${i}"><figcaption>${esc(s.label)} <a href="${s.url}" download="sedas-${i+1}.jpg">Descargar</a></figcaption></figure>`).join('')}
$('shotGrid').addEventListener('click',e=>{const f=e.target.closest('figure');if(f&&e.target.tagName==='IMG')f.classList.toggle('big')});
$('shotsX').addEventListener('click',()=>{$('shots').hidden=true});
$('bSnap').addEventListener('click',()=>snap());
$('bAll').addEventListener('click',async e=>{
  const btn=e.currentTarget;btn.disabled=true;const keep={...design},wasIn=inside,wasReal=real,p0=cam.position.clone(),t0=ctl.target.clone(),furn=fg.visible;
  fg.visible=true;if(!inside)setInside(true,kitchenPose());else poseTo(...kitchenPose(),false);if(!real)setReal(true);
  tw=null;poseTo(...kitchenPose(),false);
  const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  for(const m of DESIGNS.mueble)for(const en of DESIGNS.encimera){design.m=m.id;design.e=en.id;applyDesign(m.id,en.id);await frame();
    snap(U.title+' · '+m.name+' + '+en.name);btn.textContent=`Fotos ${shots.length}…`}
  design=keep;useDesign();fg.visible=furn;
  if(!wasIn)setInside(false);if(!wasReal)setReal(false);tw=null;cam.position.copy(p0);ctl.target.copy(t0);
  btn.disabled=false;btn.textContent='Fotos de las 9 combinaciones';
});
useDesign();

load(start);
requestAnimationFrame(loop);
}

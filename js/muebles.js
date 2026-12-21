/* Terrazas de las Sedas · materiales y biblioteca de muebles (coordenadas en metros) */
const M={
  wall:new THREE.MeshStandardMaterial({color:0xf2f0ea,roughness:.95}),
  glass:new THREE.MeshPhysicalMaterial({color:0xbfd8e2,transparent:true,opacity:.28,roughness:.05,depthWrite:false}),
  door:new THREE.MeshStandardMaterial({color:0xf7f6f2,roughness:.4}),
  slat:new THREE.MeshStandardMaterial({color:0x9b7652,roughness:.9}),
  frost:new THREE.MeshStandardMaterial({color:0xeef2f3,roughness:.35,transparent:true,opacity:.82}),
  robe:new THREE.MeshStandardMaterial({color:0xf5f4f0,roughness:.45}),
  alu:new THREE.MeshStandardMaterial({color:0x4b4f53,roughness:.45,metalness:.35}),
  lac:new THREE.MeshStandardMaterial({color:0xf7f6f2,roughness:.4}),
  gap:new THREE.MeshStandardMaterial({color:0xb9b6ae,roughness:.8}),
  chrome:new THREE.MeshStandardMaterial({color:0xc9ccce,metalness:.8,roughness:.25}),
  edge:new THREE.LineBasicMaterial({color:0x6b6a62,transparent:true,opacity:.45})
};

/* ---------- Diseños de cocina (opciones de Cocinas Antalia enviadas por la promotora) ---------- */
function canvasTex(draw,size){const c=document.createElement('canvas');c.width=c.height=size||512;draw(c.getContext('2d'),c.width);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
function rnd(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
function woodTex(base,dark,light,seed){return canvasTex((x,S)=>{const r=rnd(seed);x.fillStyle=base;x.fillRect(0,0,S,S);
  for(let i=0;i<140;i++){const y0=r()*S,a=.04+r()*.12,amp=2+r()*6,f=.004+r()*.01,ph=r()*6;
    x.strokeStyle=(r()<.6?dark:light);x.globalAlpha=a;x.lineWidth=.6+r()*2.2;
    for(const off of[0,-S,S]){x.beginPath();for(let X=-8;X<=S+8;X+=8){const Y=y0+off+Math.sin(X*f+ph)*amp;X<0?x.moveTo(X,Y):x.lineTo(X,Y)}x.stroke()}}
  for(let k=0;k<5;k++){const cx=r()*S,cy=r()*S,rx=5+r()*9;for(let j=7;j>0;j--){x.globalAlpha=.08+.05*(7-j);x.strokeStyle=dark;x.lineWidth=1.2;
    x.beginPath();x.ellipse(cx,cy,rx*j/3,rx*j/7,0,0,Math.PI*2);x.stroke()}x.globalAlpha=.55;x.fillStyle=dark;x.beginPath();x.ellipse(cx,cy,rx*.5,rx*.28,0,0,7);x.fill()}
  x.globalAlpha=1})}
function stoneTex(base,specks,veins,seed){return canvasTex((x,S)=>{const r=rnd(seed);x.fillStyle=base;x.fillRect(0,0,S,S);
  if(veins){x.filter='blur(3px)';for(let i=0;i<7;i++){x.strokeStyle=veins;x.globalAlpha=.10+r()*.12;x.lineWidth=2+r()*7;x.beginPath();
    let px=r()*S,py=0;x.moveTo(px,py);while(py<S){px+=(r()-.5)*70;py+=30+r()*40;x.lineTo(px,py)}x.stroke()}x.filter='none'}
  for(let i=0;i<9000;i++){x.fillStyle=specks[Math.floor(r()*specks.length)];x.globalAlpha=.25+r()*.6;const s=r()<.92?1+r()*1.6:2+r()*3.5;x.fillRect(r()*S,r()*S,s,s)}
  x.globalAlpha=1})}
const KM={cab:new THREE.MeshStandardMaterial({color:'#f1efe9',roughness:.5}),top:new THREE.MeshStandardMaterial({color:'#9a9a98',roughness:.32})};
KM.cab.userData.world=1;KM.top.userData.world=1;
const DESIGNS={
  mueble:[
    {id:'blanco',name:'Blanco',code:'D-3303 / D-2301',swatch:'#f4f3ef',make:()=>({map:null,color:'#f4f3ef',roughness:.45})},
    {id:'roble',name:'Roble Nudos Natural',code:'D-1302 / D-1301',swatch:'#d6b48a',make:()=>({map:woodTex('#d9b78c','#a47b4e','#ead1ac',11),color:'#ffffff',roughness:.6})},
    {id:'tabaco',name:'Roble Nudos Tabaco',code:'D-1302 / D-1301',swatch:'#94643b',make:()=>({map:woodTex('#9a6a40','#5e3b1f','#b88558',23),color:'#ffffff',roughness:.6})}],
  encimera:[
    {id:'grisexpo',name:'Gris Expo',code:'Silestone',swatch:'#6e6f71',make:()=>({map:stoneTex('#6f7072',['#4c4d4f','#8b8c8e','#5d5e60','#9a9b9c'],null,5),color:'#ffffff',roughness:.3})},
    {id:'motiongrey',name:'Motion Grey',code:'Silestone',swatch:'#d9d9d6',make:()=>({map:stoneTex('#dcdcd9',['#c4c4c1','#ededea','#b9b9b6'],'#9e9e9b',7),color:'#ffffff',roughness:.28})},
    {id:'blancomaple',name:'Blanco Maple',code:'Silestone',swatch:'#f1efea',make:()=>({map:stoneTex('#f2f0eb',['#d8d4cc','#c9c4ba','#e4e0d8','#b8b2a6'],null,9),color:'#ffffff',roughness:.28})}]
};
const texSize={cab:.9,top:.7},madeTex={};
function applyDesign(mid,eid){
  for(const[k,list,id]of[['cab',DESIGNS.mueble,mid],['top',DESIGNS.encimera,eid]]){
    const d=list.find(o=>o.id===id)||list[0],key=k+d.id;
    if(!(key in madeTex))madeTex[key]=d.make();
    const p=madeTex[key],m=KM[k];m.map=p.map;m.color.set(p.color);m.roughness=p.roughness;
    if(m.map)m.map.repeat.set(1/texSize[k],1/texSize[k]);m.needsUpdate=true}
}

/* Suelos: tarima Kaindl (lamas 1288x191) o porcelánico Viggo (1200x200 con junta) y suelo de cocina Rodano 45x45 */
function plankTex(base,dark,light,seed,img,L,Wd,grout){
  /* textura de 2 lamas de largo x 6 filas, a escala real: cubre (2L) x (6Wd) metros */
  const S=1024,c=document.createElement('canvas');c.width=S;c.height=S;const x=c.getContext('2d');
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=8;
  t.userData.size=[2*L,6*Wd];
  const draw=im=>{const r=rnd(seed),rowH=S/6,pl=S/2;x.fillStyle=grout||dark;x.fillRect(0,0,S,S);
    for(let row=0;row<6;row++){const off=((row*0.37)%1)*pl;
      for(let k=-1;k<3;k++){const x0=k*pl+off,y0=row*rowH,g=grout?3:1.2;
        x.save();x.beginPath();x.rect(x0+g/2,y0+g/2,pl-g,rowH-g);x.clip();
        if(im){const sx=r()*(im.width*.2),fl=r()<.5;x.translate(x0+(fl?pl:0),y0);x.scale(fl?-1:1,1);
          x.drawImage(im,sx,0,im.width*.8,im.height,0,0,pl,rowH)}
        else{const tone=(r()-.5)*.14;x.fillStyle=base;x.fillRect(x0,y0,pl,rowH);
          x.fillStyle=tone>0?light:dark;x.globalAlpha=Math.abs(tone)*2.2;x.fillRect(x0,y0,pl,rowH);x.globalAlpha=1;
          for(let i=0;i<22;i++){const yy=y0+r()*rowH,a=.05+r()*.12,amp=1+r()*3,f=.006+r()*.012,ph=r()*6;
            x.strokeStyle=r()<.6?dark:light;x.globalAlpha=a;x.lineWidth=.6+r()*1.8;x.beginPath();
            for(let X=x0;X<=x0+pl;X+=8){const Y=yy+Math.sin(X*f+ph)*amp;X===x0?x.moveTo(X,Y):x.lineTo(X,Y)}x.stroke()}
          if(r()<.45){const cx=x0+r()*pl,cy=y0+rowH*(.3+r()*.4),rx=3+r()*6;x.globalAlpha=.45;x.fillStyle=dark;
            x.beginPath();x.ellipse(cx,cy,rx,rx*.45,0,0,7);x.fill()}
          x.globalAlpha=1}
        x.restore();
        if(!grout){x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=1.2;x.strokeRect(x0+.6,y0+.6,pl-1.2,rowH-1.2)}}}
    t.needsUpdate=true};
  draw(null);
  if(img){const im=new Image();im.onload=()=>draw(im);im.src=img}
  return t}
function tileTex(img,base,size,grout){
  const S=512,c=document.createElement('canvas');c.width=S;c.height=S;const x=c.getContext('2d');
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=8;
  t.userData.size=[2*size,2*size];
  const draw=im=>{x.fillStyle=grout;x.fillRect(0,0,S,S);const h=S/2;
    for(let i=0;i<2;i++)for(let j=0;j<2;j++){x.save();x.translate(i*h+h/2,j*h+h/2);x.rotate((i*2+j)*Math.PI/2);
      if(im)x.drawImage(im,-h/2+1.5,-h/2+1.5,h-3,h-3);else{x.fillStyle=base;x.fillRect(-h/2+1.5,-h/2+1.5,h-3,h-3)}x.restore()}
    t.needsUpdate=true};
  draw(null);const im=new Image();im.onload=()=>draw(im);im.src=img;return t}
const FM={wood:new THREE.MeshStandardMaterial({roughness:.55}),kit:new THREE.MeshStandardMaterial({roughness:.4})};
DESIGNS.suelo=[
  {id:'evoke',name:'Roble Evoke Coast',code:'Tarima Kaindl',swatch:'#a8804f',make:()=>({map:plankTex('#ad8352','#7d5a33','#c9a273',41,null,1.288,.191),roughness:.55})},
  {id:'cordoba',name:'Roble Córdoba Crema',code:'Tarima Kaindl',swatch:'#c4a682',make:()=>({map:plankTex('#c6a986','#a08360','#dcc4a4',43,null,1.288,.191),roughness:.55})},
  {id:'artic',name:'Roble Historic Artic',code:'Tarima Kaindl',swatch:'#bfb8ad',make:()=>({map:plankTex('#c3bcb1','#97907f','#dcd6cc',47,null,1.288,.191),roughness:.55})},
  {id:'viggoroble',name:'Viggo Roble',code:'Porcelánico · mejora',swatch:'#a1876d',make:()=>({map:plankTex('#a1876d','#7b634c','#bba085',53,'img/suelo/viggo-roble.jpg',1.2,.2,'#8a7560'),roughness:.42})},
  {id:'viggoarce',name:'Viggo (Sagra) Arce',code:'Porcelánico · vuestra elección',swatch:'#c6ac91',make:()=>({map:plankTex('#c6ac91','#a58d73','#dbc6ae',59,'img/suelo/viggo-arce.jpg',1.2,.2,'#b09a80'),roughness:.42})}];
DESIGNS.cocina=[
  {id:'chalk',name:'Rodano Chalk',code:'Porcelánico 45x45',swatch:'#e9e5d9',make:()=>({map:tileTex('img/suelo/rodano-chalk.jpg','#e9e5d9',.45,'#cfcabd'),roughness:.4})},
  {id:'darkgrey',name:'Rodano Dark Grey',code:'Porcelánico 45x45',swatch:'#8d8b84',make:()=>({map:tileTex('img/suelo/rodano-dark.jpg','#8d8b84',.45,'#76746e'),roughness:.4})},
  {id:'igual',name:'Igual que la casa',code:'Continúa el suelo',swatch:'linear-gradient(135deg,#c4a682 50%,#e9e5d9 50%)',make:null}];
const madeFloor={};
function applyFloors(sid,cid){
  const s=DESIGNS.suelo.find(o=>o.id===sid)||DESIGNS.suelo[0],c=DESIGNS.cocina.find(o=>o.id===cid)||DESIGNS.cocina[0];
  const ps=madeFloor['s'+s.id]||(madeFloor['s'+s.id]=s.make());
  for(const p of[ps])p.map.repeat.set(1/p.map.userData.size[0],1/p.map.userData.size[1]);
  FM.wood.map=ps.map;FM.wood.roughness=ps.roughness;FM.wood.needsUpdate=true;
  const pc=c.make?(madeFloor['c'+c.id]||(madeFloor['c'+c.id]=c.make())):ps;
  pc.map.repeat.set(1/pc.map.userData.size[0],1/pc.map.userData.size[1]);
  FM.kit.map=pc.map;FM.kit.roughness=pc.roughness;FM.kit.needsUpdate=true}
/* UV en metros del mundo para que las lamas y baldosas salgan a escala y alineadas entre estancias */
function worldUV(geo,mesh,tex){const sz=tex.userData.size,p=geo.attributes.position,uv=geo.attributes.uv;mesh.updateMatrixWorld();const v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);uv.setXY(i,v.x/sz[0],-v.z/sz[1])}uv.needsUpdate=true}

const MC={};
function mat(c,o){const k=c+(o?JSON.stringify(o):'');return MC[k]||(MC[k]=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.8},o||{})))}
const steel={metalness:.75,roughness:.28},glossy={roughness:.18},stone={roughness:.35};
const RB=THREE.RoundedBoxGeometry;
/* Caja por extremos (x1,z1,x2,z2,y1,y2), con esquinas redondeadas opcionales */
function B(g,x1,z1,x2,z2,y1,y2,c,r,o){
  const w=x2-x1,h=y2-y1,d=z2-z1,rr=Math.min(r||0,w/2-.002,h/2-.002,d/2-.002);
  const tex=c.isMaterial&&c.userData.world;
  const geo=rr>0.004&&RB&&!tex?new RB(w,h,d,3,rr):new THREE.BoxGeometry(w,h,d);
  if(tex){/* UV en metros para que la veta y el granito no se estiren */
    const uv=geo.attributes.uv,S=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
    for(let i=0;i<uv.count;i++){const f=S[Math.floor(i/4)];uv.setXY(i,uv.getX(i)*f[0],uv.getY(i)*f[1])}}
  const m=new THREE.Mesh(geo,c.isMaterial?c:mat(c,o));
  m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);m.castShadow=m.receiveShadow=true;g.add(m);return m;
}
function Cy(g,x,z,r,y1,y2,c,o,rt){
  const m=new THREE.Mesh(new THREE.CylinderGeometry(rt??r,r,y2-y1,28),c.isMaterial?c:mat(c,o));
  m.position.set(x,(y1+y2)/2,z);m.castShadow=m.receiveShadow=true;g.add(m);return m;
}
function Sp(g,x,y,z,r,c,sy){const m=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),mat(c,{roughness:.9}));m.position.set(x,y,z);m.scale.y=sy||1;m.castShadow=true;g.add(m);return m}
/* Coloca un mueble construido en coordenadas locales (frente hacia +z) */
function put(parent,build,x,z,rot){const g=new THREE.Group();build(g);g.position.set(x,0,z);g.rotation.y=rot||0;parent.add(g);return g}

const FAB='#8e938a',FAB2='#a3a89e',WOOD='#b08a5e',OAK='#c9ad86',DARK='#2f2c29',WHITE='#f3f1ec',INK='#151515';

function sofa(w,d,n){return g=>{
  for(const sx of[-1,1])for(const sz of[-1,1])Cy(g,sx*(w/2-.09),sz*(d/2-.09),.025,0,.1,DARK);
  B(g,-w/2,-d/2,w/2,d/2,.1,.4,FAB,.04);
  B(g,-w/2,-d/2,w/2,-d/2+.2,.4,.82,FAB,.06);
  B(g,-w/2,-d/2,-w/2+.17,d/2,.4,.62,FAB,.06);B(g,w/2-.17,-d/2,w/2,d/2,.4,.62,FAB,.06);
  const iw=w-.34,cw=iw/n;
  for(let i=0;i<n;i++){const x=-iw/2+i*cw;
    B(g,x+.01,-d/2+.2,x+cw-.01,d/2-.02,.4,.53,FAB2,.05);
    B(g,x+.02,-d/2+.18,x+cw-.02,-d/2+.36,.53,.86,FAB2,.07);}
  if(n>1){B(g,-iw/2+.08,-d/2+.36,-iw/2+.48,-d/2+.48,.53,.86,'#c99a5b',.08);B(g,iw/2-.48,-d/2+.36,iw/2-.08,-d/2+.48,.53,.86,'#5f7464',.08)}
}}
function coffee(w,d){return g=>{B(g,-w/2,-d/2,w/2,d/2,.36,.41,WOOD,.015);B(g,-w/2+.04,-d/2+.04,w/2-.04,d/2-.04,.08,.1,WOOD);
  for(const sx of[-1,1])for(const sz of[-1,1])Cy(g,sx*(w/2-.06),sz*(d/2-.06),.018,0,.36,DARK);
  Cy(g,-.1,0,.07,.41,.43,'#d9d3c7');Sp(g,.15,.47,.05,.06,'#6e8a5a')}}
function rug(w,d,c){return g=>{B(g,-w/2,-d/2,w/2,d/2,.004,.014,c,.005,{roughness:1})}}
function chair(c,seat){return g=>{
  for(const sx of[-1,1])for(const sz of[-1,1])Cy(g,sx*.18,sz*.18,.017,0,.44,c);
  B(g,-.21,-.21,.21,.21,.43,.48,seat,.025);B(g,-.21,-.24,.21,-.19,.48,.9,c,.02);
}}
function dining(w,d){return g=>{
  B(g,-w/2,-d/2,w/2,d/2,.72,.76,WOOD,.01);
  for(const sx of[-1,1])for(const sz of[-1,1])B(g,sx*(w/2-.08)-.03,sz*(d/2-.12)-.03,sx*(w/2-.08)+.03,sz*(d/2-.12)+.03,0,.72,WOOD);
  Cy(g,0,0,.09,.76,.78,'#e8e2d6');Sp(g,0,.86,0,.1,'#7b9467',.8);
}}
function stool(g){Cy(g,0,0,.2,0,.025,DARK,steel);Cy(g,0,0,.022,.025,.74,DARK,steel);
  const t=new THREE.Mesh(new THREE.TorusGeometry(.15,.01,8,28),mat(DARK,steel));t.rotation.x=Math.PI/2;t.position.y=.3;g.add(t);
  Cy(g,0,0,.19,.74,.79,WOOD);B(g,-.17,-.2,.17,-.17,.79,1.0,WOOD,.015)}
function plant(h){return g=>{Cy(g,0,0,.16,0,.38,'#b8704a',{roughness:.9},.2);Cy(g,0,0,.17,.36,.37,'#4a3a2c');
  Cy(g,0,0,.02,.37,h*.65,'#5b4a35');Sp(g,0,h*.75,0,.28,'#5d7d4b',1.2);Sp(g,.15,h*.62,.08,.2,'#6c8d57');Sp(g,-.14,h*.68,-.07,.2,'#4f6e40')}}
function floorLamp(g){Cy(g,0,0,.15,0,.03,DARK,steel);Cy(g,0,0,.012,.03,1.5,DARK,steel);
  Cy(g,0,0,.2,1.42,1.72,mat('#f3e9d2',{emissive:'#f6dfaa',emissiveIntensity:.35,roughness:.9}),null,.15)}
function tvUnit(w){return g=>{
  B(g,-w/2,-.2,w/2,.2,.12,.5,'#eceae4',.01);
  for(let i=1;i<4;i++)B(g,-w/2+i*w/4-.003,.198,-w/2+i*w/4+.003,.202,.15,.47,'#b9b5ac');
  B(g,-w/2,-.2,w/2,.2,.0,.12,DARK);
  B(g,-.72,-.25,.72,-.21,.85,1.67,INK,0,glossy);
  B(g,.6,-.1,.75,.1,.5,.62,'#c9a66b',.02);Sp(g,-.9,.62,0,.1,'#6e8a5a')}}
function bed(w,l,duvet,head){return g=>{
  for(const sx of[-1,1])for(const sz of[-1,1])Cy(g,sx*(w/2-.06),sz*(l/2-.06),.025,0,.1,DARK);
  B(g,-w/2,-l/2,w/2,l/2,.1,.3,OAK,.02);
  B(g,-w/2+.02,-l/2+.02,w/2-.02,l/2-.02,.3,.52,'#fbfaf6',.06);
  B(g,-w/2-.02,-l/2+.55,w/2+.02,l/2+.02,.36,.56,duvet,.06);
  B(g,-w/2-.02,-l/2+.55,w/2+.02,-l/2+.85,.55,.6,'#ffffff',.04);
  B(g,-w/2-.02,l/2-.55,w/2+.02,l/2-.15,.56,.59,'#d8cdb6',.03);
  const n=w>1.2?2:1,pw=(w-.16)/n;
  for(let i=0;i<n;i++){const x=-w/2+.08+i*pw;B(g,x+.03,-l/2+.08,x+pw-.03,-l/2+.42,.52,.66,'#ffffff',.07)}
  if(n>1)B(g,-.22,-l/2+.36,.22,-l/2+.5,.54,.78,'#c99a5b',.07);
  B(g,-w/2-.06,-l/2-.09,w/2+.06,-l/2,0,1.12,head,.04);
}}
function nightstand(g){B(g,-.22,-.2,.22,.2,.08,.5,OAK,.015);B(g,-.2,.199,.2,.205,.3,.31,'#8a7558');
  for(const sx of[-1,1])for(const sz of[-1,1])Cy(g,sx*.18,sz*.16,.015,0,.08,DARK);
  Cy(g,0,0,.07,.5,.52,'#ddd5c6');Cy(g,0,0,.01,.52,.75,'#ddd5c6');
  Cy(g,0,0,.12,.72,.9,mat('#f3e9d2',{emissive:'#f6dfaa',emissiveIntensity:.3,roughness:.9}),null,.09)}
function desk(g){B(g,-.5,-.28,.5,.28,.72,.75,'#e9e6df',.01);B(g,-.5,-.28,-.46,.28,0,.72,'#e9e6df');B(g,.46,-.28,.5,.28,0,.72,'#e9e6df');
  B(g,-.2,-.2,.2,-.18,.75,1.0,'#222',0,glossy);B(g,-.04,-.21,.04,-.17,.75,.78,'#555')}
function toilet(g){B(g,-.18,-.3,.18,-.13,.38,.76,'#ffffff',.03,glossy);
  const b=Cy(g,0,.06,.17,0,.39,'#ffffff',glossy,.19);b.scale.z=1.25;
  const s=Cy(g,0,.06,.19,.39,.42,'#f4f4f4',glossy);s.scale.z=1.25}
function vanity(w){return g=>{
  B(g,-w/2,-.25,w/2,.21,.25,.82,'#b89a74',.01);B(g,-w/2+.02,.209,-.005,.215,.3,.78,'#a98a64');B(g,.005,.209,w/2-.02,.215,.3,.78,'#a98a64');
  B(g,-w/2,-.25,w/2,.23,.82,.86,'#fafafa',.01,glossy);
  const k=Cy(g,0,0,.17,.855,.862,'#dfe6ea',glossy);k.scale.z=.75;
  Cy(g,0,-.19,.012,.86,1.0,'#cfd3d6',steel);B(g,-.012,-.19,.012,-.1,.98,1.0,'#cfd3d6',0,steel);
  B(g,-w/2+.06,-.26,w/2-.06,-.245,1.1,1.85,'#d6e4ea',.01,{metalness:.9,roughness:.06})}}
function bathtub(w,d){return g=>{B(g,-w/2,-d/2,w/2,d/2,0,.55,'#fbfbfb',.03,glossy);B(g,-w/2+.08,-d/2+.08,w/2-.08,d/2-.08,.2,.552,'#dbe7ec',.08,glossy);
  Cy(g,w/2-.15,-d/2+.04,.015,.55,.7,'#cfd3d6',steel);B(g,w/2-.165,-d/2+.04,w/2-.135,-d/2+.16,.68,.7,'#cfd3d6',0,steel)}}
function washer(g){B(g,-.3,-.3,.3,.3,0,.85,'#f6f6f4',.03,glossy);
  const dr=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.03,32),mat('#3b4a52',{roughness:.1,metalness:.3}));dr.rotation.x=Math.PI/2;dr.position.set(0,.45,.3);g.add(dr);
  const ri=new THREE.Mesh(new THREE.TorusGeometry(.19,.02,10,32),mat('#c9ccce',steel));ri.position.set(0,.45,.31);g.add(ri);
  B(g,-.28,.29,.28,.31,.75,.82,'#dcdcd8')}
function lounger(g){B(g,-.3,-.95,.3,.75,.2,.32,'#d8d1c4',.04);B(g,-.33,-.95,.33,.75,.12,.2,WOOD);
  const bk=B(g,-.3,-.04,.3,.6,-.0,.08,'#d8d1c4',.04);bk.rotation.x=-1.0;bk.position.set(0,.55,-1.05);
  for(const sx of[-1,1])for(const sz of[-.85,.65])B(g,sx*.3-.03,sz-.03,sx*.3+.03,sz+.03,0,.12,WOOD)}
function roundTable(g){Cy(g,0,0,.36,.72,.75,'#e9e5dc');Cy(g,0,0,.03,.05,.72,DARK,steel);Cy(g,0,0,.22,0,.05,DARK,steel);
  Cy(g,.1,.05,.06,.75,.85,'#c9a66b')}
function fridgeCol(g){
  /* nevera combi de acero + columna con horno y microondas (1,3 m de ancho) */
  B(g,-.65,-.3,.05,.3,0,2.05,'#d0d3d5',.01,steel);
  B(g,-.65,.299,.05,.302,1.18,1.19,'#8f9497');
  B(g,-.06,.3,-.03,.34,1.3,1.9,'#e8eaeb',.008,steel);B(g,-.06,.3,-.03,.34,.5,1.08,'#e8eaeb',.008,steel);
  B(g,.05,-.3,.65,.3,0,2.15,KM.cab,.005);
  B(g,.08,.299,.62,.31,.85,1.45,INK,0,glossy);B(g,.1,.31,.6,.33,1.38,1.41,'#cfd3d6',0,steel);
  B(g,.08,.299,.62,.31,1.5,1.85,INK,0,glossy);B(g,.48,.31,.6,.315,1.55,1.8,'#333');
  B(g,.06,.299,.64,.305,.82,.83,'#bdb9b0');B(g,.06,.299,.64,.305,1.88,1.89,'#bdb9b0');
}


/* Salón: sofá en L mirando a la TV (pared del baño) y comedor junto al ventanal */
function lSofa(w,d,cl){return g=>{
  const cw=.9;
  for(const[x,z]of[[-w/2+.09,-d/2+.09],[-w/2+.09,d/2-.09],[w/2-.09,-d/2+.09],[w/2-.09,d/2+cl-.09],[w/2-cw+.09,d/2+cl-.09]])Cy(g,x,z,.025,0,.1,DARK);
  B(g,-w/2,-d/2,w/2,d/2,.1,.4,FAB,.04);B(g,w/2-cw,d/2-.05,w/2,d/2+cl,.1,.4,FAB,.04);
  B(g,-w/2,-d/2,w/2,-d/2+.2,.4,.82,FAB,.06);
  B(g,-w/2,-d/2,-w/2+.17,d/2,.4,.62,FAB,.06);B(g,w/2-.17,-d/2,w/2,d/2+cl,.4,.62,FAB,.06);
  const x0=-w/2+.17,x1=w/2-cw,n=2,sw=(x1-x0)/n;
  for(let i=0;i<n;i++){const x=x0+i*sw;B(g,x+.01,-d/2+.2,x+sw-.01,d/2-.02,.4,.53,FAB2,.05);B(g,x+.02,-d/2+.18,x+sw-.02,-d/2+.36,.53,.86,FAB2,.07)}
  B(g,x1+.01,-d/2+.2,w/2-.18,d/2+cl-.02,.4,.53,FAB2,.05);B(g,x1+.02,-d/2+.18,w/2-.19,-d/2+.36,.53,.86,FAB2,.07);
  B(g,x0+.06,-d/2+.36,x0+.46,-d/2+.48,.53,.86,'#c99a5b',.08);B(g,x1+.12,-d/2+.36,x1+.52,-d/2+.48,.53,.86,'#5f7464',.08);
  B(g,x1+.05,d/2+cl-.75,w/2-.2,d/2+cl-.1,.53,.57,'#d8cdb6',.03);
}}
function pendant(x,z,y){return g=>{Cy(g,x,z,.004,y+.18,2.6,DARK);Cy(g,x,z,.24,y,y+.26,rattanMat(),null,.09);
  Cy(g,x,z,.17,y-.005,y,mat('#fff4d6',{emissive:'#ffe4a8',emissiveIntensity:.8}))}}
function sideboard(w){return g=>{B(g,-w/2,-.2,w/2,.2,.15,.75,'#b08a5e',.01);for(let i=1;i<3;i++)B(g,-w/2+i*w/3-.003,.198,-w/2+i*w/3+.003,.203,.18,.72,'#8a6c4a');
  for(const sx of[-1,1])for(const sz of[-1,1])Cy(g,sx*(w/2-.06),sz*.14,.018,0,.15,DARK);
  Cy(g,-w/2+.3,0,.08,.75,1.0,'#d9d3c7',null,.05);Sp(g,-w/2+.3,1.08,0,.12,'#7b9467');B(g,.2,-.1,.55,.05,.75,.8,'#c99a5b')}}
/* Frente de cocina genérico: largo L, frente hacia +z, fondo 0,6 m; hob y sink = posición x del centro */
function kitchenRun(L,hob,sink){return g=>{const x0=-L/2,x1=L/2,Z0=-.3,Z1=.3;
  B(g,x0,Z0+.06,x1,Z1,0,.1,'#4d4a46');B(g,x0,Z0,x1,Z1,.1,.86,KM.cab,.005);
  for(let x=x0+.6;x<x1-.05;x+=.6)B(g,x-.003,Z0-.004,x+.003,Z0,.12,.84,'#b4b0a7');
  B(g,x0-.02,Z0-.03,x1+.02,Z1+.01,.86,.9,KM.top,.004);B(g,x0,Z1-.02,x1,Z1,.9,1.45,KM.top);
  B(g,hob-.3,Z0+.05,hob+.3,Z1-.05,.9,.906,INK,0,glossy);
  for(const[dx,dz,r]of[[-.15,-.12,.07],[.15,-.12,.09],[-.15,.12,.09],[.15,.12,.07]])Cy(g,hob+dx,dz,r,.906,.908,'#3a3a3a',glossy);
  B(g,hob-.32,Z0-.01,hob+.32,Z0,.14,.74,INK,0,glossy);B(g,hob-.27,Z0-.04,hob+.27,Z0-.01,.69,.71,'#cfd3d6',0,steel);
  B(g,sink-.3,-.2,sink+.3,.2,.85,.902,'#c3c7ca',.01,steel);B(g,sink-.25,-.16,sink+.25,.16,.83,.904,'#8e9396',.03,steel);
  Cy(g,sink,.23,.016,.9,1.22,'#cfd3d6',steel);B(g,sink-.015,.04,sink+.015,.24,1.19,1.22,'#cfd3d6',0,steel);
  B(g,x0,0,x1,Z1,1.45,2.15,KM.cab,.005);for(let x=x0+.6;x<x1-.05;x+=.6)B(g,x-.003,-.004,x+.003,0,1.47,2.13,'#b4b0a7');
  B(g,hob-.26,-.04,hob+.26,.02,1.405,1.45,'#c3c7ca',.005,steel);
}}
function fridge(g){B(g,-.3,-.3,.3,.3,0,2.0,'#d0d3d5',.01,steel);B(g,-.3,.299,.3,.302,1.18,1.19,'#8f9497');
  B(g,.2,.3,.23,.34,1.3,1.9,'#e8eaeb',.008,steel);B(g,.2,.3,.23,.34,.5,1.08,'#e8eaeb',.008,steel)}
function shower(x1,z1,x2,z2,screenSide){return g=>{B(g,x1,z1,x2,z2,0,.05,'#f2f2f2',.01)}}

/* Estantería alta y abierta para adornos (separa la entrada del salón) */
function shelf(w,d,h){return g=>{const T=.025,c='#b08a5e';
  B(g,-w/2,-d/2,-w/2+T,d/2,0,h,c);B(g,w/2-T,-d/2,w/2,d/2,0,h,c);
  const n=5;for(let i=0;i<n;i++){const y=i===0?.05:i*(h-.03)/(n-1);B(g,-w/2,-d/2,w/2,d/2,y,y+T,c)}
  const lv=i=>i*(h-.03)/(n-1)+T;
  Cy(g,-.25,0,.06,lv(1),lv(1)+.26,'#e8e2d6',null,.04);Cy(g,.05,0,.05,lv(1),lv(1)+.16,'#5f7464');B(g,.22,-.1,.38,.1,lv(1),lv(1)+.2,'#c99a5b',.01);
  for(let k=0;k<6;k++)B(g,-.38+k*.045,-.1,-.35+k*.045,.1,lv(2),lv(2)+.2+(k%3)*.02,['#8e938a','#c99a5b','#5f7464','#d8cdb6'][k%4]);
  Sp(g,.2,lv(2)+.1,0,.1,'#7b9467');
  Cy(g,-.15,0,.09,lv(3),lv(3)+.04,'#d9d3c7');Sp(g,-.15,lv(3)+.08,0,.06,'#d9a441');Cy(g,.25,0,.04,lv(3),lv(3)+.3,'#2e2c29',null,.02);
  Cy(g,0,0,.1,lv(4),lv(4)+.12,'#b8704a',null,.12);Sp(g,0,lv(4)+.2,0,.13,'#6c8d57');
}}

/* Separador de listones de madera finos con hueco entre ellos, de suelo a casi techo */
function slatDivider(L,h){return g=>{const c='#b08a5e',w=.035,gap=.065;
  B(g,-L/2,-.04,L/2,.04,0,.04,c);B(g,-L/2,-.04,L/2,.04,h-.04,h,c);
  const n=Math.floor((L-w)/(w+gap))+1,s=(L-w)/(n-1);
  for(let i=0;i<n;i++){const x=-L/2+i*s;B(g,x,-.03,x+w,.03,.04,h-.04,c)}
}}

/* Mobiliario de exterior: estructura de teca y cojines crudos */
function outSofa(w,d,n){return g=>{const T='#9b7652',C='#ece6da',C2='#e2dacb';
  for(const sx of[-1,1])for(const sz of[-1,1])B(g,sx*(w/2-.04)-.03,sz*(d/2-.04)-.03,sx*(w/2-.04)+.03,sz*(d/2-.04)+.03,0,.14,T);
  B(g,-w/2,-d/2,w/2,d/2,.14,.2,T,.01);
  for(let i=0;i<9;i++){const z=-d/2+.05+i*(d-.1)/8;B(g,-w/2+.02,z-.015,w/2-.02,z+.015,.2,.22,T)}
  B(g,-w/2,-d/2,-w/2+.08,d/2,.2,.6,T,.01);B(g,w/2-.08,-d/2,w/2,d/2,.2,.6,T,.01);B(g,-w/2,-d/2,w/2,-d/2+.06,.2,.72,T,.01);
  const iw=w-.16,cw=iw/n;
  for(let i=0;i<n;i++){const x=-iw/2+i*cw;B(g,x+.01,-d/2+.08,x+cw-.01,d/2-.02,.22,.36,C,.05);B(g,x+.02,-d/2+.06,x+cw-.02,-d/2+.22,.36,.74,C2,.07)}
  B(g,-iw/2+.1,-d/2+.2,-iw/2+.42,-d/2+.3,.36,.66,'#7b8f6e',.07);if(n>1)B(g,iw/2-.42,-d/2+.2,iw/2-.1,-d/2+.3,.36,.66,'#c99a5b',.07);
}}
function outTable(w,d){return g=>{const T='#9b7652';B(g,-w/2,-d/2,w/2,d/2,.36,.4,T,.01);
  for(const sx of[-1,1])for(const sz of[-1,1])B(g,sx*(w/2-.05)-.025,sz*(d/2-.05)-.025,sx*(w/2-.05)+.025,sz*(d/2-.05)+.025,0,.36,T);
  Cy(g,-.2,0,.07,.4,.46,'#e8e2d6');Cy(g,.15,0,.05,.4,.62,'#d6d0c4',null,.03);Sp(g,.15,.68,0,.06,'#7b9467')}}

/* Pino pequeño en maceta */
function pine(h){return g=>{Cy(g,0,0,.17,0,.36,'#b8704a',{roughness:.9},.21);Cy(g,0,0,.18,.34,.36,'#4a3a2c');Cy(g,0,0,.03,.36,.5,'#6b4a2e');
  const n=4;for(let i=0;i<n;i++){const y=.45+i*(h-.5)/n,r=.36*(1-i/(n+.6));const c=new THREE.Mesh(new THREE.ConeGeometry(r,(h-.45)/n*1.6,18),mat(i%2?'#3f6a45':'#355d3c',{roughness:.95}));c.position.y=y+(h-.45)/n*.8;c.castShadow=true;g.add(c)}}}

/* ---------- Entorno: conjunto residencial en U alrededor de la vivienda (volumetría aproximada) ---------- */
const EM={wall:new THREE.MeshStandardMaterial({color:'#f3f1ec',roughness:.9}),slab:new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.8}),
  glass:new THREE.MeshStandardMaterial({color:'#9fb4bd',roughness:.15,metalness:.2,transparent:true,opacity:.45}),win:new THREE.MeshStandardMaterial({color:'#3a4146',roughness:.25,metalness:.3}),
  alu:new THREE.MeshStandardMaterial({color:'#4b4f53',roughness:.5}),pave:new THREE.MeshStandardMaterial({color:'#cfcbc3',roughness:1}),grass:new THREE.MeshStandardMaterial({color:'#7fa35c',roughness:1}),
  turf:new THREE.MeshStandardMaterial({color:'#3f7d4f',roughness:1}),water:new THREE.MeshStandardMaterial({color:'#5fb6d8',roughness:.1,metalness:.1}),
  road:new THREE.MeshStandardMaterial({color:'#6d6c6a',roughness:1}),field:new THREE.MeshStandardMaterial({color:'#9bb27a',roughness:1}),hedge:new THREE.MeshStandardMaterial({color:'#4f7a3c',roughness:1}),
  net:new THREE.MeshStandardMaterial({color:'#c9d6d6',transparent:true,opacity:.18,depthWrite:false}),wood:new THREE.MeshStandardMaterial({color:'#a77b4f',roughness:.9})};
function EB(g,x1,z1,x2,z2,y1,y2,m){const b=new THREE.Mesh(new THREE.BoxGeometry(x2-x1,y2-y1,z2-z1),m);b.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);g.add(b);return b}
/* Ala de 5 plantas + ático. face: lado que da al patio ('-x','+z','-z'); a..b: tramo a lo largo de la fachada; n0..n1: fondo (n0 = línea de barandillas).
   skip(f,s0,s1): tramos que no se dibujan (la propia vivienda) */
function wing(g,face,a,b,n0,n1,G,skip,Lf){
  const F=3,L=Lf||5,P=(s0,s1,m0,m1,y0,y1,mt)=>{   /* s: a lo largo, m: hacia dentro desde la barandilla */
    const lo=Math.min(s0,s1),hi=Math.max(s0,s1);
    if(face==='-x')return EB(g,n0+m0,lo,n0+m1,hi,y0,y1,mt);
    if(face==='+z')return EB(g,lo,n0-m1,hi,n0-m0,y0,y1,mt);
    return EB(g,lo,n0+m0,hi,n0+m1,y0,y1,mt)};
  const D=Math.abs(n1-n0),cut=(f,s0,s1)=>skip?skip(f,s0,s1):[[s0,s1]];
  for(let f=0;f<L;f++){const y=G+f*F;
    for(const[s0,s1]of cut(f,a,b)){
      P(s0,s1,2,D,y,y+F,EM.wall);
      P(s0,s1,1.98,2.0,y+.15,y+2.6,EM.win);
      for(let s=s0+2;s<s1-1;s+=4.2)P(s,s+.35,1.9,2.02,y+.15,y+2.9,EM.wall);
      if(f>0){P(s0,s1,0,2,y-.15,y+.12,EM.slab);P(s0,s1,0,.04,y+.12,y+1.05,EM.glass);P(s0,s1,0,.06,y+1.0,y+1.06,EM.alu)}
    }}
  const yA=G+L*F;
  for(const[s0,s1]of cut(L,a,b)){P(s0,s1,0,2,yA-.15,yA+.15,EM.slab);P(s0,s1,0,.04,yA+.15,yA+1.1,EM.glass)}
  if(cut(L,a,b).length){
    for(let s=a+3;s<b-8;s+=14){P(s,s+8,4.5,D-1,yA,yA+3,EM.wall);P(s,s+8,4.48,4.5,yA+.2,yA+2.6,EM.win)}
    for(let s=a+5;s<b-2;s+=9)P(s,s+.8,D*.5,D*.5+.8,yA+3,yA+4.2,EM.wall)}
}
function entornoP6(){
  const g=new THREE.Group(),up=new THREE.Group(),G=-9,top=G+15;
  /* Ala del fondo (la mía): fachada al patio en x=0, fondo hasta x=15.3. Se recorta mi piso (planta 3, z 0..8.05) */
  const mine=(f,s0,s1)=>f===3?[[s0,-0.05],[8.1,s1]]:[[s0,s1]];
  wing(g,'-x',-23,52,0,15.3,G,(f,s0,s1)=>f>3?[]:mine(f,s0,s1));
  wing(up,'-x',-23,52,0,15.3,G,(f,s0,s1)=>f<4?[]:[[s0,s1]]);
  EB(up,0,0,2,8.05,2.95,3.12,EM.slab);
  /* Ala derecha (perpendicular, muy cerca) y ala izquierda (lejos) */
  /* Ala derecha escalonada: 5 plantas junto a mi ala, baja a 4 y a 3 hacia el extremo, con cubiertas ajardinadas */
  wing(g,'+z',-24,-.5,-8,-23,G,null,5);wing(g,'+z',-37,-24,-8,-23,G,null,4);wing(g,'+z',-50,-37,-8,-23,G,null,3);
  for(const[x1,x2,L]of[[-37,-24,4],[-50,-37,3]]){const y=G+L*3+.15;EB(g,x1+.5,-22.5,x2-.5,-21.6,y,y+.7,EM.hedge);EB(g,x1+.5,-12.5,x1+1.4,-8.6,y,y+.7,EM.hedge)}
  wing(g,'-z',-50,-.5,37,52,G);
  /* Patio: losas, jardineras, pádel, parque infantil, piscina y edificios bajos */
  EB(g,-64,-8,0,37,G-.2,G,EM.pave);
  for(const[x1,z1,x2,z2]of[[-48,-8,-2,-6.8],[-48,35.8,-2,37],[-3.2,-6,-2,35]])EB(g,x1,z1,x2,z2,G,G+.6,EM.hedge);
  EB(g,-32,8,-12,18,G,G+.03,EM.turf);
  for(const[x1,z1,x2,z2]of[[-32,8,-12,8.1],[-32,17.9,-12,18],[-32,8,-31.9,18],[-12.1,8,-12,18]])EB(g,x1,z1,x2,z2,G,G+3,EM.net);
  for(const[x,z]of[[-32,8],[-32,18],[-12,8],[-12,18],[-22,8],[-22,18]])EB(g,x-.05,z-.05,x+.05,z+.05,G,G+3,EM.alu);
  EB(g,-22.05,8,-21.95,18,G,G+.9,EM.net);
  EB(g,-12,0,-4,7,G,G+.03,EM.turf);EB(g,-9,2,-7,4,G,G+2.2,EM.wood);EB(g,-7,3,-5,3.4,G+.4,G+1.6,EM.wood);
  EB(g,-52,19,-38,35,G,G+.03,EM.grass);EB(g,-50,22,-40,31,G+.03,G+.06,EM.water);
  EB(g,-66,19,-54,40,G,G+4.5,EM.wall);EB(g,-62,-6,-52,6,G,G+4,EM.wall);
  /* Árboles del patio */
  for(const[x,z]of[[-4,-3],[-4,10],[-4,22],[-4,32],[-36,20],[-36,33],[-46,12]]){EB(g,x-.1,z-.1,x+.1,z+.1,G,G+2.2,EM.wood);
    const c=new THREE.Mesh(new THREE.SphereGeometry(1.4,12,10),EM.hedge);c.position.set(x,G+3,z);g.add(c)}
  /* Fuera del conjunto: calle arbolada y campo abierto */
  EB(g,-80,-60,-66,90,G-.25,G-.05,EM.road);EB(g,-200,-200,-80,200,G-.3,G-.1,EM.field);EB(g,15.3,-200,200,200,G-.3,G-.1,EM.field);
  EB(g,-80,-200,15.3,-60,G-.3,G-.1,EM.field);EB(g,-80,90,15.3,200,G-.3,G-.1,EM.field);
  for(let z=-55;z<90;z+=9){const c=new THREE.Mesh(new THREE.SphereGeometry(2.2,10,8),EM.hedge);c.position.set(-70,G+4,z);g.add(c)}
  EB(g,15.3,-23,21,52,G-.2,G,EM.pave);EB(g,24,-120,32,160,G-.25,G-.05,EM.road);
  for(let z=-50;z<90;z+=8){EB(g,21.8,z-.12,22.2,z+.12,G,G+3,EM.wood);const c=new THREE.Mesh(new THREE.SphereGeometry(2.4,10,8),EM.hedge);c.position.set(22,G+4.6,z);g.add(c)}
  return{g,up};
}

/* ---------- Decoración tomada de las imágenes de diseño (cuadros, ratán, cortinas, luces) ---------- */
const DECO={};
function decoTex(n,rx,ry){const k=n+(rx||1)+(ry||1);if(!DECO[k]){const t=new THREE.TextureLoader().load('img/deco/'+n+'.jpg');t.encoding=THREE.sRGBEncoding;t.anisotropy=8;
  if(rx){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry||1)}DECO[k]=t}return DECO[k]}
const RAT=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.9,side:THREE.DoubleSide});
function rattanMat(){if(!RAT.map){RAT.map=decoTex('ratan',3,1);RAT.needsUpdate=true}return RAT}
const glowMat=new THREE.MeshStandardMaterial({color:'#fff1cf',emissive:'#ffd98a',emissiveIntensity:1.2});
/* Cuadro enmarcado en roble: frente hacia +z, apoyado en la pared en z=0, centro a altura yc */
function frameArt(w,h,img,yc){return g=>{const y0=yc-h/2;
  B(g,-w/2,0,w/2,.035,y0,y0+h,'#c9a77c');
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w-.05,h-.05),new THREE.MeshStandardMaterial({map:decoTex(img),roughness:.85}));p.position.set(0,yc,.036);g.add(p)}}
/* Cortina de lino recogida: ancho w, ondulada, del techo al suelo */
function curtain(w,h){return g=>{const geo=new THREE.PlaneGeometry(w,h,Math.max(8,Math.round(w*30)),1);const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++)pos.setZ(i,Math.sin(pos.getX(i)*26)*.035);geo.computeVertexNormals();
  const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:'#efe8dc',roughness:.95,transparent:true,opacity:.88,side:THREE.DoubleSide}));
  m.position.set(0,h/2+.02,.06);m.castShadow=true;g.add(m);B(g,-w/2-.05,.02,w/2+.05,.05,h+.03,h+.06,'#4b4f53')}}
/* Taburete alto de roble con respaldo bajo */
function woodStool(g){const W='#c9a275';
  for(const[x,z]of[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]]){const l=B(g,x-.018,z-.018,x+.018,z+.018,0,.72,W);l.rotation.x=z*.12;l.rotation.z=-x*.12}
  B(g,-.2,-.2,.2,.2,.24,.26,W);B(g,-.21,-.21,.21,.21,.72,.76,W,.02);B(g,-.2,-.22,.2,-.19,.86,1.0,W,.015);
  B(g,-.02,-.22,.02,-.19,.76,.86,W);B(g,-.17,-.22,-.13,-.19,.76,.86,W);B(g,.13,-.22,.17,-.19,.76,.86,W)}
/* Silla de comedor tapizada en lino beige */
function uphChair(g){const W='#c9a275',F='#d9ccb6';
  for(const sx of[-1,1])for(const sz of[-1,1])B(g,sx*.18-.017,sz*.18-.017,sx*.18+.017,sz*.18+.017,0,.44,W);
  B(g,-.22,-.22,.22,.21,.43,.5,F,.03);B(g,-.21,-.25,.21,-.17,.5,.92,F,.04)}
/* Farolillo con vela */
function lantern(g){B(g,-.11,-.11,.11,.11,0,.02,'#3a3631');for(const[x,z]of[[-.1,-.1],[.1,-.1],[-.1,.1],[.1,.1]])B(g,x-.01,z-.01,x+.01,z+.01,0,.38,'#3a3631');
  B(g,-.11,-.11,.11,.11,.36,.4,'#3a3631');const t=new THREE.Mesh(new THREE.TorusGeometry(.06,.008,6,16),mat('#3a3631'));t.position.y=.45;g.add(t);
  B(g,-.1,-.1,.1,.1,.02,.36,M.glass);Cy(g,0,0,.04,.02,.13,'#f5efe2');Sp(g,0,.15,0,.015,'#ffd98a').material=glowMat}
/* Guirnalda de luces entre dos puntos, con caída */
function stringLights(a,b,sag){return g=>{const n=Math.max(4,Math.round(Math.hypot(b[0]-a[0],b[2]-a[2])/.28));const pts=[];
  for(let i=0;i<=n;i++){const t=i/n,p=new THREE.Vector3(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*sag,a[2]+(b[2]-a[2])*t);pts.push(p);
    const s=new THREE.Mesh(new THREE.SphereGeometry(.022,8,6),glowMat);s.position.copy(p).y-=.04;g.add(s)}
  g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:'#222'})))}}
/* Estante flotante con libros */
function floatShelf(w){return g=>{B(g,-w/2,0,w/2,.22,1.48,1.52,'#c9a77c');const c=['#d8cdb6','#8e938a','#c99a5b','#efe8dc','#5f7464'];
  for(let i=0;i<7;i++){const x=-w/2+.05+i*.035;B(g,x,.04,x+.03,.2,1.52,1.52+.18+(i%3)*.02,c[i%5])}
  Cy(g,w/2-.15,.11,.06,1.52,1.62,'#e8e2d6',null,.05);Sp(g,w/2-.15,1.68,.11,.08,'#6c8d57');
  for(const[dx,dy]of[[.05,-.04],[.09,-.1],[.11,-.17]])Sp(g,w/2-.15+dx,1.6+dy,.2,.03,'#6c8d57')}}

// @ts-nocheck
// Dihasilkan oleh port_scene.py dari halaman browser. Pakai three@0.128.0 agar identik dengan preview.
import * as THREE from 'three';
import tl from './timeline.json';
const FPS=tl.fps,DUR=tl.duration,S=tl.shots;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=t=>t*t*(3-2*t),lerp=(a,b,t)=>a+(b-a)*t,lv=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
export function createScene(canvas,w,h){
// ================= SCENE =================
const BG=0x080B14,LIME=0xB6FF3C,CYAN=0x3CF2FF;
const rndS=(()=>{let s=9301;return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};})();
const rnd=rndS;
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.setPixelRatio(1);renderer.setSize(w,h,false);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,w/h,.5,400);
scene.background=new THREE.Color(BG);scene.fog=new THREE.Fog(BG,42,200);
const hemi=new THREE.HemisphereLight(0x8fc8ff,0x080b12,.2),key=new THREE.DirectionalLight(0xcfffd8,.32);
key.position.set(-7,12,9);scene.add(hemi,key);
const screenLight=new THREE.PointLight(LIME,.25,3.2);screenLight.position.set(0,1.5,.6);scene.add(screenLight);
const rimLight=new THREE.PointLight(CYAN,.45,9);rimLight.position.set(4.5,3.2,3.5);scene.add(rimLight);
const MA=renderer.capabilities.getMaxAnisotropy();
const cv=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c;};
const tex=(c,rx=1,ry=1)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=MA;t.encoding=THREE.sRGBEncoding;return t;};
const M=o=>new THREE.MeshLambertMaterial(o);

// --- tekstur prosedural -------------------------------------------------
const gridT=tex(cv(512,512,(g,w,h)=>{g.fillStyle='#0a0e18';g.fillRect(0,0,w,h);
 for(let i=0;i<=w;i+=64){g.strokeStyle='rgba(182,255,60,.20)';g.lineWidth=2;g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke();}
 g.strokeStyle='rgba(60,242,255,.12)';g.lineWidth=1;for(let i=32;i<w;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();}}),40,40);
const winMapT=tex(cv(128,256,(g,w,h)=>{g.fillStyle='#101724';g.fillRect(0,0,w,h);
 for(let r=0;r<8;r++)for(let k=0;k<4;k++){g.fillStyle=rnd()<.5?'#16202f':'#0d1420';g.fillRect(6+k*30,6+r*30,22,20);}}),3,9);
const winLitT=tex(cv(128,256,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);
 for(let r=0;r<8;r++)for(let k=0;k<4;k++){if(rnd()<.55){g.fillStyle=rnd()<.6?'#B6FF3C':'#3CF2FF';g.globalAlpha=.55+rnd()*.45;g.fillRect(6+k*30,6+r*30,22,20);g.globalAlpha=1;}}}),3,9);
const codeT=tex(cv(512,320,(g,w,h)=>codeCanvas(g,w,h)),1,1);
function codeCanvas(g,w,h){
 g.fillStyle='#060a12';g.fillRect(0,0,w,h);
 const cols=['#B6FF3C','#3CF2FF','#ffffff','#7a8fa6','#B6FF3C'];
 for(let r=0;r<16;r++){let x=18+rnd()*26;const y=12+r*19;
  for(let k=0;k<3+rnd()*3;k++){const len=18+rnd()*90;g.fillStyle=cols[rnd()*5|0];g.globalAlpha=.35+rnd()*.6;g.fillRect(x,y,len,4);x+=len+8+rnd()*16;}}
 g.globalAlpha=1;g.fillStyle='#B6FF3C';g.fillRect(18,12+15*19,10,4);
 for(let i=0;i<3;i++){g.globalAlpha=.08;g.fillStyle='#3CF2FF';g.fillRect(0,rnd()*h,w,1);}g.globalAlpha=1;
}
const neonT=tex(cv(64,256,(g,w,h)=>{g.fillStyle='#05080f';g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=16){g.fillStyle=rnd()<.5?'#B6FF3C':'#3CF2FF';g.globalAlpha=.25+rnd()*.7;g.fillRect(8,y+3,w-16,5);}g.globalAlpha=1;}));

// --- lantai plaza + jalan ----------------------------------------------
const floor=new THREE.Mesh(new THREE.PlaneGeometry(22,22).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:gridT}));
floor.position.y=.01;scene.add(floor);
const street=new THREE.Mesh(new THREE.PlaneGeometry(14,180).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:gridT}));
street.position.set(0,.01,100);street.material.map=gridT;scene.add(street);

// --- kota (instancing) --------------------------------------------------
const walls=[0x111a26,0x0e1622,0x152030,0x0b1220,0x1a2434];
const items=[];
for(let x=-88;x<=88;x+=8)for(let z=-88;z<=88;z+=8){
 const px=x+(rnd()-.5)*2.2,pz=z+(rnd()-.5)*2.2;
 if(Math.hypot(px,pz)<13)continue;
 if(pz>13&&Math.abs(px)<7.5)continue;
 const h=8+rnd()*36+(rnd()<.08?22:0);
 items.push({x:px,z:pz,w:3.4+rnd()*2.6,d:3.4+rnd()*2.6,h,c:walls[rnd()*5|0],tall:h>40});
}
const boxG=new THREE.BoxGeometry(1,1,1).translate(0,.5,0);
const bMat=new THREE.MeshLambertMaterial({map:winMapT,emissiveMap:winLitT,emissive:0xffffff,emissiveIntensity:0});
const B=new THREE.InstancedMesh(boxG,bMat,items.length);
const neonMat=new THREE.MeshBasicMaterial({color:LIME});
const neon=new THREE.InstancedMesh(new THREE.BoxGeometry(1,.22,1).translate(0,0,0),neonMat,items.length);
const neon2=new THREE.InstancedMesh(new THREE.BoxGeometry(1,.22,1).translate(0,0,0),new THREE.MeshBasicMaterial({color:CYAN}),items.length);
const q=new THREE.Quaternion(),cc=new THREE.Color(),mm=new THREE.Matrix4();
let nA=0,nB=0;
items.forEach((b,i)=>{
 B.setMatrixAt(i,mm.compose(new THREE.Vector3(b.x,0,b.z),q,new THREE.Vector3(b.w,b.h,b.d)));
 B.setColorAt(i,cc.set(b.c));
 if(rnd()<.5){neon.setMatrixAt(nA++,mm.compose(new THREE.Vector3(b.x,b.h+.15,b.z),q,new THREE.Vector3(b.w*.92,.22,b.d*.92)));}
 else if(rnd()<.5){neon2.setMatrixAt(nB++,mm.compose(new THREE.Vector3(b.x,b.h+.15,b.z),q,new THREE.Vector3(b.w*.92,.22,b.d*.92)));}
});
neon.count=nA;neon2.count=nB;
scene.add(B,neon,neon2);
// papan neon di gang
for(let i=0;i<10;i++){const side=i%2?1:-1,z=22+i*11;
 const p=new THREE.Mesh(new THREE.PlaneGeometry(1.2,5),new THREE.MeshBasicMaterial({map:neonT,side:THREE.DoubleSide}));
 p.position.set(side*6.4,5+rnd()*7,z);p.rotation.y=side>0?-Math.PI/2:Math.PI/2;scene.add(p);}

// --- meja kerja + laptop -----------------------------------------------
const desk=new THREE.Group();scene.add(desk);
const metal=M({color:0x0d151f}),edge=M({color:0x080e15});
const top=new THREE.Mesh(new THREE.BoxGeometry(3.6,.12,1.8),metal);top.position.y=.78;desk.add(top);
[[-1.6,-.75],[1.6,-.75],[-1.6,.75],[1.6,.75]].forEach(([x,z])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.1,.78,.1),edge);l.position.set(x,.39,z);desk.add(l);});
const laptop=new THREE.Group();laptop.position.set(-.35,.84,.12);desk.add(laptop);
laptop.add(new THREE.Mesh(new THREE.BoxGeometry(1.62,.06,1.1),M({color:0x1a2532})));
const lid=new THREE.Group();lid.position.set(0,.02,-.5);lid.rotation.x=-.25;laptop.add(lid);
const lpanel=new THREE.Mesh(new THREE.BoxGeometry(1.62,1.04,.05),M({color:0x141d29}));
lpanel.position.y=.52;lid.add(lpanel);
const screen=new THREE.Mesh(new THREE.PlaneGeometry(1.46,.9),new THREE.MeshBasicMaterial({map:codeT}));
screen.position.set(0,.52,.03);lid.add(screen);
// kursi + siluet pembuat video (slot foto menyusul)
const chair=new THREE.Group();chair.position.set(.62,0,-1.75);desk.add(chair);
const seat=new THREE.Mesh(new THREE.BoxGeometry(.9,.1,.9),M({color:0x141d29}));seat.position.y=.45;chair.add(seat);
const back=new THREE.Mesh(new THREE.BoxGeometry(.9,.55,.1),M({color:0x141d29}));back.position.set(0,.72,-.45);chair.add(back);
[[-.38,-.38],[.38,-.38],[-.38,.38],[.38,.38]].forEach(([x,z])=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.45,6),edge);l.position.set(x,.22,z);chair.add(l);});
const figure=new THREE.Group();figure.position.set(.62,.46,-1.8);desk.add(figure);
const body=new THREE.Mesh(new THREE.CylinderGeometry(.27,.3,.55,16),M({color:0x1a2a3a}));
body.position.y=.28;figure.add(body);
const shoulders=new THREE.Mesh(new THREE.BoxGeometry(.66,.2,.34),M({color:0x1a2a3a}));shoulders.position.y=.6;figure.add(shoulders);
const neck=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.08,10),M({color:0x24344a}));neck.position.y=.73;figure.add(neck);
const head=new THREE.Mesh(new THREE.SphereGeometry(.18,20,16),M({color:0x24344a}));head.position.y=.85;figure.add(head);

// --- maskot Buffy -------------------------------------------------------
const mascot=new THREE.Group();mascot.position.set(1.55,1.5,.55);scene.add(mascot);
const mBody=new THREE.Mesh(new THREE.BoxGeometry(.62,.62,.62),new THREE.MeshLambertMaterial({color:0x8fdc1f,emissive:LIME,emissiveIntensity:.9}));
mascot.add(mBody);
const eyes=[[-.13,.08],[.13,.08]].map(([x,y])=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.075,12,10),new THREE.MeshBasicMaterial({color:0x06110a}));e.position.set(x,y,.31);e.scale.z=.5;mascot.add(e);return e;});
const mouth=new THREE.Mesh(new THREE.BoxGeometry(.16,.03,.02),new THREE.MeshBasicMaterial({color:0x06110a}));mouth.position.set(0,-.12,.31);mascot.add(mouth);

// --- blok kode melayang: dimatikan (lihat catatan di README) ---
const blocks=[];

// ================= KAMERA PER SHOT =================
const shots=[
 t=>({p:lv([0,2.25,6.6],[0,2.05,5.0],t),l:[0,1.22,-.2],fov:42}),
 t=>({p:lv([5.0,2.6,6.1],[3.0,2.2,4.6],t),l:lv([.4,1.25,-.1],[0,1.2,-.3],t),fov:44}),
 t=>({p:lv([1.6,3.2,7.6],[1.8,10,17],t),l:lv([0,1.4,-.5],[0,5,-4],t),fov:46}),
 t=>({p:lv([-1.6,2.7,15],[2.2,3.5,74],t),l:lv([0,4.2,42],[1.5,5.0,112],t),fov:64}),
 t=>{const a=lerp(2.05,3.95,t),r=lerp(8.4,7.6,t);return{p:[Math.sin(a)*r,lerp(2.9,2.5,t),Math.cos(a)*r],l:[0,1.2,-.2],fov:44};},
 t=>({p:lv([4.8,2.8,6.5],[.4,26,34],t),l:lv([0,1.6,-1.2],[0,9,-14],t),fov:50}),
 t=>({p:lv([1.15,1.62,1.95],[3.4,2.5,4.9],t),l:lv([1.55,1.5,.55],[.7,1.35,.1],t),fov:38}),
 t=>({p:lv([7,16,24],[0,44,88],t),l:lv([0,6,-6],[0,-2,-26],t),fov:50})];
// denyut lampu kota: padam -> menyala
const LIT=[0,.25,.55,.8,1];
const litAt=f=>{const K=[0,240,540,690,870,1020,1125];let i=0;while(i<K.length-2&&f>=K[i+1])i++;
 const cur=i<4?0:[0,0,.35,.7,1][i]||1;
 return cur;};
const kf=(f,K,V)=>{let i=0;while(i<K.length-2&&f>=K[i+1])i++;return lerp(V[i],V[i+1],clamp((f-K[i])/(K[i+1]-K[i])));};
function renderFrame(f){
 let i=0;while(i<7&&f>=S[i+1])i++;
 const t=f<S[i+1]?clamp((f-S[i])/(S[i+1]-S[i])):1;
 const c=shots[i](i===0?t:ease(t));
 c.p[1]=Math.max(c.p[1],1.2);cam.position.set(...c.p);cam.lookAt(...c.l);
 if(cam.fov!==c.fov){cam.fov=c.fov;cam.updateProjectionMatrix();}
 // lampu kota: menyala saat crane (shot 6), satu gedung padam di shot 7
 const lit=kf(f,[0,240,690,870,1020,1125],[0,.2,1,1,1,1]);
 bMat.emissiveIntensity=lit*.85;neonMat.color.setHex(lit>.5?LIME:0x24301f);neon2.material.color.setHex(lit>.5?CYAN:0x16232b);
 const dim=clamp((f-900)/40)*(1-clamp((f-995)/40));
 bMat.emissiveIntensity*=1-dim*.55;
 codeT.offset.y=-f*.0035;
 screenLight.intensity=1.1+Math.sin(f/3.1)*.08;
 // blok kode melayang keluar dari layar
 blocks.forEach((m,k)=>{const u=m.userData;const cyc=((f*u.sp*.02+u.ph)%1);
  m.position.set(u.bx+Math.sin(f/40+u.ph)*.15,1.0+cyc*2.6,u.bz+cyc*.9);
  m.rotation.set(Math.sin(f/30+u.ph)*.4,u.ph+f/60,cyc*.6);
  m.material.opacity=.85*(1-cyc*.85);
  m.visible=f>110&&f<700;});
 // maskot
 mascot.position.y=1.5+Math.sin(f/9)*.06;
 mascot.rotation.y=f/38;mascot.rotation.z=Math.sin(f/13)*.06;
 const blink=(f%86<4)?0.12:1;eyes.forEach(e=>{e.scale.y=blink;});
 mBody.material.emissiveIntensity=.75+Math.sin(f/5)*.12;
 // siluet: sedikit bergerak mengetik
 figure.position.z=-1.8+Math.sin(f/17)*.02;
 body.rotation.z=Math.sin(f/19)*.03;
 renderer.render(scene,cam);
}
return {renderFrame,dispose(){renderer.dispose();}};
}

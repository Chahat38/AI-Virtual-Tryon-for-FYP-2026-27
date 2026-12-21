// Hand, watch, bangle and ring live camera try-on engine.
// Extracted from the Aurelle AR studio so it runs as a React module instead of an iframe.
export function initHandTryOn(root){
const $=id=>root.querySelector('#'+id)||document.getElementById(id);
let dead=false;
const say=t=>{const e=$('msg');if(e.textContent!==t)e.textContent=t};
const stage=$('stage'),vid=$('vid'),pic=$('pic'),cv=$('cv'),msg=$('msg'),ctx=cv.getContext('2d',{alpha:true,desynchronized:true});
const cv3=$('cv3'),mobile=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/i.test(navigator.userAgent)),usePose=!mobile;
/* phone opens the rear camera by default; desktop keeps the webcam */
let facing=(()=>{try{return localStorage.getItem('aurelleFacing')||(mobile?'environment':'user')}catch(e){return mobile?'environment':'user'}})();
const camBtnText=()=>facing==='user'?'Use Back Camera':'Use Front Camera';
$('bFlipCam').textContent=camBtnText();
let vw=1280,vh=960,mode=null,S=null,r3=null,cam3=null,m3=null,ready=false,clear3D=false,arc=4/3;
function resize(w,h){
  if(w===vw&&h===vh)return;
  vw=cv.width=w;vh=cv.height=h;
  const a=w/h;if(Math.abs(a-arc)>.02){arc=a;stage.style.aspectRatio=w+'/'+h}
  if(r3){r3.setSize(w,h,false);cam3.right=w;cam3.bottom=-h;cam3.updateProjectionMatrix()}
}
resize(1280,960);

const ITEMS=[];
const sel={},bag=[],adj=(()=>{try{return JSON.parse(localStorage.getItem('aurelleAdj2'))||{}}catch(e){return{}}})();
let saveT=0;
const saveAdj=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem('aurelleAdj2',JSON.stringify(adj))}catch(e){}},250)};
let filter='All';
const fmt=n=>'Rs '+n.toLocaleString('en-US');
const toast=t=>{const e=$('toast');e.textContent=t;e.classList.add('s');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('s'),1800)};
function renderShop(){
  const cats=['All',...new Set(ITEMS.map(i=>i.cat))];
  $('tabs').innerHTML=cats.map(c=>`<button class="tab ${c===filter?'on':''}" data-c="${c}">${c}</button>`).join('');
  $('grid').innerHTML=!ITEMS.length?'<p style="grid-column:1/-1;text-align:center;color:#8d98aa">Loading collection…</p>':ITEMS.filter(i=>filter==='All'||i.cat===filter).map(i=>`<div class="card ${sel[i.cat]===i.id?'on':''}"><div class="ph"><img src="${i.img}" alt="${i.name}" loading="lazy" decoding="async"${i.contain?' style="object-fit:contain;padding:18px;mix-blend-mode:screen"':''}></div><div class="bd"><small>${i.cat}</small><h3>${i.name}</h3><div class="pr">${fmt(i.price)}</div><div class="row"><button class="btn" data-t="${i.id}">${sel[i.cat]===i.id?'Remove':'Try on'}</button><button class="btn ghost" data-a="${i.id}">Add to bag</button></div></div></div>`).join('');
  $('worn').innerHTML=Object.values(sel).map(id=>{
    const i=ITEMS.find(x=>x.id===id);if(!i)return'';
    const A=adj[i.id]||{s:1,x:0,y:0},sl=(k,l,mn,mx,st)=>`<label><span>${l}</span><input type="range" data-k="${k}" min="${mn}" max="${mx}" step="${st}" value="${A[k]||(k==='s'?1:0)}"></label>`;
    const fine=i.type==='watch'||i.type==='bangle'||i.type==='ring';
    return `<div class="chip"><span>${i.name}<br><small>${fmt(i.price)}</small></span><button data-r="${i.cat}" aria-label="Remove">✕</button><div class="adj" data-i="${i.id}">${fine?`<div class="rot">${sl('r','Rotate °',-180,180,1)}<button class="btn ghost" data-rrot="-15" aria-label="Rotate left 15 degrees">↺</button><button class="btn ghost" data-rrot="15" aria-label="Rotate right 15 degrees">↻</button></div>`:''}${fine?`<details><summary>Fine-tune</summary>`:''}${sl('s','Size',.5,2,.02)}${sl('x',i.type==='ring'?'Side':'Left ↔ Right',-.3,.3,.005)}${sl('y','Up ↕ Down',-.4,.4,.005)}${i.type==='watch'?sl('a','Along arm',-.5,.5,.01)+sl('q','Spin °',-180,180,1)+'<button class="btn ghost" data-fl="1">Flip dial side</button>':''}<button class="btn ghost" data-z="${i.id}">Back to auto-fit</button>${fine?'</details>':''}</div></div>`
  }).join('')||'<p style="color:#8d98aa;font-size:13px">Nothing selected yet.</p>';
  const cartEl=$('cart');if(cartEl)cartEl.textContent=`Bag · ${bag.length} · ${fmt(bag.reduce((s,i)=>s+i.price,0))}`
}
root.addEventListener('click',e=>{const b=e.target.closest('[data-c],[data-t],[data-a],[data-r],[data-z],[data-fl],[data-rrot]');if(!b)return;
  if(b.dataset.c)filter=b.dataset.c;
  if(b.dataset.t){const i=ITEMS.find(x=>x.id===b.dataset.t);if(sel[i.cat]===i.id)delete sel[i.cat];else{sel[i.cat]=i.id;if(isH(i.type)){delete adj[i.id];H3=null;Hd=null;resetHF()}}if(!mode)$('studio').scrollIntoView({behavior:'smooth'})}
  if(b.dataset.r)delete sel[b.dataset.r];
  if(b.dataset.z){delete adj[b.dataset.z];saveAdj()}
  if(b.dataset.fl){flipW=!flipW;H3=null;try{localStorage.setItem('aurelleFlip',flipW?'1':'0')}catch(e){}}
  if(b.dataset.rrot){const id=b.closest('.adj').dataset.i;(adj[id]=adj[id]||{s:1,x:0,y:0}).r=((adj[id].r||0)+ +b.dataset.rrot+540)%360-180;saveAdj()}
  if(b.dataset.a){const i=ITEMS.find(x=>x.id===b.dataset.a);bag.push(i);toast(i.name+' added to bag')}
  renderShop();
});
root.addEventListener('input',e=>{const t=e.target;if(!t.dataset.k)return;const id=t.closest('.adj').dataset.i;(adj[id]=adj[id]||{s:1,x:0,y:0})[t.dataset.k]=+t.value;saveAdj()});

/* ---------- engine boot: cache only the small critical files; models load on demand ---------- */
const bootEl=$('boot'),barI=$('barI'),bootT=$('bootT');
const CACHE='aurelle-v1';
const simd=(()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]))}catch(e){return false}})();
let bootBase='Preparing your studio…';
const setP=(f,t)=>{if(t)bootBase=t;const p=Math.min(100,Math.round(f*100));barI.style.width=p+'%';bootT.textContent=bootBase+(f>0?' '+p+'%':'')};
const withTimeout=(p,ms,what)=>Promise.race([p,new Promise((ok,no)=>setTimeout(()=>no(new Error(what+' took too long')),ms))]);
const loadScript=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error(u));document.head.appendChild(s)});
let warmYield=false;
async function warm(list,report){
  if(!('caches' in window))return;
  const c=await caches.open(CACHE),total=list.reduce((s,f)=>s+f[1],0)||1;let done=0;
  for(const [u,sz] of list){
    try{
      while(warmYield)await new Promise(r=>setTimeout(r,200));
      if(await c.match(u)){done+=sz;report(done/total);continue}
      report(done/total,'Caching engine…');
      const r=await fetch(u);if(!r.ok)throw 0;
      const rd=r.body&&r.body.getReader();
      if(rd){const ch=[];let got=0;for(;;){const x=await rd.read();if(x.done)break;ch.push(x.value);got+=x.value.length;report((done+got)/total)}
        await c.put(u,new Response(new Blob(ch),{headers:r.headers}))}else await c.put(u,r);
      done+=sz;report(done/total)
    }catch(e){console.warn('skip',u)}
  }
}
let F3=null,Fd=null,lm=null,lmMk=null,fb='GPU',run='VIDEO',rebuilding=false,lmMod=null,lmFs=null,lmLocal=false,hand=null,handBusy=false,H3=null,lastHand=0,handCPU=false,
    flipW=(()=>{try{return localStorage.getItem('aurelleFlip')==='1'}catch(e){return false}})(),lastSeen=0,pose=null,poseBusy=false,P3=null,lastPose=0,handW=null,hs=0,hRight=false,Hd=null,lastFrameT=0,lastHT=-1,handMs=0;
async function startEngine(loc){
  const CDN='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
  setP(.85,'Loading hand engine…');
  const modPromise=loc?import('./vision_bundle.mjs'):import(/* @vite-ignore */ CDN+'/vision_bundle.mjs');
  const mod=await withTimeout(modPromise,30000,'Engine script');
  const fs=await withTimeout(mod.FilesetResolver.forVisionTasks(loc?'/hand-tryon/vendor/mp/wasm':CDN+'/wasm'),30000,'Engine files');
  lmMod=mod;lmFs=fs;lmLocal=loc;return true
}
async function boot(){
  const retry=()=>{if(!bootEl.querySelector('button')){const b=document.createElement('button');b.className='btn';b.textContent='Retry';b.onclick=()=>location.reload();bootEl.appendChild(b)}};
  const wd=setTimeout(()=>{if(bootEl.style.display!=='none'){bootT.textContent='Still working… stuck at: '+bootBase;bootEl.querySelector('small').textContent='Taking too long? Press Retry, or add ?reset to the link.';retry()}},25000);
  try{
    if(/[?&]reset\b/.test(location.search)){try{for(const r of await navigator.serviceWorker.getRegistrations())await r.unregister();for(const k of await caches.keys())await caches.delete(k)}catch(e){}location.replace(location.pathname);return}
    if(/FBAN|FBAV|Instagram|WhatsApp|Snapchat|Line\//i.test(navigator.userAgent))msg.textContent='Tip: open in Chrome or Safari to use the camera';
    let local=false,list=[];
    setP(.02,'Checking files…');
    try{
      const r=await withTimeout(fetch('/hand-tryon/vendor/manifest.json',{cache:'no-store'}),8000,'File list');
      if(r.ok){
        const keep=['vision_bundle.mjs','three.min.js','GLTFLoader.js'];
        list=(await r.json()).files
          .filter(f=>keep.some(k=>f.p.endsWith(k))||(!mobile&&/vision_wasm.*internal\.(js|wasm)$/.test(f.p)&&/nosimd/.test(f.p)!==simd))
          .map(f=>['/hand-tryon/vendor/'+f.p.replace(/\\/g,'/'),f.s]);
        local=true
      }
    }catch(e){console.warn('no local files',e)}
    if('serviceWorker' in navigator)navigator.serviceWorker.register('/hand-tryon/sw.js',{scope:'/hand-tryon/'}).catch(()=>{});
    setP(.05,local?'Caching engine…':'Loading engine…');
    warm(local?list:[],(f,t)=>{if(!ready)setP(Math.min(.8,f*.8),t)}).catch(()=>{});
    /* start models in parallel with the hand engine — first try-on shouldn't wait for downloads */
    load3D(local);
    try{await withTimeout(startEngine(local),35000,'Hand engine')}catch(e1){console.warn('first attempt failed',e1);if(!local)throw e1;setP(.85,'Trying backup source…');await withTimeout(startEngine(false),35000,'Hand engine')}
    ready=true;
    $('bCam').disabled=false;msg.textContent='Ready — start your camera';
    setP(1,'Ready');clearTimeout(wd);bootEl.style.display='none'
  }catch(e){clearTimeout(wd);console.error(e);bootT.textContent='Could not start the engine';barI.style.width='0%';
    bootEl.querySelector('small').textContent='Reason: '+(e&&e.message?e.message:e)+'. Check your connection, then retry.';retry()}
}

/* ---------- 3D layer ---------- */
/* fit calibration: offsets are in units of filtered hand size (L = D / .72) */
const FIT={watch:-.24,bangle:-.34,ring:.32,ringScale:.58};
let sc3,rig3,T3=null,rigW=null,mw=null,mb=null,mr=null,modelsReady=false;
async function load3D(local){
  try{
    const T='https://cdn.jsdelivr.net/npm/three@0.147.0/';
    await loadScript(local?'/hand-tryon/vendor/three.min.js':T+'build/three.min.js');
    await loadScript(local?'/hand-tryon/vendor/GLTFLoader.js':T+'examples/js/loaders/GLTFLoader.js');
    const r=new THREE.WebGLRenderer({canvas:cv3,alpha:true,antialias:!mobile,preserveDrawingBuffer:false,powerPreference:'high-performance'});
    r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.setPixelRatio(1);r.setSize(vw,vh,false);
    const cam=new THREE.OrthographicCamera(0,vw,0,-vh,1,4000);cam.position.z=2000;
    sc3=new THREE.Scene();rig3=new THREE.Group();sc3.add(rig3,new THREE.AmbientLight(0xffffff,.5));
    const es=new THREE.Scene();es.background=new THREE.Color(0x555a66);
    [[0,6,0,8,.3,8,6],[5,2,5,.3,4,4,4],[-5,2,4,.3,4,4,3],[0,2,-6,6,4,.3,2]].forEach(a=>{const m=new THREE.Mesh(new THREE.BoxGeometry(a[3],a[4],a[5]),new THREE.MeshBasicMaterial({color:new THREE.Color().setScalar(a[6])}));m.position.set(a[0],a[1],a[2]);es.add(m)});
    const pm=new THREE.PMREMGenerator(r);sc3.environment=pm.fromScene(es,.04).texture;pm.dispose();
    es.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});
    r3=r;cam3=cam;resize(vw,vh);
    const loadG=u=>new Promise((ok,no)=>new THREE.GLTFLoader().load(u,ok,undefined,no));
    const prep=m=>{const b=new THREE.Box3().setFromObject(m),c=b.getCenter(new THREE.Vector3());m.position.sub(c);m.traverse(o=>{if(o.isMesh){o.material.metalness=.55;o.material.roughness=.3;o.material.envMapIntensity=1.3;o.renderOrder=1}});return m};
    const occ=(r,h,z)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,32),new THREE.MeshBasicMaterial({colorWrite:false}));if(z)o.rotation.x=Math.PI/2;o.renderOrder=-1;return o};
    /* fetch all three GLBs at once; each card appears as soon as its own model lands */
    const jobs=[
      ['watch','/hand-tryon/models/watch-v2.glb',gw=>{
        const wm=gw.scene,wb=new THREE.Box3().setFromObject(wm),wc=wb.getCenter(new THREE.Vector3()),ws=wb.getSize(new THREE.Vector3());
        wm.position.set(-wc.x,-(wb.min.y+.45*ws.y),-wc.z);const wf=new THREE.Group();wf.add(wm);wf.scale.setScalar(1/ws.z);
        wm.traverse(o=>{if(o.isMesh){if(o.material.map){o.material.metalness=.55;o.material.roughness=.3}else o.material.color.multiplyScalar(.7);o.material.envMapIntensity=1.3}});
        const occ2=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.75,32),new THREE.MeshBasicMaterial({colorWrite:false}));occ2.rotation.z=Math.PI/2;occ2.renderOrder=-1;wf.add(occ2);
        const sq=new THREE.Group();sq.scale.y=.72;sq.add(wf);rigW=new THREE.Group();rigW.add(sq);rigW.visible=false;sc3.add(rigW);mw=rigW;
        ITEMS.push({id:'w1',cat:'Watches',name:'Luxury Watch',price:12500,img:thumb(wf),contain:1,type:'watch',w:1});renderShop()
      }],
      ['bangle','/hand-tryon/models/bangle.glb',gb=>{
        const bm=prep(gb.scene),bh=new THREE.Group();bh.add(bm,occ(.31,.5,0));bh.rotation.z=-Math.PI/2;bh.position.x=-.15;bh.scale.setScalar(1.18);
        mb=new THREE.Group();mb.add(bh);mb.visible=false;sc3.add(mb);const tg=new THREE.Group();tg.add(bm.clone());
        ITEMS.push({id:'b1',cat:'Bangles',name:'Gold Bangle',price:18500,img:thumb(tg,[.95,.35,0]),contain:1,type:'bangle',w:1});renderShop()
      }],
      ['ring','/hand-tryon/models/ring.glb',gr=>{
        const rm=prep(gr.scene),rh=new THREE.Group();rh.add(rm,occ(.37,.46,1));rh.rotation.y=Math.PI/2;
        mr=new THREE.Group();mr.add(rh);mr.visible=false;sc3.add(mr);const tg=new THREE.Group();tg.add(rm.clone());
        ITEMS.push({id:'r1',cat:'Rings',name:'Diamond Ring',price:24500,img:thumb(tg,[.25,-.55,0]),contain:1,type:'ring',w:1});renderShop()
      }]
    ];
    Promise.all(jobs.map(([k,u,build])=>loadG(u).then(g=>{try{build(g)}catch(e){console.info('model build failed',k,e)}}).catch(e=>console.info('no '+k+' model',e)))).then(()=>{modelsReady=true});
  }catch(e){console.warn('3D layer unavailable — using flat previews',e);r3=null;m3=null}
}
function render3D(){
  if(!r3||!cam3)return;
  const wOn=!!(mw&&sel.Watches==='w1'&&H3&&mode),bOn=!!(mb&&sel.Bangles==='b1'&&H3&&mode),rOn=!!(mr&&sel.Rings==='r1'&&F3&&mode);
  if(!wOn&&!bOn&&!rOn){
    if(clear3D){r3.clear();clear3D=false;Hd=null;Fd=null}
    return
  }
  clear3D=true;
  const nowF=performance.now(),dtF=Math.min(.1,Math.max(.001,(nowF-lastFrameT)/1000));lastFrameT=nowF;
  const kk=1-Math.exp(-dtF/.014);
  if(mw||mb){
    if(mw)mw.visible=wOn;if(mb)mb.visible=bOn;
    if(wOn||bOn){
      if(!Hd)Hd={pos:H3.pos.clone(),q:H3.q.clone(),L:H3.L,ax:H3.ax.clone(),D:H3.D};
      else{Hd.pos.lerp(H3.pos,kk);Hd.q.slerp(H3.q,kk);Hd.L+=(H3.L-Hd.L)*kk;Hd.D+=(H3.D-Hd.D)*kk;Hd.ax.lerp(H3.ax,kk).normalize()}
      const put=(rig,A,base)=>{
        const k=Hd.L;
        rig.position.copy(Hd.pos).addScaledVector(Hd.ax,((A.o??base)+(A.a||0))*k);
        rig.position.x+=(A.x||0)*k*1.5;rig.position.y-=(A.y||0)*k*1.5;
        const spin=new THREE.Quaternion().setFromAxisAngle(Hd.ax,(A.q||0)*Math.PI/180),tilt=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),-(A.r||0)*Math.PI/180);
        rig.quaternion.copy(Hd.q).premultiply(spin).premultiply(tilt);rig.scale.setScalar(Hd.D*(A.s??1))
      };
      if(wOn)put(mw,adj.w1||{},FIT.watch);
      if(bOn)put(mb,adj.b1||{},FIT.bangle)
    }
  }
  if(mr){
    mr.visible=rOn;
    if(rOn){
      const A=adj.r1||{s:1,x:0,y:0,r:0};
      if(!Fd)Fd={pos:F3.pos.clone(),q:F3.q.clone(),L:F3.L,ax:F3.ax.clone()};
      else{Fd.pos.lerp(F3.pos,kk);Fd.q.slerp(F3.q,kk);Fd.L+=(F3.L-Fd.L)*kk;Fd.ax.lerp(F3.ax,kk).normalize()}
      const k=Fd.L;
      mr.position.copy(Fd.pos).addScaledVector(Fd.ax,(A.a||0)*k);
      mr.position.x+=A.x*k;mr.position.y-=A.y*k;
      const spin=new THREE.Quaternion().setFromAxisAngle(Fd.ax,(A.q||0)*Math.PI/180),tilt=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),-(A.r||0)*Math.PI/180);
      mr.quaternion.copy(Fd.q).premultiply(spin).premultiply(tilt);mr.scale.setScalar(Fd.L*FIT.ringScale*(A.s??1))
    }
  }
  r3.render(sc3,cam3)
}
function thumb(g,ro){
  const ts=new THREE.Scene();ts.environment=sc3.environment;ts.add(new THREE.AmbientLight(0xffffff,.5));
  const c=g.clone();c.rotation.set(...(ro||[.55,-.7,0]));ts.add(c);
  const cm=new THREE.PerspectiveCamera(30,1.2,.05,50);cm.position.set(0,.1,3.4);cm.lookAt(0,0,0);
  r3.setSize(360,300,false);r3.render(ts,cm);
  const u=r3.domElement.toDataURL('image/png');r3.setSize(vw,vh,false);
  c.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});
  return u
}

const needH=()=>sel.Watches==='w1'||sel.Bangles==='b1'||sel.Rings==='r1';
const needPose=()=>usePose&&(sel.Watches==='w1'||sel.Bangles==='b1');
const isH=t=>t==='watch'||t==='bangle'||t==='ring';
/* ---------- hand tracking ---------- */
async function loadHand(){
  if(hand||handBusy||!lmMod)return;handBusy=true;warmYield=true;say('Loading hand tracking…');
  const urls=(lmLocal?['/hand-tryon/vendor/hand_landmarker.task']:[]).concat('https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task');
  try{
    for(const u of urls){for(const d of (handCPU?['CPU']:[fb,'CPU'])){try{hand=await lmMod.HandLandmarker.createFromOptions(lmFs,{baseOptions:{modelAssetPath:u,delegate:d},runningMode:'VIDEO',numHands:1});break}catch(e){}}if(hand)break}
  }finally{warmYield=false;handBusy=false}
  say(hand?'Hand tracking ready — show the back of your hand':'Hand tracking unavailable on this device')
}
const lpA=(c,dt)=>{const r=2*Math.PI*c*dt;return r/(r+1)};
class OE{constructor(mc,b){this.mc=mc;this.b=b;this.x=null;this.d=0;this.t=0}
  f(v,t){if(this.x===null){this.x=v;this.t=t;return v}const dt=Math.min(.1,Math.max((t-this.t)/1000,.001));this.t=t;
    const dv=(v-this.x)/dt;this.d+=lpA(6,dt)*(dv-this.d);this.x+=lpA(this.mc+this.b*Math.abs(this.d),dt)*(v-this.x);return this.x}
  reset(){this.x=null;this.d=0}}
/* higher cutoffs = less visible lag; speed term still kills jitter on fast moves */
const HF={px:new OE(11,.05),py:new OE(11,.05),ax:new OE(7,.5),ay:new OE(7,.5),L:new OE(6,.03),D:new OE(6,.03),fx:new OE(11,.05),fy:new OE(11,.05),fL:new OE(9,.02)};
const resetHF=()=>{for(const k in HF)HF[k].reset();hs=0;P3=null;F3=null;Fd=null};
try{if(localStorage.getItem('aurelleWatchV')!=='3'){delete adj.w1;saveAdj();localStorage.setItem('aurelleWatchV','3')}}catch(e){}
let handL=0,DBG=null;const DEBUG=/[?&]debug/.test(location.search);
function setHand(res){
  const now=performance.now(),Lm=res.landmarks&&res.landmarks[0],WL=res.worldLandmarks&&res.worldLandmarks[0],wt=needH();
  if(!Lm){if(now-lastSeen>600){H3=null;resetHF()}if(wt)say('No hand found — hold it up, back of the hand facing the camera');return}
  lastSeen=now;
  const hd=res.handedness&&res.handedness[0]&&res.handedness[0][0];
  if(hd){hs=hs*.92+(hd.categoryName==='Right'?1:-1)*(hd.score||.8);if(Math.abs(hs)>.6)hRight=hs>0}
  const P=i=>new THREE.Vector3(Lm[i].x*vw,-Lm[i].y*vh,0),Wd=i=>WL?new THREE.Vector3(WL[i].x,-WL[i].y,-WL[i].z):new THREE.Vector3(Lm[i].x*vw,-Lm[i].y*vh,-Lm[i].z*vw);
  const p0=P(0),mc=P(5).add(P(9)).add(P(13)).add(P(17)).multiplyScalar(.25),axH=mc.clone().sub(p0).normalize(),l9=P(9).sub(p0).length();
  if(!(l9>1))return;
  let ax=axH;
  if(P3&&now-P3.t<900&&P3.ax.dot(axH)>.5)ax=axH.clone().multiplyScalar(.45).addScaledVector(P3.ax,.55).normalize();
  ax.set(HF.ax.f(ax.x,now),HF.ay.f(ax.y,now),0).normalize();
  handW={x:Lm[0].x,y:Lm[0].y};
  const fw=Wd(9).sub(Wd(0)).normalize();
  const n=new THREE.Vector3().crossVectors(Wd(5).sub(Wd(17)),fw).normalize();
  /* MediaPipe handedness assumes a selfie view; the rear camera inverts it */
  const hFlip=flipW!==(facing==='environment');
  const bk=(hRight!==hFlip)?n.clone().negate():n.clone(),back=bk.sub(ax.clone().multiplyScalar(bk.dot(ax))).normalize();
  if(!isFinite(back.x+back.y+back.z))return;
  const z=new THREE.Vector3().crossVectors(ax,back).normalize(),q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(ax,back,z));
  let D;
  if(WL){const r=[];for(const [a,b] of [[0,9],[0,5],[0,13],[0,17]]){const d3=Wd(a).distanceTo(Wd(b));if(d3>.02)r.push(P(a).distanceTo(P(b))/d3)}
    r.sort((u,v)=>u-v);D=r.length?.06*r[r.length>>1]:.85*l9}
  else{const pw=P(5).distanceTo(P(17));D=.85*Math.max(pw,l9*.85)}
  D=Math.min(.72*l9,Math.max(.45*l9,D));
  handL=l9;
  /* anchor at the wrist; per-piece arm offsets are applied in render3D using FIT */
  const pos=p0.clone();
  const fx=HF.px.f(pos.x,now),fy=HF.py.f(pos.y,now),fD=HF.D.f(D,now),fL=HF.L.f(D/.72,now);
  if(wt)say('Hand detected ✓ — auto-fitted');
  if(DEBUG)DBG={p0:p0.clone(),axH:axH.clone(),ax:ax.clone(),pos:new THREE.Vector3(fx,fy,0),l9,arm:(P3&&now-P3.t<900)?P3.ax.clone():null,kn:[5,9,13,17].map(P)};
  {
    const f13=P(13),fa=P(14).sub(f13),flen=fa.length();
    if(flen>1){fa.normalize();const fb=back.clone().addScaledVector(fa,-back.dot(fa));
      if(fb.lengthSq()>1e-4){fb.normalize();const fz=new THREE.Vector3().crossVectors(fa,fb).normalize(),fq=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(fa,fb,fz)),
        fp=f13.clone().addScaledVector(P(14).sub(f13),FIT.ring),fx2=HF.fx.f(fp.x,now),fy2=HF.fy.f(fp.y,now),fL2=HF.fL.f(flen,now);
        if(!F3)F3={pos:new THREE.Vector3(fx2,fy2,0),q:fq.clone(),L:fL2,ax:fa.clone(),t:now};
        else{if(fq.dot(F3.q)<0)fq.set(-fq.x,-fq.y,-fq.z,-fq.w);const dtf=Math.max((now-F3.t)/1000,.001),angf=2*Math.acos(Math.min(1,Math.abs(fq.dot(F3.q))))/dtf;
          F3.q.slerp(fq,lpA(8+1.2*angf,dtf));F3.pos.set(fx2,fy2,0);F3.L=fL2;F3.ax.copy(fa);F3.t=now}}}}
  if(!H3)H3={pos:new THREE.Vector3(fx,fy,0),q:q.clone(),L:fL,ax:ax.clone(),D:fD,t:now};
  else{if(q.dot(H3.q)<0)q.set(-q.x,-q.y,-q.z,-q.w);
    const dt=Math.max((now-H3.t)/1000,.001),ang=2*Math.acos(Math.min(1,Math.abs(q.dot(H3.q))))/dt;
    H3.q.slerp(q,lpA(8+1.2*ang,dt));H3.pos.set(fx,fy,0);H3.L=fL;H3.D=fD;H3.ax.copy(ax);H3.t=now}
}
async function loadPose(){
  if(pose||poseBusy||!lmMod)return;poseBusy=true;
  const urls=(lmLocal?['/hand-tryon/vendor/pose_landmarker_lite.task']:[]).concat('https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task');
  for(const u of urls){for(const d of (handCPU?['CPU']:[fb,'CPU'])){try{pose=await lmMod.PoseLandmarker.createFromOptions(lmFs,{baseOptions:{modelAssetPath:u,delegate:d},runningMode:'VIDEO',numPoses:1});break}catch(e){}}if(pose)break}
  poseBusy=false
}
function setArm(res){
  const L=res.landmarks&&res.landmarks[0];if(!L||!handW)return;let best=null,bd=.07;
  [[15,13],[16,14]].forEach(([wi,ei])=>{const a=L[wi],e=L[ei];if(!a||!e||(a.visibility!==undefined&&a.visibility<.6)||(e.visibility!==undefined&&e.visibility<.6))return;
    const d=Math.hypot(a.x-handW.x,a.y-handW.y);if(d<bd){const v=new THREE.Vector3((a.x-e.x)*vw,-(a.y-e.y)*vh,0),fl=v.length();if(fl>.05*vw&&(!handL||(fl>1.0*handL&&fl<4.5*handL))){bd=d;best=v.normalize()}}});
  if(best)P3={ax:best,t:performance.now()}
}
/* ---------- camera / snapshot ---------- */
function showSrc(m){
  mode=m;S=null;T3=null;H3=null;Hd=null;resetHF();
  $('hint').style.display='none';vid.style.display=m==='cam'?'block':'none';pic.style.display=m==='img'?'block':'none';
  stage.classList.toggle('mirror',m==='cam'&&facing==='user');$('bSnap').disabled=$('bStop').disabled=false
}
async function startCam(){
  try{
    const c={facingMode:{ideal:facing},width:{ideal:mobile?640:1280},height:{ideal:mobile?480:720},frameRate:{ideal:mobile?24:30}};
    const s=await navigator.mediaDevices.getUserMedia({video:c,audio:false});
    vid.srcObject=s;await vid.play();resize(vid.videoWidth,vid.videoHeight);showSrc('cam');
    if(lmMod&&!hand&&!handBusy)loadHand()
  }catch(e){say(e&&e.name==='NotAllowedError'?'Camera permission denied — allow it in your browser settings':'Camera unavailable — use Chrome or Safari over https')}
}
$('bCam').onclick=startCam;
$('bFlipCam').onclick=async()=>{
  const wasOn=mode==='cam';
  if(wasOn)stopCam();
  facing=facing==='user'?'environment':'user';
  try{localStorage.setItem('aurelleFacing',facing)}catch(e){}
  $('bFlipCam').textContent=camBtnText();
  H3=null;Hd=null;resetHF();
  if(wasOn)await startCam();
  else say(facing==='user'?'Front camera selected':'Back camera selected')
};
function stopCam(){if(vid.srcObject){vid.srcObject.getTracks().forEach(t=>t.stop());vid.srcObject=null}}
$('bStop').onclick=()=>{stopCam();mode=null;T3=null;H3=null;vid.style.display=pic.style.display='none';$('hint').style.display='';$('bSnap').disabled=$('bStop').disabled=true;say('Stopped');render3D()};
$('bSnap').onclick=()=>{
  const c=document.createElement('canvas');c.width=vw;c.height=vh;const x=c.getContext('2d');
  if(mode==='cam'&&facing==='user'){x.translate(vw,0);x.scale(-1,1)}
  x.drawImage(mode==='cam'?vid:pic,0,0,vw,vh);x.drawImage(cv,0,0,vw,vh);
  if(r3){render3D();x.drawImage(cv3,0,0,vw,vh)}
  const a=document.createElement('a');a.download='aurelle-tryon.png';a.href=c.toDataURL('image/png');a.click();toast('Snapshot saved')
};
document.addEventListener('visibilitychange',()=>{if(document.hidden){lastHT=-1;lastPose=0}});
addEventListener('pagehide',stopCam);

let lastT=-1,lastRun=0;
function loop(){
  if(dead)return;
  requestAnimationFrame(loop);
  if(document.hidden)return;
  const now=performance.now();
  /* start the hand model as soon as the camera is on, even before a piece is picked */
  if(mode==='cam'&&lmMod&&!hand&&!handBusy)loadHand();
  if(!needH()){render3D();return}
  const hGap=Math.max(mobile?18:12,Math.min(55,handMs*.85));
  if(hand&&mode==='cam'&&vid.readyState>=2&&vid.currentTime!==lastHT&&now-lastHand>hGap){
    lastHT=vid.currentTime;lastHand=now;
    let hr=null;const t0=performance.now();
    try{hr=hand.detectForVideo(vid,now)}catch(e){H3=null;if(!handCPU){handCPU=true;hand=null}}
    handMs+=(performance.now()-t0-handMs)*.2;
    if(hr)try{setHand(hr)}catch(e){console.warn('hand fit',e)}
  }
  if(needPose()&&mode==='cam'&&lmMod&&hand&&modelsReady&&!pose&&!poseBusy)loadPose();
  if(pose&&needPose()&&mode==='cam'&&vid.readyState>=2&&now-lastPose>(mobile?320:360)&&now-lastHand>25){
    lastPose=now;try{setArm(pose.detectForVideo(vid,now))}catch(e){P3=null}
  }
  render3D();
  if(DEBUG){ctx.clearRect(0,0,vw,vh);dbgDraw()}
}
function dbgDraw(){
  if(!DEBUG||!DBG||!mode||!needH())return;
  const d=DBG,L=(a,b,c)=>{ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a.x,-a.y);ctx.lineTo(b.x,-b.y);ctx.stroke()},
    Dt=(p,c,r)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(p.x,-p.y,r,0,7);ctx.fill()};ctx.save();
  d.kn.forEach(k=>Dt(k,'#f0f',4));
  L(d.p0,d.p0.clone().addScaledVector(d.axH,d.l9*1.3),'#ff0');
  if(d.arm)L(d.p0,d.p0.clone().addScaledVector(d.arm,-d.l9*1.3),'#0f0');
  L(d.p0,d.p0.clone().addScaledVector(d.ax,-d.l9*1.3),'#0ff');
  Dt(d.p0,'#f00',6);Dt(d.pos,'#fff',5);ctx.restore()
}
renderShop();loop();boot();
return { destroy(){dead=true;try{stopCam()}catch(e){}}, pause(){if(mode==='cam'){try{$('bStop').onclick()}catch(e){}}} };
}

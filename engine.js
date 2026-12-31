(() => {
const BASE = new URL(".", document.currentScript.src).href;
const S = { sky:"#87b5e0", fog:0.01, sun:"#ffffff", power:2, ground:"#4a6b3a", chars:{}, shots:[], custom:[] };
const GENRES = {
  horror:{sky:"#05070d",fog:0.07,sun:"#6f86c9",power:0.8,ground:"#10150f"},
  emotional:{sky:"#e8a06a",fog:0.025,sun:"#ffc58a",power:2,ground:"#6b5a3a"},
  kids:{sky:"#8fd3ff",fog:0.005,sun:"#ffffff",power:2.6,ground:"#62c24a"}
};
window.genre = n => Object.assign(S, GENRES[n]);
window.scene = o => Object.assign(S, o);
window.water = (o={}) => S.water = { color:"#1c4f6e", at:[0,0,-12], size:20, waves:0.12, ...o };
window.rain = (o={}) => S.rain = { count:1500, speed:12, ...o };
window.character = (id, o={}) => S.chars[id] = { model:"Starter_Boy_Rig", face:"Winning Smile", at:[0,0,0], turn:0, height:2, faceSize:0.17, faceUp:0, faceForward:0, ...o };
window.shot = o => S.shots.push({ seconds:4, from:[0,2,7], look:[0,1.2,0], actions:{}, ...o });
window.custom = f => S.custom.push(f);
window.play = async () => {
  const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.170.0/+esm");
  const { GLTFLoader } = await import("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js/+esm");
  const W = 1080, H = 1920, out = document.createElement("canvas"), ctx = out.getContext("2d");
  out.width = W; out.height = H; out.style.cssText = "max-width:100%;max-height:90vh;display:block;margin:auto";
  document.body.appendChild(out);
  const r = new THREE.WebGLRenderer({ antialias:true, preserveDrawingBuffer:true });
  r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  const sc = new THREE.Scene(); sc.background = new THREE.Color(S.sky); sc.fog = new THREE.FogExp2(S.sky, S.fog);
  const cam = new THREE.PerspectiveCamera(45, W/H, 0.1, 200);
  sc.add(new THREE.HemisphereLight(S.sun, S.ground, S.power*0.6));
  const sun = new THREE.DirectionalLight(S.sun, S.power); sun.position.set(5,10,6); sun.castShadow = true;
  sun.shadow.mapSize.set(2048,2048); sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left:-15, right:15, top:15, bottom:-15 }); sc.add(sun);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200,200), new THREE.MeshStandardMaterial({ color:S.ground, roughness:1 }));
  floor.rotation.x = -Math.PI/2; floor.receiveShadow = true; sc.add(floor);
  let sea, rainPts;
  if (S.water) {
    const w = S.water;
    sea = new THREE.Mesh(new THREE.PlaneGeometry(w.size,w.size,60,60), new THREE.MeshStandardMaterial({ color:w.color, roughness:0.15, metalness:0.6 }));
    sea.rotation.x = -Math.PI/2; sea.position.set(w.at[0], w.at[1]+w.waves+0.02, w.at[2]); sc.add(sea);
  }
  if (S.rain) {
    const p = new Float32Array(S.rain.count*3);
    for (let i=0;i<p.length;i+=3) { p[i]=((i*0.618)%1)*24-12; p[i+1]=(i*0.377)%10; p[i+2]=((i*0.831)%1)*24-12; }
    rainPts = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color:"#aac4ff", size:0.04 }));
    rainPts.geometry.setAttribute("position", new THREE.BufferAttribute(p,3)); rainPts.userData.base = p.slice(); sc.add(rainPts);
  }
  const tl = new THREE.TextureLoader(), textures = {};
  const loadFace = async n => textures[n] ||= Object.assign(await tl.loadAsync(BASE+"faces/Roblox%20HD%20Faces/"+encodeURIComponent(n)+".png"), { colorSpace:THREE.SRGBColorSpace });
  const actors = {};
  for (const [id,c] of Object.entries(S.chars)) {
    const model = (await new GLTFLoader().loadAsync(BASE+"glb/"+c.model+".glb")).scene;
    let box = new THREE.Box3().setFromObject(model);
    model.scale.setScalar(c.height/(box.max.y-box.min.y)); model.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(model); model.position.y -= box.min.y;
    const root = new THREE.Group(); root.add(model); sc.add(root); root.updateMatrixWorld(true);
    const bones = {};
    model.traverse(o => {
      if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; }
      const k = o.name.toLowerCase().replace(/[^a-z]/g,"");
      const part = k==="head"?"head": /^(upperarmr|rightarm)$/.test(k)?"armR": /^(upperarml|leftarm)$/.test(k)?"armL": /^(upperlegr|rightleg)$/.test(k)?"legR": /^(upperlegl|leftleg)$/.test(k)?"legL":null;
      if (part && !bones[part]) bones[part] = { o, rest:o.quaternion.clone() };
    });
    for (const s of S.shots) { const a = s.actions[id]; if (a && a.face) await loadFace(a.face); }
    const face = new THREE.Mesh(new THREE.PlaneGeometry(c.height*c.faceSize, c.height*c.faceSize),
      new THREE.MeshBasicMaterial({ map:await loadFace(c.face), transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-4 }));
    if (bones.head) {
      const h = bones.head.o.getWorldPosition(new THREE.Vector3());
      face.position.set(h.x, c.height*(0.9+c.faceUp), h.z + c.height*(0.1+c.faceForward));
      sc.add(face); bones.head.o.attach(face);
    }
    actors[id] = { root, bones, face, c };
  }
  const extras = (await Promise.all(S.custom.map(f => f({ THREE, scene:sc, camera:cam, actors, renderer:r })))).filter(f => typeof f === "function");
  const X = new THREE.Vector3(1,0,0), q = new THREE.Quaternion(), pq = new THREE.Quaternion();
  const swing = (b, angle) => {
    if (!b) return;
    b.o.quaternion.copy(b.rest);
    b.o.parent.getWorldQuaternion(pq);
    q.setFromAxisAngle(X, angle).multiply(pq);
    b.o.quaternion.premultiply(pq.invert().multiply(q));
  };
  const lerp = (a,b,k) => a.map((v,i) => v+(b[i]-v)*k), ease = k => k*k*(3-2*k);
  window.DURATION = S.shots.reduce((n,s) => n+s.seconds, 0);
  window.seek = t => {
    let start = 0, i = 0;
    const pos = {}; for (const id in actors) pos[id] = actors[id].c.at;
    while (i < S.shots.length-1 && t >= start+S.shots[i].seconds) {
      for (const [id,a] of Object.entries(S.shots[i].actions)) if (a.to) pos[id] = a.to;
      start += S.shots[i++].seconds;
    }
    const s = S.shots[i], k = Math.min((t-start)/s.seconds, 1);
    for (const [id,a] of Object.entries(actors)) {
      const act = s.actions[id] || {}, p = act.to ? lerp(pos[id], act.to, k) : pos[id];
      a.root.position.set(...p);
      a.root.rotation.y = act.to ? Math.atan2(act.to[0]-pos[id][0], act.to[2]-pos[id][2]) : a.c.turn;
      a.root.updateMatrixWorld(true);
      const step = act.to ? Math.sin(t*7)*0.6 : 0;
      swing(a.bones.legR, step); swing(a.bones.legL, -step);
      swing(a.bones.armR, act.do==="wave" ? -2.4+Math.sin(t*9)*0.3 : -step);
      swing(a.bones.armL, step);
      a.face.material.map = textures[act.face || a.c.face];
    }
    const from = s.to ? lerp(s.from, s.to, ease(k)) : s.from, shake = s.shake || 0;
    cam.position.set(from[0]+Math.sin(t*37)*shake, from[1]+Math.sin(t*51)*shake, from[2]);
    cam.lookAt(...s.look);
    if (sea) { const v = sea.geometry.attributes.position; for (let n=0;n<v.count;n++) v.setZ(n, Math.sin(v.getX(n)*1.3+t*2)*Math.cos(v.getY(n)+t*1.5)*S.water.waves); v.needsUpdate = true; sea.geometry.computeVertexNormals(); }
    if (rainPts) { const v = rainPts.geometry.attributes.position, b = rainPts.userData.base; for (let n=0;n<v.count;n++) v.setY(n, (((b[n*3+1]-t*S.rain.speed)%10)+10)%10); v.needsUpdate = true; }
    for (const f of extras) f(t);
    r.render(sc, cam); ctx.drawImage(r.domElement, 0, 0);
    if (s.caption) {
      ctx.font = "bold 58px sans-serif"; ctx.textAlign = "center"; ctx.lineWidth = 10; ctx.strokeStyle = "#000"; ctx.fillStyle = "#fff";
      const lines = [""];
      for (const word of s.caption.split(" ")) { const n = lines.length-1, next = (lines[n]+" "+word).trim(); if (ctx.measureText(next).width > 940 && lines[n]) lines.push(word); else lines[n] = next; }
      lines.forEach((l,n) => { ctx.strokeText(l, W/2, 1500+n*72); ctx.fillText(l, W/2, 1500+n*72); });
    }
  };
  const bar = document.createElement("input");
  bar.type = "range"; bar.min = 0; bar.max = window.DURATION; bar.step = 0.01; bar.value = 0; bar.style.width = "100%";
  document.body.appendChild(bar);
  let now = 0, last = performance.now(), playing = true;
  bar.oninput = () => { playing = false; now = +bar.value; window.seek(now); };
  out.onclick = () => { playing = !playing; last = performance.now(); };
  window.seek(0); window.READY = true;
  const loop = ms => { if (playing) { now = (now + Math.max(ms-last,0)/1000) % window.DURATION; bar.value = now; window.seek(now); } last = ms; requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
};
})();

(() => {
  const step = i => [i%2 ? 1.1 : -1.1, 0.7*(i+1), -1.6*i];
  const rock = (THREE, base) => {
    const c = document.createElement("canvas"); c.width = c.height = 512;
    const g = c.getContext("2d"); g.fillStyle = base; g.fillRect(0,0,512,512);
    let n = 7; const rnd = () => (n = (n*16807) % 2147483647) / 2147483647;
    for (let i=0;i<9000;i++) { g.fillStyle = rnd()>0.5 ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.2)"; g.beginPath(); g.arc(rnd()*512, rnd()*512, rnd()*rnd()*14+1, 0, 7); g.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map:t, bumpMap:t, bumpScale:3, roughness:0.95 });
  };
  const block = (THREE, scene, size, pos, mat) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(...size), mat);
    m.position.set(...pos); m.castShadow = m.receiveShadow = true; scene.add(m); return m;
  };
  window.mountain = (o={}) => custom(({ THREE, scene }) => {
    const mat = rock(THREE, o.color || "#6e655c");
    for (let i=0;i<(o.steps||8);i++) { const [x,y,z] = step(i); block(THREE, scene, [2.2,y,1.4], [x,y/2,z], mat); }
  });
  window.hopper = (o={}) => custom(({ THREE, scene }) => {
    const size = 0.5, box = block(THREE, scene, [size,size,size], [0,0,0], rock(THREE, o.color || "#d33"));
    const points = [[0,0,1.8], ...Array.from({ length:o.steps||8 }, (_,i) => step(i))];
    const hop = o.hop || 1.4, side = o.side || 0;
    return t => {
      const u = Math.max(t - (o.delay||0), 0) / hop, i = Math.min(Math.floor(u), points.length-1);
      const a = points[i], b = points[Math.min(i+1, points.length-1)];
      const moving = i < points.length-1, k = moving ? Math.max((u-i-0.3)/0.7, 0) : 0;
      const squash = moving && k===0 && u>0 ? Math.sin(Math.min((u-i)/0.3,1)*Math.PI)*0.25 : 0;
      box.scale.set(1+squash, 1-squash, 1+squash);
      box.position.set(a[0]+(b[0]-a[0])*k+side, a[1]+(b[1]-a[1])*k + Math.sin(k*Math.PI)*1.1 + size*(1-squash)/2, a[2]+(b[2]-a[2])*k);
      box.rotation.x = -k*Math.PI*2;
      if (k>0) box.position.y += Math.abs(Math.sin(k*Math.PI*2))*size*0.2;
    };
  });
  window.tumble = (o={}) => custom(async ({ THREE, scene }) => {
    const C = await import("https://cdn.jsdelivr.net/npm/cannon-es@0.20.0/+esm");
    const world = new C.World({ gravity:new C.Vec3(0,-9.8,0) });
    const floor = new C.Body({ mass:0, shape:new C.Plane() }); floor.quaternion.setFromEuler(-Math.PI/2,0,0); world.addBody(floor);
    for (let i=0;i<(o.steps||8);i++) { const [x,y,z] = step(i); world.addBody(new C.Body({ mass:0, shape:new C.Box(new C.Vec3(1.1,y/2,0.7)), position:new C.Vec3(x,y/2,z) })); }
    const mat = rock(THREE, o.color || "#8a6a45"), at = o.at || [0,9,-6], items = [];
    for (let i=0;i<(o.count||12);i++) {
      const pos = [at[0]+(i%4-1.5)*0.6, at[1]+i*0.5, at[2]+(i%3)*0.4];
      const body = new C.Body({ mass:1, shape:new C.Box(new C.Vec3(0.2,0.2,0.2)), position:new C.Vec3(...pos) });
      body.angularVelocity.set(i%5-2, i%3-1, i%4-2); world.addBody(body);
      items.push({ body, mesh:block(THREE, scene, [0.4,0.4,0.4], pos, mat), frames:[] });
    }
    for (let f=0; f<(o.seconds||20)*60; f++) { world.step(1/60); for (const it of items) it.frames.push([it.body.position.toArray(), it.body.quaternion.toArray()]); }
    return t => { for (const it of items) { const fr = it.frames[Math.min(Math.floor(Math.max(t-(o.delay||0),0)*60), it.frames.length-1)]; it.mesh.position.set(...fr[0]); it.mesh.quaternion.set(...fr[1]); } };
  });
})();

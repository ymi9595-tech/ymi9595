/* =============================================================
   mass3d.js — Three.js 매스 미리보기
   ============================================================= */
'use strict';

const Mass3D = (function () {
  let inited = false, renderer, scene, camera, root, siteGroup, bldGroup, ctxGroup;
  let raf = 0, W = 1, H = 1;
  let orbit = { theta: -0.55, phi: 1.12, radius: 46, target: null };
  let drag = null, need = true;
  let mode = 'fill';
  let clippingPlane = null;
  const opts = { floors: 4, cov: 60, bsm: 1, floorH: 3.3, pilotti: false, core: true, garden: false, attic: false, parking: true, road: 'S', ctx: 4, trees: true, sun: 12, shadow: true, grid: true };
  let dims = { w: 24, d: 30 };

  function siteDims() {
    const a = siteArea() || 600;
    const d = Math.sqrt(a / 1.25);
    return { w: d * 1.25, d: d };
  }

  function init() {
    const canvas = $('glcanvas');
    if (!canvas || typeof THREE === 'undefined') {
      const box = $('massView');
      if (box && !box.querySelector('.mv-error')) {
        const m = document.createElement('div');
        m.className = 'mv-error';
        m.style.cssText = 'position:absolute;inset:0;display:grid;place-items:center;padding:30px;text-align:center;color:#68738C;font-size:13px;background:#F4F6FB;z-index:1';
        m.textContent = '3D 라이브러리를 불러오지 못했습니다. 새로고침해 주세요.';
        box.appendChild(m);
      }
      return;
    }
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding && 'outputEncoding' in renderer) renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.localClippingEnabled = true;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xF1F4FA);
    scene.fog = new THREE.Fog(0xF1F4FA, 150, 320);

    camera = new THREE.PerspectiveCamera(38, 1, 0.3, 1200);

    const hemi = new THREE.HemisphereLight(0xffffff, 0xD9E0EE, .95);
    hemi.position.set(0, 60, 0);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xFFF6E8, 1.55);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -90; sun.shadow.camera.right = 90;
    sun.shadow.camera.top = 90; sun.shadow.camera.bottom = -90;
    sun.shadow.camera.near = 1; sun.shadow.camera.far = 400;
    sun.shadow.bias = -0.0008;
    sun.name = 'sun';
    scene.add(sun);
    scene.add(sun.target);

    const amb = new THREE.AmbientLight(0xffffff, .22);
    scene.add(amb);

    root = new THREE.Group(); scene.add(root);
    siteGroup = new THREE.Group(); root.add(siteGroup);
    ctxGroup = new THREE.Group(); root.add(ctxGroup);
    bldGroup = new THREE.Group(); root.add(bldGroup);

    clippingPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0);
    orbit.target = new THREE.Vector3(0, 4, 0);

    bindControls();
    resize();
    window.addEventListener('resize', () => { resize(); });
    if (window.ResizeObserver) new ResizeObserver(() => resize()).observe(canvas.parentElement);

    inited = true;
    syncFromPlan();
    loop();
  }

  function resize() {
    const canvas = $('glcanvas');
    if (!canvas || !renderer) return;
    const box = canvas.parentElement.getBoundingClientRect();
    W = Math.max(200, box.width); H = Math.max(200, box.height);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    need = true;
  }

  function mat(color, o) {
    const m = new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .85, metalness: .02 }, o || {}));
    if (mode === 'wire') { m.wireframe = true; }
    if (mode === 'section') { m.clippingPlanes = [clippingPlane]; m.clipShadows = true; }
    return m;
  }

  function facadeTexture() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#EDEFF6'; g.fillRect(0, 0, 128, 128);
    for (let y = 8; y < 128; y += 32) {
      for (let x = 6; x < 122; x += 26) {
        g.fillStyle = (x + y) % 3 === 0 ? '#B9C4D8' : '#93A2BE';
        g.fillRect(x, y, 18, 18);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (THREE.SRGBColorSpace && 'colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  function groundTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#F7F9FC'; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#E4E9F1'; g.lineWidth = 2;
    for (let i = 0; i <= 256; i += 32) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (THREE.SRGBColorSpace && 'colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  function label(text, color) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 96;
    const g = c.getContext('2d');
    g.font = '700 44px "Pretendard","Malgun Gothic",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = color || '#0F172A';
    g.fillText(text, 128, 50);
    const t = new THREE.CanvasTexture(c);
    if (THREE.SRGBColorSpace && 'colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
    s.scale.set(7, 2.6, 1);
    return s;
  }

  function clearGroup(g) {
    while (g.children.length) {
      const c = g.children.pop();
      c.traverse && c.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const ms = Array.isArray(o.material) ? o.material : [o.material];
          ms.forEach(m => { if (m.map) m.map.dispose(); m.dispose(); });
        }
      });
    }
  }

  function roadVector(dir) {
    const v = { S: [0, 1], N: [0, -1], E: [1, 0], W: [-1, 0] }[dir] || [0, 1];
    return v;
  }

  function build() {
    if (!inited) return;
    clearGroup(siteGroup); clearGroup(bldGroup); clearGroup(ctxGroup);
    dims = siteDims();
    const w = dims.w, d = dims.d;
    const area = siteArea() || 600;
    const cov = clamp(opts.cov, 5, 95) / 100;
    const bw = w * Math.sqrt(cov), bd = d * Math.sqrt(cov);
    const floors = Math.max(1, Math.round(opts.floors));
    const fh = opts.floorH;
    const bsm = Math.round(opts.bsm);
    const road = roadVector(opts.road);

    /* 지면 */
    const gTex = groundTexture();
    gTex.repeat.set(10, 10);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), new THREE.MeshStandardMaterial({ map: gTex, color: 0xffffff, roughness: 1 }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.06;
    ground.receiveShadow = true;
    siteGroup.add(ground);

    /* 대지 */
    const site = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), mat(0xFFFFFF, { roughness: .95 }));
    site.position.y = 0.08;
    site.receiveShadow = true;
    siteGroup.add(site);

    const edgeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.2, d));
    const edge = new THREE.LineSegments(edgeGeo, new THREE.LineDashedMaterial({ color: 0x4F46E5, dashSize: 1, gapSize: .7 }));
    edge.computeLineDistances();
    edge.position.y = 0.09;
    siteGroup.add(edge);

    /* 도로 */
    const rW = clamp(N(APP.site.roadWidth) || 8, 4, 24);
    const roadLen = Math.max(w, d) + 60;
    const roadMesh = new THREE.Mesh(new THREE.PlaneGeometry(roadLen, rW), new THREE.MeshStandardMaterial({ color: 0xE9EDF4, roughness: 1 }));
    roadMesh.rotation.x = -Math.PI / 2;
    if (opts.road === 'S') roadMesh.position.set(0, 0.02, d / 2 + rW / 2 + 1.5);
    if (opts.road === 'N') roadMesh.position.set(0, 0.02, -d / 2 - rW / 2 - 1.5);
    if (opts.road === 'E') { roadMesh.rotation.z = Math.PI / 2; roadMesh.position.set(w / 2 + rW / 2 + 1.5, 0.02, 0); }
    if (opts.road === 'W') { roadMesh.rotation.z = Math.PI / 2; roadMesh.position.set(-w / 2 - rW / 2 - 1.5, 0.02, 0); }
    siteGroup.add(roadMesh);

    /* 차선 */
    for (let i = -Math.floor(roadLen / 6); i <= Math.floor(roadLen / 6); i++) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .18), new THREE.MeshBasicMaterial({ color: 0xCBD3E1 }));
      dash.rotation.x = -Math.PI / 2;
      if (opts.road === 'S' || opts.road === 'N') {
        dash.position.set(i * 6, 0.04, opts.road === 'S' ? d / 2 + rW / 2 + 1.5 : -d / 2 - rW / 2 - 1.5);
      } else {
        dash.rotation.z = Math.PI / 2;
        dash.position.set(opts.road === 'E' ? w / 2 + rW / 2 + 1.5 : -w / 2 - rW / 2 - 1.5, 0.04, i * 6);
      }
      siteGroup.add(dash);
    }

    /* 건물 위치: 도로쪽 1m, 반대쪽 1.5m 이격 */
    const setbackSide = 1.0;
    let cx = 0, cz = 0;
    const offX = Math.max(0, (w - bw) / 2 - setbackSide);
    const offZ = Math.max(0, (d - bd) / 2 - 1.2);
    if (opts.road === 'S') cz = -offZ; else if (opts.road === 'N') cz = offZ;
    if (opts.road === 'E') cx = -offX; else if (opts.road === 'W') cx = offX;

    const fTex = facadeTexture();
    fTex.repeat.set(Math.max(2, bw / 3.2), Math.max(1, (fh - .4) / 3.2));
    const wallMat = mat(0xffffff, { map: fTex, roughness: .78, metalness: .04 });
    const slabMat = mat(0xF2F4F9, { roughness: .9 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x8FA6C6, roughness: .25, metalness: .35, transparent: true, opacity: .82 });
    if (mode === 'wire') glassMat.wireframe = true;
    if (mode === 'section') { glassMat.clippingPlanes = [clippingPlane]; glassMat.clipShadows = true; }

    const baseY = 0.16;
    const coreW = Math.min(3.4, bw * .22);
    const coreD = Math.min(3.4, bd * .22);
    const coreX = -bw / 2 + coreW / 2 + .35;
    const coreZ = -bd / 2 + coreD / 2 + .35;

    for (let f = 0; f < floors; f++) {
      const y = baseY + f * fh;
      const isEmpty = opts.pilotti && f === 0;
      if (!isEmpty) {
        const shell = new THREE.Mesh(new THREE.BoxGeometry(bw, fh - .35, bd), wallMat);
        shell.position.set(cx, y + (fh - .35) / 2, cz);
        shell.castShadow = true; shell.receiveShadow = true;
        bldGroup.add(shell);
      }
      const slab = new THREE.Mesh(new THREE.BoxGeometry(bw + .35, .34, bd + .35), slabMat);
      slab.position.set(cx, y + (f === 0 ? .17 : fh - .02), cz);
      slab.castShadow = true; slab.receiveShadow = true;
      bldGroup.add(slab);
    }
    /* 최상층 슬래브 */
    const topSlab = new THREE.Mesh(new THREE.BoxGeometry(bw + .35, .36, bd + .35), slabMat);
    topSlab.position.set(cx, baseY + floors * fh - .02, cz);
    topSlab.castShadow = true;
    bldGroup.add(topSlab);

    if (opts.pilotti) {
      const colH = fh - .35;
      const cols = [[-bw / 2 + .4, -bd / 2 + .4], [bw / 2 - .4, -bd / 2 + .4], [-bw / 2 + .4, bd / 2 - .4], [bw / 2 - .4, bd / 2 - .4]];
      cols.forEach(([x, z]) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(.5, colH, .5), mat(0xE7EAF2));
        col.position.set(cx + x, baseY + colH / 2 + .2, cz + z);
        col.castShadow = true;
        bldGroup.add(col);
      });
      const shop = new THREE.Mesh(new THREE.BoxGeometry(bw * .55, colH * .82, bd * .8), glassMat);
      shop.position.set(cx + bw * .12, baseY + colH / 2 + .2, cz);
      bldGroup.add(shop);
    }

    if (opts.core) {
      const coreH = floors * fh + 1.1;
      const core = new THREE.Mesh(new THREE.BoxGeometry(coreW, coreH, coreD), mat(0xDDE1EC, { roughness: .92 }));
      core.position.set(cx + coreX, baseY + coreH / 2, cz + coreZ);
      core.castShadow = true; core.receiveShadow = true;
      bldGroup.add(core);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(coreW + .3, .3, coreD + .3), slabMat);
      cap.position.set(cx + coreX, baseY + coreH + .15, cz + coreZ);
      bldGroup.add(cap);
    }

    if (opts.attic) {
      const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(bw, bd) * .78, 2.6, 4), mat(0xC08A62, { roughness: .9 }));
      roof.rotation.y = Math.PI / 4;
      roof.position.set(cx, baseY + floors * fh + 1.3, cz);
      roof.castShadow = true;
      bldGroup.add(roof);
    } else if (opts.garden) {
      const g = new THREE.Mesh(new THREE.BoxGeometry(bw * .8, .28, bd * .8), mat(0x8EC49B, { roughness: 1 }));
      g.position.set(cx, baseY + floors * fh + .16, cz);
      bldGroup.add(g);
      for (let i = 0; i < 6; i++) {
        const bush = new THREE.Mesh(new THREE.SphereGeometry(.55, 10, 8), mat(0x6FAE7E));
        bush.position.set(cx + (i % 3 - 1) * bw * .22, baseY + floors * fh + .5, cz + (Math.floor(i / 3) - .5) * bd * .35);
        bush.castShadow = true;
        bldGroup.add(bush);
      }
    } else {
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(bw + .3, .5, bd + .3), mat(0xF4F6FA));
      parapet.position.set(cx, baseY + floors * fh + .2, cz);
      bldGroup.add(parapet);
    }

    /* 층 라벨 */
    for (let f = 0; f < floors; f++) {
      if (floors > 8 && f % 2 && f !== floors - 1) continue;
      const lb = label((f + 1) + 'F');
      lb.position.set(cx + bw / 2 + 3.2, baseY + f * fh + fh * .45, cz + bd / 2);
      lb.scale.set(4.4, 1.7, 1);
      bldGroup.add(lb);
    }
    const hi = label('약 ' + (floors * fh).toFixed(1) + 'm', '#4F46E5');
    hi.position.set(cx - bw / 2 - 4.5, baseY + floors * fh * .55, cz);
    hi.scale.set(6.4, 2.3, 1);
    bldGroup.add(hi);

    /* 주차·조경 */
    if (opts.parking) {
      const pArea = Math.max(6, w - bw - 2) * Math.max(4, d * .35);
      const pz = opts.road === 'S' ? d / 2 - 4.2 : -d / 2 + 4.2;
      const pOffX = opts.road === 'S' ? (bw / 2 - w / 2) / 2 : 0;
      const slots = Math.max(1, Math.min(6, Math.floor((w - bw - 1) / 2.6)));
      for (let i = 0; i < slots; i++) {
        const x = -w / 2 + 2 + i * 2.6 + Math.max(0, (w - bw) / 2 > 0 ? 0 : 0);
        const st = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 4.6), new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: .9 }));
        st.rotation.x = -Math.PI / 2;
        st.position.set(x, 0.19, pz);
        siteGroup.add(st);
        const car = new THREE.Mesh(new THREE.BoxGeometry(1.7, .75, 3.6), mat([0xD9DEE9, 0xC7D2E4, 0xE8E2D8][i % 3], { roughness: .5, metalness: .2 }));
        car.position.set(x, .55, pz);
        car.castShadow = true;
        siteGroup.add(car);
      }
    }
    if (opts.trees) {
      const spots = [[-w / 2 + 1.6, d / 2 - 1.6], [w / 2 - 1.6, d / 2 - 1.6], [-w / 2 + 1.6, -d / 2 + 1.6], [w / 2 - 1.6, -d / 2 + 1.6]];
      spots.forEach(([x, z], i) => {
        if (i === 0 && opts.parking) return;
        const t = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.16, .2, 2.2, 7), mat(0x9C7B5E));
        trunk.position.y = 1.1; trunk.castShadow = true;
        const crown = new THREE.Mesh(new THREE.SphereGeometry(1.15, 12, 10), mat(0x7CB68C, { roughness: 1 }));
        crown.position.y = 2.6; crown.castShadow = true;
        t.add(trunk, crown);
        t.position.set(x, .18, z);
        siteGroup.add(t);
      });
    }

    /* 주변 건물 */
    const ctxFloors = Math.round(opts.ctx);
    if (ctxFloors > 0) {
      const tex = facadeTexture();
      tex.repeat.set(3, ctxFloors * .8);
      const cMat = new THREE.MeshStandardMaterial({ map: tex, color: 0xffffff, roughness: .9 });
      if (mode === 'wire') cMat.wireframe = true;
      if (mode === 'section') cMat.clippingPlanes = [clippingPlane];
      const hgt = ctxFloors * 3 + 1;
      const gaps = 6;
      const ring = [
        [-w / 2 - gaps - 12, -d / 2 - 4, 0], [w / 2 + gaps + 12, d / 2 - 6, 1],
        [-w / 2 - gaps - 8, d / 2 + gaps + 14, 2], [w / 2 + gaps + 6, d / 2 + gaps + 12, 3],
        [-w / 2 + 4, -d / 2 - gaps - 16, 4], [w / 2 - 10, -d / 2 - gaps - 20, 5]
      ];
      ring.forEach(([x, z, i], idx) => {
        if (opts.road === 'S' && z > d / 2) return;
        if (opts.road === 'N' && z < -d / 2) return;
        if (opts.road === 'E' && x > w / 2) return;
        if (opts.road === 'W' && x < -w / 2) return;
        const bwid = 12 + (idx % 3) * 5, bdep = 11 + ((idx + 1) % 3) * 4;
        const h = hgt * (0.7 + (idx % 3) * 0.25);
        const b = new THREE.Mesh(new THREE.BoxGeometry(bwid, h, bdep), cMat);
        b.position.set(x, h / 2, z);
        b.castShadow = true; b.receiveShadow = true;
        ctxGroup.add(b);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(bwid + .4, .4, bdep + .4), mat(0xE3E7F0));
        cap.position.set(x, h + .2, z);
        ctxGroup.add(cap);
      });
    }

    /* 눈금 격자 */
    if (opts.grid) {
      const gh = new THREE.GridHelper(Math.max(w, d) + 40, Math.round((Math.max(w, d) + 40) / 2), 0xD5DAE6, 0xE4E9F1);
      gh.position.y = 0.005;
      if (gh.material) { gh.material.transparent = true; gh.material.opacity = .8; }
      siteGroup.add(gh);
    }

    /* 태양 */
    const sun = scene.getObjectByName('sun');
    if (sun) {
      const h = clamp(opts.sun, 6, 19);
      const theta = (h - 12) * Math.PI / 12;
      const alt = (18 + 55 * Math.cos((h - 12) / 6 * Math.PI / 2)) * Math.PI / 180;
      const R = 120;
      sun.position.set(-Math.sin(theta) * Math.cos(alt) * R, Math.sin(alt) * R, Math.cos(theta) * Math.cos(alt) * R);
      sun.castShadow = !!opts.shadow;
      sun.intensity = opts.shadow ? 1.55 : 1.1;
      sun.target.position.set(0, 0, 0);
      sun.target.updateMatrixWorld();
    }

    updateCamera(true);
    updateHud(bw, bd, floors, fh);
    need = true;
  }

  function updateHud(bw, bd, floors, fh) {
    const area = siteArea();
    const pn0 = planNumbers();
    const gfa = pn0.gfaAbove || bw * bd * floors;
    if ($('hudFloors')) $('hudFloors').textContent = '지상 ' + floors + '층';
    if ($('hudHeight')) $('hudHeight').textContent = '높이 ' + (floors * fh).toFixed(1) + 'm';
    if ($('hudArea')) $('hudArea').textContent = '연면적 ' + fmt(gfa) + '㎡';
    const z = zone();
    if ($('massPreset')) {
      $('massPreset').textContent = z ? '건폐율 ' + Math.round(opts.cov) + '% / 용적률 ' + (area ? Math.round(gfa / area * 100) : '–') + '%' : '대지 미입력';
    }
    const pn = planNumbers();
    if (z && (opts.cov > z.cov + .5 || (area && gfa / area * 100 > z.far + .5))) {
      if ($('massMode')) { $('massMode').textContent = '한도 초과'; $('massMode').className = 'badge'; }
    } else if ($('massMode')) { $('massMode').textContent = '한도 적합'; $('massMode').className = 'badge live'; }
  }

  function updateCamera(reset) {
    if (!camera) return;
    if (reset) {
      const s = Math.max(dims.w, dims.d);
      orbit.radius = s * 1.9 + 18;
      orbit.target.set(0, Math.max(2, opts.floors * opts.floorH * .36), 0);
    }
    const r = orbit.radius, ph = clamp(orbit.phi, .18, 1.48);
    camera.position.set(
      orbit.target.x + r * Math.sin(ph) * Math.sin(orbit.theta),
      orbit.target.y + r * Math.cos(ph),
      orbit.target.z + r * Math.sin(ph) * Math.cos(orbit.theta)
    );
    camera.lookAt(orbit.target);
    need = true;
  }

  function loop() {
    raf = requestAnimationFrame(loop);
    if (!renderer || !need) return;
    renderer.render(scene, camera);
    need = false;
  }

  function bindControls() {
    const canvas = $('glcanvas');
    if (!canvas) return;
    canvas.addEventListener('pointerdown', (e) => {
      drag = { x: e.clientX, y: e.clientY, pan: e.shiftKey || e.button === 2, theta: orbit.theta, phi: orbit.phi, target: orbit.target.clone() };
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (drag.pan) {
        const scale = orbit.radius * .0016;
        const right = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 0);
        const up = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 1);
        orbit.target.copy(drag.target).addScaledVector(right, -dx * scale).addScaledVector(up, dy * scale);
      } else {
        orbit.theta = drag.theta - dx * .008;
        orbit.phi = clamp(drag.phi - dy * .006, .18, 1.48);
      }
      updateCamera();
    });
    const end = (e) => { drag = null; try { canvas.releasePointerCapture(e.pointerId); } catch (err) {} };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      orbit.radius = clamp(orbit.radius * (1 + (e.deltaY > 0 ? .1 : -.1)), 8, 260);
      updateCamera();
    }, { passive: false });
  }

  function setMode(m) {
    mode = m;
    document.querySelectorAll('#btnViewFill,#btnViewWire,#btnViewSection').forEach(b => b.classList.remove('accent'));
    const map = { fill: 'btnViewFill', wire: 'btnViewWire', section: 'btnViewSection' };
    const b = $(map[m]); if (b) b.classList.add('accent');
    build();
  }

  function syncFromPlan() {
    if (!inited) return;
    const pn = planNumbers();
    opts.floors = Math.max(1, pn.floors || 1);
    opts.bsm = pn.basement;
    opts.floorH = pn.floorH || 3.3;
    opts.cov = pn.area ? clamp(pn.cov, 5, 95) : 60;
    opts.pilotti = !!APP.plan.pilotti;
    opts.attic = !!APP.plan.attic;
    opts.garden = !!APP.plan.roofGarden;
    opts.road = APP.site.roadDir || 'S';
    setCtlValues();
    build();
  }

  function setCtlValues() {
    const set = (id, v) => { const el = $(id); if (el && document.activeElement !== el) el.value = v; };
    set('m3Floors', opts.floors); set('m3Cov', Math.round(opts.cov)); set('m3Bsm', opts.bsm);
    set('m3FloorH', opts.floorH); set('m3Ctx', opts.ctx); set('m3Sun', opts.sun);
    const setT = (id, v) => { const el = $(id); if (el) el.textContent = v; };
    setT('m3FloorsV', opts.floors + '층'); setT('m3CovV', Math.round(opts.cov) + '%');
    setT('m3BsmV', opts.bsm + '층'); setT('m3FloorHV', opts.floorH.toFixed(1) + ' m');
    setT('m3CtxV', opts.ctx + '층'); setT('m3SunV', (Math.round(opts.sun * 2) / 2) + '시');
    const cb = (id, v) => { const el = $(id); if (el) el.checked = !!v; };
    cb('m3Pilotti', opts.pilotti); cb('m3Core', opts.core); cb('m3Garden', opts.garden);
    cb('m3Attic', opts.attic); cb('m3Parking', opts.parking); cb('m3Trees', opts.trees);
    cb('m3Shadow', opts.shadow); cb('m3Grid', opts.grid);
    const rd = $('m3Road'); if (rd) rd.value = opts.road;
  }

  function bind() {
    const rng = (id, key, fmtFn) => {
      const el = $(id); if (!el) return;
      el.addEventListener('input', () => {
        opts[key] = Number(el.value);
        if (fmtFn) fmtFn(el.value);
        if (key === 'floors') APP.plan.floors = Math.max(1, Math.round(opts[key]));
        if (key === 'cov' && siteArea()) APP.plan.plate = siteArea() * opts.cov / 100;
        if (key === 'bsm') APP.plan.basement = Math.round(opts[key]);
        if (key === 'floorH') APP.plan.floorH = opts[key];
        build(); saveState();
        if (key === 'floors' || key === 'cov' || key === 'bsm' || key === 'floorH') { if (window.Scale) Scale.render(); }
      });
    };
    rng('m3Floors', 'floors', v => { $('m3FloorsV').textContent = v + '층'; });
    rng('m3Cov', 'cov', v => { $('m3CovV').textContent = v + '%'; });
    rng('m3Bsm', 'bsm', v => { $('m3BsmV').textContent = v + '층'; });
    rng('m3FloorH', 'floorH', v => { $('m3FloorHV').textContent = Number(v).toFixed(1) + ' m'; });
    rng('m3Ctx', 'ctx', v => { $('m3CtxV').textContent = v + '층'; });
    rng('m3Sun', 'sun', v => { $('m3SunV').textContent = v + '시'; });

    const chk = (id, key) => { const el = $(id); if (!el) return; el.addEventListener('change', () => { opts[key] = el.checked; build(); }); };
    chk('m3Pilotti', 'pilotti'); chk('m3Core', 'core'); chk('m3Garden', 'garden');
    chk('m3Attic', 'attic'); chk('m3Parking', 'parking'); chk('m3Trees', 'trees');
    chk('m3Shadow', 'shadow'); chk('m3Grid', 'grid');
    const rd = $('m3Road'); if (rd) rd.addEventListener('change', () => {
      opts.road = rd.value; APP.site.roadDir = rd.value; build(); drawSiteMap(); saveState();
    });
    const b = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', fn); };
    b('btnViewFill', () => setMode('fill'));
    b('btnViewWire', () => setMode('wire'));
    b('btnViewSection', () => setMode('section'));
    b('btnResetView', () => { orbit.theta = -.55; orbit.phi = 1.12; updateCamera(true); });
    b('btnFromScale', () => { syncFromPlan(); toast('규모 판정 값을 가져왔습니다.'); });
    const goAI = $('btnGoAI'); if (goAI) goAI.addEventListener('click', (e) => { e.preventDefault(); showTab('ai'); });
  }

  function ensure() {
    if (!inited) { init(); bind(); setCtlValues(); }
    else { resize(); need = true; }
  }

  return { ensure, syncFromPlan, build, setMode };
})();
window.Mass3D = Mass3D;

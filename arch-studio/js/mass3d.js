/* =============================================================
   mass3d.js — Three.js 매스 미리보기 (개선판)
   ============================================================= */
'use strict';

const Mass3D = (function () {
  let inited = false, renderer, scene, camera, siteGroup, bldGroup, ctxGroup;
  let raf = 0, W = 1, H = 1;
  const orbit = { theta: -0.62, phi: 1.14, radius: 60, target: null };
  let drag = null, need = true, mode = 'fill', first = true;
  let clippingPlane = null;
  let dims = { w: 24, d: 30 };
  const opts = {
    floors: 4, cov: 60, bsm: 1, floorH: 3.3, pilotti: false, core: true,
    garden: false, attic: false, parking: true, road: 'S', ctx: 4,
    trees: true, sun: 14, shadow: true, grid: true
  };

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
        m.style.cssText = 'position:absolute;inset:0;display:grid;place-items:center;padding:30px;text-align:center;color:#68738C;font-size:13px;background:#F4F6FB;z-index:1;border-radius:20px';
        m.textContent = '3D 라이브러리를 불러오지 못했습니다. 새로고침해 주세요.';
        box.appendChild(m);
      }
      return;
    }
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding && 'outputEncoding' in renderer) renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.localClippingEnabled = true;
    if (THREE.ACESFilmicToneMapping) { renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; }

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xEDF1F8);
    scene.fog = new THREE.Fog(0xEDF1F8, 190, 360);
    camera = new THREE.PerspectiveCamera(36, 1, 0.3, 1500);

    const hemi = new THREE.HemisphereLight(0xffffff, 0xCBD5E4, .5);
    scene.add(hemi);
    const amb = new THREE.AmbientLight(0xffffff, .12);
    scene.add(amb);
    const sun = new THREE.DirectionalLight(0xFFF3E2, 1.45);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -95; sc.right = 95; sc.top = 95; sc.bottom = -95; sc.near = 1; sc.far = 420;
    sun.shadow.bias = -0.0009;
    sun.name = 'sun';
    scene.add(sun);
    scene.add(sun.target);

    siteGroup = new THREE.Group(); scene.add(siteGroup);
    ctxGroup = new THREE.Group(); scene.add(ctxGroup);
    bldGroup = new THREE.Group(); scene.add(bldGroup);

    clippingPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0);
    orbit.target = new THREE.Vector3(0, 4, 0);

    bindControls();
    resize();
    window.addEventListener('resize', resize);
    if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas.parentElement);
    inited = true;
    syncFromPlan();
    loop();
  }

  function resize() {
    const canvas = $('glcanvas');
    if (!canvas || !renderer) return;
    const box = canvas.parentElement.getBoundingClientRect();
    if (box.width < 60 || box.height < 60) return;
    W = box.width; H = box.height;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    need = true;
  }

  function mat(color, o) {
    const m = new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .86, metalness: .03 }, o || {}));
    if (mode === 'wire') m.wireframe = true;
    if (mode === 'section') { m.clippingPlanes = [clippingPlane]; m.clipShadows = true; }
    return m;
  }
  function glassMat(tint) {
    const m = new THREE.MeshStandardMaterial({
      color: tint || 0x93A9C7, roughness: .18, metalness: .5,
      transparent: true, opacity: .93
    });
    if (mode === 'wire') m.wireframe = true;
    if (mode === 'section') { m.clippingPlanes = [clippingPlane]; m.clipShadows = true; }
    return m;
  }

  function clearGroup(g) {
    while (g.children.length) {
      const c = g.children.pop();
      c.traverse && c.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
      });
    }
  }

  function label(text, color) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 96;
    const g = c.getContext('2d');
    g.font = '700 42px "Pretendard","Malgun Gothic",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = color || '#33405C';
    g.fillText(text, 128, 50);
    const t = new THREE.CanvasTexture(c);
    if (THREE.SRGBColorSpace && 'colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false }));
    return s;
  }

  function build() {
    if (!inited) return;
    clearGroup(siteGroup); clearGroup(bldGroup); clearGroup(ctxGroup);
    dims = siteDims();
    const w = dims.w, d = dims.d;
    const cov = clamp(opts.cov, 5, 95) / 100;
    const bw = w * Math.sqrt(cov), bd = d * Math.sqrt(cov);
    const floors = Math.max(1, Math.round(opts.floors));
    const fh = opts.floorH;
    const area = siteArea() || 600;
    const baseY = 0.14;

    /* ---- 지면 ---- */
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(320, 320),
      new THREE.MeshStandardMaterial({ color: 0xD9E1ED, roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.05;
    ground.receiveShadow = true;
    siteGroup.add(ground);

    /* ---- 대지 ---- */
    const site = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), mat(0xFDFEFF, { roughness: .95 }));
    site.position.y = 0.07;
    site.receiveShadow = true;
    siteGroup.add(site);

    const edge = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(w + .04, .18, d + .04)),
      new THREE.LineDashedMaterial({ color: 0x5B54E8, dashSize: 1.1, gapSize: .8 })
    );
    edge.computeLineDistances();
    edge.position.y = .08;
    siteGroup.add(edge);

    /* ---- 도로 ---- */
    const rW = clamp(N(APP.site.roadWidth) || 8, 4, 24);
    const len = Math.max(w, d) + 90;
    const road = new THREE.Mesh(new THREE.PlaneGeometry(len, rW), new THREE.MeshStandardMaterial({ color: 0xDDE3EE, roughness: 1 }));
    road.rotation.x = -Math.PI / 2;
    const off = 2.2;
    if (opts.road === 'S') road.position.set(0, .02, d / 2 + rW / 2 + off);
    if (opts.road === 'N') road.position.set(0, .02, -d / 2 - rW / 2 - off);
    if (opts.road === 'E') { road.rotation.z = Math.PI / 2; road.position.set(w / 2 + rW / 2 + off, .02, 0); }
    if (opts.road === 'W') { road.rotation.z = Math.PI / 2; road.position.set(-w / 2 - rW / 2 - off, .02, 0); }
    siteGroup.add(road);

    const walk = new THREE.Mesh(new THREE.PlaneGeometry(len, 1.4), new THREE.MeshStandardMaterial({ color: 0xF3F6FB, roughness: 1 }));
    walk.rotation.x = -Math.PI / 2;
    if (opts.road === 'S') walk.position.set(0, .03, d / 2 + .7 + off * .6);
    if (opts.road === 'N') { walk.rotation.z = Math.PI; walk.position.set(0, .03, -d / 2 - .7 - off * .6); }
    if (opts.road === 'E') { walk.rotation.z = Math.PI / 2; walk.position.set(w / 2 + .7 + off * .6, .03, 0); }
    if (opts.road === 'W') { walk.rotation.z = -Math.PI / 2; walk.position.set(-w / 2 - .7 - off * .6, .03, 0); }
    siteGroup.add(walk);

    for (let i = -Math.floor(len / 9); i <= Math.floor(len / 9); i++) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(3, .16), new THREE.MeshBasicMaterial({ color: 0xC4CDDD }));
      dash.rotation.x = -Math.PI / 2;
      if (opts.road === 'S' || opts.road === 'N') {
        dash.position.set(i * 9, .045, opts.road === 'S' ? d / 2 + rW / 2 + off : -d / 2 - rW / 2 - off);
      } else {
        dash.rotation.z = Math.PI / 2;
        dash.position.set(opts.road === 'E' ? w / 2 + rW / 2 + off : -w / 2 - rW / 2 - off, .045, i * 9);
      }
      siteGroup.add(dash);
    }

    /* ---- 건물 위치 (도로 1m, 반대 1.5m, 측면 1m 이격) ---- */
    let cx = 0, cz = 0;
    const offX = Math.max(0, (w - bw) / 2 - 1.0);
    const offZ = Math.max(0, (d - bd) / 2 - 1.2);
    if (opts.road === 'S') cz = -offZ;
    if (opts.road === 'N') cz = offZ;
    if (opts.road === 'E') cx = -offX;
    if (opts.road === 'W') cx = offX;

    const wall = mat(0xF3F5FA, { roughness: .92 });
    const slabM = mat(0xE6EAF3, { roughness: .9 });
    const frameM = mat(0xD6DCE8, { roughness: .8 });
    const glass = glassMat(0x5E7CA3);
    const residential = ['house', 'villa', 'officetel'].includes(APP.plan.use);
    const coreW = Math.min(3.6, bw * .24), coreD = Math.min(3.6, bd * .24);
    const coreX = -bw / 2 + coreW / 2 + .4, coreZ = -bd / 2 + coreD / 2 + .4;

    const addBox = (g, sx, sy, sz, x, y, z, m, shadow) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m);
      b.position.set(x, y, z);
      if (shadow !== false) { b.castShadow = true; b.receiveShadow = true; }
      g.add(b);
      return b;
    };

    for (let f = 0; f < floors; f++) {
      const y = baseY + f * fh;
      const isPilotti = opts.pilotti && f === 0;
      if (!isPilotti) {
        /* 창 띠 */
        const gh = Math.max(1.5, fh - 1.55);
        addBox(bldGroup, bw - .3, gh, bd - .3, cx, y + .85 + gh / 2, cz, glass);
        /* 하부 띠(스팬드럴) */
        addBox(bldGroup, bw, .55, bd, cx, y + .28, cz, wall);
        /* 상부 띠 */
        addBox(bldGroup, bw, .35, bd, cx, y + fh - .2, cz, wall);
        /* 남측 세로 핀 */
        if (bw > 8) {
          for (let x = -bw / 2 + 1.2; x < bw / 2 - .4; x += 3.1) {
            addBox(bldGroup, .12, gh, .1, cx + x, y + .85 + gh / 2, cz + bd / 2 + .02, frameM, false);
          }
        }
        /* 발코니 (주거) */
        if (residential && f >= 1) {
          addBox(bldGroup, bw * .82, .18, 1.1, cx, y + .1, cz + bd / 2 + .55, slabM);
          addBox(bldGroup, bw * .82, .95, .07, cx, y + .62, cz + bd / 2 + 1.08, frameM, false);
        }
      }
      /* 슬래브 */
      addBox(bldGroup, bw + .3, .3, bd + .3, cx, y + (f === 0 ? .15 : fh - .05), cz, slabM);
    }

    /* 옥상 슬래브 + 파라펫 */
    const roofY = baseY + floors * fh;
    addBox(bldGroup, bw + .3, .32, bd + .3, cx, roofY - .02, cz, slabM);
    if (!opts.garden && !opts.attic) {
      addBox(bldGroup, bw + .3, .55, bd + .3, cx, roofY + .2, cz, wall);
    }

    /* 필로티 기둥 + 1층 상가 유리 */
    if (opts.pilotti) {
      const h = fh - .5;
      [[-bw / 2 + .45, -bd / 2 + .45], [bw / 2 - .45, -bd / 2 + .45], [-bw / 2 + .45, bd / 2 - .45], [bw / 2 - .45, bd / 2 - .45]].forEach(([x, z]) => {
        addBox(bldGroup, .5, h, .5, cx + x, baseY + h / 2 + .2, cz + z, frameM);
      });
      addBox(bldGroup, bw * .5, h * .8, bd * .7, cx + bw * .1, baseY + h * .4 + .2, cz, glass);
    }

    /* 코어 */
    if (opts.core) {
      const h = floors * fh + 1.2;
      addBox(bldGroup, coreW, h, coreD, cx + coreX, baseY + h / 2, cz + coreZ, mat(0xE9EDF5, { roughness: .9 }));
      addBox(bldGroup, coreW + .3, .28, coreD + .3, cx + coreX, baseY + h + .14, cz + coreZ, slabM);
    }

    /* 옥상 조경 / 경사지붕 */
    if (opts.attic) {
      const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(bw, bd) * .78, 2.7, 4), mat(0xB98457, { roughness: .92 }));
      roof.rotation.y = Math.PI / 4;
      roof.position.set(cx, roofY + 1.35, cz);
      roof.castShadow = true;
      bldGroup.add(roof);
    } else if (opts.garden) {
      addBox(bldGroup, bw * .86, .3, bd * .86, cx, roofY + .16, cz, mat(0x9CCBA6, { roughness: 1 }));
      for (let i = 0; i < 7; i++) {
        const bush = new THREE.Mesh(new THREE.SphereGeometry(.55, 10, 8), mat(0x74B486));
        bush.position.set(cx + (i % 3 - 1) * bw * .24, roofY + .62, cz + (Math.floor(i / 3) - .5) * bd * .3);
        bush.castShadow = true;
        bldGroup.add(bush);
      }
      addBox(bldGroup, bw * .3, .5, bd * .18, cx, roofY + .5, cz - bd * .25, mat(0xD9C7A8));
    }

    /* 층 라벨 */
    const labelStep = floors > 9 ? 3 : floors > 6 ? 2 : 1;
    for (let f = 0; f < floors; f++) {
      if (f % labelStep && f !== floors - 1) continue;
      const lb = label((f + 1) + 'F');
      lb.position.set(cx + bw / 2 + 2.6, baseY + f * fh + fh * .5, cz + bd / 2 + .6);
      lb.scale.set(3.2, 1.2, 1);
      bldGroup.add(lb);
    }

    /* 주차 */
    if (opts.parking && (w - bw) > 6) {
      const pz = opts.road === 'S' ? d / 2 - 2.9 : -d / 2 + 2.9;
      const slots = Math.max(1, Math.min(7, Math.floor((w - bw - 2) / 2.7)));
      const startX = -w / 2 + 1.6;
      for (let i = 0; i < slots; i++) {
        const x = startX + i * 2.7;
        const st = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 4.8), new THREE.MeshBasicMaterial({ color: 0xFFFFFF }));
        st.rotation.x = -Math.PI / 2;
        st.position.set(x, .16, pz);
        siteGroup.add(st);
        const car = addBox(siteGroup, 1.7, .7, 3.5, x, .52, pz, mat([0xCFD8E6, 0xBFD0E6, 0xE4DDD1][i % 3], { roughness: .45, metalness: .25 }));
        car.castShadow = true;
      }
    }

    /* 가로수 */
    if (opts.trees) {
      const spots = [[-w / 2 + 1.4, -d / 2 + 1.4], [w / 2 - 1.4, -d / 2 + 1.4]];
      if (!opts.parking) spots.push([-w / 2 + 1.4, d / 2 - 1.4], [w / 2 - 1.4, d / 2 - 1.4]);
      spots.forEach(([x, z]) => {
        const t = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.14, .18, 2.0, 7), mat(0x9E7E5F));
        trunk.position.y = 1.0; trunk.castShadow = true;
        const crown = new THREE.Mesh(new THREE.SphereGeometry(1.05, 12, 10), mat(0x82BC92, { roughness: 1 }));
        crown.position.y = 2.4; crown.castShadow = true;
        t.add(trunk, crown);
        t.position.set(x, .16, z);
        siteGroup.add(t);
      });
    }

    /* 주변 건물 */
    const cf = Math.round(opts.ctx);
    if (cf > 0) {
      const hgt = cf * 3 + 1;
      const ring = [
        [-w / 2 - 16, -d / 2 - 12, 0], [-w / 2 - 20, d / 2 + 4, 1],
        [w / 2 + 18, -d / 2 - 10, 2], [w / 2 + 22, d / 2 + 6, 3],
        [-w / 2 + 10, -d / 2 - 26, 4], [w / 2 - 8, -d / 2 - 30, 5]
      ];
      ring.forEach(([x, z, i], idx) => {
        if (opts.road === 'S' && z > 0) return;
        if (opts.road === 'N' && z < 0) return;
        if (opts.road === 'E' && x > 0) return;
        if (opts.road === 'W' && x < 0) return;
        const bwid = 13 + (idx % 3) * 6, bdep = 12 + ((idx + 1) % 3) * 5;
        x *= 1.22; z *= 1.22;
        const h = hgt * (.75 + (idx % 3) * .3);
        const b = addBox(ctxGroup, bwid, h, bdep, x, h / 2, z, mat(0xE4E9F2, { roughness: .95 }));
        b.castShadow = true; b.receiveShadow = true;
        /* 옥상 */
        addBox(ctxGroup, bwid - 2, .5, bdep - 2, x, h + .25, z, mat(0xD8DEE9));
        /* 창 띠 몇 개 */
        for (let k = 1; k < cf; k++) {
          addBox(ctxGroup, bwid + .06, .5, bdep + .06, x, k * 3 + 1.2, z, mat(0xAEBBD0, { roughness: .4, metalness: .3 }), false);
        }
      });
    }

    /* 그리드 */
    if (opts.grid) {
      const gh = new THREE.GridHelper(Math.max(w, d) + 50, Math.round((Math.max(w, d) + 50) / 3), 0xD3D9E5, 0xE3E8F1);
      gh.position.y = 0.008;
      if (gh.material) { gh.material.transparent = true; gh.material.opacity = .55; }
      siteGroup.add(gh);
    }

    /* 태양 */
    const sun = scene.getObjectByName('sun');
    if (sun) {
      const h = clamp(opts.sun, 6, 19);
      const th = (h - 12) * Math.PI / 12;
      const alt = (20 + 52 * Math.cos((h - 12) / 6 * Math.PI / 2)) * Math.PI / 180;
      const R = 130;
      sun.position.set(-Math.sin(th) * Math.cos(alt) * R, Math.sin(alt) * R, Math.cos(th) * Math.cos(alt) * R);
      sun.castShadow = !!opts.shadow;
      sun.intensity = opts.shadow ? 1.45 : .95;
      sun.target.position.set(0, 0, 0);
      sun.target.updateMatrixWorld();
    }

    if (first) { updateCamera(true); first = false; }
    else updateCamera(false);
    updateHud(floors, fh);
    need = true;
  }

  function updateHud(floors, fh) {
    const pn = planNumbers();
    const area = siteArea();
    const gfa = pn.gfaAbove || 0;
    if ($('hudFloors')) $('hudFloors').textContent = '지상 ' + floors + '층';
    if ($('hudHeight')) $('hudHeight').textContent = '높이 ' + (floors * fh).toFixed(1) + 'm';
    if ($('hudArea')) $('hudArea').textContent = '연면적 ' + fmt(gfa) + '㎡';
    const z = zone();
    if ($('massPreset')) $('massPreset').textContent = z ? '건폐율 ' + Math.round(opts.cov) + '% / 용적률 ' + (area ? Math.round(gfa / area * 100) : '–') + '%' : '대지 미입력';
    if ($('massMode')) {
      const over = z && (opts.cov > z.cov + .5 || (area && gfa / area * 100 > z.far + .5));
      $('massMode').textContent = over ? '한도 초과' : '한도 적합';
      $('massMode').className = 'badge ' + (over ? '' : 'live');
    }
  }

  function updateCamera(reset) {
    if (!camera) return;
    if (reset) {
      const s = Math.max(dims.w, dims.d);
      orbit.radius = s * 1.62 + 16;
      orbit.target.set(0, Math.max(2.5, opts.floors * opts.floorH * .38), 0);
    }
    const r = orbit.radius, ph = clamp(orbit.phi, .16, 1.5);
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
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (drag.pan) {
        const scale = orbit.radius * .0018;
        const right = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 0);
        const up = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 1);
        orbit.target.copy(drag.target).addScaledVector(right, -dx * scale).addScaledVector(up, dy * scale);
      } else {
        orbit.theta = drag.theta - dx * .008;
        orbit.phi = clamp(drag.phi - dy * .006, .16, 1.5);
      }
      updateCamera(false);
    });
    const end = (e) => { drag = null; try { canvas.releasePointerCapture(e.pointerId); } catch (err) {} };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      orbit.radius = clamp(orbit.radius * (1 + (e.deltaY > 0 ? .1 : -.1)), 10, 300);
      updateCamera(false);
    }, { passive: false });
  }

  function setMode(m) {
    mode = m;
    ['btnViewFill', 'btnViewWire', 'btnViewSection'].forEach(id => { const b = $(id); if (b) b.classList.remove('accent'); });
    const map = { fill: 'btnViewFill', wire: 'btnViewWire', section: 'btnViewSection' };
    if ($(map[m])) $(map[m]).classList.add('accent');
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
    setT('m3BsmV', opts.bsm + '층'); setT('m3FloorHV', Number(opts.floorH).toFixed(1) + ' m');
    setT('m3CtxV', opts.ctx + '층'); setT('m3SunV', opts.sun + '시');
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
        if (['floors', 'cov', 'bsm', 'floorH'].includes(key) && window.Scale) Scale.render();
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
    const rd = $('m3Road');
    if (rd) rd.addEventListener('change', () => {
      opts.road = rd.value; APP.site.roadDir = rd.value; build(); drawSiteMap(); saveState();
    });
    const b = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', fn); };
    b('btnViewFill', () => setMode('fill'));
    b('btnViewWire', () => setMode('wire'));
    b('btnViewSection', () => setMode('section'));
    b('btnResetView', () => { orbit.theta = -.62; orbit.phi = 1.14; updateCamera(true); });
    b('btnFromScale', () => { syncFromPlan(); toast('규모 판정 값을 가져왔습니다.'); });
    const goAI = $('btnGoAI');
    if (goAI) goAI.addEventListener('click', (e) => { e.preventDefault(); showTab('ai'); });
  }

  function ensure() {
    if (!inited) { init(); bind(); setCtlValues(); }
    else { resize(); need = true; }
  }

  return { ensure, syncFromPlan, build, setMode };
})();
window.Mass3D = Mass3D;

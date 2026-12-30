// 3D Studio Laboratory for CIV_L3: Sistemas Estructurales Metálicos
// Apple Ceramic Light & Space Titanium Dark WebGL Studio (Three.js + OrbitControls)

class GroundingViewer3D {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    if (typeof THREE === 'undefined') {
      this.container.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:10px;color:var(--ink-secondary);padding:24px;text-align:center;">
          <div style="width:48px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--copper-accent);background:var(--surface-well);box-shadow:var(--neo-well-shadow);">3D</div>
          <p style="font-size:13px;">El laboratorio 3D requiere conexión para cargar Three.js.</p>
        </div>`;
      return;
    }

    this.currentModelType = 'frame';
    this.isWireframe = false;
    this.isAutoRotating = false;
    this.explodeFactor = 0;
    this.modelGroup = null;
    this.gridHelper = null;
    this.floorMesh = null;
    this.theme = document.documentElement.getAttribute('data-theme') || 'light';

    this.captions = {
      frame: 'Pórtico arriostrado · DB-SE-AE Art. 5.3: 3 planos triangulados en 2 direcciones',
      joint: 'Nudo viga-pilar · HEB 300 + IPE 300, cartela de asiento, soldadura m y rigidizadores',
      truss: 'Pratt vs Vierendeel · Diagonales trianguladas a tracción frente a marcos rígidos diáfanos',
      expansion: 'Junta de dilatación · Doble pilar (5 cm) sin junta en zapata vs pilar único con coliso'
    };

    this.init();
    this.setupEvents();
    this.loadModel(this.currentModelType);
    this.animate();
  }

  getPalette(theme) {
    if (theme === 'dark') {
      return {
        bg: 0x1b1e25, fog: 0x1b1e25, floor: 0x191c23,
        gridCenter: 0xd87738, gridLines: 0x2c3240,
        ambientInt: 0.44, hemiSky: 0xdbeafe, hemiGround: 0x1e222b, keyInt: 1.02
      };
    }
    return {
      bg: 0xe4eaf2, fog: 0xe4eaf2, floor: 0xdde4ee,
      gridCenter: 0xc2672d, gridLines: 0xc2cedd,
      ambientInt: 0.44, hemiSky: 0xf8fafc, hemiGround: 0x94a3b8, keyInt: 1.05
    };
  }

  init() {
    const pal = this.getPalette(this.theme);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(pal.bg);
    this.scene.fog = new THREE.FogExp2(pal.fog, 0.0065);

    const w = this.container.clientWidth || 800;
    const h = this.container.clientHeight || 520;
    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 600);
    this.camera.position.set(15, 11, 19);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.96;
    this.container.appendChild(this.renderer.domElement);

    if (typeof THREE.OrbitControls !== 'undefined') {
      this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.06;
      this.controls.maxPolarAngle = Math.PI / 2 + 0.04;
      this.controls.minDistance = 2.5;
      this.controls.maxDistance = 65;
    }

    this.buildStudioFloor(pal);

    this.hemiLight = new THREE.HemisphereLight(pal.hemiSky, pal.hemiGround, 0.58);
    this.hemiLight.position.set(0, 25, 0);
    this.scene.add(this.hemiLight);

    this.ambientLight = new THREE.AmbientLight(0xffffff, pal.ambientInt * 0.48);
    this.scene.add(this.ambientLight);

    this.dirLight = new THREE.DirectionalLight(0xfffaf2, pal.keyInt);
    this.dirLight.position.set(18, 28, 18);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.width = 1536;
    this.dirLight.shadow.mapSize.height = 1536;
    this.dirLight.shadow.camera.left = -22;
    this.dirLight.shadow.camera.right = 22;
    this.dirLight.shadow.camera.top = 22;
    this.dirLight.shadow.camera.bottom = -22;
    this.dirLight.shadow.bias = -0.0008;
    this.scene.add(this.dirLight);

    this.rimLight = new THREE.DirectionalLight(0xdbeafe, 0.5);
    this.rimLight.position.set(-16, 12, -14);
    this.scene.add(this.rimLight);

    window.addEventListener('resize', () => this.onWindowResize());
  }

  buildStudioFloor(pal) {
    if (this.gridHelper) { this.scene.remove(this.gridHelper); this.gridHelper.geometry.dispose(); }
    if (this.floorMesh) { this.scene.remove(this.floorMesh); this.floorMesh.geometry.dispose(); this.floorMesh.material.dispose(); }

    this.gridHelper = new THREE.GridHelper(38, 38, pal.gridCenter, pal.gridLines);
    this.gridHelper.position.y = -0.01;
    this.gridHelper.material.opacity = this.theme === 'dark' ? 0.34 : 0.42;
    this.gridHelper.material.transparent = true;
    this.scene.add(this.gridHelper);

    const floorMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 100),
      new THREE.ShadowMaterial({ opacity: this.theme === 'dark' ? 0.34 : 0.14 })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.025;
    floorMesh.receiveShadow = true;
    this.floorMesh = floorMesh;
    this.scene.add(this.floorMesh);
  }

  setTheme(theme) {
    this.theme = theme || 'light';
    if (!this.scene) return;
    const pal = this.getPalette(this.theme);
    this.scene.background = new THREE.Color(pal.bg);
    this.scene.fog = new THREE.FogExp2(pal.fog, 0.0065);
    if (this.hemiLight) { this.hemiLight.color.setHex(pal.hemiSky); this.hemiLight.groundColor.setHex(pal.hemiGround); }
    if (this.ambientLight) this.ambientLight.intensity = pal.ambientInt * 0.48;
    if (this.dirLight) this.dirLight.intensity = pal.keyInt;
    this.buildStudioFloor(pal);
  }

  onWindowResize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const w = this.container.clientWidth, h = this.container.clientHeight;
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  clearScene() {
    if (this.modelGroup) {
      this.scene.remove(this.modelGroup);
      this.modelGroup.traverse(c => {
        if (c.geometry) c.geometry.dispose();
        if (c.material) {
          if (Array.isArray(c.material)) c.material.forEach(m => m.dispose());
          else c.material.dispose();
        }
      });
      this.modelGroup = null;
    }
  }

  createIBeam(length, h, b, tw, tf) {
    const s = new THREE.Shape();
    const hh = h / 2, hb = b / 2, htw = tw / 2;
    s.moveTo(-hb, hh); s.lineTo(hb, hh); s.lineTo(hb, hh - tf);
    s.lineTo(htw, hh - tf); s.lineTo(htw, -hh + tf); s.lineTo(hb, -hh + tf);
    s.lineTo(hb, -hh); s.lineTo(-hb, -hh); s.lineTo(-hb, -hh + tf);
    s.lineTo(-htw, -hh + tf); s.lineTo(-htw, hh - tf); s.lineTo(-hb, hh - tf);
    s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, { steps: 1, depth: length, bevelEnabled: false });
    geo.center();
    return geo;
  }

  loadModel(type) {
    this.currentModelType = type;
    this.clearScene();
    this.modelGroup = new THREE.Group();

    document.querySelectorAll('.model-3d-btn').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-model') === type);
    });
    const cap = document.getElementById('model3dCaption');
    if (cap && this.captions[type]) cap.textContent = this.captions[type];

    const wf = this.isWireframe;
    this.mats = {
      steelDark: new THREE.MeshStandardMaterial({ color: 0x3b4454, metalness: 0.78, roughness: 0.34, wireframe: wf }),
      steelBlue: new THREE.MeshStandardMaterial({ color: 0x2c4b75, metalness: 0.76, roughness: 0.32, wireframe: wf }),
      steelBeam: new THREE.MeshStandardMaterial({ color: 0x386399, metalness: 0.72, roughness: 0.36, wireframe: wf }),
      copper: new THREE.MeshStandardMaterial({ color: 0xcc6325, metalness: 0.82, roughness: 0.24, wireframe: wf }),
      coral: new THREE.MeshStandardMaterial({ color: 0xc43b4b, metalness: 0.62, roughness: 0.34, wireframe: wf }),
      emerald: new THREE.MeshStandardMaterial({ color: 0x158e60, metalness: 0.74, roughness: 0.3, wireframe: wf }),
      slab: new THREE.MeshStandardMaterial({ color: 0x8d99aa, metalness: 0.05, roughness: 0.82, transparent: true, opacity: 0.45, wireframe: wf }),
      plate: new THREE.MeshStandardMaterial({ color: 0x5c6778, metalness: 0.8, roughness: 0.38, wireframe: wf })
    };

    if (type === 'frame') this.buildFrame();
    else if (type === 'joint') this.buildJoint();
    else if (type === 'truss') this.buildTruss();
    else if (type === 'expansion') this.buildExpansion();

    this.scene.add(this.modelGroup);
    this.updateExplode(this.explodeFactor);
    if (this.controls) this.controls.update();
  }

  buildFrame() {
    this.camera.position.set(15.5, 11.2, 19.5);
    if (this.controls) this.controls.target.set(0, 4.0, 0);
    const g = this.modelGroup;
    const bayX = 6, bayZ = 6, storyH = 3.6, stories = 2;

    for (let ix = 0; ix < 3; ix++) {
      for (let iz = 0; iz < 3; iz++) {
        const x = (ix - 1) * bayX, z = (iz - 1) * bayZ;
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.12, 0.8), this.mats.plate);
        base.position.set(x, 0.06, z); base.castShadow = true; g.add(base);

        const col = new THREE.Mesh(this.createIBeam(storyH * stories, 0.48, 0.48, 0.1, 0.12), this.mats.steelDark);
        col.rotation.x = Math.PI / 2; col.position.set(x, (storyH * stories) / 2, z); col.castShadow = true; g.add(col);
      }
    }

    this.frameSlabs = [];
    for (let s = 1; s <= stories; s++) {
      const y = s * storyH;
      for (let iz = 0; iz < 3; iz++) {
        const z = (iz - 1) * bayZ;
        for (let ix = 0; ix < 2; ix++) {
          const b = new THREE.Mesh(this.createIBeam(bayX, 0.44, 0.24, 0.06, 0.09), this.mats.steelBeam);
          b.rotation.y = Math.PI / 2; b.position.set((ix - 0.5) * bayX, y, z); b.castShadow = true; g.add(b);
        }
      }
      for (let ix = 0; ix < 3; ix++) {
        const x = (ix - 1) * bayX;
        for (let iz = 0; iz < 2; iz++) {
          const b = new THREE.Mesh(this.createIBeam(bayZ, 0.38, 0.22, 0.05, 0.08), this.mats.steelBlue);
          b.position.set(x, y, (iz - 0.5) * bayZ); b.castShadow = true; g.add(b);
        }
      }
      const slab = new THREE.Mesh(new THREE.BoxGeometry(2 * bayX + 0.6, 0.14, 2 * bayZ + 0.6), this.mats.slab);
      slab.position.set(0, y + 0.22, 0);
      this.frameSlabs.push({ mesh: slab, baseY: y + 0.22, level: s });
      g.add(slab);
    }

    // 3 non-concurrent triangulated planes (DB-SE-AE Art. 5.3)
    const addStrut = (a, b, rad, mat) => {
      const dir = new THREE.Vector3().subVectors(b, a);
      const len = dir.length();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len, 10), mat);
      m.position.copy(a).addScaledVector(dir, 0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      m.castShadow = true;
      g.add(m);
    };
    const addXBrace = (p1, p2, h, mat) => {
      addStrut(new THREE.Vector3(p1.x, 0.12, p1.z), new THREE.Vector3(p2.x, h, p2.z), 0.065, mat);
      addStrut(new THREE.Vector3(p2.x, 0.12, p2.z), new THREE.Vector3(p1.x, h, p1.z), 0.065, mat);
    };
    addXBrace(new THREE.Vector3(-bayX, 0, -bayZ), new THREE.Vector3(0, 0, -bayZ), storyH, this.mats.copper);
    addXBrace(new THREE.Vector3(bayX, 0, -bayZ), new THREE.Vector3(bayX, 0, 0), storyH, this.mats.copper);
    addXBrace(new THREE.Vector3(-bayX, 0, 0), new THREE.Vector3(-bayX, 0, bayZ), storyH, this.mats.coral);
  }

  buildJoint() {
    this.camera.position.set(5.0, 3.3, 6.4);
    if (this.controls) this.controls.target.set(0.9, 1.8, 0);
    const g = this.modelGroup;

    const col = new THREE.Mesh(this.createIBeam(4.0, 0.5, 0.5, 0.1, 0.12), this.mats.steelDark);
    col.rotation.x = Math.PI / 2; col.position.set(0, 1.8, 0); col.castShadow = true; g.add(col);

    this.jointBeamGroup = new THREE.Group();
    const beam = new THREE.Mesh(this.createIBeam(3.2, 0.45, 0.25, 0.06, 0.09), this.mats.steelBeam);
    beam.rotation.y = Math.PI / 2; beam.position.set(1.85, 1.8, 0); beam.castShadow = true;
    this.jointBeamGroup.add(beam);
    g.add(this.jointBeamGroup);

    // Seat cleat & triangular stiffener cartela
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.035, 0.28), this.mats.emerald);
    seat.position.set(0.42, 1.55, 0); g.add(seat);

    const sh = new THREE.Shape();
    sh.moveTo(0, 0); sh.lineTo(0.3, 0); sh.lineTo(0, -0.36); sh.closePath();
    const cGeo = new THREE.ExtrudeGeometry(sh, { depth: 0.035, bevelEnabled: false }); cGeo.center();
    const cartela = new THREE.Mesh(cGeo, this.mats.emerald);
    cartela.position.set(0.4, 1.36, 0); g.add(cartela);

    // Web weld beads (m = 1/2 to 2/3 h_alma)
    [0.045, -0.045].forEach(z => {
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.24, 0.05), this.mats.copper);
      w.position.set(0.26, 1.8, z); g.add(w);
    });

    // Stiffener plates inside column web
    [0.21, -0.21].forEach(dy => {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.025, 0.22), this.mats.copper);
      st.position.set(0, 1.8 + dy, 0); g.add(st);
    });
  }

  buildTruss() {
    this.camera.position.set(0, 6.2, 20.5);
    if (this.controls) this.controls.target.set(0, 3.0, 0);
    const g = this.modelGroup;

    // 1. Pratt Truss (Upper)
    this.prattGroup = new THREE.Group();
    this.prattGroup.position.set(0, 4.4, -2.2);
    const bays = 6, bw = 2.3, h = 1.75, half = (bays * bw) / 2;
    [h, 0].forEach(y => {
      const ch = new THREE.Mesh(new THREE.BoxGeometry(bays * bw, 0.2, 0.22), this.mats.steelBeam);
      ch.position.set(0, y, 0); ch.castShadow = true; this.prattGroup.add(ch);
    });
    for (let i = 0; i <= bays; i++) {
      const x = -half + i * bw;
      const v = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, h, 10), this.mats.steelDark);
      v.position.set(x, h / 2, 0); this.prattGroup.add(v);
      if (i < bays) {
        const a = i < bays / 2 ? new THREE.Vector3(x, h, 0) : new THREE.Vector3(x, 0, 0);
        const b = i < bays / 2 ? new THREE.Vector3(x + bw, 0, 0) : new THREE.Vector3(x + bw, h, 0);
        const dir = new THREE.Vector3().subVectors(b, a);
        const d = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, dir.length(), 10), this.mats.copper);
        d.position.copy(a).addScaledVector(dir, 0.5);
        d.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
        this.prattGroup.add(d);
      }
    }
    g.add(this.prattGroup);

    // 2. Vierendeel Frame (Lower)
    this.vierGroup = new THREE.Group();
    this.vierGroup.position.set(0, 0.9, 2.2);
    const vb = 5, vbw = 2.55, vhalf = (vb * vbw) / 2;
    [h, 0].forEach(y => {
      const ch = new THREE.Mesh(new THREE.BoxGeometry(vb * vbw, 0.32, 0.28), this.mats.steelBlue);
      ch.position.set(0, y, 0); ch.castShadow = true; this.vierGroup.add(ch);
    });
    for (let i = 0; i <= vb; i++) {
      const x = -vhalf + i * vbw;
      const v = new THREE.Mesh(new THREE.BoxGeometry(0.32, h, 0.28), this.mats.steelBlue);
      v.position.set(x, h / 2, 0); v.castShadow = true; this.vierGroup.add(v);
      if (i > 0 && i < vb) {
        [-0.22, 0.22].forEach(dx => {
          const ha = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.2, 4), this.mats.emerald);
          ha.position.set(x + dx, h - 0.2, 0); this.vierGroup.add(ha);
        });
      }
    }
    g.add(this.vierGroup);
  }

  buildExpansion() {
    this.camera.position.set(0.5, 5.2, 11.5);
    if (this.controls) this.controls.target.set(0.5, 1.9, 0);
    const g = this.modelGroup;

    // A: Doble Pilar (5 cm gap) on COMMON foundation (NO HAY JUNTA EN CIMENTACIÓN!)
    const gap = 0.55;
    [-gap / 2, gap / 2].forEach((dx, idx) => {
      const c = new THREE.Mesh(this.createIBeam(3.5, 0.45, 0.45, 0.08, 0.1), this.mats.steelDark);
      c.rotation.x = Math.PI / 2; c.position.set(-2.5 + dx, 1.75, 0); c.castShadow = true; g.add(c);
      const b = new THREE.Mesh(this.createIBeam(2.8, 0.38, 0.22, 0.05, 0.08), this.mats.steelBeam);
      b.rotation.y = Math.PI / 2; b.position.set(-2.5 + dx + (idx === 0 ? -1.45 : 1.45), 2.2, 0); b.castShadow = true; g.add(b);
    });
    const found = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.26, 1.3), this.mats.plate);
    found.position.set(-2.5, 0.13, 0); found.receiveShadow = true; g.add(found);

    // B: Pilar Único con apoyo deslizante y coliso
    const sc = new THREE.Mesh(this.createIBeam(3.5, 0.5, 0.5, 0.1, 0.12), this.mats.steelBlue);
    sc.rotation.x = Math.PI / 2; sc.position.set(3.4, 1.75, 0); sc.castShadow = true; g.add(sc);

    const bl = new THREE.Mesh(this.createIBeam(2.7, 0.38, 0.22, 0.05, 0.08), this.mats.steelBeam);
    bl.rotation.y = Math.PI / 2; bl.position.set(3.4 - 1.55, 2.2, 0); g.add(bl);

    this.slidingBeam = new THREE.Mesh(this.createIBeam(2.7, 0.38, 0.22, 0.05, 0.08), this.mats.emerald);
    this.slidingBeam.rotation.y = Math.PI / 2; this.slidingBeam.position.set(3.4 + 1.65, 2.2, 0); this.slidingBeam.castShadow = true;
    g.add(this.slidingBeam);

    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.07, 0.36), this.mats.copper);
    bracket.position.set(3.4 + 0.38, 1.95, 0); g.add(bracket);
  }

  updateExplode(factor) {
    this.explodeFactor = factor;
    if (!this.modelGroup) return;
    if (this.currentModelType === 'frame' && this.frameSlabs) {
      this.frameSlabs.forEach(s => { s.mesh.position.y = s.baseY + factor * s.level * 1.4; });
    } else if (this.currentModelType === 'joint' && this.jointBeamGroup) {
      this.jointBeamGroup.position.x = factor * 1.25;
    } else if (this.currentModelType === 'truss') {
      if (this.prattGroup) this.prattGroup.position.y = 4.4 + factor * 1.3;
      if (this.vierGroup) this.vierGroup.position.y = 0.9 - factor * 0.5;
    } else if (this.currentModelType === 'expansion' && this.slidingBeam) {
      this.slidingBeam.position.x = 3.4 + 1.65 + factor * 0.85;
    }
  }

  setWireframe(enabled) {
    this.isWireframe = enabled;
    if (!this.modelGroup) return;
    this.modelGroup.traverse(c => {
      if (c.isMesh && c.material) {
        if (Array.isArray(c.material)) c.material.forEach(m => m.wireframe = enabled);
        else c.material.wireframe = enabled;
      }
    });
  }

  setAutoRotate(enabled) { this.isAutoRotating = enabled; }

  resetCamera() {
    if (!this.controls) return;
    this.controls.reset();
    if (this.currentModelType === 'frame') { this.camera.position.set(15.5, 11.2, 19.5); this.controls.target.set(0, 4.0, 0); }
    else if (this.currentModelType === 'joint') { this.camera.position.set(5.0, 3.3, 6.4); this.controls.target.set(0.9, 1.8, 0); }
    else if (this.currentModelType === 'truss') { this.camera.position.set(0, 6.2, 20.5); this.controls.target.set(0, 3.0, 0); }
    else if (this.currentModelType === 'expansion') { this.camera.position.set(0.5, 5.2, 11.5); this.controls.target.set(0.5, 1.9, 0); }
    this.controls.update();
  }

  setupEvents() {
    document.querySelectorAll('.model-3d-btn').forEach(btn => btn.addEventListener('click', () => this.loadModel(btn.getAttribute('data-model'))));
    const wfBtn = document.getElementById('wireframe3dBtn');
    if (wfBtn) wfBtn.addEventListener('click', () => { const n = !this.isWireframe; this.setWireframe(n); wfBtn.classList.toggle('is-pressed', n); });
    const rotBtn = document.getElementById('autoRotate3dBtn');
    if (rotBtn) rotBtn.addEventListener('click', () => { const n = !this.isAutoRotating; this.setAutoRotate(n); rotBtn.classList.toggle('is-pressed', n); });
    const resetBtn = document.getElementById('resetCamera3dBtn');
    if (resetBtn) resetBtn.addEventListener('click', () => this.resetCamera());
    const slider = document.getElementById('explode3dSlider');
    const valEl = document.getElementById('explode3dVal');
    if (slider) slider.addEventListener('input', (e) => {
      const pct = parseInt(e.target.value, 10) || 0;
      if (valEl) valEl.textContent = `${pct}%`;
      this.updateExplode(pct / 100);
    });
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    if (this.controls) this.controls.update();
    if (this.isAutoRotating && this.modelGroup) this.modelGroup.rotation.y += 0.0055;
    if (this.renderer && this.scene && this.camera) this.renderer.render(this.scene, this.camera);
  }
}

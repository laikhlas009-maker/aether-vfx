// 1. BOOT PRELOADER
    (function runPreloader() {
      const bar = document.getElementById('boot-bar');
      const status = document.getElementById('boot-status');
      const pre = document.getElementById('preloader');
      let p = 0;
      const iv = setInterval(() => {
        p += 18;
        if (p >= 100) {
          bar.style.width = '100%';
          status.textContent = 'READY // 100%';
          clearInterval(iv);
          setTimeout(() => pre.classList.add('done'), 220);
        } else {
          bar.style.width = p + '%';
          status.textContent = 'LOADING 360° COACH ENGINE... ' + p + '%';
        }
      }, 55);
    })();

    // 2. WEBAUDIO SYNTH
    let audioCtx = null, soundOn = false, droneGain = null;
    const soundBtn = document.getElementById('sound-toggle');
    function playTone(freq, dur = 0.08, type = 'sine', vol = 0.07) {
      if (!soundOn || !audioCtx) return;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      g.gain.setValueAtTime(vol, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      osc.connect(g); g.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + dur);
    }
    soundBtn.addEventListener('click', () => {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        droneGain = audioCtx.createGain();
        osc.type = 'sawtooth'; osc.frequency.value = 54;
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass'; filter.frequency.value = 150;
        droneGain.gain.value = 0;
        osc.connect(filter); filter.connect(droneGain); droneGain.connect(audioCtx.destination);
        osc.start();
      }
      soundOn = !soundOn;
      if (audioCtx.state === 'suspended') audioCtx.resume();
      droneGain.gain.setTargetAtTime(soundOn ? 0.03 : 0, audioCtx.currentTime, 0.15);
      soundBtn.textContent = soundOn ? 'SOUND: ON' : 'SOUND: OFF';
      soundBtn.classList.toggle('active', soundOn);
      if (soundOn) playTone(520, 0.1, 'triangle');
    });

    // 3. BACKGROUND WEBGL HIGHWAY SCENE
    const bgCanvas = document.getElementById('webgl-canvas');
    const bgRenderer = new THREE.WebGLRenderer({ canvas: bgCanvas, antialias: true, powerPreference: 'high-performance' });
    bgRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    bgRenderer.setSize(window.innerWidth, window.innerHeight);

    const bgScene = new THREE.Scene();
    bgScene.fog = new THREE.FogExp2(0x03060c, 0.025);
    const bgCam = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.1, 180);
    bgCam.position.set(0, 2.5, 11);

    const grid = new THREE.GridHelper(120, 60, 0x5ce1ff, 0x132244);
    grid.position.y = -0.6;
    bgScene.add(grid);

    const P_COUNT = 5000;
    const pPos = new Float32Array(P_COUNT * 3);
    const pCol = new Float32Array(P_COUNT * 3);
    const c1 = new THREE.Color(0x5ce1ff), c2 = new THREE.Color(0x9d6bff);
    for (let i = 0; i < P_COUNT; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 44;
      pPos[i * 3 + 1] = Math.random() * 18 - 1;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 80;
      const mix = c1.clone().lerp(c2, Math.random());
      pCol[i * 3] = mix.r; pCol[i * 3 + 1] = mix.g; pCol[i * 3 + 2] = mix.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
    const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.085, vertexColors: true, transparent: true, opacity: 0.8 }));
    bgScene.add(particles);

    const composer = new THREE.EffectComposer(bgRenderer);
    composer.addPass(new THREE.RenderPass(bgScene, bgCam));
    const bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.1, 0.45, 0.25);
    composer.addPass(bloomPass);
    const ChromaticShader = {
      uniforms: { tDiffuse: { value: null }, uShift: { value: 0.0020 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uShift; varying vec2 vUv; void main(){ vec2 d = vUv - 0.5; gl_FragColor = vec4(texture2D(tDiffuse, vUv + d*uShift).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - d*uShift).b, 1.0); }`
    };
    const chromaPass = new THREE.ShaderPass(ChromaticShader);
    composer.addPass(chromaPass);

    let warpSpeed = 1.4, mouseX = 0, mouseY = 0;
    window.addEventListener('pointermove', e => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });
    document.getElementById('ctrl-warp').addEventListener('input', e => {
      warpSpeed = parseFloat(e.target.value);
      document.getElementById('val-warp').textContent = warpSpeed.toFixed(1) + 'x';
    });
    document.getElementById('ctrl-bloom').addEventListener('input', e => {
      bloomPass.strength = parseFloat(e.target.value);
      document.getElementById('val-bloom').textContent = bloomPass.strength.toFixed(2);
    });
    document.getElementById('ctrl-chroma').addEventListener('input', e => {
      chromaPass.uniforms.uShift.value = parseFloat(e.target.value);
      document.getElementById('val-chroma').textContent = chromaPass.uniforms.uShift.value.toFixed(4);
    });
    document.getElementById('ctrl-density').addEventListener('input', e => {
      document.getElementById('val-density').textContent = e.target.value + '%';
      pGeo.setDrawRange(0, Math.floor(P_COUNT * (parseInt(e.target.value, 10) / 100)));
    });

    const bgClock = new THREE.Clock();
    function animateBg() {
      requestAnimationFrame(animateBg);
      const t = bgClock.getElapsedTime();
      grid.position.z = (t * 14 * warpSpeed) % 4;
      const arr = pGeo.attributes.position.array;
      for (let i = 0; i < P_COUNT; i++) {
        arr[i * 3 + 2] -= 0.32 * warpSpeed;
        if (arr[i * 3 + 2] < -40) arr[i * 3 + 2] = 40;
      }
      pGeo.attributes.position.needsUpdate = true;
      bgCam.position.x += (mouseX * 0.8 - bgCam.position.x) * 0.04;
      bgCam.position.y += (2.5 + mouseY * 0.4 - bgCam.position.y) * 0.04;
      bgCam.lookAt(0, 0.5, 0);
      composer.render();
    }
    animateBg();

    // 4. 2D TELEMETRY OSCILLOSCOPE
    const scope = document.getElementById('scope-canvas');
    const sctx = scope.getContext('2d');
    let phase = 0;
    function drawScope() {
      scope.width = scope.clientWidth * 2;
      scope.height = scope.clientHeight * 2;
      sctx.clearRect(0, 0, scope.width, scope.height);
      sctx.strokeStyle = 'rgba(92, 225, 255, 0.12)';
      for (let y = 0; y < scope.height; y += 34) { sctx.beginPath(); sctx.moveTo(0, y); sctx.lineTo(scope.width, y); sctx.stroke(); }
      sctx.beginPath(); sctx.strokeStyle = '#5ce1ff'; sctx.lineWidth = 3;
      for (let x = 0; x < scope.width; x += 4) {
        const y = scope.height / 2 + Math.sin(x * 0.02 + phase) * 30 * Math.sin(x * 0.005 + phase * 0.5);
        if (x === 0) sctx.moveTo(x, y); else sctx.lineTo(x, y);
      }
      sctx.stroke();
      phase += 0.06 * warpSpeed;
      document.getElementById('m-rpm').textContent = Math.floor(12400 + warpSpeed * 1450).toLocaleString();
      requestAnimationFrame(drawScope);
    }
    drawScope();

    // 5. FLEET DATA (WITH DISTINCT 3D LIVERY & GEOMETRY CONFIG)
    const FLEET = [
      {
        id: 'v9600x',
        name: 'VOLVO 9600X HYPERLINER',
        cls: 'QUANTUM VIP',
        dep: '22:15', arr: '05:30', dur: '7h 15m',
        price: 1890, left: 14,
        color: 0x0e2a47, accent: 0x5ce1ff, doubleDeck: false,
        amenities: ['360° Cabin View', 'Starlink 5G', 'Zero-G Recliner', 'Live GPS'],
        occupied: ['L2', 'L5', 'L6', 'U1', 'U4', 'U9']
      },
      {
        id: 'scania',
        name: 'SCANIA AETHER SLEEPER',
        cls: 'AETHER SLEEPER',
        dep: '23:00', arr: '06:40', dur: '7h 40m',
        price: 1450, left: 9,
        color: 0x1b1236, accent: 0x9d6bff, doubleDeck: false,
        amenities: ['360° Cabin View', 'Privacy Berths', 'USB-C 100W', 'Air Purifier'],
        occupied: ['L1', 'L3', 'L4', 'L8', 'U2', 'U6', 'U7']
      },
      {
        id: 'bharat',
        name: 'BHARATBENZ NEURAL DECK',
        cls: 'HYPER DECK',
        dep: '20:30', arr: '04:15', dur: '7h 45m',
        price: 1620, left: 21,
        color: 0x1e2433, accent: 0xffb84d, doubleDeck: true,
        amenities: ['360° Double Deck', 'Panorama Glass', 'Starlink 5G', 'Lounge Seats'],
        occupied: ['L7', 'U3', 'U10']
      },
      {
        id: 'merc',
        name: 'MERCEDES-BENZ GLIDE X1',
        cls: 'QUANTUM VIP',
        dep: '06:00', arr: '12:45', dur: '6h 45m',
        price: 2150, left: 6,
        color: 0x102b28, accent: 0x3ef0b4, doubleDeck: false,
        amenities: ['360° Cabin View', 'Massage Pods', 'Espresso Bar', 'Noise Cancel'],
        occupied: ['L1', 'L2', 'L3', 'L5', 'L6', 'U1', 'U2', 'U5', 'U8']
      }
    ];

    const dateInput = document.getElementById('travel-date');
    dateInput.valueAsDate = new Date();
    const fromSel = document.getElementById('from-city');
    const toSel = document.getElementById('to-city');
    const clsSel = document.getElementById('coach-filter');
    const fleetGrid = document.getElementById('fleet-grid');

    function renderFleet() {
      const from = fromSel.value, to = toSel.value, cls = clsSel.value;
      document.getElementById('route-title').textContent = `${from.toUpperCase()} → ${to.toUpperCase()}`;
      const list = FLEET.filter(b => cls === 'ALL' || b.cls === cls);
      document.getElementById('fleet-count').textContent = `${list.length} BUSES AVAILABLE`;
      fleetGrid.innerHTML = '';

      list.forEach(bus => {
        const card = document.createElement('article');
        card.className = 'holo-card';
        card.innerHTML = `
          <div class="coach-top">
            <div>
              <div class="coach-name">${bus.name}</div>
              <div class="coach-class">${bus.cls}</div>
            </div>
            <div class="price-tag">
              <strong>₹${bus.price.toLocaleString('en-IN')}</strong>
              <span>per seat</span>
            </div>
          </div>
          <div class="timing-row">
            <div class="time-block"><strong>${bus.dep}</strong><span>${from.slice(0,3).toUpperCase()}</span></div>
            <div class="route-line">${bus.dur}</div>
            <div class="time-block" style="text-align:right;"><strong>${bus.arr}</strong><span>${to.slice(0,3).toUpperCase()}</span></div>
          </div>
          <div class="amenities">${bus.amenities.map(a => `<span class="chip">${a}</span>`).join('')}</div>
          <div class="coach-foot">
            <span class="seats-left">${bus.left} seats left</span>
            <button class="select-btn">360° VIEW &amp; SEATS →</button>
          </div>
        `;
        card.addEventListener('pointermove', e => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
        card.querySelector('.select-btn').addEventListener('click', () => openSeatModal(bus));
        fleetGrid.appendChild(card);
      });
    }

    document.querySelectorAll('.quick-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        playTone(640, 0.08);
        fromSel.value = btn.dataset.from;
        toSel.value = btn.dataset.to;
        renderFleet();
        document.getElementById('fleet').scrollIntoView({ behavior: 'smooth' });
      });
    });

    document.getElementById('swap-btn').addEventListener('click', e => {
      playTone(620, 0.08);
      const t = fromSel.value; fromSel.value = toSel.value; toSel.value = t;
      e.currentTarget.style.transform = 'rotate(180deg)';
      setTimeout(() => { e.currentTarget.style.transform = ''; }, 300);
      renderFleet();
    });
    document.getElementById('scan-btn').addEventListener('click', () => {
      playTone(740, 0.1, 'triangle');
      renderFleet();
      document.getElementById('fleet').scrollIntoView({ behavior: 'smooth' });
    });
    clsSel.addEventListener('change', renderFleet);
    renderFleet();

    // 6. DEDICATED 360° BUS EXTERIOR + INTERIOR CABIN 3D VIEWER
    const coachCanvas = document.getElementById('coach-3d-canvas');
    const coachRenderer = new THREE.WebGLRenderer({ canvas: coachCanvas, antialias: true, alpha: true });
    coachRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const coachScene = new THREE.Scene();
    const coachCam = new THREE.PerspectiveCamera(48, 1.5, 0.1, 100);
    coachCam.position.set(7.5, 3.6, 8.2);

    const orbit = new THREE.OrbitControls(coachCam, coachCanvas);
    orbit.enableDamping = true;
    orbit.dampingFactor = 0.07;
    orbit.minDistance = 2.2;
    orbit.maxDistance = 16;
    orbit.autoRotate = true;
    orbit.autoRotateSpeed = 1.4;

    coachScene.add(new THREE.AmbientLight(0x88aaff, 1.1));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.6);
    dirLight.position.set(8, 12, 8);
    coachScene.add(dirLight);
    const underLight = new THREE.PointLight(0x5ce1ff, 1.4, 25);
    underLight.position.set(0, 1.8, 0);
    coachScene.add(underLight);

    // Showroom Floor Grid
    const floorGrid = new THREE.GridHelper(24, 24, 0x5ce1ff, 0x16264a);
    floorGrid.position.y = 0;
    coachScene.add(floorGrid);

    const coachRoot = new THREE.Group();
    coachScene.add(coachRoot);

    let exteriorShellMeshes = [];
    let seat3DMeshes = {}; // code -> { group, cushionMat }
    let currentCamMode = 'EXTERIOR';

    function buildDetailedBus3D(bus) {
      while (coachRoot.children.length) coachRoot.remove(coachRoot.children[0]);
      exteriorShellMeshes = [];
      seat3DMeshes = {};

      const h = bus.doubleDeck ? 2.85 : 2.15;
      const len = 8.4;
      const wid = 2.45;

      // 1. Chassis Floor & Glowing LED Aisle
      const floor = new THREE.Mesh(
        new THREE.BoxGeometry(wid, 0.18, len),
        new THREE.MeshStandardMaterial({ color: 0x0b1220, metalness: 0.7, roughness: 0.35 })
      );
      floor.position.y = 0.52;
      coachRoot.add(floor);

      const aisleGlow = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.02, len - 1.2),
        new THREE.MeshBasicMaterial({ color: bus.accent })
      );
      aisleGlow.position.set(0, 0.62, -0.2);
      coachRoot.add(aisleGlow);

      // 2. Exterior Body Shell (becomes cutaway/transparent in INTERIOR mode!)
      const shellMat = new THREE.MeshStandardMaterial({
        color: bus.color,
        metalness: 0.8,
        roughness: 0.25,
        transparent: true,
        opacity: 0.94
      });
      const roof = new THREE.Mesh(new THREE.BoxGeometry(wid, 0.14, len), shellMat);
      roof.position.y = 0.52 + h;
      coachRoot.add(roof);
      exteriorShellMeshes.push(roof);

      // Side Glass & Lower Skirt Panels
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x66cfff,
        transparent: true,
        opacity: 0.28,
        metalness: 0.2,
        roughness: 0.1
      });
      [-wid / 2, wid / 2].forEach(sx => {
        const lowerSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, len), shellMat);
        lowerSkirt.position.set(sx, 0.88, 0);
        coachRoot.add(lowerSkirt);
        exteriorShellMeshes.push(lowerSkirt);

        const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.05, h - 0.85, len - 0.5), glassMat);
        sideGlass.position.set(sx, 0.52 + 0.7 + (h - 0.85) / 2, 0);
        coachRoot.add(sideGlass);
        exteriorShellMeshes.push(sideGlass);

        // Glowing Accent Livery Strip
        const strip = new THREE.Mesh(
          new THREE.BoxGeometry(0.09, 0.07, len - 0.3),
          new THREE.MeshBasicMaterial({ color: bus.accent })
        );
        strip.position.set(sx, 1.25, 0);
        coachRoot.add(strip);
        exteriorShellMeshes.push(strip);
      });

      // Front Windshield & Nose + Headlights
      const frontNose = new THREE.Mesh(new THREE.BoxGeometry(wid, 0.8, 0.2), shellMat);
      frontNose.position.set(0, 0.92, len / 2);
      coachRoot.add(frontNose);
      exteriorShellMeshes.push(frontNose);

      const windshield = new THREE.Mesh(new THREE.BoxGeometry(wid - 0.14, h - 0.9, 0.08), glassMat);
      windshield.position.set(0, 0.52 + 0.8 + (h - 0.9) / 2, len / 2);
      coachRoot.add(windshield);
      exteriorShellMeshes.push(windshield);

      [-0.85, 0.85].forEach(hx => {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
        hl.position.set(hx, 0.82, len / 2 + 0.08);
        coachRoot.add(hl);
      });

      // Rear Tail Bar
      const tail = new THREE.Mesh(new THREE.BoxGeometry(wid - 0.2, 0.14, 0.1), new THREE.MeshBasicMaterial({ color: 0xff3b7a }));
      tail.position.set(0, 1.0, -len / 2 - 0.04);
      coachRoot.add(tail);

      // 3. 6 Realistic Wheels (Twin Rear Axle + Front Axle)
      const tireMat = new THREE.MeshStandardMaterial({ color: 0x111622, roughness: 0.7 });
      const rimMat = new THREE.MeshStandardMaterial({ color: bus.accent, metalness: 0.9, roughness: 0.2 });
      [2.6, -2.1, -3.2].forEach(wz => {
        [-wid / 2 - 0.02, wid / 2 + 0.02].forEach(wx => {
          const wg = new THREE.Group();
          const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.28, 24), tireMat);
          tire.rotation.z = Math.PI / 2;
          const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.3, 16), rimMat);
          rim.rotation.z = Math.PI / 2;
          wg.add(tire, rim);
          wg.position.set(wx, 0.46, wz);
          coachRoot.add(wg);
        });
      });

      // 4. INTERIOR OBJECTS: Driver Cockpit, Dashboard, Steering Wheel, Overhead Racks
      const dash = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 0.6), new THREE.MeshStandardMaterial({ color: 0x182238 }));
      dash.position.set(-0.55, 0.95, 3.65);
      coachRoot.add(dash);

      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.22, 0.05), new THREE.MeshBasicMaterial({ color: 0x5ce1ff }));
      screen.position.set(-0.55, 1.18, 3.4);
      coachRoot.add(screen);

      const steer = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 10, 20), new THREE.MeshStandardMaterial({ color: 0x99aacc }));
      steer.position.set(-0.62, 1.25, 3.3);
      steer.rotation.x = 0.5;
      coachRoot.add(steer);

      // Driver Seat
      const dSeat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.75, 0.48), new THREE.MeshStandardMaterial({ color: 0x22304a }));
      dSeat.position.set(-0.62, 1.0, 2.85);
      coachRoot.add(dSeat);

      // Overhead Luggage Racks
      [-0.85, 0.85].forEach(rx => {
        const rack = new THREE.Mesh(
          new THREE.BoxGeometry(0.55, 0.06, len - 1.6),
          new THREE.MeshStandardMaterial({ color: 0x243454, transparent: true, opacity: 0.7 })
        );
        rack.position.set(rx, 2.05, -0.3);
        coachRoot.add(rack);
      });

      // 5. INDIVIDUAL 3D SEATS / PODS (Lower L1-L12 & Upper U1-U12)
      const create3DSeat = (code, x, y, z) => {
        const sg = new THREE.Group();
        sg.position.set(x, y, z);
        const isOcc = bus.occupied.includes(code);
        const col = isOcc ? 0xff4d7a : 0x29b6f6;
        const mat = new THREE.MeshStandardMaterial({
          color: col,
          emissive: col,
          emissiveIntensity: isOcc ? 0.25 : 0.35,
          roughness: 0.35
        });

        const base = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.14, 0.46), mat);
        base.position.y = 0.18;
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.54, 0.12), mat);
        back.position.set(0, 0.46, -0.17);
        const head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.1), mat);
        head.position.set(0, 0.78, -0.17);

        sg.add(base, back, head);
        sg.userData = { seatCode: code, isOcc };
        coachRoot.add(sg);
        seat3DMeshes[code] = { group: sg, mat };
      };

      const zRows = [2.1, 1.1, 0.1, -0.9, -1.9, -2.9];
      const xCols = [-0.88, -0.38, 0.38, 0.88]; // 2+2 aisle layout
      let idxL = 1, idxU = 1;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          create3DSeat('L' + idxL++, xCols[c], 0.62, zRows[r * 2]);
          create3DSeat('U' + idxU++, xCols[c], bus.doubleDeck ? 1.78 : 1.48, zRows[r * 2 + 1]);
        }
      }
    }

    function setCameraMode(mode) {
      currentCamMode = mode;
      document.querySelectorAll('[data-cam]').forEach(b => b.classList.toggle('active', b.dataset.cam === mode));

      if (mode === 'EXTERIOR') {
        exteriorShellMeshes.forEach(m => { m.visible = true; });
        coachCam.position.set(7.5, 3.6, 8.2);
        orbit.target.set(0, 1.2, 0);
        orbit.autoRotate = true;
        document.getElementById('auto-spin-btn').classList.add('active');
        document.getElementById('auto-spin-btn').textContent = 'AUTO-SPIN: ON';
      } else if (mode === 'INTERIOR') {
        exteriorShellMeshes.forEach(m => { m.visible = false; });
        coachCam.position.set(3.2, 4.2, 4.5);
        orbit.target.set(0, 1.1, 0);
        orbit.autoRotate = false;
        document.getElementById('auto-spin-btn').classList.remove('active');
        document.getElementById('auto-spin-btn').textContent = 'AUTO-SPIN: OFF';
      } else if (mode === 'COCKPIT') {
        exteriorShellMeshes.forEach(m => { m.visible = false; });
        coachCam.position.set(-0.5, 1.85, 3.9);
        orbit.target.set(0, 1.1, -2.0);
        orbit.autoRotate = false;
        document.getElementById('auto-spin-btn').classList.remove('active');
        document.getElementById('auto-spin-btn').textContent = 'AUTO-SPIN: OFF';
      }
      orbit.update();
    }

    document.querySelectorAll('[data-cam]').forEach(btn => {
      btn.addEventListener('click', () => {
        playTone(540, 0.07);
        setCameraMode(btn.dataset.cam);
      });
    });

    document.getElementById('auto-spin-btn').addEventListener('click', e => {
      orbit.autoRotate = !orbit.autoRotate;
      e.currentTarget.classList.toggle('active', orbit.autoRotate);
      e.currentTarget.textContent = orbit.autoRotate ? 'AUTO-SPIN: ON' : 'AUTO-SPIN: OFF';
    });

    // Raycast click on 3D seats inside the bus!
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };
    coachCanvas.addEventListener('pointerdown', e => { downPos = { x: e.clientX, y: e.clientY }; });
    coachCanvas.addEventListener('pointerup', e => {
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      if (dist > 6 || !activeBus) return;
      const rect = coachCanvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, coachCam);
      const hits = raycaster.intersectObjects(coachRoot.children, true);
      for (const h of hits) {
        let obj = h.object;
        while (obj && !obj.userData?.seatCode) obj = obj.parent;
        if (obj && obj.userData?.seatCode && !obj.userData.isOcc) {
          toggleSeatSelection(obj.userData.seatCode);
          break;
        }
      }
    });

    function sync3DSeats() {
      Object.entries(seat3DMeshes).forEach(([code, obj]) => {
        const isOcc = activeBus.occupied.includes(code);
        const isSel = selectedSeats.has(code);
        const col = isOcc ? 0xff4d7a : (isSel ? 0x3ef0b4 : 0x29b6f6);
        obj.mat.color.setHex(col);
        obj.mat.emissive.setHex(col);
        obj.mat.emissiveIntensity = isSel ? 0.85 : 0.3;
      });
    }

    function animateCoach3D() {
      requestAnimationFrame(animateCoach3D);
      if (modal.classList.contains('open')) {
        const w = coachCanvas.clientWidth, h = coachCanvas.clientHeight;
        if (w > 0 && h > 0 && (coachCanvas.width !== w * 2 || coachCanvas.height !== h * 2)) {
          coachRenderer.setSize(w, h, false);
          coachCam.aspect = w / h;
          coachCam.updateProjectionMatrix();
        }
        orbit.update();
        coachRenderer.render(coachScene, coachCam);
      }
    }
    // 7. SEAT MODAL & BOOKING LOGIC
    const modal = document.getElementById('seat-modal');
    const seatGrid = document.getElementById('seat-grid');
    let activeBus = null, activeDeck = 'LOWER', selectedSeats = new Set();
    animateCoach3D();

    function openSeatModal(bus) {
      playTone(580, 0.09, 'triangle');
      activeBus = bus;
      activeDeck = 'LOWER';
      selectedSeats.clear();
      document.getElementById('booking-view').style.display = 'grid';
      document.getElementById('ticket-view').classList.remove('show');
      document.getElementById('modal-route').textContent = `${fromSel.value.toUpperCase()} → ${toSel.value.toUpperCase()} // ${bus.dep}`;
      document.getElementById('modal-coach').textContent = bus.name;
      document.getElementById('boarding-pt').innerHTML = `
        <option>${fromSel.value} Central Bus Terminal (${bus.dep})</option>
        <option>${fromSel.value} Highway Express Point (+20m)</option>
      `;
      document.querySelectorAll('.deck-tab').forEach(t => t.classList.toggle('active', t.dataset.deck === 'LOWER'));

      buildDetailedBus3D(bus);
      setCameraMode('EXTERIOR');
      renderSeats();
      updateFare();
      modal.classList.add('open');
    }

    function toggleSeatSelection(code) {
      if (selectedSeats.has(code)) {
        selectedSeats.delete(code);
        playTone(360, 0.06);
      } else {
        if (selectedSeats.size >= 6) return;
        selectedSeats.add(code);
        playTone(840, 0.08, 'triangle');
      }
      renderSeats();
      sync3DSeats();
      updateFare();
    }

    function renderSeats() {
      seatGrid.innerHTML = '';
      const prefix = activeDeck === 'LOWER' ? 'L' : 'U';
      for (let i = 1; i <= 12; i++) {
        const code = prefix + i;
        const btn = document.createElement('button');
        btn.className = 'seat';
        const isOcc = activeBus.occupied.includes(code);
        if (isOcc) btn.classList.add('occupied');
        if (selectedSeats.has(code)) btn.classList.add('selected');
        btn.textContent = code;
        if (!isOcc) {
          btn.addEventListener('click', () => {
            toggleSeatSelection(code);
            if (currentCamMode === 'EXTERIOR') setCameraMode('INTERIOR');
          });
        }
        seatGrid.appendChild(btn);
      }
    }

    function updateFare() {
      const count = selectedSeats.size;
      const base = count * activeBus.price;
      const gst = Math.round(base * 0.05);
      document.getElementById('sel-seats-txt').textContent = count ? Array.from(selectedSeats).join(', ') : 'NONE';
      document.getElementById('base-fare-txt').textContent = `₹${base.toLocaleString('en-IN')}`;
      document.getElementById('gst-txt').textContent = `₹${gst.toLocaleString('en-IN')}`;
      document.getElementById('total-fare-txt').textContent = `₹${(base + gst).toLocaleString('en-IN')}`;
    }

    document.querySelectorAll('.deck-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        playTone(500, 0.05);
        activeDeck = tab.dataset.deck;
        document.querySelectorAll('.deck-tab').forEach(t => t.classList.toggle('active', t === tab));
        renderSeats();
      });
    });

    document.getElementById('close-modal').addEventListener('click', () => modal.classList.remove('open'));

    document.getElementById('confirm-booking').addEventListener('click', () => {
      if (selectedSeats.size === 0) { alert('Please select at least 1 seat.'); return; }
      playTone(660, 0.1, 'triangle');
      setTimeout(() => playTone(880, 0.16, 'triangle'), 90);
      const pnr = 'AETH-' + Math.floor(1000 + Math.random() * 9000) + 'X';
      const pax = document.getElementById('pax-name').value.trim() || 'Rohit';
      document.getElementById('tkt-pnr').textContent = `PNR: ${pnr}`;
      document.getElementById('tkt-details').textContent = `${activeBus.name} • ${fromSel.value} → ${toSel.value} • ${dateInput.value} (${activeBus.dep})`;
      document.getElementById('tkt-pax').textContent = `PASSENGER: ${pax.toUpperCase()} // SEATS: ${Array.from(selectedSeats).join(', ')}`;

      const qc = document.getElementById('qr-canvas');
      const qctx = qc.getContext('2d');
      qctx.fillStyle = '#fff'; qctx.fillRect(0, 0, 150, 150);
      qctx.fillStyle = '#03060c';
      for (let r = 1; r < 14; r++) {
        for (let c = 1; c < 14; c++) {
          const corner = (r < 4 && c < 4) || (r < 4 && c > 9) || (r > 9 && c < 4);
          if (corner || Math.random() > 0.48) qctx.fillRect(c * 10, r * 10, 9, 9);
        }
      }
      document.getElementById('booking-view').style.display = 'none';
      document.getElementById('ticket-view').classList.add('show');
    });

    document.getElementById('book-another').addEventListener('click', () => modal.classList.remove('open'));

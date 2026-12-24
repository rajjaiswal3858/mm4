'use client';

// Antique desk globe: the "Antique Globe" 3D model by Matthew Collings (Sketchfab, CC BY 4.0),
// shrunk for the web to /models/antique-globe.glb (textures 2K/1K WebP, meshopt geometry, ~2 MB).
// Rendered with three.js on a transparent canvas so it sits on the parchment map. The ball turns
// slowly on its own tilted axis inside the brass stand; drag to turn the whole model around and tilt
// the view (with inertia).
// three.js and the model download in parallel once the browser is idle after start-up (or as soon as the
// section nears the viewport) and are set up when it is near; rendering pauses off-screen
// and the idle spin honours reduced motion.
import { useEffect, useRef } from 'react';

const MODEL = '/models/antique-globe.glb';
const CREDIT_URL = 'https://sketchfab.com/3d-models/antique-globe-78b47132c6be42bcb664545a69b380d9';
// Camera direction: a little to the right of the front and a little above.
const AZIMUTH = (-18 * Math.PI) / 180;
const ELEVATION = (12 * Math.PI) / 180;
const FOV = 30;

const fetchAssets = () =>
  Promise.all([
    import('three'),
    import('three/examples/jsm/loaders/GLTFLoader.js'),
    import('three/examples/jsm/environments/RoomEnvironment.js'),
    import('three/examples/jsm/libs/meshopt_decoder.module.js'),
    fetch(MODEL).then((r) => {
      if (!r.ok) throw new Error(`${MODEL}: HTTP ${r.status}`);
      return r.arrayBuffer();
    }),
  ]);
let assets: ReturnType<typeof fetchAssets> | null = null;
const loadAssets = () =>
  (assets ??= fetchAssets().catch((err) => {
    assets = null; // allow another try
    throw err;
  }));

export default function AntiqueGlobe({ className = '' }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = wrap.current;
    const cv = canvas.current;
    if (!root || !cv) return;
    // No 3D graphics in this browser: leave the globe out instead of failing.
    if (!document.createElement('canvas').getContext('webgl2')) { root.style.visibility = 'hidden'; return; }
    let alive = true;
    let cleanup = () => {};

    const start = async () => {
      const [THREE, { GLTFLoader }, { RoomEnvironment }, { MeshoptDecoder }, data] = await loadAssets();
      if (!alive) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      scene.environmentIntensity = 0.75;
      const key = new THREE.DirectionalLight(0xfff1dc, 2.2); // warm key from the upper left
      key.position.set(-3, 4, 4);
      scene.add(key);
      scene.add(new THREE.HemisphereLight(0xfff6e8, 0x6b4a32, 0.6));

      const camera = new THREE.PerspectiveCamera(FOV, 1, 0.01, 100);

      const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(data, '');
      if (!alive) { renderer.dispose(); envTex.dispose(); pmrem.dispose(); return; }
      const model = gltf.scene;
      // The whole model turns on a pivot (yaw); the camera orbits up/down (pitch).
      const pivot = new THREE.Group();
      pivot.add(model);
      scene.add(pivot);

      // The spinning ball is its own node; its local Z axis runs pole to pole.
      const nodes: import('three').Object3D[] = [];
      model.traverse((o) => nodes.push(o));
      const ball = nodes.find((o) => /^Globe_low/i.test(o.name) && !(o as import('three').Mesh).isMesh) ?? null;
      if (!ball) console.warn('AntiqueGlobe: globe node not found; it will not spin');
      const spinAxis = new THREE.Vector3(0, 0, 1);

      model.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      // The stand's foot (everything but the ball): the model turns about the foot's vertical axis.
      const foot = new THREE.Box3();
      for (const n of nodes) if ((n as import('three').Mesh).isMesh && !/^Globe_low/i.test(n.parent?.name ?? '')) foot.expandByObject(n);
      const fs = foot.isEmpty() ? size : foot.getSize(new THREE.Vector3());
      const fc = foot.isEmpty() ? center : foot.getCenter(new THREE.Vector3());
      model.position.set(-fc.x, -center.y, -fc.z);
      // Furthest reach from that axis (any yaw) — used to frame the model so it never clips while turning.
      let reach = 0;
      const v = new THREE.Vector3();
      for (const n of nodes) {
        const m = n as import('three').Mesh;
        if (!m.isMesh) continue;
        const pos = m.geometry.attributes.position;
        for (let i = 0; i < pos.count; i += 3) {
          v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld);
          reach = Math.max(reach, Math.hypot(v.x - fc.x, v.z - fc.z));
        }
      }

      // Soft contact shadow under the stand.
      const sh = document.createElement('canvas');
      sh.width = sh.height = 128;
      const g = sh.getContext('2d')!;
      const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, 'rgba(40,22,10,0.55)');
      grad.addColorStop(0.55, 'rgba(40,22,10,0.18)');
      grad.addColorStop(1, 'rgba(40,22,10,0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, 128, 128);
      const shadowTex = new THREE.CanvasTexture(sh);
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
      );
      shadow.rotation.x = -Math.PI / 2;
      // sized to the stand's foot, not the whole model; round, so it reads right at any yaw
      const footW = Math.min(fs.x, fs.z) * 1.6;
      shadow.scale.set(footW, footW, 1);
      shadow.position.set(0, -size.y / 2 + size.y * 0.002, 0);
      pivot.add(shadow);

      let yaw = 0;
      let pitch = ELEVATION;
      let dist = 1;
      const placeCamera = () => {
        camera.position.set(Math.sin(AZIMUTH) * Math.cos(pitch), Math.sin(pitch), Math.cos(AZIMUTH) * Math.cos(pitch)).multiplyScalar(dist);
        camera.lookAt(0, 0, 0);
      };
      const fit = () => {
        const w = Math.max(1, root.clientWidth);
        const h = Math.max(1, root.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const vFov = (FOV * Math.PI) / 180;
        const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
        // fit height and the widest reach at any yaw, plus that reach for depth, with a small margin
        dist = Math.max((size.y / 2) / Math.tan(vFov / 2), reach / Math.tan(hFov / 2)) * 1.04 + reach * 0.35;
        placeCamera();
        camera.near = dist / 50;
        camera.far = dist * 4;
        camera.updateProjectionMatrix();
      };
      fit();
      // Compile shaders and upload textures before the first frame, so the reveal does not stutter.
      await renderer.compileAsync(scene, camera);
      if (!alive) { renderer.dispose(); envTex.dispose(); pmrem.dispose(); return; }

      // --- interaction: drag to turn the whole model (sideways) and tilt the view (up/down), with
      // inertia. Touch keeps vertical swipes for page scrolling (touch-action: pan-y), so on phones
      // it turns sideways only. The ball keeps a slow idle spin on its own axis.
      const PITCH_MIN = (-8 * Math.PI) / 180;
      const PITCH_MAX = (50 * Math.PI) / 180;
      let dragging = false;
      let lx = 0;
      let ly = 0;
      let vel = 0; // yaw, radians per frame
      let pvel = 0; // pitch, radians per frame
      const idle = reduced ? 0 : (Math.PI * 2) / (40 * 60); // ball: ~40 s per turn
      const clampPitch = (v: number) => Math.min(PITCH_MAX, Math.max(PITCH_MIN, v));
      const onDown = (e: PointerEvent) => {
        dragging = true;
        lx = e.clientX;
        ly = e.clientY;
        vel = 0;
        pvel = 0;
        cv.setPointerCapture(e.pointerId);
        root.classList.add('-grabbing');
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - lx;
        const dy = e.clientY - ly;
        lx = e.clientX;
        ly = e.clientY;
        vel = (dx / Math.max(1, root.clientWidth)) * Math.PI * 1.6;
        pvel = (dy / Math.max(1, root.clientHeight)) * Math.PI * 0.8;
        yaw += vel;
        pitch = clampPitch(pitch + pvel);
      };
      const onUp = (e: PointerEvent) => {
        dragging = false;
        if (cv.hasPointerCapture(e.pointerId)) cv.releasePointerCapture(e.pointerId);
        root.classList.remove('-grabbing');
      };
      cv.addEventListener('pointerdown', onDown);
      cv.addEventListener('pointermove', onMove);
      cv.addEventListener('pointerup', onUp);
      cv.addEventListener('pointercancel', onUp);

      let raf = 0;
      let visible = true;
      const tick = () => {
        raf = 0;
        if (!visible || !alive) return;
        if (!dragging) {
          vel *= 0.94;
          pvel *= 0.9;
          if (Math.abs(vel) > 1e-5) yaw += vel;
          if (Math.abs(pvel) > 1e-5) pitch = clampPitch(pitch + pvel);
        }
        if (idle) ball?.rotateOnAxis(spinAxis, idle);
        pivot.rotation.y = yaw;
        placeCamera();
        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      const io = new IntersectionObserver(([en]) => {
        visible = en.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(tick);
      });
      io.observe(root);
      const ro = new ResizeObserver(() => {
        fit();
        if (!raf) renderer.render(scene, camera);
      });
      ro.observe(root);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
      requestAnimationFrame(() => root.classList.add('-ready'));

      cleanup = () => {
        if (raf) cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        cv.removeEventListener('pointerdown', onDown);
        cv.removeEventListener('pointermove', onMove);
        cv.removeEventListener('pointerup', onUp);
        cv.removeEventListener('pointercancel', onUp);
        scene.traverse((o) => {
          const m = o as import('three').Mesh;
          if (!m.isMesh) return;
          m.geometry.dispose();
          for (const mat of Array.isArray(m.material) ? m.material : [m.material]) {
            for (const v of Object.values(mat)) if (v instanceof THREE.Texture) v.dispose();
            mat.dispose();
          }
        });
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
      };
    };

    // Fetch ahead of time when the browser is idle, so the globe is ready before the visitor reaches it.
    let idleId = 0;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const prefetch = () => { if (alive) loadAssets().catch(() => {}); };
    // Not tied to the window load event: that waits for every image already requested.
    if (!saveData) {
      if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(prefetch, { timeout: 2000 });
      else setTimeout(prefetch, 1000);
    }

    // Set the globe up only when it gets near the viewport.
    const near = new IntersectionObserver(
      ([en]) => {
        if (!en.isIntersecting) return;
        near.disconnect();
        start().catch((err) => console.error('AntiqueGlobe:', err));
      },
      { rootMargin: '1200px 0px' },
    );
    near.observe(root);

    return () => {
      alive = false;
      if (idleId) window.cancelIdleCallback(idleId);
      near.disconnect();
      cleanup();
    };
  }, []);

  return (
    <div ref={wrap} className={`mm-globe ${className}`.trim()}>
      <canvas ref={canvas} role="img" aria-label="Antique globe — drag to turn it around" />
      <a className="mm-globe-credit" href={CREDIT_URL} target="_blank" rel="noopener noreferrer">
        “Antique Globe” by Matthew Collings, CC BY 4.0
      </a>
    </div>
  );
}

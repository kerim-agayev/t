// Sahne kurulumu ("atölye" görünümü): koyu zemin, sıcak ana ışık, serin kenar ışığı, ACES, ölçülü bloom.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export * from './math.js';
export { THREE };

export function sahneKur({ bg = 0x0e0b09, fov = 30, bloom = { strength: 0.42, radius: 0.45, threshold: 0.93 } } = {}) {
  const w = innerWidth, h = innerHeight, dpr = devicePixelRatio || 1;
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  document.body.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  { const k = document.createElement('canvas'); k.width = 256; k.height = 144;
    const g = k.getContext('2d'), r = g.createRadialGradient(128, 62, 6, 128, 72, 160);
    r.addColorStop(0, '#4a3526'); r.addColorStop(0.45, '#291c14'); r.addColorStop(1, '#0b0806');
    g.fillStyle = r; g.fillRect(0, 0, 256, 144);
    const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; scene.background = t; }
  scene.fog = new THREE.Fog(bg, 900, 2400);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.62;

  const camera = new THREE.PerspectiveCamera(fov, w / h, 4, 4000);

  // ışık: sıcak ana (gölgeli), serin kenar, hafif dolgu. Birim milimetre.
  scene.add(new THREE.HemisphereLight(0x6b7690, 0x1a0f08, 0.55));
  const ana = new THREE.DirectionalLight(0xffd7a6, 2.7);
  ana.position.set(-320, 520, 380);
  ana.castShadow = true;
  ana.shadow.mapSize.set(2048, 2048);
  ana.shadow.bias = -0.0003;
  ana.shadow.normalBias = 0.6;
  ana.shadow.radius = 3;
  Object.assign(ana.shadow.camera, { left: -420, right: 420, top: 420, bottom: -420, near: 100, far: 1400 });
  scene.add(ana);
  const kenar = new THREE.DirectionalLight(0x9db0e0, 0.9);
  kenar.position.set(420, 190, -380);
  scene.add(kenar);
  const dolgu = new THREE.DirectionalLight(0xfff1de, 0.55);
  dolgu.position.set(160, 120, 520);
  scene.add(dolgu);

  const hedef = new THREE.WebGLRenderTarget(w * dpr, h * dpr, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, hedef);
  composer.setPixelRatio(dpr);
  composer.setSize(w, h);
  composer.addPass(new RenderPass(scene, camera));
  if (bloom) composer.addPass(new UnrealBloomPass(new THREE.Vector2(w, h), bloom.strength, bloom.radius, bloom.threshold));
  composer.addPass(new OutputPass());

  return { renderer, scene, camera, composer, isik: { ana, kenar, dolgu }, ciz: () => composer.render() };
}

/** render.mjs sözleşmesi: window.seek(t), __duration, __ready. ?live ile tarayıcıda oynatılır. */
export function zamanlayici({ sure, guncelle, ciz }) {
  const seek = (t) => { guncelle(t); ciz(); };
  window.__duration = sure;
  window.seek = seek;
  const q = new URLSearchParams(location.search);
  if (q.has('live')) {
    const bas = performance.now() - Number(q.get('t') || 0) * 1000;
    const dongu = () => { seek(((performance.now() - bas) / 1000) % sure); requestAnimationFrame(dongu); };
    requestAnimationFrame(dongu);
  } else seek(0);
  window.__ready = true;
}

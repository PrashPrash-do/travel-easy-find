import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Place { id: string; name: string; x: number; y: number }
interface Props { places: Place[]; from: string; to: string; onRide: (id: string) => void }

// Map coordinates (620 x 290) to world units.
const at = (p: Place) => new THREE.Vector3((p.x - 310) / 30, 0, (p.y - 150) / 18);

// Sky, sun strength and glow at key hours; everything between is blended.
const keys: [number, string, number, number][] = [
  [0, '#0a1433', 0.15, 1], [5, '#1d2a5c', 0.2, 1], [7, '#ffb38a', 1.3, 0.3], [9, '#c4e6ff', 2, 0], [12, '#bfe8ff', 2.4, 0],
  [16, '#a9dcff', 2.1, 0], [18.5, '#ff8f6b', 1.1, 0.5], [20, '#2a2f6e', 0.25, 1], [24, '#0a1433', 0.15, 1],
];
export const clock = (h: number) => `${String(Math.floor(h) % 24).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;

export default function World({ places, from, to, onRide }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [hour, setHour] = useState(9);
  const [focus, setFocus] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const live = useRef({ hour, focus, from, to });
  live.current = { hour, focus, from, to };

  useEffect(() => {
    const el = box.current!;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true }); } catch { setFailed(true); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    el.prepend(renderer.domElement);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const sky = new THREE.Color();
    scene.background = sky;
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
    const sun = new THREE.DirectionalLight(0xffffff, 2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16 });
    const fill = new THREE.HemisphereLight(0xdfefff, 0x35507a, 1);
    scene.add(sun, fill);

    const glow: THREE.MeshStandardMaterial[] = [];
    const mat = (color: string, lit = false) => {
      const m = new THREE.MeshStandardMaterial({ color, flatShading: true, emissive: lit ? '#ffcf5a' : '#000000', emissiveIntensity: 0 });
      if (lit) glow.push(m);
      return m;
    };
    const add = (parent: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(x, y, z);
      mesh.castShadow = mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };
    const cube = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
    const cyl = (a: number, b: number, h: number, n = 8) => new THREE.CylinderGeometry(a, b, h, n);
    const cone = (r: number, h: number, n = 6) => new THREE.ConeGeometry(r, h, n);
    const window_ = mat('#fff0b8', true), stone = mat('#d9a06f'), white = mat('#eef2ff'), dark = mat('#2d3a5c');

    // Island and river
    add(scene, cyl(13, 11, 1.2, 40), mat('#7cc47f'), 0, -0.6, 0);
    const river = new THREE.CatmullRomCurve3([[-11, 3], [-6, 0.5], [-1, 3], [4, 1.5], [11, -1]].map(([x, z]) => new THREE.Vector3(x, 0, z)));
    const water = add(scene, new THREE.TubeGeometry(river, 60, 0.55, 6), mat('#59b7ea'), 0, 0, 0);
    water.scale.y = 0.1;
    water.position.y = 0.02;

    const groups = new Map<string, THREE.Group>();
    places.forEach((p) => {
      const g = new THREE.Group();
      g.position.copy(at(p));
      g.userData.id = p.id;
      scene.add(g);
      groups.set(p.id, g);
      add(g, cyl(1.5, 1.6, 0.15, 20), mat('#e8dcb8'), 0, 0.07);
      if (p.id === 'centre') [[-0.6, 1.6, -0.3], [0.3, 2.5, 0], [0.8, 1.1, 0.6], [-0.2, 0.9, 0.7]].forEach(([x, h, z]) => {
        add(g, cube(0.55, h, 0.55), mat('#ff8a72'), x, h / 2, z);
        for (let y = 0.35; y < h - 0.2; y += 0.4) add(g, cube(0.57, 0.14, 0.3), window_, x, y, z);
      });
      if (p.id === 'airport') {
        add(g, cube(2.6, 0.05, 0.6), dark, 0, 0.18, 0.5);
        add(g, cube(1.2, 0.5, 0.6), white, -0.4, 0.4, -0.4);
        add(g, cube(1.22, 0.16, 0.4), window_, -0.4, 0.45, -0.4);
        add(g, cyl(0.14, 0.18, 1.3), white, 0.7, 0.75, -0.5);
        add(g, cyl(0.3, 0.2, 0.3), window_, 0.7, 1.5, -0.5);
        add(g, cyl(0.12, 0.12, 1.1), white, 0.2, 0.36, 0.5).rotation.z = Math.PI / 2;
        add(g, cube(0.25, 0.05, 1.1), white, 0.2, 0.36, 0.5);
      }
      if (p.id === 'summit') [[0, 1.3, 3, 0], [-1, 0.9, 1.8, 0.4], [0.9, 0.8, 1.5, 0.5]].forEach(([x, r, h, z]) => {
        add(g, cone(r, h), mat('#7b6aa8'), x, h / 2, z);
        add(g, cone(r * 0.36, h * 0.36), white, x, h * 0.83, z);
      });
      if (p.id === 'river') {
        add(g, cube(1.4, 0.12, 0.5), mat('#a8693f'), 0, 0.3, 0.3);
        add(g, cone(0.45, 0.6, 4), mat('#ff6b57'), -0.5, 0.45, -0.5);
        add(g, cube(0.2, 0.2, 0.05), window_, -0.5, 0.3, -0.18);
      }
      if (p.id === 'mosque') {
        add(g, cube(1.5, 0.8, 1.1), stone, 0, 0.55);
        add(g, new THREE.SphereGeometry(0.55, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#b0653c'), 0, 0.95);
        add(g, cube(0.35, 0.5, 0.05), window_, 0, 0.42, 0.57);
        [-1, 1].forEach((s) => { add(g, cyl(0.12, 0.14, 1.9), stone, s, 1.1); add(g, cone(0.2, 0.4, 8), mat('#7a3f25'), s, 2.25); });
      }
      if (p.id === 'observatory') {
        add(g, cyl(0.8, 0.85, 0.8, 16), white, 0, 0.55);
        add(g, new THREE.SphereGeometry(0.8, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#b9c6ee'), 0, 0.95);
        add(g, cyl(0.14, 0.18, 1.1), dark, 0.3, 1.6, 0.2).rotation.set(0.5, 0, -0.6);
        add(g, cube(0.3, 0.3, 0.05), window_, 0, 0.45, 0.85);
      }
    });

    // Trees, placed with a fixed sequence so the island looks the same on every visit
    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const leaf = mat('#2e7d5b');
    for (let i = 0, made = 0; i < 600 && made < 80; i++) {
      const p = new THREE.Vector3(rand() * 24 - 12, 0, rand() * 24 - 12);
      if (p.length() > 12 || places.some((q) => at(q).distanceTo(p) < 2.1) || river.getPoints(40).some((q) => q.distanceTo(p) < 1)) continue;
      add(scene, cone(0.3, 0.8), leaf, p.x, 0.55, p.z);
      add(scene, cyl(0.06, 0.06, 0.2, 5), stone, p.x, 0.1, p.z);
      made++;
    }

    const starPos: number[] = [];
    for (let i = 0; i < 300; i++) {
      const a = rand() * Math.PI * 2, r = 40 + rand() * 30;
      starPos.push(Math.cos(a) * r, rand() * 40 - 8, Math.sin(a) * r);
    }
    const starMat = new THREE.PointsMaterial({ color: '#ffffff', size: 0.25, transparent: true });
    scene.add(new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3)), starMat));

    // Car and the route it follows
    const car = new THREE.Group();
    add(car, cube(0.45, 0.28, 0.8), mat('#ff6b57'), 0, 0.3);
    add(car, cube(0.4, 0.2, 0.4), white, 0, 0.52, -0.05);
    add(car, cube(0.36, 0.1, 0.05), window_, 0, 0.3, 0.41);
    scene.add(car);
    const routeMat = new THREE.MeshBasicMaterial({ color: '#ffd23f' });
    let route = new THREE.CatmullRomCurve3(), routeMesh: THREE.Mesh | null = null, routeKey = '';

    // Drag to spin; a tap (no drag) picks a place
    let angle = 0.3, velocity = 0, downX = 0, lastX = 0, dragging = false;
    const canvas = renderer.domElement;
    const down = (e: PointerEvent) => { dragging = true; downX = lastX = e.clientX; canvas.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (!dragging) return; velocity = (lastX - e.clientX) * 0.008; angle += velocity; lastX = e.clientX; };
    const up = (e: PointerEvent) => {
      dragging = false;
      if (e.type !== 'pointerup' || Math.abs(e.clientX - downX) > 6) return;
      const r = canvas.getBoundingClientRect();
      const ray = new THREE.Raycaster();
      ray.setFromCamera(new THREE.Vector2(((e.clientX - r.x) / r.width) * 2 - 1, -((e.clientY - r.y) / r.height) * 2 + 1), camera);
      let hit: THREE.Object3D | null = ray.intersectObjects([...groups.values()], true)[0]?.object ?? null;
      while (hit && !hit.userData.id) hit = hit.parent;
      setFocus(hit ? hit.userData.id : null);
    };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);

    let wide = 1;
    const size = new ResizeObserver(() => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      wide = Math.max(1, Math.sqrt(1.05 / camera.aspect)); // pull back on narrow phones
    });
    size.observe(el);

    const target = new THREE.Vector3(), wantPos = new THREE.Vector3(), wantTarget = new THREE.Vector3();
    const a = new THREE.Color(), b = new THREE.Color();
    let shownHour = live.current.hour, first = true, last = performance.now(), t = 0;
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const s = live.current, ease = still ? 1 : 1 - Math.exp(-dt * 4);

      shownHour += (s.hour - shownHour) * ease;
      const i = Math.max(1, keys.findIndex((k) => k[0] >= shownHour));
      const [h0, c0, s0, g0] = keys[i - 1], [h1, c1, s1, g1] = keys[i];
      const f = (shownHour - h0) / (h1 - h0);
      sky.copy(a.set(c0)).lerp(b.set(c1), f);
      sun.intensity = s0 + (s1 - s0) * f;
      fill.intensity = 0.35 + sun.intensity * 0.35;
      const night = g0 + (g1 - g0) * f;
      glow.forEach((m) => (m.emissiveIntensity = night));
      starMat.opacity = night;
      const arc = ((shownHour - 6) / 12) * Math.PI;
      sun.position.set(Math.cos(arc) * 20, Math.max(Math.sin(arc) * 20, 6), 8);

      const key = `${s.from}>${s.to}`;
      if (key !== routeKey) {
        routeKey = key;
        t = 0;
        if (routeMesh) { scene.remove(routeMesh); routeMesh.geometry.dispose(); routeMesh = null; }
        car.visible = s.from !== s.to;
        if (car.visible) {
          const p = at(places.find((x) => x.id === s.from)!), q = at(places.find((x) => x.id === s.to)!);
          const mid = p.clone().lerp(q, 0.5).add(new THREE.Vector3((q.z - p.z) * 0.15, 0, (p.x - q.x) * 0.15));
          route = new THREE.CatmullRomCurve3([p.setY(0.2), mid.setY(0.2), q.setY(0.2)]);
          routeMesh = new THREE.Mesh(new THREE.TubeGeometry(route, 60, 0.09, 6), routeMat);
          scene.add(routeMesh);
        }
      }
      if (car.visible) {
        t = still ? 0.5 : (t + dt * 0.18) % 1;
        car.position.copy(route.getPointAt(t));
        car.lookAt(car.position.clone().add(route.getTangentAt(t)));
      }

      if (!dragging) { angle += velocity; velocity *= 0.92; if (!s.focus && !still) angle += dt * 0.06; }
      const spot = s.focus ? groups.get(s.focus)!.position : null;
      const dist = spot ? 8 : 29 * wide, height = spot ? 4.5 : 23 * wide;
      wantTarget.set(spot?.x ?? 0, spot ? 0.9 : -0.5, spot?.z ?? 0);
      wantPos.set(wantTarget.x + Math.sin(angle) * dist, height, wantTarget.z + Math.cos(angle) * dist);
      target.lerp(wantTarget, first ? 1 : ease);
      camera.position.lerp(wantPos, first || dragging ? 1 : ease);
      camera.lookAt(target);
      first = false;
      renderer.render(scene, camera);
    };
    // Only draw while the island is on screen, to save battery
    const seen = new IntersectionObserver(([e]) => { last = performance.now(); renderer.setAnimationLoop(e.isIntersecting ? frame : null); });
    seen.observe(el);

    return () => {
      seen.disconnect();
      size.disconnect();
      renderer.setAnimationLoop(null);
      scene.traverse((o) => { if (o instanceof THREE.Mesh || o instanceof THREE.Points) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } });
      renderer.dispose();
      canvas.remove();
    };
  }, [places]);

  const picked = places.find((p) => p.id === focus);
  if (failed) return <p>Your browser can't show the 3D view. The route planner above still works.</p>;
  return (
    <>
      <div className="world" ref={box} role="img" aria-label="3D island showing every destination">
        {picked && <div className="card"><strong>{picked.name}</strong><button onClick={() => onRide(picked.id)}>Plan a ride here</button><button onClick={() => setFocus(null)}>Back to island</button></div>}
      </div>
      <label className="time">Time of day: {clock(hour)}<input type="range" min="0" max="23.5" step="0.5" value={hour} onChange={(e) => setHour(Number(e.target.value))} /></label>
      <div className="chips">{places.map((p) => <button key={p.id} aria-pressed={p.id === focus} onClick={() => setFocus(p.id === focus ? null : p.id)}>{p.name}</button>)}</div>
    </>
  );
}

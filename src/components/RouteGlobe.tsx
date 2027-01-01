"use client";

/**
 * Aero route globe, based on GitHub's documented globe construction
 * (github.com/globe; "How we built the GitHub globe", GitHub Engineering):
 * five layers — backside-shader halo, lit sphere with no textures,
 * Earth's regions as ~12,000 instanced five-sided circles sampled by
 * latitude/longitude against a land mask, blue spikes at locations,
 * and animated arcs (cubic Bezier tubes, setDrawRange growth,
 * destination pulse ring). Antialiasing off for performance; the halo
 * hides the pixelated edge.
 *
 * This is the Aero touring globe only. The original Kova ClubBackground
 * 3JS is a separate component and is untouched/authentic.
 */
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OSAKA, PEACH_ROUTES, TOKYO } from "@/lib/peach-touring";

const R = 1;
const DEG = Math.PI / 180;

function toVec(lat: number, lon: number, r: number) {
  const phi = (90 - lat) * DEG;
  const theta = (lon + 180) * DEG;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

/**
 * Land mask, GitHub-style visibilityForCoordinate(long, lat): GitHub
 * samples a small world-map PNG's alpha channel; here a compact set of
 * continent ellipses [lat, lon, latRadius, lonRadius] plays the mask
 * role so no texture ships. Coarse by design — dots suggest regions.
 */
const LAND: Array<[number, number, number, number]> = [
  // Asia / East & Southeast Asia (the Aero theatre, denser)
  [48, 90, 22, 55], [35, 105, 14, 28], [22, 78, 11, 10], [16, 101, 9, 9],
  [36, 138, 7, 6], [37, 127, 4, 4], [24, 121, 3, 3], [1, 103, 4, 7],
  [-2, 118, 6, 14], [13, 122, 6, 5], [28, 84, 6, 9], [55, 60, 10, 25],
  // Europe / Africa / Middle East
  [50, 15, 10, 22], [62, 15, 8, 14], [8, 20, 24, 20], [-18, 25, 12, 12],
  [24, 45, 9, 12], [39, 35, 6, 10],
  // Americas
  [48, -100, 17, 32], [62, -110, 9, 25], [22, -102, 8, 10],
  [-12, -62, 17, 13], [-30, -64, 10, 7],
  // Oceania / Pacific
  [-25, 134, 10, 16], [-42, 172, 5, 5], [-18, 178, 3, 4], [13, 145, 3, 3],
];

function visibilityForCoordinate(lon: number, lat: number) {
  for (const [clat, clon, rlat, rlon] of LAND) {
    let dlon = Math.abs(lon - clon);
    if (dlon > 180) dlon = 360 - dlon;
    const d = ((lat - clat) / rlat) ** 2 + (dlon / rlon) ** 2;
    if (d <= 1) return true;
  }
  return false;
}

type ArcAnim = {
  mesh: THREE.Mesh;
  total: number;
  offset: number;
  ring: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
};

export function RouteGlobe() {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // GitHub: antialias off for performance, halo hides the edge.
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.35, 3.4);
    const globe = new THREE.Group();
    scene.add(globe);

    // Layer 1: halo — custom shader on the backside of a larger sphere.
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(R * 1.22, 48, 48),
      new THREE.ShaderMaterial({
        vertexShader:
          "varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
        fragmentShader:
          "varying vec3 vN; void main(){ float i = pow(0.72 - dot(vN, vec3(0.0,0.0,1.0)), 2.4); gl_FragColor = vec4(0.35,0.55,0.85,1.0) * i; }",
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    );
    scene.add(halo);

    // Layer 2: globe sphere, no textures, four lights (GitHub recipe).
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(R, 48, 48),
      new THREE.MeshStandardMaterial({ color: 0x0b1626, roughness: 0.9, metalness: 0.1 }),
    );
    globe.add(sphere);
    const lightDefs: Array<[number, number, number, number, number]> = [
      [0xffffff, 1.6, 3, 2, 4], [0x8ecae6, 0.7, -4, 1, 2],
      [0xffe9c4, 0.5, 1, -3, 3], [0xf9a8d4, 0.35, -2, -2, -3],
    ];
    for (const [colour, intensity, x, y, z] of lightDefs) {
      const light = new THREE.DirectionalLight(colour, intensity);
      light.position.set(x, y, z);
      scene.add(light);
    }
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));

    // Layer 3: Earth's regions — instanced five-sided circles sampled
    // by latitude bands; dots per band from circumference x density.
    const positions: THREE.Vector3[] = [];
    const rows = el.clientWidth < 480 ? 90 : 130;
    const dotDensity = 0.62;
    for (let lat = -82; lat <= 82; lat += 164 / rows) {
      const radius = Math.cos(Math.abs(lat) * DEG) * R;
      const circumference = radius * Math.PI * 2;
      const dotsForLat = Math.max(1, Math.round(circumference * dotDensity * 90));
      for (let x = 0; x < dotsForLat; x++) {
        const lon = -180 + (x * 360) / dotsForLat;
        if (visibilityForCoordinate(lon, lat)) positions.push(toVec(lat, lon, R * 1.004));
      }
    }
    const dots = new THREE.InstancedMesh(
      new THREE.CircleGeometry(0.0075, 5),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.92 }),
      positions.length,
    );
    const dummy = new THREE.Object3D();
    const colour = new THREE.Color();
    positions.forEach((pos, i) => {
      dummy.position.copy(pos);
      dummy.lookAt(pos.clone().multiplyScalar(2));
      dummy.updateMatrix();
      dots.setMatrixAt(i, dummy.matrix);
      // Asia-Pacific theatre a touch brighter, like a lit region.
      const lon = Math.atan2(pos.z, -pos.x) / DEG;
      colour.set(lon > 60 && lon < 180 ? 0x6fb3d9 : 0x3d6e96);
      dots.setColorAt(i, colour);
    });
    globe.add(dots);

    // Layers 4+5: blue spikes at locations, animated arcs between them.
    const arcs: ArcAnim[] = [];
    const spike = (lat: number, lon: number, spikeColour: number, h = 0.09) => {
      const base = toVec(lat, lon, R * 1.005);
      const geo = new THREE.CylinderGeometry(0.0015, 0.006, h, 5);
      geo.translate(0, h / 2, 0);
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: spikeColour, transparent: true, opacity: 0.9 }));
      mesh.position.copy(base);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), base.clone().normalize());
      globe.add(mesh);
      const tip = new THREE.Mesh(
        new THREE.SphereGeometry(0.014, 12, 12),
        new THREE.MeshBasicMaterial({ color: spikeColour }),
      );
      tip.position.copy(toVec(lat, lon, R * 1.005 + h));
      globe.add(tip);
      return base;
    };

    const arc = (a: THREE.Vector3, b: THREE.Vector3, arcColour: number, opacity: number, offset: number) => {
      // Cubic Bezier, pulled further out for longer hops (orbit tiers).
      const dist = a.distanceTo(b);
      const lift = 1.12 + Math.min(dist, 1.6) * 0.22;
      const c1 = a.clone().lerp(b, 0.25).normalize().multiplyScalar(lift);
      const c2 = a.clone().lerp(b, 0.75).normalize().multiplyScalar(lift);
      const curve = new THREE.CubicBezierCurve3(a, c1, c2, b);
      const geo = new THREE.TubeGeometry(curve, 72, 0.0032, 5, false);
      const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({ color: arcColour, transparent: true, opacity }),
      );
      globe.add(mesh);
      // Destination pulse: solid dot + expanding fading ring.
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.016, 0.02, 32),
        new THREE.MeshBasicMaterial({ color: arcColour, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }),
      );
      ring.position.copy(b.clone().multiplyScalar(1.01));
      ring.lookAt(b.clone().multiplyScalar(2));
      globe.add(ring);
      const total = geo.index ? geo.index.count : 0;
      if (!reduced) geo.setDrawRange(0, 0);
      arcs.push({ mesh, total, offset, ring });
    };

    const tokyo = spike(TOKYO.lat, TOKYO.lon, 0xe9c46a, 0.13);
    const osaka = spike(OSAKA.lat, OSAKA.lon, 0x5aa9e6, 0.1);
    PEACH_ROUTES.forEach((route, i) => {
      const destColour = route.status === "watchlist" ? 0x8a93a6 : 0x5aa9e6;
      const dest = spike(route.lat, route.lon, destColour);
      const offset = i * 0.14;
      if (route.status === "direct-tokyo") arc(tokyo, dest, 0xf3d98b, 0.95, offset);
      else if (route.status === "via-osaka") {
        arc(tokyo, osaka, 0x5aa9e6, 0.7, offset);
        arc(osaka, dest, 0xff9ec4, 0.95, offset + 0.25); // GitHub-pink arc
      } else arc(tokyo, dest, 0x5b6577, 0.35, offset);
    });

    // Face East / Southeast Asia on load (Aero theatre); drag to rotate.
    globe.rotation.y = -2.35;
    globe.rotation.x = 0.32;

    let dragging = false, px = 0, py = 0, vx = 0.0012;
    const down = (e: PointerEvent) => { dragging = true; px = e.clientX; py = e.clientY; };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      vx = (e.clientX - px) * 0.0003;
      globe.rotation.y += (e.clientX - px) * 0.005;
      globe.rotation.x = THREE.MathUtils.clamp(globe.rotation.x + (e.clientY - py) * 0.003, -0.9, 0.9);
      px = e.clientX; py = e.clientY;
    };
    const up = () => { dragging = false; };
    renderer.domElement.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);

    const resize = () => {
      const w = el.clientWidth || 320, h = el.clientHeight || 320;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let raf = 0;
    const start = performance.now();
    const tick = () => {
      if (!dragging && !reduced) globe.rotation.y += vx;
      if (!reduced) {
        const t = ((performance.now() - start) / 5200) % 1.6; // grow, hold, reset
        for (const a of arcs) {
          const p = THREE.MathUtils.clamp((t - a.offset) / 0.55, 0, 1);
          const eased = 1 - (1 - p) ** 3;
          a.mesh.geometry.setDrawRange(0, Math.floor(a.total * eased));
          // Pulse ring eases 6% closer per frame once the arc lands.
          const target = p >= 1 ? 2.6 : 1;
          const s = a.ring.scale.x + (target - a.ring.scale.x) * 0.06;
          a.ring.scale.setScalar(s);
          a.ring.material.opacity = p >= 1 ? Math.max(0, 0.85 - (s - 1) * 0.55) : 0;
          if (t < a.offset) { a.ring.scale.setScalar(1); a.ring.material.opacity = 0; }
        }
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mat = obj.material as THREE.Material | THREE.Material[];
          (Array.isArray(mat) ? mat : [mat]).forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="route-globe" ref={mount} role="img"
      aria-label="GitHub-style dotted 3D globe of Peach air routes: honey arcs Tokyo to Seoul and Taipei, pink arcs via Osaka to Bangkok and Hong Kong, faint watchlist arcs where Peach does not fly yet. Drag to rotate." />
  );
}

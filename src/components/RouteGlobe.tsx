"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OSAKA, PEACH_ROUTES, TOKYO } from "@/lib/peach-touring";

function toVec(lat: number, lon: number, r: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

function arc(a: THREE.Vector3, b: THREE.Vector3, colour: number, dashed: boolean) {
  const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(1.18 + a.distanceTo(b) * 0.18);
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(64));
  const mat = dashed
    ? new THREE.LineDashedMaterial({ color: colour, transparent: true, opacity: 0.75, dashSize: 0.045, gapSize: 0.035 })
    : new THREE.LineBasicMaterial({ color: colour, transparent: true, opacity: 0.95 });
  const line = new THREE.Line(geo, mat);
  line.computeLineDistances();
  return line;
}

export function RouteGlobe() {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.35, 3.4);
    const globe = new THREE.Group();
    scene.add(globe);

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 48),
      new THREE.MeshStandardMaterial({ color: 0x0b1626, roughness: 0.85, metalness: 0.15 }),
    );
    globe.add(sphere);
    const wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.SphereGeometry(1.002, 36, 24)),
      new THREE.LineBasicMaterial({ color: 0x2e5f86, transparent: true, opacity: 0.35 }),
    );
    globe.add(wire);
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const sun = new THREE.DirectionalLight(0xffe9c4, 2.2);
    sun.position.set(3, 2, 4);
    scene.add(sun);

    const dot = (lat: number, lon: number, colour: number, size = 0.022) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(size, 16, 16), new THREE.MeshBasicMaterial({ color: colour }));
      m.position.copy(toVec(lat, lon, 1.015));
      globe.add(m);
      return m.position.clone();
    };

    const tokyo = dot(TOKYO.lat, TOKYO.lon, 0xe9c46a, 0.032);
    const osaka = dot(OSAKA.lat, OSAKA.lon, 0x8ecae6, 0.026);
    for (const route of PEACH_ROUTES) {
      const dest = dot(route.lat, route.lon, route.status === "watchlist" ? 0x8a93a6 : route.status === "via-osaka" ? 0xff9ec4 : 0x7ee2a8);
      if (route.status === "direct-tokyo") globe.add(arc(tokyo, dest, 0x7ee2a8, false));
      else if (route.status === "via-osaka") { globe.add(arc(tokyo, osaka, 0x8ecae6, true)); globe.add(arc(osaka, dest, 0xff9ec4, true)); }
      else globe.add(arc(tokyo, dest, 0x5b6577, true));
    }

    // Face East / Southeast Asia on load.
    globe.rotation.y = -2.35;
    globe.rotation.x = 0.32;

    let dragging = false, px = 0, py = 0, vx = 0.0016;
    const down = (e: PointerEvent) => { dragging = true; px = e.clientX; py = e.clientY; };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      vx = (e.clientX - px) * 0.00035;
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
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => {
      if (!dragging && !reduced) globe.rotation.y += vx;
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
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="route-globe" ref={mount} role="img"
      aria-label="3D globe of Peach air routes: solid arcs Tokyo to Seoul and Taipei, dashed arcs via Osaka to Bangkok and Hong Kong, faint watchlist arcs to Phnom Penh, Kuala Lumpur, Jakarta, Ulaanbaatar and Paro where Peach does not fly yet. Drag to rotate." />
  );
}

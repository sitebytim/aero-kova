"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Emblem } from "./Emblem";

type RingGemHeroProps = {
  variant?: "shop" | "aero" | "kova";
  compact?: boolean;
};

/**
 * The original Aero & Kova hero: a gold ring, a thin tilted orbit with gold
 * beads and smaller sky-blue octahedron gems, and a translucent centre gem
 * with a sphere inside. The SVG emblem remains underneath as the no-WebGL
 * fallback, and reduced-motion visitors receive one still frame.
 */
export function RingGemHero({ variant = "shop", compact = false }: RingGemHeroProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFailed(true);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.15, 7.4);

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.className = "ring-gem-canvas";
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const gold = track(
      new THREE.MeshPhysicalMaterial({
        color: variant === "aero" ? 0x8ecae6 : 0xe9c46a,
        metalness: 0.92,
        roughness: 0.2,
        clearcoat: 0.55,
        clearcoatRoughness: 0.22,
      }),
    );
    const goldBright = track(
      new THREE.MeshPhysicalMaterial({
        color: variant === "aero" ? 0xd8f3ff : 0xf6dc9a,
        metalness: 0.95,
        roughness: 0.14,
        clearcoat: 0.7,
      }),
    );
    const glass = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x8ecae6,
        metalness: 0.05,
        roughness: 0.06,
        transparent: true,
        opacity: 0.68,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        emissive: 0x123d55,
        emissiveIntensity: 0.55,
        side: THREE.DoubleSide,
      }),
    );
    const glassSmall = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xbde8ff,
        metalness: 0.04,
        roughness: 0.08,
        transparent: true,
        opacity: 0.82,
        clearcoat: 1,
        emissive: 0x174d69,
        emissiveIntensity: 0.5,
        side: THREE.DoubleSide,
      }),
    );
    const pearl = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xeaf9ff,
        metalness: 0.1,
        roughness: 0.16,
        clearcoat: 1,
        emissive: 0x315d73,
        emissiveIntensity: 0.35,
      }),
    );

    scene.add(new THREE.AmbientLight(0xfff2d6, 1.15));
    const key = new THREE.DirectionalLight(0xffffff, 3.2);
    key.position.set(3.5, 4.5, 5);
    scene.add(key);
    const blueGlow = new THREE.PointLight(0x8ecae6, 18, 9);
    blueGlow.position.set(0, 1.25, 2.2);
    scene.add(blueGlow);
    const goldGlow = new THREE.PointLight(variant === "aero" ? 0x8ecae6 : 0xe9c46a, 10, 8);
    goldGlow.position.set(-2.8, -1.4, 2.4);
    scene.add(goldGlow);

    const emblem = new THREE.Group();
    emblem.rotation.set(-0.08, -0.18, -0.03);
    scene.add(emblem);

    const ring = new THREE.Mesh(track(new THREE.TorusGeometry(1.52, 0.155, 32, 160)), gold);
    ring.position.y = -0.28;
    emblem.add(ring);

    const ringHighlight = new THREE.Mesh(
      track(new THREE.TorusGeometry(1.52, 0.045, 16, 160)),
      goldBright,
    );
    ringHighlight.position.set(0, -0.28, 0.125);
    emblem.add(ringHighlight);

    const centreGem = new THREE.Mesh(track(new THREE.OctahedronGeometry(0.66, 0)), glass);
    centreGem.scale.set(0.82, 1.32, 0.82);
    centreGem.position.set(0, 1.18, 0.08);
    emblem.add(centreGem);

    const centreSphere = new THREE.Mesh(track(new THREE.SphereGeometry(0.23, 40, 28)), pearl);
    centreSphere.position.copy(centreGem.position);
    emblem.add(centreSphere);

    const pillarMaterial = track(
      new THREE.MeshPhysicalMaterial({
        color: variant === "aero" ? 0x8ecae6 : 0xe9c46a,
        metalness: 0.25,
        roughness: 0.35,
        transparent: true,
        opacity: 0.1,
        emissive: variant === "aero" ? 0x123d55 : 0x3a2a08,
        emissiveIntensity: 0.35,
      }),
    );
    const pillar = new THREE.Mesh(track(new THREE.CylinderGeometry(0.72, 1.05, 3.4, 48, 1, true)), pillarMaterial);
    pillar.position.set(0, -0.55, -0.85);
    emblem.add(pillar);

    const floor = new THREE.Mesh(track(new THREE.CircleGeometry(2.25, 72)), pillarMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -2.05, -0.35);
    emblem.add(floor);

    const floorRing = new THREE.Mesh(track(new THREE.TorusGeometry(2.05, 0.018, 8, 160)), goldBright);
    floorRing.rotation.x = Math.PI / 2;
    floorRing.position.copy(floor.position);
    emblem.add(floorRing);

    const dustGeometry = track(new THREE.BufferGeometry());
    const dustPositions = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i += 1) {
      const radius = 1.7 + ((i * 37) % 100) / 55;
      const angle = i * 2.399963;
      dustPositions[i * 3] = Math.cos(angle) * radius;
      dustPositions[i * 3 + 1] = -1.8 + ((i * 53) % 100) / 24;
      dustPositions[i * 3 + 2] = -1.1 + ((i * 29) % 100) / 70;
    }
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dust = new THREE.Points(
      dustGeometry,
      track(new THREE.PointsMaterial({ color: 0xe9c46a, size: 0.025, transparent: true, opacity: 0.55 })),
    );
    emblem.add(dust);

    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.z = -0.32;
    orbitGroup.position.y = 0.08;
    emblem.add(orbitGroup);

    const orbit = new THREE.Mesh(track(new THREE.TorusGeometry(2.42, 0.018, 10, 220)), goldBright);
    orbit.scale.y = 0.38;
    orbitGroup.add(orbit);

    const beadGeometry = track(new THREE.SphereGeometry(0.055, 20, 14));
    const smallGemGeometry = track(new THREE.OctahedronGeometry(0.16, 0));
    const orbiters: Array<{
      object: THREE.Object3D;
      angle: number;
      speed: number;
      gem: boolean;
    }> = [];

    const beadAngles = [0.25, 1.05, 1.9, 2.75, 3.65, 4.45, 5.35];
    beadAngles.forEach((angle, index) => {
      const bead = new THREE.Mesh(beadGeometry, index % 2 ? gold : goldBright);
      orbitGroup.add(bead);
      orbiters.push({ object: bead, angle, speed: 0.16, gem: false });
    });

    [0.72, 2.35, 3.95, 5.72].forEach((angle, index) => {
      const gem = new THREE.Mesh(smallGemGeometry, glassSmall);
      gem.scale.set(0.78, 1.28, 0.78);
      orbitGroup.add(gem);
      orbiters.push({ object: gem, angle, speed: 0.16, gem: true });
      if (index === 0) gem.scale.multiplyScalar(1.18);
    });

    const placeOrbiters = (elapsed: number) => {
      orbiters.forEach(({ object, angle, speed, gem }) => {
        const current = angle + elapsed * speed;
        object.position.set(Math.cos(current) * 2.42, Math.sin(current) * 2.42 * 0.38, 0.05);
        if (gem) {
          object.rotation.y = elapsed * 0.9 + angle;
          object.rotation.z = Math.sin(elapsed * 0.7 + angle) * 0.18;
        }
      });
    };

    let frame = 0;
    let visible = true;
    let disposed = false;
    const clock = new THREE.Clock();

    const render = () => {
      const elapsed = reducedMotion ? 0.85 : clock.getElapsedTime();
      emblem.rotation.y = -0.18 + Math.sin(elapsed * 0.42) * 0.22;
      emblem.rotation.x = -0.08 + Math.sin(elapsed * 0.31) * 0.055;
      emblem.position.y = Math.sin(elapsed * 0.72) * 0.055;
      centreGem.rotation.y = elapsed * 0.55;
      centreSphere.rotation.y = -elapsed * 0.35;
      dust.rotation.y = elapsed * 0.035;
      floorRing.rotation.z = elapsed * 0.08;
      placeOrbiters(elapsed);
      renderer.render(scene, camera);
    };

    const animate = () => {
      if (disposed || reducedMotion) return;
      if (visible && !document.hidden) render();
      frame = window.requestAnimationFrame(animate);
    };

    const resize = () => {
      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 520 ? 8.4 : 7.4;
      camera.updateProjectionMatrix();
      render();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(mount);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      setFailed(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    if (!reducedMotion) animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [variant]);

  return (
    <div
      className={`ring-gem-hero ring-gem-hero--${variant}${compact ? " ring-gem-hero--compact" : ""}`}
      role="img"
      aria-label="Animated Aero and Kova gold ring and sky-blue gem emblem"
    >
      <div className="ring-gem-fallback" aria-hidden="true">
        <Emblem size={compact ? 150 : 220} />
      </div>
      {!failed && <div ref={mountRef} className="ring-gem-mount" aria-hidden="true" />}
    </div>
  );
}

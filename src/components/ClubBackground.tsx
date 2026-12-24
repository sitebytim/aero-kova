"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export type ClubBackgroundVariant = "kova" | "aero" | "shop";

type ClubBackgroundProps = {
  variant?: ClubBackgroundVariant;
  className?: string;
};

/**
 * Standalone port of the original Aero & Kova ClubBackground scene.
 *
 * The construction below intentionally mirrors the developed Muse scene:
 * same camera, fog, RoomEnvironment lighting, particle clouds, floor,
 * silhouettes, emblem geometry/materials, variant orbit treatment, lights,
 * responsive emblem placement and animation equations. Only the surrounding
 * Next.js client-component glue differs.
 */
export function ClubBackground({ variant = "kova", className = "" }: ClubBackgroundProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const orbit = variant === "aero" || variant === "shop";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      mount.classList.add("club-background--fallback");
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020304, 0.032);

    const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 100);
    camera.position.set(0, 1.6, 9);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = "club-background-canvas";
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnvironment = new RoomEnvironment();
    const environmentRenderTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);
    scene.environment = environmentRenderTarget.texture;

    const disposables = new Set<{ dispose: () => void }>();
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.add(item);
      return item;
    };

    const makeParticleSprite = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const context = canvas.getContext("2d");
      if (context) {
        const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, "rgba(255,255,255,1)");
        gradient.addColorStop(0.35, "rgba(255,255,255,0.55)");
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        context.fillStyle = gradient;
        context.fillRect(0, 0, 64, 64);
      }
      return track(new THREE.CanvasTexture(canvas));
    };

    const particlePositions = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i += 1) {
      particlePositions[i * 3] = (Math.random() * 2 - 1) * 13;
      particlePositions[i * 3 + 1] = -1.5 + Math.random() * 9;
      particlePositions[i * 3 + 2] = (Math.random() * 2 - 1) * 8;
    }

    const particleGeometry = track(new THREE.BufferGeometry());
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleSprite = makeParticleSprite();

    const particles = new THREE.Points(
      particleGeometry,
      track(
        new THREE.PointsMaterial({
          size: 0.14,
          map: particleSprite,
          color: 0xe9c46a,
          transparent: true,
          opacity: variant === "aero" ? 0.62 : 0.75,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      ),
    );
    scene.add(particles);

    const particles2 = particles.clone();
    particles2.material = track(
      new THREE.PointsMaterial({
        size: 0.09,
        map: particleSprite,
        color: orbit ? 0x7dd3fc : 0x8ecae6,
        transparent: true,
        opacity: variant === "aero" ? 0.6 : variant === "shop" ? 0.5 : 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    particles2.rotation.y = 1.2;
    scene.add(particles2);

    const floor = new THREE.Mesh(
      track(new THREE.CircleGeometry(16, 64)),
      track(
        new THREE.MeshStandardMaterial({
          color: 0x05070a,
          roughness: 0.55,
          metalness: 0.35,
        }),
      ),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.55;
    scene.add(floor);

    const silhouetteMaterial = track(
      new THREE.MeshStandardMaterial({
        color: 0x0a0e14,
        roughness: 0.9,
        metalness: 0.05,
      }),
    );
    for (let i = 0; i < 9; i += 1) {
      const height = 2.2 + Math.random() * 3.4;
      const silhouette = new THREE.Mesh(
        track(new THREE.BoxGeometry(1.1, height, 1.1)),
        silhouetteMaterial,
      );
      silhouette.position.set(-11 + i * 2.7, height / 2 - 1.55, -6.5 - Math.random() * 2);
      scene.add(silhouette);
    }

    const goldMaterial = track(
      new THREE.MeshStandardMaterial({
        color: 0xe9c46a,
        roughness: 0.22,
        metalness: 1,
      }),
    );
    const silverMaterial = track(
      new THREE.MeshStandardMaterial({
        color: 0xdfe8f5,
        roughness: 0.18,
        metalness: 1,
      }),
    );
    const glassBlueMaterial = track(
      new THREE.MeshPhysicalMaterial({
        color: orbit ? 0x7dd3fc : 0x8ecae6,
        roughness: 0.08,
        metalness: 0.1,
        transmission: 0.55,
        transparent: true,
        opacity: 0.9,
      }),
    );

    const emblem = new THREE.Group();
    emblem.position.set(3.4, 1.1, -1.2);
    scene.add(emblem);

    const ring = new THREE.Mesh(track(new THREE.TorusGeometry(1.55, 0.09, 24, 96)), goldMaterial);
    emblem.add(ring);

    const gem = new THREE.Mesh(track(new THREE.OctahedronGeometry(0.72, 0)), glassBlueMaterial);
    emblem.add(gem);

    const inner = new THREE.Mesh(track(new THREE.IcosahedronGeometry(0.34, 1)), silverMaterial);
    emblem.add(inner);

    let orbitRing: THREE.Mesh | null = null;
    if (orbit) {
      orbitRing = new THREE.Mesh(
        track(new THREE.TorusGeometry(2.0, 0.028, 16, 128)),
        track(
          new THREE.MeshStandardMaterial({
            color: variant === "shop" ? 0xe9c46a : 0x7dd3fc,
            roughness: 0.3,
            metalness: 0.9,
            transparent: true,
            opacity: 0.75,
          }),
        ),
      );
      orbitRing.rotation.x = Math.PI / 2.6;
      orbitRing.rotation.y = 0.35;
      emblem.add(orbitRing);
    }

    const orbiters: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i += 1) {
      const useGem = orbit && i % 2 === 1;
      const orbiter = useGem
        ? new THREE.Mesh(track(new THREE.OctahedronGeometry(0.17, 0)), glassBlueMaterial)
        : new THREE.Mesh(
            track(new THREE.SphereGeometry(i % 2 === 0 ? 0.13 : 0.18, 24, 16)),
            i % 2 === 0 ? goldMaterial : silverMaterial,
          );
      orbiters.push(orbiter);
      emblem.add(orbiter);
    }

    scene.add(new THREE.AmbientLight(0x334155, 1.2));

    const directional = new THREE.DirectionalLight(0xfff2cf, 2.2);
    directional.position.set(4, 7, 5);
    scene.add(directional);

    const fill = new THREE.PointLight(orbit ? 0x7dd3fc : 0x8ecae6, 18, 22);
    fill.position.set(-5, 2.5, 3);
    scene.add(fill);

    const rim = new THREE.PointLight(0xe9c46a, 22, 20);
    rim.position.set(3.4, 2.2, -1.2);
    scene.add(rim);

    let baseY = 1.1;
    let pointerX = 0;
    let pointerY = 0;
    let visible = true;
    let disposed = false;
    let frame = 0;
    const clock = new THREE.Clock();

    const render = () => {
      const t = reducedMotion ? 1.6 : clock.getElapsedTime();

      emblem.rotation.y = t * 0.22;
      ring.rotation.x = Math.sin(t * 0.4) * 0.35;
      ring.rotation.y = t * 0.3;
      if (orbitRing) orbitRing.rotation.z = t * 0.16;
      gem.rotation.y = -t * 0.5;
      gem.rotation.x = t * 0.25;
      inner.rotation.y = t * 0.7;
      emblem.position.y = baseY + Math.sin(t * 0.7) * 0.18;

      orbiters.forEach((orbiter, i) => {
        const a = t * (0.5 + i * 0.07) + (i * Math.PI * 2) / 5;
        orbiter.position.set(Math.cos(a) * 2.05, Math.sin(a * 1.3) * 0.55, Math.sin(a) * 2.05);
        orbiter.rotation.y = t * (0.8 + i * 0.15);
      });

      particles.rotation.y = t * 0.018;
      particles2.rotation.y = 1.2 - t * 0.012;

      camera.position.x += (pointerX * 1.1 - camera.position.x) * 0.03;
      camera.position.y += (1.6 - pointerY * 0.7 - camera.position.y) * 0.03;
      camera.lookAt(0.6, 0.6, 0);
      renderer.render(scene, camera);
    };

    const animate = () => {
      if (disposed || reducedMotion) return;
      if (visible && !document.hidden) render();
      frame = window.requestAnimationFrame(animate);
    };

    const resize = () => {
      const width = mount.clientWidth || window.innerWidth;
      const height = mount.clientHeight || 420;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      if (width < 640) {
        emblem.position.x = 3.9;
        baseY = 2.9;
        emblem.scale.setScalar(0.68);
      } else {
        emblem.position.x = 3.4;
        baseY = 1.1;
        emblem.scale.setScalar(1);
      }
      render();
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      pointerY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      mount.classList.add("club-background--fallback");
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(mount);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    resize();
    if (!reducedMotion) animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);

      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) disposables.add(mesh.geometry);
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(material)) material.forEach((item) => disposables.add(item));
        else if (material) disposables.add(material);
      });
      disposables.forEach((item) => item.dispose());
      environmentRenderTarget.dispose();
      roomEnvironment.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      mount.classList.remove("club-background--fallback");
    };
  }, [variant]);

  return (
    <div
      ref={mountRef}
      className={`club-background club-background--${variant} ${className}`.trim()}
      aria-hidden="true"
    />
  );
}

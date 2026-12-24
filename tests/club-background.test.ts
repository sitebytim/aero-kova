import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const root = process.cwd();
const scene = readFileSync(path.join(root, "src/components/ClubBackground.tsx"), "utf8");
const packageJson = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8")) as {
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
};

test("ClubBackground keeps the original Three.js version and variant semantics", () => {
  assert.equal(packageJson.dependencies.three, "^0.187.0");
  assert.equal(packageJson.devDependencies["@types/three"], "^0.187.0");
  assert.match(scene, /variant = "kova"/);
  assert.match(scene, /const orbit = variant === "aero" \|\| variant === "shop"/);
  assert.match(scene, /three\/addons\/environments\/RoomEnvironment\.js/);
});

test("ClubBackground construction constants match the developed scene", () => {
  const required = [
    "new THREE.FogExp2(0x020304, 0.032)",
    "new THREE.PerspectiveCamera(58, 1, 0.1, 100)",
    "camera.position.set(0, 1.6, 9)",
    'powerPreference: "low-power"',
    "THREE.ACESFilmicToneMapping",
    "renderer.toneMappingExposure = 1.05",
    "THREE.SRGBColorSpace",
    "pmremGenerator.fromScene(roomEnvironment, 0.04)",
    "new Float32Array(900 * 3)",
    "size: 0.14",
    "size: 0.09",
    "new THREE.CircleGeometry(16, 64)",
    "emblem.position.set(3.4, 1.1, -1.2)",
    "new THREE.TorusGeometry(1.55, 0.09, 24, 96)",
    "new THREE.OctahedronGeometry(0.72, 0)",
    "transmission: 0.55",
    "new THREE.IcosahedronGeometry(0.34, 1)",
    "new THREE.TorusGeometry(2.0, 0.028, 16, 128)",
    "orbitRing.rotation.x = Math.PI / 2.6",
    "new THREE.AmbientLight(0x334155, 1.2)",
    "new THREE.DirectionalLight(0xfff2cf, 2.2)",
    "reducedMotion ? 1.6",
    "emblem.rotation.y = t * 0.22",
    "camera.lookAt(0.6, 0.6, 0)",
    "emblem.position.x = 3.9",
    "baseY = 2.9",
    "emblem.scale.setScalar(0.68)",
  ];

  for (const constant of required) {
    assert.equal(scene.includes(constant), true, constant);
  }
});

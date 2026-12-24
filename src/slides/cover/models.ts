import {
  CanvasTexture, CatmullRomCurve3, ExtrudeGeometry, LatheGeometry, MathUtils, Shape,
  SRGBColorSpace, TubeGeometry, Vector2, Vector3, RepeatWrapping, type BufferGeometry,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** Small seeded generator, so the pasta looks the same on every visit. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const lathe = (points: [number, number][], segments = 96) =>
  new LatheGeometry(points.map(([x, y]) => new Vector2(x, y)), segments);

export function createPlate() {
  return lathe([[0, 0.06], [1.02, 0.06], [1.16, 0.12], [1.3, 0.2], [1.84, 0.29], [1.9, 0.3], [1.91, 0.27], [1.86, 0.24], [1.3, 0.1], [1.1, 0], [0, 0]]);
}

export function createCloche() {
  const dome: [number, number][] = [[1.66, 0], [1.72, 0.03], [1.7, 0.08], [1.56, 0.1]];
  for (let i = 0; i <= 22; i++) {
    const a = (i / 22) * (Math.PI / 2);
    dome.push([Math.max(0.001, Math.cos(a) * 1.54), 0.12 + Math.sin(a) * 1.3]);
  }
  return lathe(dome);
}

export function createNoodles(): BufferGeometry {
  const random = seeded(41);
  const tubes: BufferGeometry[] = [];
  for (let n = 0; n < 34; n++) {
    const layer = n / 34;
    const radius = MathUtils.lerp(1.02, 0.4, layer) * (0.8 + random() * 0.3);
    const height = 0.14 + layer * 0.5;
    const cx = (random() - 0.5) * 0.34;
    const cz = (random() - 0.5) * 0.34;
    const phase = random() * Math.PI * 2;
    const turns = 5 + Math.floor(random() * 3);
    const points = Array.from({ length: turns * 3 }, (_, i) => {
      const a = phase + (i / (turns * 3)) * Math.PI * 2;
      const r = radius * (0.76 + 0.24 * Math.sin(a * turns + phase));
      return new Vector3(cx + Math.cos(a) * r, height + Math.sin(a * 3 + phase) * 0.09 - r * 0.07, cz + Math.sin(a) * r);
    });
    tubes.push(new TubeGeometry(new CatmullRomCurve3(points, true), 110, 0.047, 7, true));
  }
  return mergeGeometries(tubes);
}

export function createLeaf(): BufferGeometry {
  const shape = new Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.18, 0.1, 0.22, 0.4, 0, 0.6);
  shape.bezierCurveTo(-0.22, 0.4, -0.18, 0.1, 0, 0);
  const geometry = new ExtrudeGeometry(shape, { depth: 0.012, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.01, bevelSegments: 2, curveSegments: 18 });
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const y = position.getY(i);
    position.setZ(i, position.getZ(i) + Math.abs(x) * 0.55 - (y - 0.3) ** 2 * 0.9);
  }
  geometry.computeVertexNormals();
  return geometry;
}

const extrudeFlat = (shape: Shape) =>
  new ExtrudeGeometry(shape, { depth: 0.035, bevelEnabled: true, bevelSize: 0.022, bevelThickness: 0.022, bevelSegments: 3, curveSegments: 14 });

export function createFork() {
  const s = new Shape();
  s.moveTo(-0.055, -1.5);
  s.quadraticCurveTo(0, -1.6, 0.055, -1.5);
  s.lineTo(0.04, 0.25);
  s.quadraticCurveTo(0.2, 0.4, 0.2, 0.7);
  s.lineTo(0.18, 1.35);
  s.lineTo(0.13, 1.35);
  s.lineTo(0.11, 0.78);
  s.lineTo(0.06, 0.78);
  s.lineTo(0.03, 1.35);
  s.lineTo(-0.03, 1.35);
  s.lineTo(-0.06, 0.78);
  s.lineTo(-0.11, 0.78);
  s.lineTo(-0.13, 1.35);
  s.lineTo(-0.18, 1.35);
  s.lineTo(-0.2, 0.7);
  s.quadraticCurveTo(-0.2, 0.4, -0.04, 0.25);
  return extrudeFlat(s);
}

export function createKnife() {
  const s = new Shape();
  s.moveTo(-0.06, -1.5);
  s.quadraticCurveTo(0, -1.6, 0.06, -1.5);
  s.lineTo(0.05, 0);
  s.lineTo(0.14, 0.06);
  s.quadraticCurveTo(0.2, 0.9, -0.05, 1.42);
  s.lineTo(-0.05, 0);
  return extrudeFlat(s);
}

/** Woven gingham, drawn once on a small canvas and repeated. */
export function createGingham() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#5a4bff';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = 'rgb(31 16 160 / 0.42)';
  ctx.fillRect(0, 0, 128, 256);
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = 'rgb(255 255 255 / 0.05)';
  for (let i = 0; i < 512; i += 6) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i - 256, 256);
    ctx.stroke();
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(32, 32);
  texture.anisotropy = 8;
  return texture;
}

export function createSnowflake() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.translate(32, 32);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let arm = 0; arm < 6; arm++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 26);
    ctx.moveTo(-7, 20);
    ctx.lineTo(0, 13);
    ctx.lineTo(7, 20);
    ctx.stroke();
  }
  return new CanvasTexture(canvas);
}

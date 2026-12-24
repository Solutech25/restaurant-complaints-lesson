import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { BufferAttribute, MathUtils, PMREMGenerator, type Group, type PerspectiveCamera, type Points } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { createCloche, createFork, createGingham, createKnife, createLeaf, createNoodles, createPlate, createSnowflake } from './models.ts';

interface Props {
  lifted: boolean;
  still: boolean;
  onToggle: () => void;
}

/** Restaurant table seen from the guest's chair: cold pasta under a silver cloche. */
export default function TableScene({ lifted, still, onToggle }: Props) {
  return (
    <Canvas flat shadows="percentage" dpr={[1, 1.75]} camera={{ fov: 32, position: [0, 8.2, 8.4] }} gl={{ antialias: true }} aria-hidden="true">
      <color attach="background" args={['#3526d6']} />
      <Studio />
      <Rig still={still} />
      <Tablecloth />
      <Meal lifted={lifted} still={still} onToggle={onToggle} />
    </Canvas>
  );
}

function Studio() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const generator = new PMREMGenerator(gl);
    const environment = generator.fromScene(new RoomEnvironment(), 0.03).texture;
    scene.environment = environment;
    scene.environmentIntensity = 0.42;
    return () => {
      scene.environment = null;
      environment.dispose();
      generator.dispose();
    };
  }, [gl, scene]);
  return (
    <directionalLight
      position={[-5, 9, 3]} intensity={1.9} color="#fff1dc" castShadow shadow-mapSize={[2048, 2048]} shadow-radius={5} shadow-bias={-0.0004} shadow-normalBias={0.03}
      shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8}
    />
  );
}

/** Same breakpoint as the container query in cover.css. */
const isWide = (size: { width: number }) => size.width > 900;

/** Frames the plate beside the title on wide screens and under it on narrow ones. */
function Rig({ still }: { still: boolean }) {
  const { camera, size } = useThree();
  const wide = isWide(size);
  useFrame(({ pointer }, delta) => {
    const cam = camera as PerspectiveCamera;
    const ease = still ? 1000 : 2.5;
    cam.position.x = MathUtils.damp(cam.position.x, still ? 0 : pointer.x * 0.7, ease, delta);
    cam.position.z = MathUtils.damp(cam.position.z, 8.4 - (still ? 0 : pointer.y * 0.5), ease, delta);
    cam.lookAt(0, 0.3, 0);
    // Shift the picture instead of the camera, so the perspective stays natural.
    const shiftX = wide ? -size.width * 0.245 : 0;
    const shiftY = size.height * (wide ? -0.075 : -0.21);
    cam.zoom = wide ? Math.min(1, 0.42 + size.width / size.height / 2.9) : Math.min(0.86, (size.width / size.height) * 1.42);
    cam.setViewOffset(size.width, size.height, shiftX, shiftY, size.width, size.height);
  });
  return null;
}

function Tablecloth() {
  const gingham = useMemo(createGingham, []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, Math.PI / 4]} receiveShadow>
      <planeGeometry args={[60, 60]} />
      <meshStandardMaterial map={gingham} roughness={0.95} envMapIntensity={0.5} />
    </mesh>
  );
}

function Meal({ lifted, still, onToggle }: Props) {
  const plate = useMemo(createPlate, []);
  const fork = useMemo(createFork, []);
  const knife = useMemo(createKnife, []);
  const napkin = useMemo(() => new RoundedBoxGeometry(1.15, 0.07, 3.1, 4, 0.035), []);
  const flat: [number, number, number] = [-Math.PI / 2, 0, 0];
  return (
    <group>
      <mesh geometry={plate} castShadow receiveShadow>
        <meshPhysicalMaterial color="#ffffff" roughness={0.22} clearcoat={0.6} side={2} />
      </mesh>
      <mesh rotation={flat} position={[0, 0.285, 0]}>
        <torusGeometry args={[1.72, 0.022, 10, 96]} />
        <meshStandardMaterial color="#ffc53d" roughness={0.35} />
      </mesh>
      <Pasta />
      <Snow visible={lifted} still={still} />
      <Cloche lifted={lifted} still={still} onToggle={onToggle} />

      {/* Napkin and cutlery on the right, clear of the title. */}
      <group position={[2.72, 0, 0.1]} rotation={[0, -0.05, 0]}>
        <mesh geometry={napkin} position={[0, 0.04, 0]} castShadow receiveShadow><meshStandardMaterial color="#f4442e" roughness={0.9} /></mesh>
        <mesh geometry={fork} position={[-0.24, 0.1, 0]} rotation={flat} castShadow><Steel /></mesh>
        <mesh geometry={knife} position={[0.26, 0.1, 0]} rotation={flat} castShadow><Steel /></mesh>
      </group>
    </group>
  );
}

const Steel = () => <meshStandardMaterial color="#e9e8f5" metalness={1} roughness={0.2} envMapIntensity={1.7} />;

function Pasta() {
  const noodles = useMemo(createNoodles, []);
  const leaf = useMemo(createLeaf, []);
  const chicken = useMemo(() => new RoundedBoxGeometry(0.62, 0.17, 0.3, 5, 0.08), []);
  return (
    <group>
      <mesh geometry={noodles} castShadow receiveShadow>
        <meshPhysicalMaterial color="#ffc94f" roughness={0.38} clearcoat={0.35} clearcoatRoughness={0.4} />
      </mesh>
      {([[0.36, 0.63, 0.28, 0.5], [-0.38, 0.62, 0.3, -0.5], [0.05, 0.7, -0.14, 0.1], [0.55, 0.53, -0.32, -0.7], [-0.52, 0.55, -0.28, 0.9]] as const).map(([x, y, z, r]) => (
        <group key={`${x}${z}`} position={[x, y, z]} rotation={[0.18, r, 0.1]}>
          <mesh geometry={chicken} castShadow receiveShadow><meshStandardMaterial color="#c27436" roughness={0.55} /></mesh>
          {[-0.16, 0, 0.16].map((s) => (
            <mesh key={s} position={[s, 0.083, 0]} rotation={[0, 0.5, 0]}><boxGeometry args={[0.035, 0.012, 0.24]} /><meshStandardMaterial color="#6b3215" roughness={0.8} /></mesh>
          ))}
        </group>
      ))}
      {([[0.72, 0.42, 0.42], [-0.12, 0.62, 0.56], [-0.78, 0.4, 0.12], [0.32, 0.55, -0.62], [-0.3, 0.55, -0.62]] as const).map(([x, y, z]) => (
        <mesh key={`${x}${z}`} position={[x, y, z]} castShadow><sphereGeometry args={[0.15, 24, 18]} /><meshPhysicalMaterial color="#ee3524" roughness={0.2} clearcoat={0.8} /></mesh>
      ))}
      {([[0.02, 0.86, 0.1, 0.4, 1.05], [-0.06, 0.86, 0.06, 2.4, 0.95], [0.02, 0.84, 0.02, 4.4, 0.85]] as const).map(([x, y, z, r, s]) => (
        <mesh key={r} geometry={leaf} position={[x, y, z]} rotation={[-1.2, 0, r]} scale={s} castShadow><meshStandardMaterial color="#0fa564" roughness={0.5} side={2} /></mesh>
      ))}
    </group>
  );
}

function Cloche({ lifted, still, onToggle }: Props) {
  const ref = useRef<Group>(null);
  const geometry = useMemo(createCloche, []);
  const velocity = useRef(0);
  // Narrow screens have no room above the plate: the lid leaves the picture.
  const wide = useThree(({ size }) => isWide(size));
  const progress = useRef(still && lifted ? 1 : 0);

  useFrame(({ clock }, rawDelta) => {
    const group = ref.current;
    if (!group) return;
    const delta = Math.min(rawDelta, 1 / 30);
    const target = lifted ? 1 : 0;
    if (still) progress.current = target;
    else {
      // Damped spring: gives the lid some weight.
      velocity.current += ((target - progress.current) * 34 - velocity.current * 7.5) * delta;
      progress.current += velocity.current * delta;
    }
    const p = progress.current;
    const idle = still ? 0 : Math.sin(clock.elapsedTime * 1.3) * 0.07 * p;
    group.position.set(0.55 * p, 0.3 + Math.max(p, -0.02) * 1.5 + idle, (wide ? -2.2 : -11) * p);
    group.rotation.set(-0.42 * p, 0, -0.5 * p + idle * 0.3);
  });

  return (
    <group
      ref={ref}
      onClick={(event) => { event.stopPropagation(); onToggle(); }}
      onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { document.body.style.cursor = ''; }}
    >
      <mesh geometry={geometry} castShadow>
        <meshStandardMaterial color="#f3f1ff" metalness={1} roughness={0.14} envMapIntensity={2.9} side={2} />
      </mesh>
      <mesh position={[0, 1.48, 0]} castShadow><cylinderGeometry args={[0.07, 0.12, 0.18, 24]} /><Steel /></mesh>
      <mesh position={[0, 1.68, 0]} castShadow><sphereGeometry args={[0.17, 32, 24]} /><meshStandardMaterial color="#ffc53d" metalness={0.75} roughness={0.22} envMapIntensity={1.6} /></mesh>
    </group>
  );
}

const FLAKES = 46;

function Snow({ visible, still }: { visible: boolean; still: boolean }) {
  const ref = useRef<Points>(null);
  const texture = useMemo(createSnowflake, []);
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(FLAKES * 3);
    const speeds = new Float32Array(FLAKES);
    for (let i = 0; i < FLAKES; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.sqrt(Math.random()) * 1.5;
      positions.set([Math.cos(angle) * radius, 0.7 + Math.random() * 2, Math.sin(angle) * radius], i * 3);
      speeds[i] = 0.16 + Math.random() * 0.22;
    }
    return { positions, speeds };
  }, []);

  useFrame(({ clock }, delta) => {
    const points = ref.current;
    if (!points) return;
    const material = points.material as unknown as { opacity: number };
    material.opacity = MathUtils.damp(material.opacity, visible ? 0.95 : 0, still ? 1000 : 3, delta);
    if (still) return;
    const attribute = points.geometry.attributes.position as BufferAttribute;
    for (let i = 0; i < FLAKES; i++) {
      const y = attribute.getY(i) - speeds[i] * delta;
      attribute.setY(i, y < 0.62 ? 2.7 : y);
      attribute.setX(i, attribute.getX(i) + Math.sin(clock.elapsedTime + i) * 0.0014);
    }
    attribute.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial map={texture} color="#d9f1ff" size={0.27} transparent opacity={0} depthWrite={false} />
    </points>
  );
}

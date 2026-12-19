import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useLoader, useFrame, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import * as THREE from "three";

const RED = "#cf241c";
function Metal({ color = RED, roughness = 0.28, metalness = 0.45 }) {
  return (
    <meshStandardMaterial
      color={color}
      roughness={roughness}
      metalness={metalness}
    />
  );
}
function Cylinder({
  position = [0, 0, 0],
  radius = 0.2,
  height = 0.2,
  color = RED,
  rotation = [0, 0, 0],
  segments = 96,
}) {
  return (
    <mesh castShadow receiveShadow position={position} rotation={rotation}>
      <cylinderGeometry args={[radius, radius, height, segments]} />
      <Metal color={color} />
    </mesh>
  );
}
function Tube({ points, radius = 0.075, color = "#202322" }) {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))),
    [points],
  );
  return (
    <mesh castShadow>
      <tubeGeometry args={[curve, 100, radius, 24, false]} />
      <Metal color={color} roughness={0.68} metalness={0.05} />
    </mesh>
  );
}
function Extinguisher() {
  const { scene } = useLoader(GLTFLoader, "/assets/fire-extinguisher.glb");
  const model = useMemo(() => {
    const copy = scene.clone(true);
    copy.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(copy);
    const center = bounds.getCenter(new THREE.Vector3());
    const height = bounds.getSize(new THREE.Vector3()).y;
    const root = new THREE.Group();
    copy.position.sub(center);
    root.add(copy);
    root.scale.setScalar(3.35 / height);
    copy.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    return root;
  }, [scene]);
  return (
    <primitive
      object={model}
      rotation={[0, Math.PI - 0.25, 0]}
      position={[0, 0.11, 0]}
    />
  );
}
function HoseReel() {
  return (
    <group position={[0, 0.15, 0]} rotation={[0, -0.28, 0]}>
      <Cylinder
        position={[0, 0, -0.23]}
        radius={1.2}
        height={0.13}
        rotation={[Math.PI / 2, 0, 0]}
      />
      {[0.38, 0.49, 0.6, 0.71, 0.82, 0.93, 1.04].map((r) => (
        <mesh key={r} castShadow position={[0, 0, -0.03]}>
          <torusGeometry args={[r, 0.066, 20, 120]} />
          <Metal color="#242525" roughness={0.65} metalness={0.08} />
        </mesh>
      ))}
      <mesh castShadow position={[0, 0, 0.08]}>
        <torusGeometry args={[1.16, 0.09, 24, 120]} />
        <Metal />
      </mesh>
      <Cylinder
        radius={0.34}
        height={0.28}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 0.07]}
      />
      <Cylinder
        radius={0.12}
        height={0.32}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 0.13]}
        color="#aaa9a2"
      />
      {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle) => (
        <group rotation={[0, 0, angle]} key={angle}>
          <mesh position={[0, 0.72, 0.12]} castShadow>
            <boxGeometry args={[0.1, 0.82, 0.08]} />
            <Metal />
          </mesh>
        </group>
      ))}
      <Cylinder
        position={[0, -0.83, -0.39]}
        radius={0.11}
        height={1.66}
        color="#868983"
      />
      <Cylinder
        position={[0, -1.66, -0.39]}
        radius={0.34}
        height={0.11}
        color="#434647"
      />
      <Cylinder
        position={[0, 0, -0.36]}
        radius={0.2}
        height={0.31}
        rotation={[Math.PI / 2, 0, 0]}
        color="#535657"
      />
      <Cylinder
        position={[0, 0, 0.3]}
        radius={0.088}
        height={0.05}
        rotation={[Math.PI / 2, 0, 0]}
        segments={6}
        color="#666965"
      />
      <Tube
        points={[
          [1.02, -0.23, 0],
          [1.2, -0.85, 0],
          [1.05, -1.4, 0.2],
          [0.25, -1.56, 0.45],
          [-0.9, -1.37, 0.5],
          [-1.35, -0.78, 0.4],
        ]}
      />
      <group position={[-1.38, -0.62, 0.4]} rotation={[0, 0, 0.35]}>
        <Cylinder radius={0.105} height={0.44} color="#bc9046" />
        {[-0.16, -0.1, 0.12, 0.18].map((y) => (
          <Cylinder
            key={y}
            radius={0.114}
            height={0.028}
            position={[0, y, 0]}
            color="#a27832"
          />
        ))}
        <Cylinder
          position={[0, 0.28, 0]}
          radius={0.075}
          height={0.18}
          color="#202322"
        />
      </group>
    </group>
  );
}
const STEEL = "#aeb1b3";
const GRAPHITE = "#33393f";
function Flange({ y, radius, boltCircle }) {
  return (
    <group position={[0, y, 0]}>
      <Cylinder radius={radius} height={0.14} />
      <Cylinder radius={radius + 0.002} height={0.015} color={GRAPHITE} />
      {Array.from({ length: 8 }, (_, i) => {
        const angle = (i * Math.PI) / 4;
        return (
          <group
            key={i}
            position={[
              Math.cos(angle) * boltCircle,
              0,
              Math.sin(angle) * boltCircle,
            ]}
          >
            <Cylinder
              position={[0, 0.08, 0]}
              radius={0.048}
              height={0.023}
              color={GRAPHITE}
            />
            <Cylinder
              position={[0, 0.108, 0]}
              radius={0.039}
              height={0.05}
              color={STEEL}
              segments={6}
            />
            <Cylinder
              position={[0, -0.086, 0]}
              radius={0.04}
              height={0.04}
              color={STEEL}
              segments={6}
            />
          </group>
        );
      })}
    </group>
  );
}
function Outlet({ radius, length, y, angle }) {
  return (
    <group position={[0, y, 0]} rotation={[0, angle, 0]}>
      <group rotation={[Math.PI / 2, 0, 0]}>
        <Cylinder
          position={[0, length / 2, 0]}
          radius={radius}
          height={length}
        />
        <group position={[0, length, 0]}>
          <Cylinder
            position={[0, -0.08, 0]}
            radius={radius + 0.028}
            height={0.08}
          />
          <Cylinder
            position={[0, -0.025, 0]}
            radius={radius + 0.012}
            height={0.04}
            color={GRAPHITE}
          />
          <Cylinder
            position={[0, 0.02, 0]}
            radius={radius + 0.035}
            height={0.07}
            color="#bc9046"
          />
          <Cylinder
            position={[0, 0.105, 0]}
            radius={radius + 0.022}
            height={0.104}
            color={STEEL}
          />
          {Array.from({ length: 12 }, (_, i) => (
            <group key={i} rotation={[0, (i * Math.PI) / 6, 0]}>
              <Cylinder
                position={[radius + 0.02, 0.105, 0]}
                radius={0.016}
                height={0.1}
                color={STEEL}
                segments={8}
              />
            </group>
          ))}
          <Cylinder
            position={[0, 0.16, 0]}
            radius={radius - 0.008}
            height={0.028}
            color="#757e85"
          />
          <Cylinder
            position={[0, 0.18, 0]}
            radius={radius - 0.03}
            height={0.03}
            color={STEEL}
          />
          <Cylinder
            position={[0, 0.22, 0]}
            radius={radius * 0.36}
            height={0.08}
            color={GRAPHITE}
            segments={6}
          />
        </group>
      </group>
    </group>
  );
}
function Hydrant() {
  return (
    <group rotation={[0, -0.47, 0]}>
      <Cylinder radius={0.44} height={2.54} position={[0, -0.21, 0]} />
      <Flange y={-1.49} radius={0.64} boltCircle={0.54} />
      <Cylinder position={[0, -1.36, 0]} radius={0.48} height={0.13} />
      <Cylinder position={[0, -0.62, 0]} radius={0.46} height={0.075} />
      <Flange y={0.83} radius={0.585} boltCircle={0.514} />
      <mesh position={[0, 1.05, 0]} castShadow>
        <sphereGeometry args={[0.44, 80, 36, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <Metal />
      </mesh>
      <Outlet radius={0.3} length={0.77} y={0.13} angle={0} />
      {[-1, 1].map((side) => (
        <Outlet
          key={side}
          radius={0.225}
          length={0.82}
          y={0.3}
          angle={(side * Math.PI) / 2}
        />
      ))}
      <Cylinder
        position={[0, 1.49, 0]}
        radius={0.16}
        height={0.1}
        color="#bc9046"
        segments={6}
      />
      <Cylinder
        position={[0, 1.58, 0]}
        radius={0.078}
        height={0.18}
        color={STEEL}
      />
      <group position={[0, 1.69, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.37, 0.044, 24, 100]} />
          <Metal color={GRAPHITE} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, (i * 2 * Math.PI) / 3, 0]}>
            <Cylinder
              position={[0.18, 0, 0]}
              radius={0.028}
              height={0.36}
              rotation={[0, 0, Math.PI / 2]}
              color={GRAPHITE}
            />
          </group>
        ))}
        <Cylinder radius={0.094} height={0.105} color={GRAPHITE} />
        <Cylinder
          radius={0.06}
          height={0.052}
          position={[0, 0.07, 0]}
          color={STEEL}
          segments={6}
        />
      </group>
    </group>
  );
}
function Ready({ onReady }) {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
}
function Turntable({ rotation, dragging, children }) {
  const group = useRef(null);
  const invalidate = useThree((state) => state.invalidate);
  const reducedMotion = useRef(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      reducedMotion.current = query.matches;
      invalidate();
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [invalidate]);
  useEffect(() => {
    invalidate();
  }, [rotation, dragging, invalidate]);
  useFrame((_, delta) => {
    if (!group.current) return;
    const current = group.current.rotation;
    if (dragging || reducedMotion.current) {
      current.set(rotation.x, rotation.y, 0);
      return;
    }
    // Return smoothly on release, then stop rendering once at rest.
    current.x = THREE.MathUtils.damp(
      current.x,
      rotation.x,
      18,
      Math.min(delta, 0.05),
    );
    current.y = THREE.MathUtils.damp(
      current.y,
      rotation.y,
      18,
      Math.min(delta, 0.05),
    );
    if (
      Math.abs(current.x - rotation.x) + Math.abs(current.y - rotation.y) <
      0.001
    ) {
      current.set(rotation.x, rotation.y, 0);
    } else {
      invalidate();
    }
  });
  return <group ref={group}>{children}</group>;
}
export default function ExtinguisherStage({
  selected,
  rotation,
  dragging,
  onReady,
  onFailure,
}) {
  return (
    <Canvas
      className="equipment-canvas"
      frameloop="demand"
      dpr={[1, 2]}
      shadows={{ type: THREE.PCFShadowMap }}
      camera={{ position: [0, 0.8, 7.9], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      onCreated={({ gl, camera }) => {
        camera.lookAt(0, 0, 0);
        gl.domElement.addEventListener("webglcontextlost", onFailure, {
          once: true,
        });
      }}
    >
      <ambientLight intensity={1.8} />
      <hemisphereLight args={["#fff6e9", "#a8927b", 1.8]} />
      <directionalLight
        position={[3, 5, 5]}
        intensity={4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-normalBias={0.035}
      />
      <directionalLight position={[-4, 2, 3]} intensity={2} color="#ffe9d2" />
      <directionalLight position={[1, 1, -4]} intensity={3} color="#ffffff" />
      <Turntable rotation={rotation} dragging={dragging}>
        <Suspense fallback={null}>
          {selected === 0 ? (
            <Extinguisher />
          ) : selected === 1 ? (
            <HoseReel />
          ) : (
            <Hydrant />
          )}
          <Ready onReady={onReady} />
        </Suspense>
      </Turntable>
      <Cylinder
        position={[0, -1.65, 0]}
        radius={1.65}
        height={0.17}
        color="#ded4c6"
      />
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.75, 0]}
        receiveShadow
      >
        <planeGeometry args={[30, 30]} />
        <shadowMaterial transparent opacity={0.16} />
      </mesh>
    </Canvas>
  );
}

import { useMemo, useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader, MathUtils as M } from "three";
const Mat = ({ c }) => (
  <meshStandardMaterial color={c} flatShading roughness={0.7} />
);
function World({ p }) {
  const stones = useRef(),
    truck = useRef(),
    drum = useRef(),
    wheels = useRef([]);
  const logo = useLoader(TextureLoader, "/img/logo.png");
  const data = useMemo(
    () =>
      Array.from({ length: innerWidth < 700 ? 14 : 30 }, (_, i) => ({
        a: [
          Math.sin(i * 7) * 6,
          Math.cos(i * 3) * 2.5 + 1,
          Math.sin(i * 5) * 2 - 1,
        ],
        b: [
          -3.6 + (i % 7) * 0.45 + Math.sin(i) * 0.2,
          -1.6 + Math.floor(i / 7) * 0.3,
          Math.cos(i) * 0.8,
        ],
        s: 0.18 + (i % 5) * 0.07,
      })),
    [],
  );
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime,
      k = p.current;
    stones.current.children.forEach((m, i) => {
      const d = data[i],
        f = M.smoothstep(k, 0, 0.65),
        spread = Math.sin(f * Math.PI) * 3;
      m.position.set(
        M.lerp(d.a[0], d.b[0], f),
        M.lerp(d.a[1] + Math.sin(t + i) * 0.2, d.b[1], f),
        M.lerp(d.a[2], d.b[2], f) + (i % 2 ? spread : -spread),
      );
      if (f < 0.98) {
        m.rotation.x += dt * 0.4;
        m.rotation.y += dt * 0.3;
      }
    });
    const x = M.lerp(9, 1.6, M.smoothstep(k, 0.15, 0.85)),
      moving = Math.abs(truck.current.position.x - x);
    truck.current.position.x = x;
    drum.current.rotation.x += dt * 1.4;
    wheels.current.forEach((w) => (w.rotation.y += moving * 2));
  });
  return (
    <>
      <ambientLight intensity={1.4} />
      <directionalLight position={[4, 6, 5]} intensity={2} />
      <group ref={stones}>
        {data.map((d, i) => (
          <mesh key={i} scale={d.s * 1.6}>
            <dodecahedronGeometry args={[1, 0]} />
            <Mat c={i % 3 ? "#92999F" : "#73736F"} />
          </mesh>
        ))}
      </group>
      {[
        [-5, 3],
        [0, 4],
        [5, 3.4],
      ].map(([x, h]) => (
        <mesh key={x} position={[x, -2 + h / 2, -6]}>
          <coneGeometry args={[3.5, h, 5]} />
          <Mat c="#cdd4da" />
        </mesh>
      ))}
      <group ref={truck} position={[9, -1.1, 0.5]}>
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[3.8, 0.25, 1.1]} />
          <Mat c="#292929" />
        </mesh>
        <mesh position={[-1.35, 0.55, 0]}>
          <boxGeometry args={[1, 1.2, 1.2]} />
          <Mat c="#08669F" />
        </mesh>
        <mesh position={[-1.55, 0.75, 0]}>
          <boxGeometry args={[0.65, 0.5, 1.22]} />
          <Mat c="#064C76" />
        </mesh>
        <group position={[0.55, 0.8, 0]} rotation={[0, 0, 0.2]}>
          <group ref={drum}>
            <mesh rotation={[0, 0, -Math.PI / 2]}>
              <cylinderGeometry args={[0.45, 0.8, 2.3, 10]} />
              <Mat c="#F4F6F8" />
            </mesh>
            <mesh position={[0, 0, 0.66]}>
              <boxGeometry args={[0.2, 0.04, 0.05]} />
              <Mat c="#08669F" />
            </mesh>
          </group>
          <mesh position={[0, 0, 0.83]}>
            <planeGeometry args={[1.6, 0.32]} />
            <meshBasicMaterial map={logo} transparent />
          </mesh>
        </group>
        {[-1.35, 0.45, 1.35].flatMap((x) =>
          [0.6, -0.6].map((z) => (
            <group
              key={x + "," + z}
              position={[x, -0.4, z]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <mesh
                ref={(m) => {
                  if (m && !wheels.current.includes(m)) wheels.current.push(m);
                }}
              >
                <cylinderGeometry args={[0.4, 0.4, 0.25, 8]} />
                <Mat c="#292929" />
              </mesh>
            </group>
          )),
        )}
      </group>
    </>
  );
}
export default function Scene({ progress }) {
  const ref = useRef(),
    [on, setOn] = useState(true);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setOn(e.isIntersecting));
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={ref} className="w-full h-full">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={on ? "always" : "never"}
        camera={{ position: [0, 0.5, 9], fov: 45 }}
        onCreated={({ camera, size }) => {
          if (size.width < 700) {
            camera.position.z = 13;
            camera.updateProjectionMatrix();
          }
        }}
      >
        <World p={progress} />
      </Canvas>
    </div>
  );
}

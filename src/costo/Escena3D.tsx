import React, { useEffect, useState } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import {
  AbsoluteFill,
  cancelRender,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORES, COSTOS, ESCENA, w } from "./data";
import { MONO, OUT, Partida, Pill, clamp } from "./ui";

const IMGS = ["camara", "microfono", "editor", "guion", "servidor"].map((n) => `images/costo/${n}.jpg`);

const useTexturas = () => {
  const [handle] = useState(() => delayRender("Cargando texturas 3D"));
  const [tex, setTex] = useState<THREE.Texture[] | null>(null);
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    Promise.all(
      IMGS.map(
        (src) =>
          new Promise<THREE.Texture>((res, rej) =>
            loader.load(
              staticFile(src),
              (t) => {
                t.colorSpace = THREE.SRGBColorSpace;
                t.anisotropy = 4;
                res(t);
              },
              undefined,
              rej,
            ),
          ),
      ),
    )
      .then((t) => {
        setTex(t);
        continueRender(handle);
      })
      .catch((e) => cancelRender(e));
  }, [handle]);
  return tex;
};

const PW = 1.5;
const PH = (PW * 1920) / 1088;
const R = 2.35;

const Panel: React.FC<{ tex: THREE.Texture; k: number; aparece: number; wire: number; giro: number }> = ({
  tex,
  k,
  aparece,
  wire,
  giro,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - aparece, fps, config: { damping: 15, stiffness: 90, mass: 0.9 } });
  const a = (k / IMGS.length) * Math.PI * 2 + giro;
  const x = Math.sin(a) * R;
  const z = Math.cos(a) * R;
  const y = interpolate(s, [0, 1], [-7, 0]) + Math.sin(frame * 0.05 + k) * 0.06;
  return (
    <group position={[x, y, z]} rotation={[interpolate(s, [0, 1], [1.1, 0]), a, 0]}>
      <mesh>
        <planeGeometry args={[PW, PH]} />
        <meshBasicMaterial map={tex} side={THREE.DoubleSide} transparent opacity={Math.min(1, s * 1.4)} />
      </mesh>
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[PW, PH, 6, 10]} />
        <meshBasicMaterial color={COLORES.azul} wireframe transparent opacity={wire * 0.55} />
      </mesh>
      {/* reflejo en el piso */}
      <mesh position={[0, -PH - 0.04, 0]} scale={[1, -1, 1]}>
        <planeGeometry args={[PW, PH]} />
        <meshBasicMaterial map={tex} side={THREE.DoubleSide} transparent opacity={Math.min(1, s) * 0.16} />
      </mesh>
    </group>
  );
};

export const Escena3D: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const tex = useTexturas();
  const L = (sec: number) => Math.round((sec - ESCENA[4]) * fps);
  const fCinco = L(w(4, 2));
  const fMov = L(w(4, 5));
  const fMusica = L(w(4, 12));
  const fEfectos = L(w(4, 14));
  const wire = interpolate(frame, [fMov, fMov + 10, fMusica, fMusica + 10], [0, 1, 1, 0.25], clamp);
  const giro = interpolate(frame, [0, dur], [0.6, -2.2], { ...clamp, easing: (t) => t });
  const camZ = interpolate(frame, [0, fMov, dur], [13.5, 11.2, 10.2], { ...clamp, easing: OUT });
  const camY = interpolate(frame, [0, dur], [3.2, 1.6], clamp);
  const camX = Math.sin(frame * 0.02) * 0.8;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORES.fondo }}>
      {tex ? (
        <ThreeCanvas width={width} height={height} camera={{ fov: 52, position: [camX, camY, camZ] }}>
          <color attach="background" args={[COLORES.fondo]} />
          <fog attach="fog" args={[COLORES.fondo, 7, 17]} />
          <CamaraMira x={camX} y={camY} z={camZ} />
          <gridHelper args={[40, 40, COLORES.acento, "#2a2a2a"]} position={[0, -PH / 2 - 0.02, 0]} />
          {tex.map((t, k) => (
            <Panel key={k} tex={t} k={k} aparece={Math.min(2 + k * 5, fCinco + k * 3)} wire={wire} giro={giro} />
          ))}
        </ThreeCanvas>
      ) : null}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,6,7,0.85) 0%, rgba(6,6,7,0) 28%, rgba(6,6,7,0) 62%, rgba(6,6,7,0.8) 100%)" }} />

      <div style={{ position: "absolute", top: 290, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        {frame >= Math.min(fCinco, 6) && frame < fMusica ? (
          <Pill style={{ scale: String(0.8 + 0.2 * spring({ frame: frame - fCinco, fps, config: { damping: 12 } })) }}>
            {COSTOS.imagenesN} imágenes generadas
          </Pill>
        ) : null}
        {frame >= fMov && frame < fMusica ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <Pill bg={COLORES.azul}>three.js · 3D por código</Pill>
            <div style={{ fontFamily: MONO, fontSize: 30, color: COLORES.azul, opacity: 0.9, textShadow: "0 2px 10px #000" }}>
              camera.position = [{camX.toFixed(2)}, {camY.toFixed(2)}, {camZ.toFixed(2)}]
            </div>
          </div>
        ) : null}
        <Partida at={fMusica} label="IMÁGENES ×5" sub="FLUX.2 klein · 1088×1920" usd={COSTOS.imagenes} />
        <Partida at={fEfectos} label="MÚSICA + 9 SFX" sub={`Sonilo ${COSTOS.musicaSeg} s · ElevenLabs SFX`} usd={COSTOS.musica + COSTOS.sfx} />
      </div>
    </AbsoluteFill>
  );
};

const CamaraMira: React.FC<{ x: number; y: number; z: number }> = ({ x, y, z }) => {
  return <CameraSync x={x} y={y} z={z} />;
};

/** Mantiene la cámara de R3F sincronizada con el cuadro actual y mirando al centro. */
const CameraSync: React.FC<{ x: number; y: number; z: number }> = ({ x, y, z }) => {
  const camera = useThree((s) => s.camera);
  camera.position.set(x, y, z);
  camera.lookAt(0, -0.35, 0);
  camera.updateProjectionMatrix();
  return null;
};

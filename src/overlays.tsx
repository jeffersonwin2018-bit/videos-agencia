import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import {
  BODY_FONT,
  C,
  Chip,
  Counter,
  Panel,
  Pop,
  Row,
  Stamp,
  TITLE_FONT,
  useLocalSeconds,
} from "./ui";

const big = (size: number, color: string = C.white): React.CSSProperties => ({
  fontFamily: TITLE_FONT,
  fontSize: size,
  color,
  lineHeight: 1,
  textShadow: "0 8px 30px rgba(0,0,0,0.7)",
  textTransform: "uppercase",
});

const centered: React.CSSProperties = { left: 0, width: 1080, display: "flex", justifyContent: "center" };

/* 0 — Gancho: lo que pagó */
export const O0: React.FC = () => (
  <>
    <Pop at={0.2} from="scale" sfx={null} style={{ ...centered, top: 290 }}>
      <Chip bg={C.white}>VW Amarok V6 · 2022</Chip>
    </Pop>
    <Pop at={2.1} from="up" style={{ ...centered, top: 410 }}>
      <Panel accent={C.green} style={{ textAlign: "center", padding: "26px 60px" }}>
        <div style={{ fontSize: 40, letterSpacing: 2, color: C.green }}>COMPRÓ · 1 OCT 2026</div>
        <div style={big(150)}>US$30,450</div>
      </Panel>
    </Pop>
  </>
);

/* 1 — Lo que pide hoy */
export const O1: React.FC = () => (
  <>
    <Pop at={6.8} from="up" style={{ ...centered, top: 290 }}>
      <Panel accent={C.red} style={{ textAlign: "center", padding: "26px 60px" }}>
        <div style={{ fontSize: 40, letterSpacing: 2, color: C.red }}>PIDE HOY</div>
        <Counter from={30450} to={38400} at={7.3} until={9.0} prefix="US$" style={big(150, C.red)} />
      </Panel>
    </Pop>
    <Pop at={6.7} from="scale" sfx={null} rotate={-2} style={{ left: 90, top: 610, width: 900 }}>
      <Img
        src={staticFile("images/real_frontal.png")}
        style={{ width: 900, height: 590, objectFit: "cover", borderRadius: 24, border: `6px solid ${C.white}`, boxShadow: "0 20px 60px rgba(0,0,0,0.65)" }}
      />
    </Pop>
    <Pop at={9.3} from="scale" style={{ ...centered, top: 1170 }}>
      <Chip bg={C.red} color={C.white} size={52}>+US$7,950 en 67 días</Chip>
    </Pop>
    <Stamp at={10.8} text="Pasatiempo" top={840} rotate={-9} />
  </>
);

/* 2 — Historia */
export const O2: React.FC = () => (
  <>
    <Pop at={12.0} from="scale" style={{ ...centered, top: 300 }}>
      <div style={big(230, C.yellow)}>2010</div>
    </Pop>
    <Pop at={12.9} from="up" style={{ ...centered, top: 560 }}>
      <Chip bg={C.white}>Gral. Pacheco · Argentina</Chip>
    </Pop>
    <Pop at={15.5} from="left" style={{ ...centered, top: 680 }}>
      <Chip bg={C.yellow}>Apoyo oficial · Dakar 2010</Chip>
    </Pop>
    <Pop at={16.8} from="left" style={{ ...centered, top: 800 }}>
      <Chip bg={C.white}>Diseño alemán</Chip>
    </Pop>
    <Pop at={18.0} from="right" style={{ ...centered, top: 910 }}>
      <Chip bg={C.blue}>Fabricación argentina</Chip>
    </Pop>
  </>
);

/* 3 — Motor */
export const O3: React.FC = () => (
  <>
    <Pop at={19.4} from="scale" style={{ ...centered, top: 300 }}>
      <Chip bg={C.white}>Desde 2020</Chip>
    </Pop>
    <Pop at={20.6} from="up" style={{ ...centered, top: 420 }}>
      <div style={big(120)}>V6 3.0 TDI</div>
    </Pop>
    <Pop at={21.6} from="scale" sfx="hit" style={{ ...centered, top: 570 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
        <Counter from={0} to={258} at={21.6} until={23.1} style={big(300, C.yellow)} />
        <span style={big(120, C.white)}>CV</span>
      </div>
    </Pop>
  </>
);

/* 4 — Arequipa */
export const O4: React.FC = () => (
  <>
    <Pop at={25.7} from="up" style={{ ...centered, top: 300 }}>
      <Chip bg={C.white}>Arequipa · 2,335 m.s.n.m.</Chip>
    </Pop>
    <Pop at={26.7} from="scale" style={{ ...centered, top: 430 }}>
      <Chip bg={C.yellow} size={60}>Sin despeinarse</Chip>
    </Pop>
  </>
);

/* 5 — Extras */
const photoSwap = (t: number): string =>
  t < 32.8 ? "images/real_perfil.png" : t < 34.5 ? "images/real_llantas.png" : "images/real_snorkel.png";

const ExtrasPhoto: React.FC = () => {
  const { t } = useLocalSeconds(29.0);
  const abs = 29.0 + t;
  return (
    <Img
      src={staticFile(photoSwap(abs))}
      style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(1 + 0.04 * Math.min(1, t / 4)) }}
    />
  );
};

export const O5: React.FC = () => (
  <>
    <Pop at={29.1} from="up" style={{ ...centered, top: 280 }}>
      <Chip bg={C.yellow} size={52}>Extras ≈ US$8,500</Chip>
    </Pop>
    <Pop at={29.4} from="scale" sfx={null} style={{ left: 80, top: 400, width: 920, height: 520 }}>
      <div style={{ width: 920, height: 520, borderRadius: 28, overflow: "hidden", border: `6px solid ${C.white}`, boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }}>
        <ExtrasPhoto />
      </div>
    </Pop>
    <Row at={30.6} top={950} kind="check" size={40}>Tanque ARB 38 gal</Row>
    <Row at={31.5} top={1040} kind="check" size={40}>Suspensión Bilstein</Row>
    <Row at={32.8} top={1130} kind="check" size={40}>Aros ICON + llantas MT</Row>
    <Pop at={34.2} from="left" style={{ left: 80, top: 1220, width: 920 }}>
      <div style={{ display: "flex", gap: 20 }}>
        <Panel accent={C.green} style={{ flex: 1, fontSize: 40 }}>Toldo ARB</Panel>
        <Panel accent={C.green} style={{ flex: 1, fontSize: 40 }}>Snorkel</Panel>
      </div>
    </Pop>
  </>
);

/* 6 — Sahara */
export const O6: React.FC = () => (
  <Pop at={37.1} from="scale" style={{ ...centered, top: 320 }}>
    <Chip bg={C.yellow} size={60}>Nivel: Sahara</Chip>
  </Pop>
);

/* 7 — Avenida Ejército */
export const O7: React.FC = () => (
  <>
    <Pop at={39.5} from="scale" style={{ ...centered, top: 320 }}>
      <Chip bg={C.white} size={52}>Av. Ejército · Arequipa</Chip>
    </Pop>
  </>
);

/* 8 — Lo malo */
export const O8: React.FC = () => (
  <>
    <Pop at={41.1} from="scale" style={{ ...centered, top: 280 }}>
      <Chip bg={C.red} color={C.white} size={62}>Lo malo</Chip>
    </Pop>
    <Row at={41.8} top={430} kind="warn" size={42}>Seguro de alquiler / carga<br />2023 – 2026</Row>
    <Row at={45.1} top={620} kind="cross" size={42}>1 choque registrado<br />2022 – 2023</Row>
    <Row at={46.7} top={810} kind="warn" size={42}>Varios dueños en 2026</Row>
  </>
);

/* 9 — Kilometraje */
const Glitch: React.FC = () => {
  const { t } = useLocalSeconds(49.7);
  const jitter = t > 0 && t < 2.4 ? Math.sin(t * 80) * 6 : 0;
  return (
    <div style={{ ...big(150, C.yellow), whiteSpace: "nowrap", translate: `${jitter}px 0px`, textShadow: `${-jitter}px 0 ${C.red}, ${jitter}px 0 ${C.blue}` }}>
      65,000 km
    </div>
  );
};

export const O9: React.FC = () => (
  <>
    <Pop at={48.7} from="up" style={{ ...centered, top: 320 }}>
      <Chip bg={C.white}>Según el tablero</Chip>
    </Pop>
    <Pop at={49.7} from="scale" sfx="hit" style={{ ...centered, top: 470 }}>
      <Glitch />
    </Pop>
    <Stamp at={52.4} text="Compruébalo" color={C.green} top={820} rotate={-6} size={84} />
  </>
);

/* 10 — Papeles */
export const O10: React.FC = () => {
  return (
    <>
      <Pop at={53.4} from="scale" style={{ ...centered, top: 280 }}>
        <Chip bg={C.white} size={52}>Papeles</Chip>
      </Pop>
      <Row at={54.3} top={400} kind="check" size={46}>0 multas</Row>
      <Row at={55.3} top={510} kind="check" size={46}>0 embargos</Row>
      <Row at={56.4} top={620} kind="warn" size={44} accent={C.red}>Revisión técnica vence<br />el 18 de diciembre</Row>
      <Pop at={57.9} from="scale" sfx="hit" style={{ left: 80, top: 800, width: 920 }}>
        <Panel accent={C.red} style={{ textAlign: "center" }}>
          <div style={big(150, C.red)}>11 días</div>
        </Panel>
      </Pop>
      <Row at={59.5} top={1050} kind="warn" size={44}>2 firmas en notaría<br />(los dos esposos)</Row>
      <Stamp at={63.0} text="Sin firma = sin venta" color={C.red} top={960} rotate={-7} size={64} />
    </>
  );
};

/* 12 — Escáner */
export const O12: React.FC = () => (
  <>
    <Pop at={64.5} from="scale" style={{ ...centered, top: 280 }}>
      <Chip bg={C.yellow} size={52}>Antes de pagar</Chip>
    </Pop>
    <Row at={65.2} top={410} kind="check" size={44}>1 · Escáner Volkswagen</Row>
    <Row at={66.7} top={520} kind="cross" size={44}>No uno genérico</Row>
    <Row at={67.9} top={630} kind="check" size={42}>Km: tablero = motor = caja</Row>
  </>
);

/* 13 — Arranque en frío */
const Shaky: React.FC = () => {
  const { t } = useLocalSeconds(70.7);
  const s = t > 0 ? Math.sin(t * 90) * 8 : 0;
  return <div style={{ ...big(150, C.red), rotate: `${s * 0.4}deg`, translate: `${s}px 0px` }}>¿Clac-clac?</div>;
};

export const O13: React.FC = () => (
  <>
    <Pop at={69.3} from="up" style={{ ...centered, top: 300 }}>
      <Chip bg={C.blue} size={50}>2 · Arranque en frío</Chip>
    </Pop>
    <Pop at={70.7} from="scale" sfx="hit" style={{ ...centered, top: 520 }}>
      <Shaky />
    </Pop>
  </>
);

/* 14 — Elevador */
export const O14: React.FC = () => (
  <>
    <Pop at={71.5} from="up" style={{ ...centered, top: 300 }}>
      <Chip bg={C.blue} size={50}>3 · Elevador</Chip>
    </Pop>
    <Row at={72.6} top={430} kind="check" size={44}>Chasis</Row>
    <Row at={73.3} top={540} kind="check" size={44}>El golpe de 2022</Row>
  </>
);

/* 15 — Barra de precio */
const X0 = 80;
const W = 920;
const px = (v: number) => X0 + ((v - 30000) / 10000) * W;

const PriceBar: React.FC = () => {
  const { t } = useLocalSeconds(74.0);
  const zone = interpolate(t, [4.7, 5.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const trackTop = 780;
  return (
    <>
      <div style={{ position: "absolute", left: X0, top: trackTop, width: W, height: 40, borderRadius: 20, background: "rgba(255,255,255,0.25)" }} />
      <div
        style={{
          position: "absolute",
          left: px(33500),
          top: trackTop,
          width: (px(35200) - px(33500)) * zone,
          height: 40,
          borderRadius: 20,
          background: C.green,
          boxShadow: `0 0 40px ${C.green}`,
        }}
      />
      <Pop at={74.7} from="up" style={{ left: px(38400) - 180, top: trackTop - 230 }}>
        <Panel accent={C.red} style={{ width: 300, textAlign: "center", padding: "14px 10px" }}>
          <div style={{ ...big(60, C.red) }}>NO</div>
          <div style={{ ...big(54, C.white) }}>38,400</div>
        </Panel>
      </Pop>
      <Pop at={74.8} sfx={null} from="scale" style={{ left: px(38400) - 18, top: trackTop - 20 }}>
        <div style={{ width: 36, height: 80, borderRadius: 18, background: C.red }} />
      </Pop>
      <Pop at={79.3} from="up" sfx="pop" style={{ left: px(33500) - 120, top: trackTop + 70 }}>
        <div style={{ ...big(50, C.green), width: 240, textAlign: "center" }}>33,500</div>
      </Pop>
      <Pop at={80.4} from="up" sfx="pop" style={{ left: px(35200) - 20, top: trackTop + 70 }}>
        <div style={{ ...big(50, C.green), width: 240, textAlign: "center" }}>35,200</div>
      </Pop>
    </>
  );
};

export const O15: React.FC = () => (
  <>
    <Pop at={74.1} from="up" style={{ ...centered, top: 290 }}>
      <Chip bg={C.white} size={50}>El precio</Chip>
    </Pop>
    <Row at={76.6} top={410} kind="check" size={42}>Revisión técnica renovada</Row>
    <Row at={77.6} top={520} kind="check" size={42}>Escáner limpio</Row>
    <PriceBar />
  </>
);

/* 16 — Tu argumento: la fecha */
export const O16: React.FC = () => (
  <>
    <Pop at={82.3} from="up" style={{ ...centered, top: 290 }}>
      <Chip bg={C.yellow} size={50}>Tu mejor argumento</Chip>
    </Pop>
    <Pop at={84.3} from="scale" sfx="hit" style={{ left: 80, top: 430, width: 920 }}>
      <Panel accent={C.green} style={{ textAlign: "center", padding: "30px 40px" }}>
        <div style={{ fontSize: 46, color: C.green, letterSpacing: 2 }}>LA FECHA</div>
        <div style={big(130)}>1 oct 2026</div>
      </Panel>
    </Pop>
    <Pop at={85.4} from="up" style={{ left: 80, top: 760, width: 920 }}>
      <Panel accent={C.green} style={{ textAlign: "center", padding: "26px 40px" }}>
        <div style={{ fontSize: 40, color: C.green, letterSpacing: 2 }}>PAGÓ EL VENDEDOR</div>
        <div style={big(130, C.green)}>US$30,450</div>
      </Panel>
    </Pop>
  </>
);

/* 17 — Ruta */
const ROUTE_Y0 = 500;
const ROUTE_Y1 = 960;
const RouteLine: React.FC = () => {
  const { t } = useLocalSeconds(87.4);
  const p = interpolate(t, [0.3, 3.9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => x });
  const nodes = [
    { name: "LIMA", km: 0 },
    { name: "ICA · NASCA", km: 450 },
    { name: "CAMANÁ", km: 840 },
    { name: "AREQUIPA", km: 1010 },
  ];
  const y = (km: number) => ROUTE_Y0 + (km / 1010) * (ROUTE_Y1 - ROUTE_Y0);
  return (
    <>
      <div style={{ position: "absolute", left: 156, top: ROUTE_Y0, width: 12, height: ROUTE_Y1 - ROUTE_Y0, borderRadius: 6, background: "rgba(255,255,255,0.28)" }} />
      <div style={{ position: "absolute", left: 156, top: ROUTE_Y0, width: 12, height: (ROUTE_Y1 - ROUTE_Y0) * p, borderRadius: 6, background: C.yellow, boxShadow: `0 0 30px ${C.yellow}` }} />
      {nodes.map((n) => {
        const reached = p * 1010 >= n.km - 1;
        return (
          <div key={n.name} style={{ position: "absolute", left: 120, top: y(n.km) - 24, display: "flex", alignItems: "center", gap: 36 }}>
            <div style={{ width: 84, height: 48, borderRadius: 24, background: reached ? C.yellow : "rgba(255,255,255,0.5)", border: "6px solid #0B0D17" }} />
            <div style={{ ...big(54, reached ? C.white : "rgba(255,255,255,0.6)") }}>
              {n.name}
              <span style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 36, color: C.yellow, marginLeft: 22 }}>{fmtKm(n.km)}</span>
            </div>
          </div>
        );
      })}
    </>
  );
};

const fmtKm = (n: number) => `${n.toLocaleString("en-US")} km`;

export const O17: React.FC = () => (
  <>
    <RouteLine />
    <Pop at={87.5} from="scale" style={{ ...centered, top: 290 }}>
      <Counter from={0} to={1010} at={87.6} until={89.2} suffix=" km" style={big(120, C.yellow)} />
    </Pop>
    <Pop at={89.6} from="right" style={{ left: 80, top: 1080, width: 920 }}>
      <Panel accent={C.blue} style={{ fontSize: 38 }}>Diésel B5 S-50 · grifo grande</Panel>
    </Pop>
    <Pop at={90.9} from="left" style={{ left: 80, top: 1180, width: 920 }}>
      <Panel accent={C.yellow} style={{ fontSize: 38 }}>Parada de seguridad</Panel>
    </Pop>
  </>
);

/* 18 — Veredicto */
export const O18: React.FC = () => (
  <>
    <Pop at={92.3} from="scale" style={{ ...centered, top: 280 }}>
      <Chip bg={C.white} size={52}>Veredicto</Chip>
    </Pop>
    <Pop at={93.2} from="up" sfx="hit" style={{ ...centered, top: 420 }}>
      <div style={{ ...big(120, C.green), textAlign: "center" }}>Buena<br />camioneta</div>
    </Pop>
    <Pop at={94.4} from="up" sfx="hit" style={{ ...centered, top: 700 }}>
      <div style={{ ...big(120, C.red), textAlign: "center" }}>Mal<br />precio</div>
    </Pop>
    <Pop at={95.3} from="scale" style={{ ...centered, top: 1010 }}>
      <Chip bg={C.yellow} size={46}>Si no cuadra, se camina</Chip>
    </Pop>
  </>
);

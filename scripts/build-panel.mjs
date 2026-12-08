// Genera panel/index.html a partir de panel/panel.template.html + los .md del repo.
// Fuente de verdad: guiones/*.md y contexto/*.md. El panel nunca se edita a mano en index.html.
// Uso: npm run panel
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");

// --- parsers mínimos para nuestro propio formato ---
const parseYamlBlock = (md) => {
  const m = md.match(/```yaml\n([\s\S]*?)```/);
  const meta = {};
  if (!m) return meta;
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([a-z_0-9]+):\s*(.*)$/i);
    if (!kv) continue;
    let v = kv[2];
    // quita comentario final solo si no está dentro de comillas
    if (!v.startsWith('"')) v = v.replace(/\s+#.*$/, "");
    else v = v.replace(/^"(.*)"\s*(#.*)?$/, "$1");
    meta[kv[1]] = v.trim();
  }
  return meta;
};

const splitRow = (line) =>
  line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());

const parseTables = (md) => {
  const tables = [];
  const lines = md.split("\n");
  for (let i = 0; i < lines.length - 1; i++) {
    if (lines[i].trim().startsWith("|") && /^\|[\s|:-]+\|$/.test(lines[i + 1].trim())) {
      const head = splitRow(lines[i]);
      const rows = [];
      let j = i + 2;
      while (j < lines.length && lines[j].trim().startsWith("|")) rows.push(splitRow(lines[j++]));
      tables.push({ head, rows });
      i = j;
    }
  }
  return tables;
};

const sections = (md) => {
  const out = {};
  const parts = md.split(/\n(?=## )/);
  for (const p of parts) {
    const h = p.match(/^## (.*)/);
    if (h) out[h[1].trim()] = p.replace(/^## .*\n/, "").trim();
  }
  return out;
};

const findSection = (secs, prefix) => {
  const k = Object.keys(secs).find((s) => s.toLowerCase().startsWith(prefix.toLowerCase()));
  return k ? secs[k] : "";
};

// --- guiones ---
const guionesDir = join(root, "guiones");
const guiones = readdirSync(guionesDir)
  .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
  .sort()
  .map((file) => {
    const md = read(join("guiones", file));
    const titulo = (md.match(/^# (.*)/m) || [, file])[1].trim();
    const meta = parseYamlBlock(md);
    const secs = sections(md);
    const tabla = (prefix) => parseTables(findSection(secs, prefix))[0] || { head: [], rows: [] };
    const g = tabla("Ganchos");
    const b = tabla("Guion por beats");
    const f = tabla("Datos");
    const p = tabla("Puerta");
    const puerta = {};
    if (p.rows[0]) p.head.forEach((h, i) => /^G\d+$/.test(h) && (puerta[h] = Number(p.rows[0][i]) || 0));
    // secciones que no tienen vista propia se muestran como markdown
    const conocidas = ["Ganchos", "Guion por beats", "Datos", "Puerta"];
    const extras = Object.entries(secs)
      .filter(([k]) => !conocidas.some((c) => k.startsWith(c)))
      .map(([titulo, cuerpo]) => ({ titulo, cuerpo }));
    const notasPuerta = findSection(secs, "Puerta").split("\n").filter((l) => l.startsWith("- ")).map((l) => l.slice(2));
    const intro = md.split(/\n## /)[0].replace(/^# .*\n/, "").replace(/```yaml[\s\S]*?```/, "").trim();
    return {
      file,
      titulo,
      meta,
      intro,
      ganchos: g.rows.map((r) => ({ var: r[0], familia: r[1], voz: r[2], pantalla: r[3], cuadro: r[4] })),
      beats: b.rows.map((r) => ({ n: r[0], t: r[1], voz: r[2], pantalla: r[3], visual: r[4], camara: r[5], sfx: r[6], enfasis: r[7] })),
      fuentes: f.rows.map((r) => ({ dato: r[0], fuente: r[1], verificado: r[2] })),
      puerta,
      notasPuerta,
      extras,
    };
  });

// --- sistema: ganchos, puerta, pilares ---
const sistemaMd = read("contexto/sistema-guiones.md");
const sisSecs = sections(sistemaMd);
const ganchosBanco = (parseTables(findSection(sisSecs, "4."))[0]?.rows || []).map((r) => ({
  familia: r[0], plantilla: r[1], ejemplo: r[2],
}));
const puertaCriterios = (parseTables(findSection(sisSecs, "6."))[0]?.rows || []).map((r) => ({
  id: r[0], nombre: r[1], c0: r[2], c1: r[3], c2: r[4],
}));

const opt = (p) => (existsSync(join(root, p)) ? read(p) : "");
const data = {
  generado: new Date().toISOString(),
  guiones,
  ganchosBanco,
  puertaCriterios,
  docs: {
    sistema: sistemaMd,
    aprendizajes: opt("contexto/aprendizajes.md"),
    registro: opt("contexto/registro-videos.md"),
    ideas: opt("contexto/ideas-agencia.md"),
  },
};

const usuarios = JSON.parse(read("panel/usuarios.json"));
// </script> dentro de un string rompería el HTML
const safe = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const tpl = read("panel/panel.template.html");
const out = tpl
  .replace("/*__DATA__*/null", safe(data))
  .replace("/*__USERS__*/null", safe(usuarios));
if (out === tpl) throw new Error("No se encontraron los marcadores /*__DATA__*/ en la plantilla");
writeFileSync(join(root, "panel/index.html"), out);
// Datos sin usuarios para el admin de xapiensys.com (lo lee en servidor desde GitHub).
writeFileSync(join(root, "panel/data.json"), JSON.stringify(data));
console.log(`panel/index.html listo: ${guiones.length} guiones, ${ganchosBanco.length} familias de gancho, ${puertaCriterios.length} criterios.`);

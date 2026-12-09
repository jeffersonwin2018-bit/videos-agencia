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

// --- agenda: agenda/*.md (una semana por archivo, dos canales) ---
// Formato: "## AAAA-MM-DD · canal", ideas "### estado · id · Título", luego "clave: valor".
// "guion:" abre un bloque de líneas "HABLANTE: texto" hasta la siguiente clave conocida.
const CLAVES_AGENDA = ["gancho", "texto", "guion", "remate", "cta", "envio", "fuente", "verificar"];
const contarPalabras = (t) => (t.match(/[\p{L}\p{N}]+/gu) || []).length;
const parseAgenda = (file) => {
  const md = read(join("agenda", file));
  const meta = parseYamlBlock(md);
  const ideas = [];
  let dia = null;
  let canal = null;
  let idea = null;
  let enGuion = false;
  for (const raw of md.split("\n")) {
    const line = raw.trimEnd();
    const h2 = line.match(/^## (\d{4}-\d{2}-\d{2}) · (\w+)/);
    if (h2) { dia = h2[1]; canal = h2[2].toLowerCase(); idea = null; continue; }
    const h3 = line.match(/^### (elegido|candidato|descartado) · ([\w-]+) · (.+)$/);
    if (h3 && dia) {
      idea = { id: h3[2], canal, dia, estado: h3[1], titulo: h3[3].trim(), guion: [] };
      ideas.push(idea);
      enGuion = false;
      continue;
    }
    if (!idea || !line.trim()) continue;
    if (/^pilar:/.test(line)) {
      for (const par of line.split("|")) {
        const kv = par.trim().match(/^(\w+):\s*(.*)$/);
        if (kv) idea[kv[1]] = /^(puerta|seg)$/.test(kv[1]) ? Number(kv[2]) : kv[2].trim();
      }
      continue;
    }
    const kv = line.match(/^([a-z]+):\s*(.*)$/);
    if (kv && CLAVES_AGENDA.includes(kv[1])) {
      enGuion = kv[1] === "guion";
      if (!enGuion) idea[kv[1]] = kv[2].trim();
      continue;
    }
    if (enGuion) {
      const sp = line.match(/^([A-ZÁÉÍÓÚÑ ]{3,20}):\s*(.*)$/);
      if (sp) idea.guion.push({ quien: sp[1].trim(), texto: sp[2].trim() });
      else if (idea.guion.length) idea.guion[idea.guion.length - 1].texto += " " + line.trim();
    }
  }
  // ideas con ficha completa: completar gancho, guion y fuente desde el guion
  for (const i of ideas) {
    if (!i.ficha) continue;
    const g = guiones.find((x) => x.file === i.ficha);
    if (!g) { console.warn(`agenda: ficha no encontrada ${i.ficha} (${i.id})`); continue; }
    i.fichaId = g.meta.id || g.file;
    if (!i.gancho && g.ganchos[0]) i.gancho = g.ganchos[0].voz;
    if (!i.texto && g.ganchos[0]) i.texto = g.ganchos[0].pantalla;
    if (!i.guion.length) {
      i.guion = g.beats
        .map((b) => (b.voz || "").replace(/\*\*/g, "").trim())
        .filter((v) => v && v !== "—" && !/^[A-Z ]+$/.test(v))
        .flatMap((v) => v.split(/\s+\/\s+(?=[A-ZÁÉÍÓÚÑ ]{3,20}(?: \([^)]*\))?:)/))
        .map((v) => {
          const sp = v.match(/^([A-ZÁÉÍÓÚÑ ]{3,20})(?: \([^)]*\))?:\s*(.*)$/);
          const quien = sp ? sp[1].trim() : "NARRADOR";
          const texto = (sp ? sp[2] : v).replace(/^"(.*)"$/, "$1");
          return { quien, texto };
        });
      i.palabrasDesdeFicha = true;
    }
    const puerta = Object.values(g.puerta).reduce((a, b) => a + b, 0);
    if (puerta) i.puerta = puerta;
  }
  for (const i of ideas) {
    const partes = i.palabrasDesdeFicha ? i.guion.map((l) => l.texto) : [i.gancho, ...i.guion.map((l) => l.texto), i.remate];
    delete i.palabrasDesdeFicha;
    const texto = partes.filter(Boolean).join(" ");
    i.palabras = contarPalabras(texto.replace(/^[A-ZÁÉÍÓÚÑ ]{3,20}:/gm, ""));
  }
  return {
    file,
    inicio: meta.inicio || file.slice(0, 10),
    dias: Number(meta.dias) || 7,
    meta: { min: Number(meta.meta_min) || 3, max: Number(meta.meta_max) || 5 },
    ideas,
  };
};
const agenda = existsSync(join(root, "agenda"))
  ? readdirSync(join(root, "agenda")).filter((f) => /^\d{4}-\d{2}-\d{2}\.md$/.test(f)).sort().map(parseAgenda)
  : [];
{
  const ids = agenda.flatMap((s) => s.ideas.map((i) => i.id));
  const dup = ids.filter((id, k) => ids.indexOf(id) !== k);
  if (dup.length) throw new Error(`agenda: ids repetidos ${dup.join(", ")}`);
}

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
  agenda,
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
console.log(`panel/index.html listo: ${guiones.length} guiones, ${agenda.reduce((n, s) => n + s.ideas.length, 0)} ideas en agenda, ${ganchosBanco.length} familias de gancho, ${puertaCriterios.length} criterios.`);

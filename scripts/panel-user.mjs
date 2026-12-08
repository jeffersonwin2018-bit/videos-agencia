// Crea o cambia un usuario del panel.
// Uso: npm run panel:user -- <usuario> <rol> [contraseña]
//   rol: admin | gerente | colaborador
//   Sin contraseña, genera una aleatoria y la muestra una sola vez.
// Guarda solo el hash (PBKDF2-SHA256, 150k iteraciones) en panel/usuarios.json.
import { pbkdf2Sync, randomBytes } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const [usuario, rol, pass0] = process.argv.slice(2);
const ROLES = ["admin", "gerente", "colaborador"];
if (!usuario || !ROLES.includes(rol)) {
  console.error("Uso: npm run panel:user -- <usuario> <admin|gerente|colaborador> [contraseña]");
  process.exit(1);
}
const pass = pass0 || randomBytes(9).toString("base64url");
const iter = 150000;
const salt = randomBytes(16).toString("hex");
const hash = pbkdf2Sync(pass, salt, iter, 32, "sha256").toString("hex");

const file = join(dirname(fileURLToPath(import.meta.url)), "..", "panel", "usuarios.json");
const db = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : { usuarios: [] };
db.usuarios = db.usuarios.filter((u) => u.usuario !== usuario.toLowerCase());
db.usuarios.push({ usuario: usuario.toLowerCase(), rol, salt, iter, hash });
writeFileSync(file, JSON.stringify(db, null, 2) + "\n");
console.log(`Usuario "${usuario}" (${rol}) guardado.`);
if (!pass0) console.log(`Contraseña generada (cópiala ahora, no se guarda): ${pass}`);
console.log("Ejecuta `npm run panel` para regenerar panel/index.html.");

"""Genera src/costo/codigo.ts con líneas reales del código de este video (se muestran en pantalla)."""
import json
src = open("src/costo/Escenas.tsx", encoding="utf-8").read().splitlines()
lines = [l.replace("\t", "  ")[:58] for l in src if l.strip()][:220]
open("src/costo/codigo.ts", "w", encoding="utf-8").write(
    "// Generado por scripts/costo/codigo.py: líneas reales de Escenas.tsx\nexport const CODIGO: string[] = "
    + json.dumps(lines, ensure_ascii=False, indent=0) + ";\n")
print(len(lines))

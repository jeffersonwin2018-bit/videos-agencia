"""Texto de la locución de 'Cuánto costó este video' y su costo.
El texto incluye su propio precio: se itera hasta que el número dicho coincide con el cobrado."""
import json, sys

TC = 3.47              # S/ por US$ (referencia TuCambista 7-dic-2026)
TOMAS = 2              # tomas de voz planificadas (borrador para medir render + final)
IMG = 5 * 1088 * 1920 / 1e6 * 0.006      # FLUX.2 klein 9B, US$ 0.006 / MP
SFX = 14.9 * 0.002                        # ElevenLabs SFX v3, US$ 0.002 / s (9 efectos)
MUS = 50 * 0.0025                         # Sonilo v1.1, US$ 0.0025 / s

def texto(total_dicho, voz_dicha, escenas_dichas, render):
    return [
        f"Sin cámara. Sin micrófono. Sin editor. Este video costó {total_dicho}.",
        "Este. El que estás viendo. El guion lo escribí yo. Lo demás lo hizo código.",
        f"La voz es una IA. Dos tomas: {voz_dicha} centavos de dólar.",
        "Pero una voz sola no retiene. Entonces, subtítulos que siguen cada palabra. Como esta.",
        f"Las escenas: cinco imágenes generadas, y el movimiento, tres de por código. Con música y efectos, {escenas_dichas} centavos.",
        f"Pero lo caro no fue la plata. Fue el render: {render} minutos de un servidor sufriendo.",
        f"Total: {total_dicho}. Lo único que no se automatiza es el guion.",
        "El guion pasa una puerta de veinte puntos. Menos de quince, no se produce. Este sacó dieciocho.",
        "Sin cámara, sin micrófono, sin editor. Con guion.",
        "¿Hecho por código cuenta como hecho por ti? Te leo.",
    ]

if __name__ == "__main__":
    total_dicho, voz_dicha, escenas_dichas, render = sys.argv[1:5]
    lines = texto(total_dicho, voz_dicha, escenas_dichas, render)
    t = " ".join(lines)
    voz = TOMAS * len(t) * 0.0001
    tot = voz + IMG + SFX + MUS
    print(json.dumps({"chars": len(t), "palabras": len(t.split()), "voz_usd": round(voz, 4),
        "escenas_usd": round(IMG + SFX + MUS, 4), "img": round(IMG,4), "sfx": round(SFX,4), "mus": MUS,
        "total_usd": round(tot, 4), "total_soles": round(tot * TC, 2), "lineas": lines}, ensure_ascii=False, indent=1))

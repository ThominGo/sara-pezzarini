"""Polices du site : versions fixes (graisse 400, opsz 14), bien plus légères que les variables.

Le site n'utilise que la graisse 400 et, pour Bricolage, la taille optique 14 (réglage Figma).
Pour une autre graisse, l'ajouter ici et dans web/src/styles/global.css.
Sources : scripts/fonts-src/*-Variable.woff2  ->  web/public/fonts/*-Regular.woff2
Dépendances : pip install fonttools brotli
"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "scripts/fonts-src", ROOT / "web/public/fonts"

for name, axes in [("BricolageGrotesque", {"opsz": 14, "wght": 400}), ("Lexend", {"wght": 400})]:
    src, out = SRC / f"{name}-Variable.woff2", OUT / f"{name}-Regular.woff2"
    font = instantiateVariableFont(TTFont(src), axes)
    font.flavor = "woff2"
    font.save(out)
    print(out.name, src.stat().st_size // 1024, "->", out.stat().st_size // 1024, "Ko")

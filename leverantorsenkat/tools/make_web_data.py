"""Skapar webbformulärets data från Excel-filerna och Bilaga 1 / Appendix 1.

  assets/data.js     – svenska  (Leverantorsenkat_…xlsx, appendix_sv.py)
  assets/data.en.js  – engelska (Supplier_Security_…xlsx, appendix_en.py)

Kör från mappen leverantorsenkat/:  python tools/make_web_data.py [sv] [en]
"""
import importlib, json, os, sys
from openpyxl import load_workbook

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))

LANGS = {
    "sv": dict(xlsx="Leverantorsenkat_informationssakerhet_CIS_v8.1.xlsx", sheet="Frågeformulär",
               yes="Ja", appendix="appendix_sv", out="data.js"),
    "en": dict(xlsx="Supplier_Security_Self_Assessment_CIS_v8.1.xlsx", sheet="Questionnaire",
               yes="Yes", appendix="appendix_en", out="data.en.js"),
}


def build(lang):
    c = LANGS[lang]
    A = importlib.import_module(c["appendix"])
    ws = load_workbook(os.path.join(ROOT, "downloads", c["xlsx"]), data_only=True)[c["sheet"]]
    questions = []
    for r in range(2, ws.max_row + 1):
        ref = ws.cell(r, 1).value
        if not ref:
            continue
        g = A.D[ref]
        questions.append({
            "ref": ref,
            "section": ws.cell(r, 2).value,
            "control": ws.cell(r, 3).value,
            "safeguards": ws.cell(r, 4).value,
            "ig": ws.cell(r, 5).value,
            "topic": ws.cell(r, 6).value,
            "question": ws.cell(r, 7).value,
            "evidence": ws.cell(r, 8).value,
            "critical": ws.cell(r, 9).value == c["yes"],
            "threat": ws.cell(r, 19).value,
            "guidance": {
                "practice": g["gp"],
                "examples": g["impl"],
                "tech": [list(t) for t in g["tech"]],
                "targets": g.get("rv", ""),
                "refs": g["ref"],
            },
        })
    data = {
        "version": "CIS Controls v8.1 · 2026-12",
        "language": lang,
        "questions": questions,
        "guidance": {
            "title": A.TITLE,
            "intro": [list(x) for x in A.INTRO],
            "principles": A.PRINCIPLES,
            "requirements": A.SWEDISH,
            "references": [list(x) for x in A.REFS],
        },
    }
    out = os.path.join(ROOT, "assets", c["out"])
    with open(out, "w", encoding="utf-8") as f:
        f.write("// Genereras av tools/make_web_data.py – redigera inte för hand.\n")
        f.write("window.ENKAT_DATA = ")
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write(";\n")
    print(f"Skrev {out}: {len(questions)} frågor ({lang})")


for lang in sys.argv[1:] or ["sv", "en"]:
    build(lang)

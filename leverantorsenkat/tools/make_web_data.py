"""Skapar assets/data.js för webbformuläret från den svenska Excel-filen och Bilaga 1.

Kör från repots rot:  python tools/make_web_data.py
"""
import json, os, sys
from openpyxl import load_workbook

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import appendix_sv as A  # noqa: E402

XLSX = os.path.join(ROOT, "downloads", "Leverantorsenkat_informationssakerhet_CIS_v8.1.xlsx")
ws = load_workbook(XLSX, data_only=True)["Frågeformulär"]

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
        "critical": ws.cell(r, 9).value == "Ja",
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
    "questions": questions,
    "guidance": {
        "title": A.TITLE,
        "intro": [list(x) for x in A.INTRO],
        "principles": A.PRINCIPLES,
        "requirements": A.SWEDISH,
        "references": [list(x) for x in A.REFS],
    },
}

out = os.path.join(ROOT, "assets", "data.js")
with open(out, "w", encoding="utf-8") as f:
    f.write("// Genereras av tools/make_web_data.py – redigera inte för hand.\n")
    f.write("window.ENKAT_DATA = ")
    json.dump(data, f, ensure_ascii=False, indent=1)
    f.write(";\n")
print(f"Skrev {out}: {len(questions)} frågor")

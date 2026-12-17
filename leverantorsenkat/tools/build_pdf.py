import sys
from openpyxl import load_workbook
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, Table,
                                TableStyle, KeepTogether, PageBreak, Flowable)
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT

NAVY = colors.HexColor("#003B49")   # IMY Cyprus
INK = colors.HexColor("#000000")    # IMY svart
GREY = colors.HexColor("#4D5F64")
LINE = colors.HexColor("#E1CAB2")   # IMY Grain Brown
PALE = colors.HexColor("#E8EFF1")   # ljus Cyprus-ton
FIELD = colors.HexColor("#F7F0E8")  # ljus Grain Brown-ton
RED = colors.HexColor("#000000")    # kritisk = IMY svart

L = {
"en": dict(
  xlsx="Supplier_Security_Self_Assessment_CIS_v8.1.xlsx", sheet="Questionnaire",
  ap=dict(mod="appendix_en", suffix="_Appendix1.pdf", footer="Appendix 1 – Implementation examples, technology choices and good practice",
          principles="Common principles", reqs="Swedish and European requirements (October 2026)", question="Question:",
          gp="Good practice", impl="Implementation examples", tech="Technology choices", cat="Category",
          ex="Examples (or equivalent)", rv="Targets:", ref="References:", refs="References and guidance"),
  soc_mod="soc_en",

  out="Supplier_Security_Self_Assessment_CIS_v8.1.pdf",
  title="Supplier Information Security Self-Assessment",
  subtitle="ICT services procurement · based on CIS Critical Security Controls v8.1",
  buyer="[Buyer organisation]",
  footer="Supplier Information Security Self-Assessment",
  page="Page",
  intro=[
   ("Purpose","[Buyer organisation] uses this questionnaire to assess the baseline information security of suppliers bidding to provide ICT services. Your answers form part of the tender evaluation, may be verified, and may be incorporated into the contract."),
   ("Scope","Answer for the systems, people and locations that will be used to deliver the services in this procurement, including any subcontractors."),
   ("Who should complete it","A person responsible for information security at your organisation. An authorised signatory must sign the declaration at the end."),
   ("How to complete","Fill in the form electronically in a PDF reader (e.g. Adobe Acrobat Reader) or print it. Select one response per question, describe your current practice, and name the documents you attach as evidence (file name and section). For <b>Partially</b> or <b>No</b>, describe the gap and any planned remediation with dates."),
  ],
  resp_head="Response options",
  resp=[("Yes","Fully implemented for all systems in scope, and evidence can be provided."),
        ("Partially","Implemented for some systems or only partly; describe the gap and the remediation plan."),
        ("No","Not implemented."),
        ("N/A","Does not apply to the services in scope; explain why in the comments.")],
  crit_head="Minimum requirements",
  crit_text="Questions marked <b>CRITICAL</b> (black header) are minimum requirements. Answering <b>No</b> to any of them means the submission will not be accepted, whatever the overall result.",
  sections_head="Structure",
  sections_text="Section A covers core cyber hygiene; section B covers topics specific to ICT service delivery; section C covers controls against the threats most reported in the ENISA Threat Landscape 2026 and recent MITRE ATT&amp;CK prevalence reports. Section D covers SOC and MDR services and is answered only when the procurement covers such a service. Safeguard references follow CIS Controls v8.1 (IG = Implementation Group; IG1 is the essential baseline). <b>Appendix 1</b> at the end of the document describes good practice, implementation examples and technology choices for each question.",
  supp_head="Supplier details",
  supp_fields=["Company legal name","Organisation / registration number","Service(s) in scope of this response",
               "Contact name","Contact title","Contact email","Contact phone","Date completed (YYYY-MM-DD)",
               "Countries where our data will be stored or processed"],
  cert_head="Certifications and attestations",
  cert_cols=["Certification","Held?","Scope, certifying body and expiry date"],
  certs=["ISO/IEC 27001","SOC 2 Type II","Cyber Essentials / Cyber Essentials Plus","Other (please specify)"],
  yes="Yes", no="No",
  section_titles={"A":"Section A – Core cyber hygiene","B":"Section B – ICT service supplementary","C":"Section C – Threat-informed additions","D":"Section D – SOC and MDR services"},
  critical="CRITICAL",
  evidence="Evidence requested",
  threat="Why we ask",
  response="Response",
  opts=[("yes","Yes"),("partial","Partially"),("no","No"),("na","N/A")],
  comments="Supplier comments",
  evref="Evidence reference",
  decl_head="Declaration",
  decl="I confirm that the information in this questionnaire is accurate and complete to the best of my knowledge, and that the supplier will notify [Buyer organisation] of any material change during the procurement and contract period.",
  sign_fields=["Authorised signatory name","Title","Signature","Date"],
),
"sv": dict(
  xlsx="Leverantorsenkat_informationssakerhet_CIS_v8.1.xlsx", sheet="Frågeformulär",
  ap=dict(mod="appendix_sv", suffix="_Bilaga1.pdf", footer="Bilaga 1 – Implementationsexempel, teknikval och god praxis",
          principles="Gemensamma principer", reqs="Koppling till svenska och europeiska krav (oktober 2026)", question="Fråga:",
          gp="Så ser god praxis ut", impl="Implementationsexempel", tech="Teknikval", cat="Kategori",
          ex="Exempel (eller likvärdigt)", rv="Riktvärden:", ref="Referenser:", refs="Referenser och vägledningar"),
  soc_mod="soc_sv",

  out="Leverantorsenkat_informationssakerhet_CIS_v8.1.pdf",
  title="Självskattning av cyberhygien för verksamhetsutövare och leverantörer",
  subtitle="Egen verksamhet eller leverantör · baserad på CIS Critical Security Controls v8.1",
  buyer="[Upphandlande organisation]",
  footer="Självskattning av cyberhygien för verksamhetsutövare och leverantörer",
  page="Sida",
  intro=[
   ("Syfte","[Upphandlande organisation] använder detta frågeformulär för att bedöma grundläggande cyberhygien, i den egna verksamheten eller hos en leverantör av IT-tjänster. Vid upphandling ingår svaren i utvärderingen av anbudet och kan bli en del av avtalet. Vid uppföljning av en leverantör eller självskattning av den egna verksamheten är svaren underlag för förbättringar. Svaren kan komma att verifieras."),
   ("Omfattning","Besvara frågorna för de system, personer och platser som bedömningen omfattar: i den egna verksamheten de som stödjer verksamheten, och hos en leverantör de som används för att leverera tjänsterna, inklusive eventuella underleverantörer."),
   ("Vem ska fylla i","En person med ansvar för informationssäkerhet hos er. En behörig firmatecknare ska underteckna försäkran i slutet."),
   ("Så fyller ni i","Fyll i formuläret digitalt i en PDF-läsare (t.ex. Adobe Acrobat Reader) eller skriv ut det. Välj ett svar per fråga, beskriv nuvarande arbetssätt och ange vilka dokument ni bifogar som underlag (filnamn och avsnitt). Vid svaret <b>Delvis</b> eller <b>Nej</b>, beskriv bristen och eventuella planerade åtgärder med datum."),
  ],
  resp_head="Svarsalternativ",
  resp=[("Ja","Fullt infört för alla system som omfattas, och underlag kan lämnas."),
        ("Delvis","Infört för vissa system eller endast delvis; beskriv bristen och åtgärdsplanen."),
        ("Nej","Inte infört."),
        ("Ej tillämpligt","Gäller inte de tjänster som omfattas; förklara varför i kommentaren.")],
  crit_head="Minimikrav",
  crit_text="Frågor markerade <b>KRITISK</b> (svart rubrikrad) är minimikrav. Svaret <b>Nej</b> på någon av dem innebär att anbudet inte godtas, oavsett resultat i övrigt.",
  sections_head="Struktur",
  sections_text="Del A omfattar grundläggande cyberhygien; del B omfattar områden som är särskilt viktiga vid leverans av IT-tjänster; del C omfattar skydd mot de hot som rapporteras mest i ENISA Threat Landscape 2026 och aktuella rapporter om MITRE ATT&amp;CK-tekniker. Del D omfattar SOC- och MDR-tjänster och besvaras bara när upphandlingen avser en sådan tjänst. Hänvisningarna följer CIS Controls v8.1 (IG = Implementation Group; IG1 är den grundläggande nivån). <b>Bilaga 1</b> sist i dokumentet beskriver god praxis, implementationsexempel och teknikval för varje fråga.",
  supp_head="Leverantörsuppgifter",
  supp_fields=["Företagets juridiska namn","Organisationsnummer","Tjänst(er) som svaret avser",
               "Kontaktperson","Befattning","E-post","Telefon","Datum för ifyllande (ÅÅÅÅ-MM-DD)",
               "Länder där våra data kommer att lagras eller behandlas"],
  cert_head="Certifieringar och intyg",
  cert_cols=["Certifiering","Innehas?","Omfattning, certifieringsorgan och giltighetstid"],
  certs=["ISO/IEC 27001","SOC 2 Type II","Cyber Essentials / Cyber Essentials Plus","Annan (ange vilken)"],
  yes="Ja", no="Nej",
  section_titles={"A":"Del A – Grundläggande cyberhygien","B":"Del B – Tillägg för IT-tjänster","C":"Del C – Hotbaserade tillägg","D":"Del D – SOC- och MDR-tjänster"},
  critical="KRITISK",
  evidence="Efterfrågat underlag",
  threat="Därför frågar vi",
  response="Svar",
  opts=[("yes","Ja"),("partial","Delvis"),("no","Nej"),("na","Ej tillämpligt")],
  comments="Leverantörens kommentarer",
  evref="Hänvisning till underlag",
  decl_head="Försäkran",
  decl="Jag intygar att uppgifterna i detta frågeformulär är korrekta och fullständiga enligt min bästa kännedom, och att leverantören kommer att underrätta [Upphandlande organisation] om väsentliga förändringar under upphandlingen och avtalsperioden.",
  sign_fields=["Behörig firmatecknare (namn)","Befattning","Underskrift","Datum"],
),
}

def st(name, **kw):
    base = dict(fontName="Helvetica", fontSize=9.5, leading=13, textColor=INK, alignment=TA_LEFT)
    base.update(kw); return ParagraphStyle(name, **base)
S = dict(
  title=st("t", fontName="Helvetica-Bold", fontSize=20, leading=24, textColor=NAVY),
  sub=st("s", fontSize=11, leading=15, textColor=GREY),
  h1=st("h1", fontName="Helvetica-Bold", fontSize=14, leading=18, textColor=NAVY, spaceBefore=6, spaceAfter=6),
  h2=st("h2", fontName="Helvetica-Bold", fontSize=11, leading=14, textColor=NAVY, spaceBefore=8, spaceAfter=3),
  body=st("b"),
  label=st("l", fontName="Helvetica-Bold", fontSize=9.5),
  small=st("sm", fontSize=8.5, leading=11, textColor=GREY),
  q=st("q", fontName="Helvetica-Bold", fontSize=10, leading=13.5),
  qhead=st("qh", fontName="Helvetica-Bold", fontSize=10, leading=13, textColor=colors.white),
  qmeta=st("qm", fontSize=8.5, leading=11, textColor=colors.white),
)

def cis_meta(q):
    sg = q['sg'] or ""
    m = ("CIS " + sg) if sg[:1].isdigit() else sg
    if q['ig'] and q['ig'] != "–": m += " · " + q['ig']
    return esc(m)

def esc(s): return (s or "").replace("&","&amp;").replace("<","&lt;").replace(">","&gt;")

class TextField(Flowable):
    def __init__(self, name, width, height, multiline=False, tooltip=""):
        super().__init__(); self.name, self.width, self.height = name, width, height
        self.multiline, self.tooltip = multiline, tooltip
    def wrap(self, aw, ah): return self.width, self.height
    def draw(self):
        self.canv.acroForm.textfield(name=self.name, tooltip=self.tooltip or self.name,
            x=0, y=0, width=self.width, height=self.height, relative=True,
            borderColor=LINE, fillColor=FIELD, textColor=INK, forceBorder=True,
            borderWidth=0.75, fontName="Helvetica", fontSize=9,
            fieldFlags="multiline" if self.multiline else "")

class Radios(Flowable):
    def __init__(self, name, opts, width, tooltip=""):
        super().__init__(); self.name, self.opts, self.width, self.tooltip = name, opts, width, tooltip
        self.height = 14
    def wrap(self, aw, ah): return self.width, self.height
    def draw(self):
        c = self.canv; x = 0
        for val, lab in self.opts:
            c.acroForm.radio(name=self.name, value=val, selected=False, x=x, y=1, size=11,
                             relative=True, buttonStyle="circle", shape="circle",
                             borderColor=GREY, fillColor=colors.white, textColor=NAVY,
                             forceBorder=True, borderWidth=0.75, tooltip=self.tooltip or self.name)
            c.setFont("Helvetica", 9.5); c.setFillColor(INK)
            c.drawString(x + 15, 3, lab)
            x += 15 + c.stringWidth(lab, "Helvetica", 9.5) + 22

def appendix_story(T, rows, CW):
    import importlib
    A = importlib.import_module(T["ap"]["mod"]); X = T["ap"]
    bullet = st("bul", leftIndent=12, bulletIndent=2, spaceAfter=2)
    sec_h = st("sech", fontName="Helvetica-Bold", fontSize=9.5, leading=12, textColor=NAVY, spaceBefore=5, spaceAfter=2)
    small = st("refs", fontSize=8, leading=10.5, textColor=GREY)
    s = []
    s.append(Paragraph(esc(A.TITLE), S["title"]))
    s.append(Spacer(1,4)); s.append(Paragraph(esc(T["title"]), S["sub"])); s.append(Spacer(1,12))
    for lab, txt in A.INTRO:
        s.append(Table([[Paragraph(esc(lab), S["label"]), Paragraph(txt, S["body"])]], colWidths=[42*mm, CW-42*mm],
                       style=[("VALIGN",(0,0),(-1,-1),"TOP"),("LEFTPADDING",(0,0),(-1,-1),0),("BOTTOMPADDING",(0,0),(-1,-1),6)]))
    s.append(Paragraph(esc(X["principles"]), S["h2"]))
    for t in A.PRINCIPLES: s.append(Paragraph(t, bullet, bulletText="•"))
    s.append(Paragraph(esc(X["reqs"]), S["h2"]))
    for t in A.SWEDISH: s.append(Paragraph(t, bullet, bulletText="•"))
    s.append(PageBreak())

    cur = None
    for q in rows:
        d = A.D[q["ref"]]
        sec = q["ref"][0]
        lead = []
        if sec != cur:
            lead.append(Paragraph(esc(T["section_titles"][sec]), S["h1"])); cur = sec
        left = f"{esc(q['ref'])}&nbsp;&nbsp;{esc(q['topic'])}"
        if q["crit"]: left += f"&nbsp;&nbsp;<font color='#E1CAB2' size='8'>[{T['critical']}]</font>"
        meta = cis_meta(q)
        head = Table([[Paragraph(left, S["qhead"]), Paragraph(meta, st('am', fontSize=8, leading=10.5, textColor=colors.white, alignment=2))]],
                     colWidths=[CW*0.6, CW*0.4],
                     style=[("BACKGROUND",(0,0),(-1,-1), RED if q["crit"] else NAVY),("VALIGN",(0,0),(-1,-1),"MIDDLE"),
                            ("LEFTPADDING",(0,0),(-1,-1),7),("RIGHTPADDING",(0,0),(-1,-1),7),("TOPPADDING",(0,0),(-1,-1),5),("BOTTOMPADDING",(0,0),(-1,-1),5)])
        qline = Table([[Paragraph(f"<i>{esc(X['question'])}</i> {esc(q['q'])}", st('aq', fontSize=8.5, leading=11, textColor=GREY))]], colWidths=[CW],
                      style=[("BACKGROUND",(0,0),(-1,-1),PALE),("LEFTPADDING",(0,0),(-1,-1),7),("RIGHTPADDING",(0,0),(-1,-1),7),("TOPPADDING",(0,0),(-1,-1),4),("BOTTOMPADDING",(0,0),(-1,-1),5)])
        gp = [Paragraph(esc(X["gp"]), sec_h)] + [Paragraph(esc(t), bullet, bulletText="•") for t in d["gp"]]
        s.append(KeepTogether(lead + [head, qline] + gp[:3]))
        s += gp[3:]
        s.append(Paragraph(esc(X["impl"]), sec_h))
        s += [Paragraph(esc(t), bullet, bulletText="•") for t in d["impl"]]
        tech = [[Paragraph(f"<b>{esc(X['cat'])}</b>", st('th1', fontSize=8.5, leading=11, textColor=colors.white, fontName='Helvetica-Bold')),
                 Paragraph(f"<b>{esc(X['ex'])}</b>", st('th2', fontSize=8.5, leading=11, textColor=colors.white, fontName='Helvetica-Bold'))]]
        tech += [[Paragraph(esc(k), st('tk', fontSize=8.5, leading=11, fontName='Helvetica-Bold')), Paragraph(esc(v), st('tv', fontSize=8.5, leading=11))] for k,v in d["tech"]]
        tt = Table(tech, colWidths=[45*mm, CW-45*mm], repeatRows=1,
                   style=[("BACKGROUND",(0,0),(-1,0),NAVY),("VALIGN",(0,0),(-1,-1),"TOP"),("LINEBELOW",(0,1),(-1,-1),0.5,LINE),
                          ("LEFTPADDING",(0,0),(-1,-1),6),("TOPPADDING",(0,0),(-1,-1),3),("BOTTOMPADDING",(0,0),(-1,-1),3)])
        s.append(KeepTogether([Paragraph(esc(X["tech"]), sec_h), tt]))
        if d.get("rv"):
            s.append(Spacer(1,5))
            s.append(Table([[Paragraph(f"<b>{esc(X['rv'])}</b> {esc(d['rv'])}", st('rv', fontSize=8.5, leading=11))]], colWidths=[CW],
                           style=[("BACKGROUND",(0,0),(-1,-1),FIELD),("LINEBEFORE",(0,0),(0,-1),2,NAVY),
                                  ("LEFTPADDING",(0,0),(-1,-1),7),("TOPPADDING",(0,0),(-1,-1),4),("BOTTOMPADDING",(0,0),(-1,-1),4)]))
        s.append(Spacer(1,4))
        s.append(Paragraph(f"<b>{esc(X['ref'])}</b> {esc(d['ref'])}", small))
        s.append(Spacer(1,14))

    s.append(KeepTogether([Paragraph(esc(X["refs"]), S["h1"]),
        Table([[Paragraph(esc(n), st('rn', fontSize=8.5, leading=11)), Paragraph(esc(u), st('ru', fontSize=8.5, leading=11, textColor=GREY))] for n,u in A.REFS],
              colWidths=[CW*0.6, CW*0.4], style=[("LINEBELOW",(0,0),(-1,-1),0.5,LINE),("LEFTPADDING",(0,0),(-1,-1),0),("TOPPADDING",(0,0),(-1,-1),3),("BOTTOMPADDING",(0,0),(-1,-1),3)])]))
    return s

def build(lang, appendix_only=False):
    T = L[lang]
    ws = load_workbook(T["xlsx"], data_only=True)[T["sheet"]]
    rows = []
    for r in range(2, ws.max_row + 1):
        ref = ws.cell(r,1).value
        if not ref: continue
        rows.append(dict(ref=ref, control=ws.cell(r,3).value, sg=ws.cell(r,4).value, ig=ws.cell(r,5).value,
                         topic=ws.cell(r,6).value, q=ws.cell(r,7).value, ev=ws.cell(r,8).value,
                         crit=ws.cell(r,9).value == T["yes"], threat=ws.cell(r,19).value))

    W, H = A4
    M = 18*mm
    CW = W - 2*M

    def on_page(c, doc):
        c.saveState()
        c.setStrokeColor(LINE); c.setLineWidth(0.5)
        c.line(M, 14*mm, W-M, 14*mm)
        c.setFont("Helvetica", 8); c.setFillColor(GREY)
        c.drawString(M, 9.5*mm, f"{T['footer']} · {T['buyer']}")
        c.drawRightString(W-M, 9.5*mm, f"{T['page']} {doc.page}")
        c.restoreState()

    out = T["out"]
    if appendix_only:
        out = out.replace(".pdf", T["ap"]["suffix"])
        T = dict(T, footer=T["ap"]["footer"])
    doc = BaseDocTemplate(out, pagesize=A4, leftMargin=M, rightMargin=M, topMargin=16*mm, bottomMargin=20*mm,
                          title=T["title"], author=T["buyer"], subject=T["subtitle"])
    doc.addPageTemplates([PageTemplate(id="p", frames=[Frame(M, 20*mm, CW, H-36*mm, id="f", leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)], onPage=on_page)])

    if appendix_only:
        doc.build(appendix_story(T, rows, CW)); print("built", out); return
    s = []
    s += [Paragraph(esc(T["title"]), S["title"]), Spacer(1,4), Paragraph(esc(T["subtitle"]), S["sub"]), Spacer(1,14)]
    for lab, txt in T["intro"]:
        s.append(Table([[Paragraph(esc(lab), S["label"]), Paragraph(txt, S["body"])]], colWidths=[42*mm, CW-42*mm],
                       style=[("VALIGN",(0,0),(-1,-1),"TOP"),("LEFTPADDING",(0,0),(-1,-1),0),("BOTTOMPADDING",(0,0),(-1,-1),6)]))
    s.append(Paragraph(esc(T["resp_head"]), S["h2"]))
    s.append(Table([[Paragraph(f"<b>{esc(k)}</b>", S["body"]), Paragraph(esc(v), S["body"])] for k,v in T["resp"]],
                   colWidths=[42*mm, CW-42*mm], style=[("VALIGN",(0,0),(-1,-1),"TOP"),("LEFTPADDING",(0,0),(-1,-1),0),("BOTTOMPADDING",(0,0),(-1,-1),3)]))
    s.append(Paragraph(esc(T["crit_head"]), S["h2"])); s.append(Paragraph(T["crit_text"], S["body"]))
    s.append(Paragraph(esc(T["sections_head"]), S["h2"])); s.append(Paragraph(T["sections_text"], S["body"]))
    s.append(PageBreak())

    # Supplier details
    s.append(Paragraph(esc(T["supp_head"]), S["h1"]))
    lw = 62*mm
    data = [[Paragraph(esc(lab), S["label"]), TextField(f"supplier_{i}", CW-lw-6, 18, tooltip=lab)] for i,lab in enumerate(T["supp_fields"])]
    s.append(Table(data, colWidths=[lw, CW-lw], style=[("VALIGN",(0,0),(-1,-1),"MIDDLE"),("LEFTPADDING",(0,0),(-1,-1),0),
             ("TOPPADDING",(0,0),(-1,-1),3),("BOTTOMPADDING",(0,0),(-1,-1),3)]))
    s.append(Paragraph(esc(T["cert_head"]), S["h2"]))
    cw = [58*mm, 30*mm, CW-88*mm]
    data = [[Paragraph(f"<b>{esc(h)}</b>", st('ch', textColor=colors.white, fontName='Helvetica-Bold')) for h in T["cert_cols"]]]
    for i,cert in enumerate(T["certs"]):
        data.append([Paragraph(esc(cert), S["body"]),
                     Radios(f"cert_{i}_held", [("yes",T["yes"]),("no",T["no"])], cw[1]-6, tooltip=cert),
                     TextField(f"cert_{i}_scope", cw[2]-8, 18, tooltip=cert)])
    s.append(Table(data, colWidths=cw, style=[("BACKGROUND",(0,0),(-1,0),NAVY),("VALIGN",(0,0),(-1,-1),"MIDDLE"),
             ("LINEBELOW",(0,1),(-1,-1),0.5,LINE),("TOPPADDING",(0,0),(-1,-1),4),("BOTTOMPADDING",(0,0),(-1,-1),4)]))
    s.append(PageBreak())

    # Questions
    cur = None
    for q in rows:
        sec = q["ref"][0]
        block = []
        if sec != cur:
            if cur is not None: s.append(Spacer(1,6))
            block.append(Paragraph(esc(T["section_titles"][sec]), S["h1"])); cur = sec
            if sec == "D":
                import importlib
                block += [Paragraph(esc(importlib.import_module(T["soc_mod"]).INTRO_D), S["body"]), Spacer(1,8)]
        left = f"{esc(q['ref'])}&nbsp;&nbsp;{esc(q['topic'])}"
        if q["crit"]: left += f"&nbsp;&nbsp;<font color='#E1CAB2' size='8'>[{T['critical']}]</font>"
        meta = cis_meta(q)
        head = Table([[Paragraph(left, S["qhead"]), Paragraph(meta, st('qm2', fontSize=8, leading=10.5, textColor=colors.white, alignment=2))]],
                     colWidths=[CW*0.6, CW*0.4],
                     style=[("BACKGROUND",(0,0),(-1,-1), RED if q["crit"] else NAVY),("VALIGN",(0,0),(-1,-1),"MIDDLE"),
                            ("LEFTPADDING",(0,0),(-1,-1),7),("RIGHTPADDING",(0,0),(-1,-1),7),("TOPPADDING",(0,0),(-1,-1),5),("BOTTOMPADDING",(0,0),(-1,-1),5)])
        inner_w = CW - 14
        body = [
          [Paragraph(esc(q["q"]), S["q"])],
          [Paragraph(f"<b>{esc(T['evidence'])}:</b> {esc(q['ev'])}", S["small"])],
          [Paragraph(f"<b>{esc(T['threat'])}:</b> {esc(q['threat'])}", st('th', fontSize=7.5, leading=10, textColor=GREY))],
          [Table([[Paragraph(f"<b>{esc(T['response'])}</b>", S["label"]), Radios(f"{q['ref']}_response", T["opts"], inner_w-28*mm, tooltip=q['ref'])]],
                 colWidths=[28*mm, inner_w-28*mm], style=[("VALIGN",(0,0),(-1,-1),"MIDDLE"),("LEFTPADDING",(0,0),(-1,-1),0)])],
          [Paragraph(f"<b>{esc(T['comments'])}</b>", S["label"])],
          [TextField(f"{q['ref']}_comments", inner_w, 46, multiline=True, tooltip=f"{q['ref']} {T['comments']}")],
          [Paragraph(f"<b>{esc(T['evref'])}</b>", S["label"])],
          [TextField(f"{q['ref']}_evidence", inner_w, 18, tooltip=f"{q['ref']} {T['evref']}")],
        ]
        bt = Table(body, colWidths=[CW], style=[("BACKGROUND",(0,0),(-1,2),PALE),("BOX",(0,0),(-1,-1),0.75,LINE),
                   ("LEFTPADDING",(0,0),(-1,-1),7),("RIGHTPADDING",(0,0),(-1,-1),7),("TOPPADDING",(0,0),(-1,-1),3),("BOTTOMPADDING",(0,0),(-1,-1),3),
                   ("TOPPADDING",(0,0),(0,0),7),("BOTTOMPADDING",(0,2),(0,2),7),("TOPPADDING",(0,3),(0,3),7),("BOTTOMPADDING",(0,-1),(0,-1),8)])
        block += [head, bt, Spacer(1,10)]
        s.append(KeepTogether(block))

    # Declaration
    s.append(KeepTogether([
        Paragraph(esc(T["decl_head"]), S["h1"]), Paragraph(esc(T["decl"]), S["body"]), Spacer(1,8),
        Table([[Paragraph(esc(lab), S["label"]), TextField(f"sign_{i}", CW-lw-6, 20 if i!=2 else 34, tooltip=lab)] for i,lab in enumerate(T["sign_fields"])],
              colWidths=[lw, CW-lw], style=[("VALIGN",(0,0),(-1,-1),"MIDDLE"),("LEFTPADDING",(0,0),(-1,-1),0),("TOPPADDING",(0,0),(-1,-1),3),("BOTTOMPADDING",(0,0),(-1,-1),3)])
    ]))
    if True:   # bilaga 1 på båda språken
        s.append(PageBreak())
        s += appendix_story(T, rows, CW)
    doc.build(s)
    print("built", out, len(rows), "questions")

for lang in sys.argv[1:] or ["en","sv"]:
    build(lang)
    build(lang, appendix_only=True)

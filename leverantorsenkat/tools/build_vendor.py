from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule, CellIsRule
from openpyxl.comments import Comment

F = "Arial"
BLUE = "1F3A6E"
INPUT = PatternFill("solid", fgColor="FFF2CC")   # vendor input
BUYER = PatternFill("solid", fgColor="E7E6E6")   # buyer use only
HEAD = PatternFill("solid", fgColor=BLUE)
SUB = PatternFill("solid", fgColor="D9E2F3")
thin = Side(style="thin", color="BFBFBF")
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)

def f(bold=False, color="000000", size=10, italic=False):
    return Font(name=F, bold=bold, color=color, size=size, italic=italic)

WRAP = Alignment(wrap_text=True, vertical="top")

C = {
 1: "1 – Inventory and Control of Enterprise Assets",
 2: "2 – Inventory and Control of Software Assets",
 3: "3 – Data Protection",
 4: "4 – Secure Configuration of Enterprise Assets and Software",
 5: "5 – Account Management",
 6: "6 – Access Control Management",
 7: "7 – Continuous Vulnerability Management",
 8: "8 – Audit Log Management",
 9: "9 – Email and Web Browser Protections",
 10: "10 – Malware Defenses",
 11: "11 – Data Recovery",
 13: "13 – Network Monitoring and Defense",
 14: "14 – Security Awareness and Skills Training",
 15: "15 – Service Provider Management",
 16: "16 – Application Software Security",
 17: "17 – Incident Response Management",
 18: "18 – Penetration Testing",
}
SA = "A – Core cyber hygiene"
SB = "B – ICT service supplementary"

# ref, section, control, safeguards, IG, topic, question, evidence, critical, weight
Q = [
("A01",SA,1,"1.1","IG1","Hardware asset inventory",
 "Do you maintain an up-to-date inventory of all hardware assets (end-user devices, servers, network devices and cloud resources) used to deliver the services to us?",
 "Description of the inventory tool or process; date of the last inventory review.","No",4),
("A02",SA,2,"2.1, 2.3","IG1","Software inventory",
 "Do you maintain an inventory of software authorised on assets used to deliver the services, and remove or block unauthorised software?",
 "Software allow-list or inventory policy; tooling used (e.g. MDM, EDR).","No",3),
("A03",SA,3,"3.2 (3.7 IG2)","IG1","Data inventory and classification",
 "Have you identified where our data (including personal data) will be stored and processed, and do you classify data by sensitivity?",
 "Data inventory or data-flow description; data classification policy; storage and processing locations (countries).","No",4),
("A04",SA,4,"4.1","IG1","Secure configuration",
 "Do you apply documented secure configuration baselines (hardening) to all systems used to deliver the services, including changing default credentials and disabling unnecessary services and ports?",
 "Hardening standard (e.g. CIS Benchmarks); configuration compliance report.","No",5),
("A05",SA,10,"10.3","IG1","Removable media",
 "Are autorun/autoplay disabled and the use of removable media (USB drives, external disks) restricted on systems that handle our data?",
 "Device control policy; GPO or MDM configuration.","No",3),
("A06",SA,5,"5.1, 5.3","IG1","Account inventory and leavers",
 "Do you maintain an inventory of all user, administrator and service accounts, review it at least quarterly, and promptly disable accounts of leavers and dormant accounts?",
 "Joiner–mover–leaver procedure; record of the last access review; de-provisioning timeframe for leavers.","No",5),
("A07",SA,6,"6.5","IG1","MFA for administrative access",
 "Is multi-factor authentication (MFA) enforced for all administrative and privileged access to systems used to deliver the services?",
 "Identity provider MFA / conditional-access policy (screenshot or configuration export).","Yes",5),
("A08",SA,6,"6.3, 6.4","IG1","MFA for users and remote access",
 "Is MFA enforced for all users of externally exposed applications and for all remote network access (VPN, remote desktop, cloud consoles)?",
 "MFA policy and scope; list of any exceptions with compensating controls.","Yes",5),
("A09",SA,6,"6.1, 6.2","IG1","Least privilege access",
 "Is access granted on a least-privilege, role basis through a documented approval process, and revoked promptly when no longer needed?",
 "Access management policy; role model; sample access approval and revocation records.","No",4),
("A10",SA,5,"5.4","IG1","Dedicated admin accounts",
 "Are administrative tasks performed only with dedicated administrator accounts, separate from accounts used for email, web browsing and daily work?",
 "Privileged access policy; privileged access management (PAM) tooling, if any.","No",4),
("A11",SA,7,"7.1, 7.2 (7.5, 7.6 IG2)","IG1","Vulnerability management",
 "Do you have a documented vulnerability management process, including regular internal and external vulnerability scanning and risk-based remediation timeframes?",
 "Vulnerability management policy with remediation timeframes; summary of the latest scan (counts of critical/high findings).","Yes",5),
("A12",SA,7,"7.3, 7.4","IG1","Patch management",
 "Are operating system and application security patches applied in a timely and consistent way, with a defined maximum timeframe for critical patches?",
 "Patch policy with timeframes; current patch compliance metrics.","Yes",5),
("A13",SA,8,"8.1, 8.2, 8.3 (8.10 IG2)","IG1","Audit log collection",
 "Do you collect audit logs from systems used to deliver the services (authentication events, administrative actions, network and security devices) and retain them for at least 90 days?",
 "Logging standard; retention settings; log platform or SIEM used.","No",4),
("A14",SA,8,"8.11","IG2","Log review and monitoring",
 "Are logs actively reviewed or monitored (e.g. SIEM alerting, SOC or MDR service) to detect suspicious activity?",
 "Monitoring procedure; SOC/MDR arrangement and hours of coverage; key alert use cases.","No",4),
("A15",SA,9,"9.5 (IG2), 9.7 (IG3)","IG2","Email protection",
 "Do you have email protections in place, such as anti-phishing and anti-malware filtering, and SPF, DKIM and DMARC on your email domains?",
 "Email security product in use; DMARC policy setting (p=quarantine or p=reject).","No",5),
("A16",SA,9,"9.2","IG1","DNS filtering",
 "Do you use DNS filtering to block access to known malicious domains from systems used to deliver the services?",
 "DNS filtering service in use and scope of coverage.","No",3),
("A17",SA,13,"13.1","IG2","Network monitoring",
 "Do you centrally monitor network traffic and security events for signs of compromise (e.g. unusual outbound connections, lateral movement)?",
 "Network monitoring / IDS / NDR tooling; alerting and escalation process.","No",3),
("A18",SA,14,"14.1, 14.2","IG1","Security awareness training",
 "Do all staff with access to our data or systems complete security awareness training at least annually, covering phishing and social engineering?",
 "Training programme description; completion rate for the last 12 months; phishing simulation results.","No",4),
("A19",SA,14,"14.9","IG2","Role-specific training",
 "Do staff in privileged, IT operations and development roles receive additional role-specific security training?",
 "Training matrix by role; examples of courses completed.","No",3),
("A20",SA,17,"17.1, 17.2, 17.3 (17.4 IG2)","IG1","Incident response and notification",
 "Do you have a documented and tested incident response process with named roles, and will you notify us of security incidents affecting our data or services within an agreed timeframe?",
 "Incident response plan (summary); date of the last exercise; committed customer notification timeframe (hours).","Yes",5),
("B01",SB,11,"11.1, 11.2, 11.4","IG1","Backups",
 "Do you perform automated backups of systems and data used for the services, with at least one copy isolated from production (offline or immutable)?",
 "Backup policy; backup frequency; how the isolated copy is protected.","Yes",5),
("B02",SB,11,"11.5","IG2","Recovery testing",
 "Do you test restoration from backup at least annually, and do tested recovery times meet the agreed RTO and RPO for the services?",
 "Date and result of the last restore test; stated RTO and RPO.","No",4),
("B03",SB,15,"15.1 (15.2 IG2)","IG1","Subcontractors and sub-processors",
 "Do you maintain an inventory of subcontractors and sub-processors involved in delivering the services, and assess their security before and during engagement?",
 "List of sub-processors with locations; supplier security assessment process.","No",4),
("B04",SB,3,"3.10, 3.11","IG2","Encryption",
 "Is our data encrypted in transit and at rest, using current industry-standard algorithms and managed keys?",
 "Encryption standards (e.g. TLS 1.2+, AES-256); key management approach.","No",4),
("B05",SB,16,"16.1","IG2","Secure development",
 "If software is developed as part of the services, do you follow a secure development process (e.g. code review, dependency scanning, security testing)? Answer N/A if no development is involved.",
 "Secure development policy; tools used for code and dependency scanning.","No",4),
("B06",SB,18,"18.1, 18.2","IG2","Penetration testing",
 "Are the systems used to deliver the services subject to independent penetration testing at least annually, with findings tracked to remediation?",
 "Latest penetration test executive summary or attestation letter; remediation status of findings.","No",3),
]

SC = "C – Threat-informed additions"
Q += [
("C01",SC,10,"10.1, 10.2 (10.7 IG2)","IG1","Endpoint detection and response",
 "Is endpoint detection and response (EDR) or behaviour-based anti-malware deployed on all servers and end-user devices used to deliver the services, with tamper protection enabled and alerts handled around the clock?",
 "EDR product and coverage (% of servers and endpoints); tamper protection setting; who responds to alerts and when (in-house SOC or MDR, 24/7?).","Yes",5),
("C02",SC,6,"6.5 (phishing-resistant MFA goes beyond the CIS baseline)","IG1","Phishing-resistant MFA and reset verification",
 "Is phishing-resistant MFA (e.g. FIDO2 security keys or passkeys) required for administrative and remote access, and does your service desk verify identity reliably before resetting passwords or MFA?",
 "MFA methods allowed per account type; service desk identity verification procedure for password and MFA resets.","No",5),
("C03",SC,7,"7.2, 7.7 (7.7 IG2)","IG1","Exploitation-driven patching",
 "Do you prioritise remediation by known exploitation (e.g. CISA KEV, EPSS), with fixed timeframes for internet-facing systems, and do you regularly scan your external attack surface for exposed services?",
 "Remediation timeframes for known-exploited vulnerabilities on internet-facing systems; external attack surface scanning method and frequency.","No",5),
("C04",SC,8,"8.2, 8.11 (8.11 IG2)","IG1","Cloud and Microsoft 365 tenant security",
 "In cloud and SaaS tenants used for the services (e.g. Microsoft 365, Google Workspace, AWS, Azure), are audit logs enabled and monitored, are external email auto-forwarding and suspicious mailbox rules blocked or alerted on, and is access to cloud storage restricted and logged?",
 "Tenant audit log settings and retention; auto-forwarding policy; alerting on mailbox rules and bulk downloads from cloud storage.","No",4),
("C05",SC,13,"13.1 (IG2), 3.13 (IG3)","IG2","Exfiltration detection",
 "Do you detect and limit large or unusual outbound data transfers from systems holding our data (e.g. egress filtering, DLP, alerts on uploads to unapproved cloud services)?",
 "Egress filtering approach; DLP or exfiltration alerting in place; example alert use cases.","No",4),
("C06",SC,13,"No direct CIS v8.1 safeguard","–","DDoS resilience",
 "Are the internet-facing parts of the services protected against distributed denial-of-service (DDoS) attacks, and are availability commitments documented for such events?",
 "DDoS protection service and scope; availability targets and response commitments during an attack.","No",3),
("C07",SC,16,"16.4, 16.5 (IG2)","IG2","Software supply chain",
 "If software is developed or deployed as part of the services, do you keep an inventory (e.g. SBOM) of third-party components and verify their integrity and provenance before use? Answer N/A if not applicable.",
 "SBOM practice; dependency scanning and integrity checks (e.g. signed packages, pinned versions, private registries).","No",4),
]

THREAT = {
"A01":"Unknown assets go unpatched – ENISA ETL 2026: exploitation ~60% of known intrusion vectors",
"A02":"T1219 Remote Access Tools (Picus 2026 top 10); T1105 Ingress Tool Transfer",
"A03":"T1530 Data from Cloud Storage; ENISA ETL 2026: exfiltration in ~73% of ransomware cases",
"A04":"ENISA ETL 2026: misconfiguration/accidental exposure ~21% of known intrusion vectors",
"A05":"T1091 Replication Through Removable Media; T1052 Exfiltration Over Physical Medium",
"A06":"T1078 Valid Accounts",
"A07":"T1078.004 Cloud Accounts (Red Canary 2026 #1)",
"A08":"T1078.004 Cloud Accounts; T1133 External Remote Services",
"A09":"T1078 Valid Accounts – limits impact of a compromised account",
"A10":"T1078 Valid Accounts; T1555 Credentials from Password Stores (Picus 2026 #3)",
"A11":"T1190 Exploit Public-Facing Application; M-Trends 2026: exploits 32% of initial vectors",
"A12":"T1190 Exploit Public-Facing Application; ENISA ETL 2026: exploitation ~60% of known intrusion vectors",
"A13":"Detection of T1078, T1059; M-Trends 2026: median dwell time 14 days",
"A14":"Detection of T1114.003 Email Forwarding Rule and T1564.008 Email Hiding Rules (Red Canary 2026 top 10)",
"A15":"T1566 Phishing; ENISA ETL 2026: phishing ~78% of social-engineering cases",
"A16":"T1071 Application Layer Protocol (Picus 2026 #5); T1566.002 Spearphishing Link",
"A17":"T1071 Application Layer Protocol; T1041 Exfiltration Over C2 Channel",
"A18":"T1566 Phishing; T1204.004 Malicious Copy and Paste / ClickFix (Red Canary 2026 top 10)",
"A19":"T1195 Supply Chain Compromise; T1078 Valid Accounts",
"A20":"M-Trends 2026: access handed to a second threat group in a median of 22 seconds",
"B01":"T1486 Data Encrypted for Impact (Picus 2026 #10); T1490 Inhibit System Recovery",
"B02":"T1486 Data Encrypted for Impact; T1490 Inhibit System Recovery",
"B03":"T1199 Trusted Relationship; ENISA ETL 2026: third-party and supply-chain incidents",
"B04":"T1530 Data from Cloud Storage; T1040 Network Sniffing",
"B05":"T1195.001 Compromise Software Dependencies and Development Tools",
"B06":"T1190 Exploit Public-Facing Application – validates real exposure",
"C01":"T1055 Process Injection (Picus #1), T1059 Command and Scripting Interpreter, T1562 Impair Defenses, T1036 Masquerading, T1547 Autostart, T1047 WMI, T1027 Obfuscation",
"C02":"T1078.004 Cloud Accounts; T1621 MFA Request Generation; T1566.004 Spearphishing Voice",
"C03":"T1190 Exploit Public-Facing Application; T1133 External Remote Services; ENISA ETL 2026 recommends KEV/EPSS prioritisation",
"C04":"T1078.004 Cloud Accounts; T1114.003 Email Forwarding Rule; T1564.008 Email Hiding Rules; T1530 Data from Cloud Storage",
"C05":"T1041 Exfiltration Over C2 Channel; T1567 Exfiltration Over Web Service; ENISA ETL 2026: exfiltration in ~73% of ransomware cases",
"C06":"T1498 Network Denial of Service; ENISA ETL 2026: DDoS ~51% of recorded activity",
"C07":"T1195.001 Compromise Software Dependencies and Development Tools; ENISA ETL 2026: tampered npm packages and libraries",
}
SUBC = PatternFill("solid", fgColor="E2EFDA")

from soc_en import SD, Q_D, THREAT_D
Q += Q_D
THREAT.update(THREAT_D)
SUBD = PatternFill("solid", fgColor="FCE4D6")
INC = "Summary!$C$8"   # Section D included (Yes/No)

wb = Workbook()

# ---------------- Instructions ----------------
ins = wb.active
ins.title = "Instructions"
ins.sheet_view.showGridLines = False
ins.column_dimensions["A"].width = 3
ins.column_dimensions["B"].width = 28
ins.column_dimensions["C"].width = 95
r = 2
ins.cell(r,2,"Supplier Information Security Self-Assessment").font = f(True, BLUE, 16); r += 1
ins.cell(r,2,"ICT services procurement · based on CIS Critical Security Controls v8.1").font = f(False,"595959",11); r += 2

def para(label, text, bold_label=True):
    global r
    ins.cell(r,2,label).font = f(bold_label)
    c = ins.cell(r,3,text); c.font = f(); c.alignment = WRAP
    ins.cell(r,2).alignment = WRAP
    r += 1

para("Purpose", "[Buyer organisation] uses this questionnaire to assess the baseline information security of suppliers bidding to provide ICT services. Your answers form part of the tender evaluation and may be verified, and may be incorporated into the contract.")
para("Scope", "Answer for the systems, people and locations that will be used to deliver the services in this procurement, including any subcontractors.")
para("Who should complete it", "A person responsible for information security at your organisation. An authorised signatory must sign the declaration on the 'Supplier details' sheet.")
r += 1
ins.cell(r,2,"How to complete").font = f(True, BLUE, 12); r += 1
steps = [
 "1. Fill in the 'Supplier details' sheet.",
 "2. On the 'Questionnaire' sheet, choose a response for every question from the drop-down in the Response column.",
 "3. Describe your current practice in 'Supplier comments'. For 'Partially' or 'No', describe the gap and any planned remediation with dates.",
 "4. In 'Evidence reference', name the documents you attach (file name and section). Do not paste confidential documents into the workbook.",
 "5. Leave grey columns and the 'Summary' sheet unchanged; they are for the buyer's evaluation.",
]
for s in steps:
    c = ins.cell(r,3,s); c.font = f(); c.alignment = WRAP; r += 1
r += 1
ins.cell(r,2,"Response options").font = f(True, BLUE, 12); r += 1
for k,v in [("Yes","Fully implemented for all systems in scope, and evidence can be provided."),
            ("Partially","Implemented for some systems or only partly; describe the gap and the remediation plan."),
            ("No","Not implemented."),
            ("N/A","Does not apply to the services in scope; explain why in the comments.")]:
    para(k, v)
r += 1
ins.cell(r,2,"Colour legend").font = f(True, BLUE, 12); r += 1
for fill, lab, txt in [(INPUT,"Yellow","Supplier input – please complete."),
                       (BUYER,"Grey","Buyer use only – do not edit."),
                       (None,"White","Fixed text or calculated – do not edit.")]:
    c = ins.cell(r,2,lab); c.font = f(True); c.border = BOX
    if fill: c.fill = fill
    ins.cell(r,3,txt).font = f(); r += 1
r += 1
ins.cell(r,2,"Example of a completed row").font = f(True, BLUE, 12); r += 1
for k,v in [("Question","A07 – Is MFA enforced for all administrative and privileged access…?"),
            ("Response","Partially"),
            ("Supplier comments","MFA enforced via Entra ID conditional access for all cloud admin roles. Two legacy on-prem servers use local admin accounts without MFA; migration to PAM with MFA planned for 2026-12-31."),
            ("Evidence reference","Attachment 3 – Access Control Policy v2.1, section 4.2; Attachment 4 – conditional access export.")]:
    c1 = ins.cell(r,2,k); c1.font = f(True)
    c = ins.cell(r,3,v); c.font = f(italic=True); c.alignment = WRAP
    if k != "Question": c.fill = INPUT
    r += 1
r += 1
ins.cell(r,2,"Evaluation (buyer)").font = f(True, BLUE, 12); r += 1
para("Scoring", "Yes = 1, Partially = 0.5, No = 0; N/A is excluded. Each question has a weight of 1–5. The overall score is achieved weighted points as a share of the maximum for answered questions.")
para("Critical questions", "Questions marked Critical = Yes are minimum requirements. A 'No' on any of them rates the submission as not acceptable, whatever the overall score.")
para("Framework note", "Safeguard references follow CIS Controls v8.1. IG = Implementation Group (IG1 is the essential baseline, IG2/IG3 are more advanced). Section A covers core cyber hygiene; section B adds topics specific to ICT service delivery; section C adds controls against the threats most reported in the ENISA Threat Landscape 2026 and recent MITRE ATT&CK prevalence reports (Red Canary, Picus, Mandiant M-Trends 2026). The Threat relevance column on the Questionnaire sheet shows the threat each question addresses.")
para("Section D – SOC and MDR", "Section D is answered only when the procurement covers a SOC or MDR service. It measures the ability to detect and handle attacks in the buyer's environment and is based on SOC-CMM, MITRE's 11 Strategies of a World-Class Cybersecurity Operations Center and the requirements of the Swedish Cybersecurity Act. On the Summary sheet, choose whether section D is included in the evaluation.")

# ---------------- Supplier details ----------------
sd = wb.create_sheet("Supplier details")
sd.sheet_view.showGridLines = False
sd.column_dimensions["A"].width = 3
sd.column_dimensions["B"].width = 42
sd.column_dimensions["C"].width = 60
sd.column_dimensions["D"].width = 40
r = 2
sd.cell(r,2,"Supplier details").font = f(True, BLUE, 14); r += 2
def field(label, note=None):
    global r
    c = sd.cell(r,2,label); c.font = f(True); c.alignment = WRAP; c.border = BOX
    v = sd.cell(r,3); v.fill = INPUT; v.border = BOX; v.font = f(); v.alignment = WRAP
    if note: sd.cell(r,4,note).font = f(color="7F7F7F", italic=True)
    r += 1
for lab, note in [("Company legal name",None),("Organisation / registration number",None),
                  ("Service(s) in scope of this response",None),("Contact name",None),("Contact title",None),
                  ("Contact email",None),("Contact phone",None),("Date completed","YYYY-MM-DD"),
                  ("Countries where our data will be stored or processed",None)]:
    field(lab, note)
r += 1
sd.cell(r,2,"Certifications and attestations").font = f(True, BLUE, 12); r += 1
hdrs = ["Certification","Held? (Yes / No)","Scope, certifying body and expiry date"]
for i,h in enumerate(hdrs):
    c = sd.cell(r,2+i,h); c.font = f(True,"FFFFFF"); c.fill = HEAD; c.border = BOX
r += 1
cert_start = r
for cert in ["ISO/IEC 27001","SOC 2 Type II","Cyber Essentials / Cyber Essentials Plus","Other (please specify)"]:
    c = sd.cell(r,2,cert); c.font = f(); c.border = BOX
    for col in (3,4):
        x = sd.cell(r,col); x.fill = INPUT; x.border = BOX; x.font = f(); x.alignment = WRAP
    r += 1
dv_yn = DataValidation(type="list", formula1='"Yes,No"', allow_blank=True)
sd.add_data_validation(dv_yn); dv_yn.add(f"C{cert_start}:C{r-1}")
r += 1
sd.cell(r,2,"Declaration").font = f(True, BLUE, 12); r += 1
c = sd.cell(r,2,"I confirm that the information in this questionnaire is accurate and complete to the best of my knowledge, and that the supplier will notify [Buyer organisation] of any material change during the procurement and contract period.")
c.font = f(); c.alignment = WRAP
sd.merge_cells(start_row=r,start_column=2,end_row=r,end_column=4)
sd.row_dimensions[r].height = 42; r += 1
for lab in ["Authorised signatory name","Title","Signature","Date"]:
    field(lab)

# ---------------- Questionnaire ----------------
qs = wb.create_sheet("Questionnaire")
headers = ["Ref","Section","CIS Control","CIS v8.1 safeguard(s)","IG","Topic","Question","Evidence requested",
           "Critical","Weight","Response","Supplier comments","Evidence reference",
           "Score","Weighted score","Max weighted","Evaluator verdict","Evaluator notes","Threat relevance (ENISA ETL 2026 / MITRE ATT&CK / SOC-CMM)","Included in evaluation"]
widths = [6,16,26,16,6,20,55,40,9,8,13,45,30,8,10,10,18,35,50,11]
for i,(h,w) in enumerate(zip(headers,widths),1):
    c = qs.cell(1,i,h); c.font = f(True,"FFFFFF"); c.alignment = Alignment(wrap_text=True, vertical="center")
    c.border = BOX
    c.fill = HEAD
    qs.column_dimensions[c.column_letter].width = w
for col in (11,12,13): qs.cell(1,col).fill = PatternFill("solid", fgColor="BF8F00")
for col in (17,18): qs.cell(1,col).fill = PatternFill("solid", fgColor="595959")
qs.cell(1,19).fill = PatternFill("solid", fgColor="375623")
qs.cell(1,20).fill = PatternFill("solid", fgColor="595959")
qs.row_dimensions[1].height = 32

first = 2
for i,q in enumerate(Q):
    rr = first + i
    ref,sec,ctl,sg,ig,topic,question,ev,crit,w = q
    vals = [ref,sec,C[ctl],sg,ig,topic,question,ev,crit,w]
    for j,v in enumerate(vals,1):
        c = qs.cell(rr,j,v); c.font = f(); c.alignment = WRAP; c.border = BOX
    qs.cell(rr,10).font = f(color="0000FF")  # weight = adjustable input
    qs.cell(rr,9).font = f(color="0000FF", bold=(crit=="Yes"))
    for col in (11,12,13):
        c = qs.cell(rr,col); c.fill = INPUT; c.border = BOX; c.font = f(); c.alignment = WRAP
    qs.cell(rr,14,f'=IF(K{rr}="Yes",1,IF(K{rr}="Partially",0.5,IF(K{rr}="No",0,"")))')
    qs.cell(rr,20,f'=IF(OR(LEFT($A{rr},1)<>"D",{INC}="Yes"),1,0)')
    qs.cell(rr,15,f'=IF(OR(N{rr}="",T{rr}=0),"",N{rr}*J{rr})')
    qs.cell(rr,16,f'=IF(OR(N{rr}="",T{rr}=0),"",J{rr})')
    for col in (14,15,16):
        c = qs.cell(rr,col); c.font = f(); c.border = BOX; c.alignment = Alignment(vertical="top", horizontal="center")
        c.number_format = "0.0"
    for col in (17,18):
        c = qs.cell(rr,col); c.fill = BUYER; c.border = BOX; c.font = f(); c.alignment = WRAP
    if sec == SB:
        qs.cell(rr,1).fill = SUB
    if sec == SC: qs.cell(rr,1).fill = SUBC
    if sec == SD: qs.cell(rr,1).fill = SUBD
    c = qs.cell(rr,19,THREAT[ref]); c.font = f(size=9, color="404040"); c.alignment = WRAP; c.border = BOX
    c = qs.cell(rr,20); c.font = f(); c.border = BOX; c.alignment = Alignment(vertical="top", horizontal="center")
last = first + len(Q) - 1

dv_resp = DataValidation(type="list", formula1='"Yes,Partially,No,N/A"', allow_blank=True,
                         showErrorMessage=True, errorTitle="Invalid response",
                         error="Choose Yes, Partially, No or N/A.")
dv_ver = DataValidation(type="list", formula1='"Accepted,Clarification needed,Not accepted"', allow_blank=True)
dv_crit = DataValidation(type="list", formula1='"Yes,No"', allow_blank=False)
dv_w = DataValidation(type="whole", operator="between", formula1="1", formula2="5")
for dv in (dv_resp, dv_ver, dv_crit, dv_w): qs.add_data_validation(dv)
dv_resp.add(f"K{first}:K{last}"); dv_ver.add(f"Q{first}:Q{last}")
dv_crit.add(f"I{first}:I{last}"); dv_w.add(f"J{first}:J{last}")

rng = f"K{first}:K{last}"
qs.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"Yes"'], fill=PatternFill("solid", fgColor="C6EFCE")))
qs.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"Partially"'], fill=PatternFill("solid", fgColor="FFEB9C")))
qs.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"No"'], fill=PatternFill("solid", fgColor="FFC7CE")))
qs.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"N/A"'], fill=PatternFill("solid", fgColor="EDEDED")))
qs.conditional_formatting.add(f"A{first}:A{last}", FormulaRule(formula=[f'AND($I{first}="Yes",$K{first}="No")'],
                              fill=PatternFill("solid", fgColor="FF0000"), font=Font(name=F, color="FFFFFF", bold=True)))
qs.cell(1,9).comment = Comment("Buyer setting: Yes = minimum requirement. A 'No' makes the submission not acceptable.", "Buyer")
qs.cell(1,10).comment = Comment("Buyer setting: importance 1 (low) to 5 (high). Adjust before sending if needed.", "Buyer")
qs.freeze_panes = "H2"
qs.auto_filter.ref = f"A1:T{last}"
qs.sheet_view.zoomScale = 90

# ---------------- Summary ----------------
sm = wb.create_sheet("Summary")
sm.sheet_view.showGridLines = False
sm.column_dimensions["A"].width = 3
sm.column_dimensions["B"].width = 50
sm.column_dimensions["C"].width = 18
sm.column_dimensions["D"].width = 14
sm.column_dimensions["E"].width = 14
sm.column_dimensions["F"].width = 14
K = f"Questionnaire!$K${first}:$K${last}"
I = f"Questionnaire!$I${first}:$I${last}"
O = f"Questionnaire!$O${first}:$O${last}"
P = f"Questionnaire!$P${first}:$P${last}"
Cc = f"Questionnaire!$C${first}:$C${last}"
Ss = f"Questionnaire!$B${first}:$B${last}"
T = f"Questionnaire!$T${first}:$T${last}"
r = 2
sm.cell(r,2,"Evaluation summary (buyer use)").font = f(True, BLUE, 14); r += 1
sm.cell(r,2,"Calculated from the Questionnaire sheet. Thresholds below can be adjusted.").font = f(color="7F7F7F", italic=True); r += 2

def kv(label, val, fmt=None, bold=False, inp=False):
    global r
    a = sm.cell(r,2,label); a.font = f(bold); a.border = BOX
    b = sm.cell(r,3,val); b.font = f(bold, color="0000FF" if inp else "000000"); b.border = BOX
    b.alignment = Alignment(horizontal="right")
    if fmt: b.number_format = fmt
    if inp: b.fill = INPUT
    row = r; r += 1; return row

sm.cell(r,2,"Rating thresholds").font = f(True, BLUE, 12); r += 1
hi = kv("Acceptable – minimum overall score", 0.80, "0%", inp=True)
lo = kv("Conditional – minimum overall score (remediation plan required)", 0.55, "0%", inp=True)
inc = kv("Section D (SOC and MDR) included in the evaluation", "No", inp=True)
assert inc == 8, inc
dv_inc = DataValidation(type="list", formula1='"Yes,No"', allow_blank=False)
sm.add_data_validation(dv_inc); dv_inc.add(f"C{inc}")
sm.cell(inc,4,"Choose Yes when the procurement covers a SOC or MDR service.").font = f(color="7F7F7F", italic=True)
r += 1
sm.cell(r,2,"Results").font = f(True, BLUE, 12); r += 1
tot = kv("Questions included", f"=SUM({T})")
ny = kv("Yes", f'=COUNTIFS({K},"Yes",{T},1)')
npar = kv("Partially", f'=COUNTIFS({K},"Partially",{T},1)')
nno = kv("No", f'=COUNTIFS({K},"No",{T},1)')
nna = kv("N/A", f'=COUNTIFS({K},"N/A",{T},1)')
nun = kv("Unanswered", f"=C{tot}-C{ny}-C{npar}-C{nno}-C{nna}")
cno = kv("Critical questions answered No", f'=COUNTIFS({I},"Yes",{K},"No",{T},1)')
cpa = kv("Critical questions answered Partially", f'=COUNTIFS({I},"Yes",{K},"Partially",{T},1)')
sc = kv("Overall weighted score", f'=IFERROR(SUM({O})/SUM({P}),0)', "0%", bold=True)
sa = kv("Section A score – core cyber hygiene", f'=IFERROR(SUMIFS({O},{Ss},"{SA}")/SUMIFS({P},{Ss},"{SA}"),0)', "0%")
sb = kv("Section B score – ICT service supplementary", f'=IFERROR(SUMIFS({O},{Ss},"{SB}")/SUMIFS({P},{Ss},"{SB}"),0)', "0%")
kv("Section C score – threat-informed additions", f'=IFERROR(SUMIFS({O},{Ss},"{SC}")/SUMIFS({P},{Ss},"{SC}"),0)', "0%")
kv("Section D score – SOC and MDR", f'=IF(C{inc}="Yes",IFERROR(SUMIFS({O},{Ss},"{SD}")/SUMIFS({P},{Ss},"{SD}"),0),"Not included")', "0%")
rt = kv("Rating", f'=IF(C{nun}>0,"Incomplete – unanswered questions",IF(C{cno}>0,"Not acceptable – critical requirement not met",IF(C{sc}>=C{hi},"Acceptable",IF(C{sc}>=C{lo},"Conditional – remediation plan required","Not acceptable"))))', bold=True)
sm.cell(rt,3).alignment = Alignment(horizontal="left", wrap_text=True)
sm.merge_cells(start_row=rt,start_column=3,end_row=rt,end_column=6)
sm.row_dimensions[rt].height = 28
sm.conditional_formatting.add(f"C{rt}", FormulaRule(formula=[f'LEFT($C${rt},10)="Acceptable"'], fill=PatternFill("solid", fgColor="C6EFCE")))
sm.conditional_formatting.add(f"C{rt}", FormulaRule(formula=[f'LEFT($C${rt},11)="Conditional"'], fill=PatternFill("solid", fgColor="FFEB9C")))
sm.conditional_formatting.add(f"C{rt}", FormulaRule(formula=[f'LEFT($C${rt},14)="Not acceptable"'], fill=PatternFill("solid", fgColor="FFC7CE")))
r += 1
sm.cell(r,2,"Score by CIS Control").font = f(True, BLUE, 12); r += 1
for i,h in enumerate(["CIS Control","Questions","Achieved","Maximum","Score"]):
    c = sm.cell(r,2+i,h); c.font = f(True,"FFFFFF"); c.fill = HEAD; c.border = BOX
r += 1
for k in sorted(C):
    sm.cell(r,2,C[k])
    sm.cell(r,3,f'=COUNTIFS({Cc},B{r},{T},1)')
    sm.cell(r,4,f'=SUMIFS({O},{Cc},B{r})')
    sm.cell(r,5,f'=SUMIFS({P},{Cc},B{r})')
    sm.cell(r,6,f'=IF(E{r}=0,"–",D{r}/E{r})')
    for col in range(2,7):
        c = sm.cell(r,col); c.font = f(); c.border = BOX
    sm.cell(r,4).number_format = "0.0"; sm.cell(r,5).number_format = "0.0"
    sm.cell(r,6).number_format = "0%"; sm.cell(r,6).alignment = Alignment(horizontal="right")
    r += 1

for ws in wb.worksheets:
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
qs.print_title_rows = "1:1"

wb.save("Supplier_Security_Self_Assessment_CIS_v8.1.xlsx")
print("rows", first, last)

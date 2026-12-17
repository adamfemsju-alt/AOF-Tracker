/* Leverantörsenkät / Supplier questionnaire – körs helt i webbläsaren. Inga uppgifter skickas någonstans.
   Runs entirely in the browser. No data is sent anywhere.
   Språket styrs av <html lang="sv|en">; texterna finns i STR nedan. */
(function () {
  "use strict";

  var LANG = (document.documentElement.lang || "sv").slice(0, 2) === "en" ? "en" : "sv";
  var D = window.ENKAT_DATA;
  var CFG = window.ENKAT_CONFIG || {};
  var Q = D.questions;
  var FORMAT = "leverantorsenkat-cis81";
  var STORE_KEY = "leverantorsenkat-cis81-v1" + (LANG === "en" ? "-en" : "");

  // Svarsvärden per språk, i samma ordning (ja, delvis, nej, ej tillämpligt). Värdena matchar respektive Excel-fil.
  var RESP_ALL = {
    sv: ["Ja", "Delvis", "Nej", "Ej tillämpligt"],
    en: ["Yes", "Partially", "No", "N/A"]
  };
  var RV = RESP_ALL[LANG];
  var YES = RV[0], PART = RV[1], NO = RV[2], NA = RV[3];
  var RESP = [{ v: YES, cls: "v-ja" }, { v: PART, cls: "v-delvis" }, { v: NO, cls: "v-nej" }, { v: NA, cls: "v-ej" }];

  var STR = {
    sv: {
      buyer: "[Upphandlande organisation]",
      title: "Leverantörsenkät informationssäkerhet",
      printTitle: "Självskattning av cyberhygien för verksamhetsutövare och leverantörer",
      deadline: "Sista svarsdag: ",
      version: "Version: ",
      intro: function (b) {
        return "<p>" + b + " använder detta frågeformulär för att bedöma grundläggande cyberhygien, i den egna verksamheten eller hos en leverantör av IT-tjänster. Vid upphandling ingår svaren i utvärderingen av anbudet och kan bli en del av avtalet. Vid uppföljning av en leverantör eller självskattning av den egna verksamheten är svaren underlag för förbättringar. Svaren kan komma att verifieras.</p>" +
          "<p>Besvara frågorna för de system, personer och platser som bedömningen omfattar: i den egna verksamheten de som stödjer verksamheten, och hos en leverantör de som används för att leverera tjänsterna, inklusive eventuella underleverantörer. Välj ett svar per fråga, beskriv nuvarande arbetssätt och ange vilka dokument ni bifogar som underlag. Vid <strong>Delvis</strong> eller <strong>Nej</strong>, beskriv bristen och planerade åtgärder med datum. Under varje fråga finns vägledning om god praxis och teknikval.</p>" +
          "<p><strong>Del D</strong> om SOC- och MDR-tjänster besvaras bara när upphandlingen avser en sådan tjänst. Markera i så fall rutan före del D.</p>";
      },
      principles: "Gemensamma principer", requirements: "Koppling till svenska och europeiska krav", references: "Referenser",
      supplier: [["name", "Företagets juridiska namn", "text"], ["orgnr", "Organisationsnummer", "text"], ["services", "Tjänst(er) som svaret avser", "text"],
        ["contact", "Kontaktperson", "text"], ["title", "Befattning", "text"], ["email", "E-post", "email"], ["phone", "Telefon", "tel"],
        ["date", "Datum för ifyllande", "date"], ["countries", "Länder där beställarens data kommer att lagras eller behandlas", "text"]],
      certs: [["iso27001", "ISO/IEC 27001"], ["soc2", "SOC 2 Type II"], ["ce", "Cyber Essentials / Cyber Essentials Plus"], ["other", "Annan (ange vilken)"]],
      certScope: "Omfattning, certifieringsorgan och giltighetstid",
      decl: [["name", "Behörig firmatecknare (namn)", "text"], ["title", "Befattning", "text"], ["date", "Datum", "date"]],
      declText: function (b) { return "Jag intygar att uppgifterna i detta frågeformulär är korrekta och fullständiga enligt min bästa kännedom, och att leverantören kommer att underrätta " + b + " om väsentliga förändringar under upphandlingen och avtalsperioden."; },
      submitTo: function (m) { return "Skicka den exporterade filen och era bilagor till " + m + ", eller enligt upphandlingsdokumenten."; },
      submit: "Skicka den exporterade filen och era bilagor enligt upphandlingsdokumenten.",
      section: "Del",
      socTitle: "Upphandlingen avser en SOC- eller MDR-tjänst – besvara del D",
      socNote: function (n) { return "Del D har " + n + " frågor om säkerhetsövervakning, detektering och respons. Lämna rutan omarkerad om upphandlingen inte avser en sådan tjänst; frågorna räknas då inte med."; },
      gp: "Så ser god praxis ut", impl: "Implementationsexempel", tech: "Teknikval", cat: "Kategori", ex: "Exempel (eller likvärdigt)",
      targets: "Riktvärden:", refs: "Referenser:",
      critical: "Kritisk", evidence: "Efterfrågat underlag:", why: "Därför frågar vi:",
      comments: "Leverantörens kommentarer", evref: "Hänvisning till underlag", evhint: "(filnamn och avsnitt)",
      help: "Vägledning: god praxis och teknikval",
      warnCrit: "Detta är ett minimikrav. Svaret Nej innebär att anbudet inte godtas.",
      warnGap: "Beskriv bristen och planerade åtgärder med datum i kommentaren.",
      warnNa: "Förklara i kommentaren varför frågan inte gäller.",
      of: " av ",
      saved: "· utkast sparat i webbläsaren", notSaved: "· kunde inte spara utkast, exportera för att spara",
      issCrit: function (l) { return "Minimikrav ej uppfyllt: " + l + ". Anbudet godtas inte med svaret Nej på en kritisk fråga."; },
      issOpen: function (n, l) { return n + " obesvarade frågor: " + l; },
      issComment: function (l) { return "Kommentar saknas för Delvis, Nej eller Ej tillämpligt: " + l; },
      issName: 'Företagets namn saknas under <a href="#h-supp">Leverantörsuppgifter</a>.',
      issDecl: 'Försäkran är inte <a href="#h-decl">ifylld och bekräftad</a>.',
      issOk: "Allt är ifyllt. Exportera svaren och skicka filen enligt upphandlingsdokumenten.",
      unanswered: "Obesvarade",
      socOn: "Del D ingår och visas nu.", socOff: "Del D ingår inte och är dold. Svar som redan lämnats sparas.",
      confirmClear: "Rensa alla svar i den här webbläsaren? Exportera först om ni vill behålla dem.",
      cleared: "Alla svar är rensade.",
      jsonDone: "Svaren är exporterade som JSON.", csvDone: "Tabellen är exporterad som CSV.",
      imported: "Svaren är importerade.", importFail: "Filen kunde inte läsas. Välj en JSON-fil som exporterats från detta formulär.",
      csvHead: ["Ref", "Område", "Kritisk", "Ingår", "Svar", "Leverantörens kommentarer", "Hänvisning till underlag"],
      filePrefix: "leverantorsenkat_", fileFallback: "leverantor",
      printed: " · utskrivet ", pSupplier: "Leverantörsuppgifter", pCerts: "Certifieringar och intyg", pCrit: " [KRITISK]",
      pAnswer: "Svar: ", pNone: "Ej besvarad", pComment: "Kommentar:", pEvidence: "Underlag:", pDecl: "Försäkran", pConfirmed: "Bekräftad"
    },
    en: {
      buyer: "[Contracting authority]",
      title: "Supplier security questionnaire",
      printTitle: "Supplier Information Security Self-Assessment",
      deadline: "Response deadline: ",
      version: "Version: ",
      intro: function (b) {
        return "<p>" + b + " uses this questionnaire to assess the baseline information security of suppliers bidding to provide ICT services. Your answers form part of the tender evaluation, may be verified and may be incorporated into the contract.</p>" +
          "<p>Answer for the systems, people and locations that will be used to deliver the services, including any subcontractors. Choose one response per question, describe your current practice and name the documents you attach as evidence. For <strong>Partially</strong> or <strong>No</strong>, describe the gap and planned remediation with dates. Each question has guidance on good practice and technology choices.</p>" +
          "<p><strong>Section D</strong> on SOC and MDR services is answered only when the procurement covers such a service. If so, tick the box before section D.</p>";
      },
      principles: "Common principles", requirements: "Swedish and European requirements", references: "References",
      supplier: [["name", "Company legal name", "text"], ["orgnr", "Organisation / registration number", "text"], ["services", "Service(s) in scope of this response", "text"],
        ["contact", "Contact name", "text"], ["title", "Contact title", "text"], ["email", "Contact email", "email"], ["phone", "Contact phone", "tel"],
        ["date", "Date completed", "date"], ["countries", "Countries where the buyer's data will be stored or processed", "text"]],
      certs: [["iso27001", "ISO/IEC 27001"], ["soc2", "SOC 2 Type II"], ["ce", "Cyber Essentials / Cyber Essentials Plus"], ["other", "Other (please specify)"]],
      certScope: "Scope, certifying body and expiry date",
      decl: [["name", "Authorised signatory name", "text"], ["title", "Title", "text"], ["date", "Date", "date"]],
      declText: function (b) { return "I confirm that the information in this questionnaire is accurate and complete to the best of my knowledge, and that the supplier will notify " + b + " of any material change during the procurement and contract period."; },
      submitTo: function (m) { return "Send the exported file and your attachments to " + m + ", or as set out in the procurement documents."; },
      submit: "Send the exported file and your attachments as set out in the procurement documents.",
      section: "Section",
      socTitle: "The procurement covers a SOC or MDR service – answer section D",
      socNote: function (n) { return "Section D has " + n + " questions on security monitoring, detection and response. Leave the box unticked if the procurement does not cover such a service; the questions are then not counted."; },
      gp: "Good practice", impl: "Implementation examples", tech: "Technology choices", cat: "Category", ex: "Examples (or equivalent)",
      targets: "Targets:", refs: "References:",
      critical: "Critical", evidence: "Evidence requested:", why: "Why we ask:",
      comments: "Supplier comments", evref: "Evidence reference", evhint: "(file name and section)",
      help: "Guidance: good practice and technology choices",
      warnCrit: "This is a minimum requirement. Answering No means the submission will not be accepted.",
      warnGap: "Describe the gap and planned remediation with dates in the comments.",
      warnNa: "Explain in the comments why the question does not apply.",
      of: " of ",
      saved: "· draft saved in this browser", notSaved: "· could not save draft; export to keep your answers",
      issCrit: function (l) { return "Minimum requirement not met: " + l + ". The submission will not be accepted with No on a critical question."; },
      issOpen: function (n, l) { return n + " unanswered questions: " + l; },
      issComment: function (l) { return "Comments missing for Partially, No or N/A: " + l; },
      issName: 'Company name missing under <a href="#h-supp">Supplier details</a>.',
      issDecl: 'The declaration is not <a href="#h-decl">completed and confirmed</a>.',
      issOk: "Everything is complete. Export your answers and send the file as set out in the procurement documents.",
      unanswered: "Unanswered",
      socOn: "Section D is included and now shown.", socOff: "Section D is not included and is hidden. Answers already given are kept.",
      confirmClear: "Clear all answers in this browser? Export first if you want to keep them.",
      cleared: "All answers have been cleared.",
      jsonDone: "Your answers have been exported as JSON.", csvDone: "The table has been exported as CSV.",
      imported: "Your answers have been imported.", importFail: "The file could not be read. Choose a JSON file exported from this questionnaire.",
      csvHead: ["Ref", "Topic", "Critical", "Included", "Response", "Supplier comments", "Evidence reference"],
      filePrefix: "supplier-questionnaire_", fileFallback: "supplier",
      printed: " · printed ", pSupplier: "Supplier details", pCerts: "Certifications and attestations", pCrit: " [CRITICAL]",
      pAnswer: "Response: ", pNone: "Not answered", pComment: "Comments:", pEvidence: "Evidence:", pDecl: "Declaration", pConfirmed: "Confirmed"
    }
  };
  var L = STR[LANG];
  var BUYER = ((LANG === "en" ? CFG.buyerEn : CFG.buyer) || L.buyer).trim();
  var SUPPLIER = L.supplier, CERTS = L.certs, DECL = L.decl;

  // ---------- hjälpfunktioner ----------
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Text från bilagan får innehålla <b> och <i>; allt annat escapas.
  function rich(s) {
    return esc(s).replace(/&lt;(\/?)(b|i)&gt;/g, "<$1$2>").replace(/&amp;amp;/g, "&amp;");
  }
  function cisMeta(q) {
    var m = /^[0-9]/.test(q.safeguards || "") ? "CIS " + q.safeguards : (q.safeguards || "");
    if (q.ig && q.ig !== "–") m += " · " + q.ig;
    return m;
  }
  function withBuyer(html) {
    return String(html).split("[Upphandlande organisation]").join(esc(BUYER)).split("[Buyer organisation]").join(esc(BUYER));
  }
  // Svar från den andra språkversionen översätts vid import (Ja = Yes osv.).
  function mapResp(v) {
    var i = RV.indexOf(v);
    if (i < 0) { var o = RESP_ALL[LANG === "en" ? "sv" : "en"]; i = o.indexOf(v); }
    return i < 0 ? "" : RV[i];
  }
  function blank() { return { supplier: {}, certs: {}, answers: {}, decl: {}, confirmed: false, includeSoc: socFromUrl() }; }
  // Del D (SOC och MDR) besvaras bara när upphandlingen avser en sådan tjänst.
  function socFromUrl() {
    try { if (/^(soc|d|mdr)$/i.test(new URLSearchParams(location.search).get("del") || new URLSearchParams(location.search).get("section") || "")) return true; } catch (e) { /* ignoreras */ }
    return !!CFG.includeSoc;
  }
  function procName() { return (LANG === "en" ? (CFG.procurementEn || CFG.procurement) : CFG.procurement) || ""; }
  function isD(q) { return q.ref.charAt(0) === "D"; }
  function active() { return Q.filter(function (q) { return !isD(q) || state.includeSoc; }); }
  function sectionLabel(sec) { return sec.replace(/^([A-D]) –/, L.section + " $1 –"); }

  function load() {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (!raw) return null;
      return normalize(JSON.parse(raw));
    } catch (e) { return null; }
  }
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      state.updated = new Date().toISOString();
      var ok = true;
      try { window.localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { ok = false; }
      $("#saveState").textContent = ok ? L.saved : L.notSaved;
    }, 300);
  }
  function normalize(o) {
    var s = blank();
    if (!o || typeof o !== "object") return s;
    ["supplier", "certs", "answers", "decl"].forEach(function (k) {
      if (o[k] && typeof o[k] === "object") s[k] = o[k];
    });
    s.confirmed = !!o.confirmed;
    s.includeSoc = (typeof o.includeSoc === "boolean") ? o.includeSoc : s.includeSoc;
    // Behåll bara kända frågor och giltiga svar
    var a = {};
    Q.forEach(function (q) {
      var x = s.answers[q.ref];
      if (!x || typeof x !== "object") return;
      a[q.ref] = {
        resp: typeof x.resp === "string" ? mapResp(x.resp) : "",
        comment: typeof x.comment === "string" ? x.comment : "",
        evidence: typeof x.evidence === "string" ? x.evidence : ""
      };
    });
    s.answers = a;
    return s;
  }
  function ans(ref) {
    if (!state.answers[ref]) state.answers[ref] = { resp: "", comment: "", evidence: "" };
    return state.answers[ref];
  }
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  function download(name, mime, text) {
    var blob = new Blob([text], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
  }
  function fileBase() {
    var n = (state.supplier.name || L.fileFallback).toLowerCase()
      .replace(/[åä]/g, "a").replace(/ö/g, "o").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || L.fileFallback;
    return L.filePrefix + n + "_" + new Date().toISOString().slice(0, 10);
  }

  var state = load() || blank();

  // ---------- rendering ----------
  function renderStatic() {
    $("#buyerLine").textContent = BUYER;
    var proc = [], pr = procName();
    if (pr) proc.push(pr);
    if (CFG.deadline) proc.push(L.deadline + CFG.deadline);
    $("#procLine").textContent = proc.join(" · ");
    $("#versionLine").textContent = L.version + D.version;
    document.title = L.title + (BUYER.charAt(0) !== "[" ? " – " + BUYER : "");

    $("#introText").innerHTML = L.intro(esc(BUYER));

    var G = D.guidance;
    $("#guideText").innerHTML =
      (G.intro[2] ? "<p>" + rich(G.intro[2][1]) + "</p>" : "") +
      "<h3>" + L.principles + "</h3><ul>" + G.principles.map(function (p) { return "<li>" + rich(p) + "</li>"; }).join("") + "</ul>" +
      "<h3>" + L.requirements + "</h3><ul>" + G.requirements.map(function (p) { return "<li>" + rich(p) + "</li>"; }).join("") + "</ul>" +
      "<h3>" + L.references + "</h3><ul>" + G.references.map(function (r) {
        return "<li>" + esc(r[0]) + " – <a href=\"https://" + esc(r[1]) + "\" rel=\"noopener\" target=\"_blank\">" + esc(r[1]) + "</a></li>";
      }).join("") + "</ul>";

    $("#supplierFields").innerHTML = SUPPLIER.map(function (f) {
      return '<div class="field"><label for="s_' + f[0] + '">' + esc(f[1]) + '</label>' +
        '<input id="s_' + f[0] + '" type="' + f[2] + '" data-group="supplier" data-key="' + f[0] + '" autocomplete="off"></div>';
    }).join("");

    $("#certFields").innerHTML = CERTS.map(function (c) {
      return '<div class="cert"><div class="name" id="c_' + c[0] + '_l">' + esc(c[1]) + '</div>' +
        '<div class="seg" role="radiogroup" aria-labelledby="c_' + c[0] + '_l">' +
        [YES, NO].map(function (v) {
          return '<label class="opt ' + (v === YES ? "v-ja" : "v-ej") + '"><input type="radio" name="cert_' + c[0] + '" value="' + v + '" data-cert="' + c[0] + '"><span>' + v + '</span></label>';
        }).join("") + '</div>' +
        '<input type="text" aria-label="' + esc(c[1]) + ': ' + esc(L.certScope) + '" placeholder="' + esc(L.certScope) + '" data-certscope="' + c[0] + '"></div>';
    }).join("");

    $("#declText").textContent = L.declText(BUYER);
    $("#declFields").innerHTML = DECL.map(function (f) {
      return '<div class="field"><label for="d_' + f[0] + '">' + esc(f[1]) + '</label>' +
        '<input id="d_' + f[0] + '" type="' + f[2] + '" data-group="decl" data-key="' + f[0] + '" autocomplete="off"></div>';
    }).join("");

    if (CFG.submitEmail) {
      $("#submitLine").innerHTML = L.submitTo("<a href=\"mailto:" + esc(CFG.submitEmail) + "\">" + esc(CFG.submitEmail) + "</a>");
    } else {
      $("#submitLine").textContent = L.submit;
    }
  }

  function renderQuestions() {
    var html = "", cur = null;
    Q.forEach(function (q) {
      if (q.section !== cur) {
        cur = q.section;
        if (isD(q)) {
          html += '<div class="module" id="socModule"><label class="module-check"><input type="checkbox" id="socToggle"> ' +
            '<span><strong>' + esc(L.socTitle) + '</strong>' +
            '<span class="module-note">' + esc(L.socNote(Q.filter(isD).length)) + "</span></span></label></div>";
        }
        html += '<h3 class="section-title" data-section="' + esc(q.section) + '">' + esc(sectionLabel(q.section)) + "</h3>";
      }
      var g = q.guidance;
      var help =
        "<h4>" + L.gp + "</h4><ul>" + g.practice.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
        "<h4>" + L.impl + "</h4><ul>" + g.examples.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
        "<h4>" + L.tech + '</h4><table class="tech"><thead><tr><th scope="col">' + L.cat + '</th><th scope="col">' + L.ex + "</th></tr></thead><tbody>" +
        g.tech.map(function (t) { return "<tr><td>" + esc(t[0]) + "</td><td>" + esc(t[1]) + "</td></tr>"; }).join("") + "</tbody></table>" +
        (g.targets ? '<div class="targets"><strong>' + L.targets + "</strong> " + esc(g.targets) + "</div>" : "") +
        '<p class="refs"><strong>' + L.refs + "</strong> " + esc(g.refs) + "</p>";
      html +=
        '<article class="q' + (q.critical ? " is-crit" : "") + '" id="q-' + q.ref + '" data-ref="' + q.ref + '">' +
          '<div class="q-top"><div class="q-title"><span class="q-ref">' + q.ref + "</span> " + esc(q.topic) +
            (q.critical ? ' <span class="badge badge-crit">' + L.critical + "</span>" : "") + "</div>" +
            '<div class="q-cis">' + esc(cisMeta(q)) + "</div></div>" +
          '<div class="q-body"><fieldset><legend>' + esc(q.question) + "</legend>" +
            '<p class="q-meta"><strong>' + L.evidence + "</strong> " + esc(q.evidence) + "</p>" +
            '<p class="q-meta q-threat"><strong>' + L.why + "</strong> " + esc(q.threat) + "</p>" +
            '<div class="opts">' + RESP.map(function (r) {
              return '<label class="opt ' + r.cls + '"><input type="radio" name="r_' + q.ref + '" value="' + esc(r.v) + '" data-ref="' + q.ref + '"><span>' + esc(r.v) + "</span></label>";
            }).join("") + "</div>" +
            '<p class="q-warn" hidden></p>' +
            '<div class="q-fields">' +
              '<div class="field"><label for="c_' + q.ref + '">' + L.comments + "</label>" +
              '<textarea id="c_' + q.ref + '" data-ref="' + q.ref + '" data-key="comment"></textarea></div>' +
              '<div class="field"><label for="e_' + q.ref + '">' + L.evref + ' <span class="hint">' + L.evhint + "</span></label>" +
              '<input type="text" id="e_' + q.ref + '" data-ref="' + q.ref + '" data-key="evidence"></div>' +
            "</div></fieldset>" +
            '<details class="help"><summary>' + L.help + '</summary><div class="help-body">' + help + "</div></details>" +
          "</div></article>";
    });
    $("#questions").innerHTML = html;
  }

  function fillValues() {
    $all("[data-group]").forEach(function (el) {
      el.value = (state[el.dataset.group] || {})[el.dataset.key] || "";
    });
    $all("input[data-cert]").forEach(function (el) {
      el.checked = (mapResp((state.certs[el.dataset.cert] || {}).held || "") === el.value);
    });
    $all("input[data-certscope]").forEach(function (el) {
      el.value = (state.certs[el.dataset.certscope] || {}).scope || "";
    });
    Q.forEach(function (q) {
      var a = state.answers[q.ref] || {};
      $all('input[name="r_' + q.ref + '"]').forEach(function (r) { r.checked = (r.value === a.resp); });
      $("#c_" + q.ref).value = a.comment || "";
      $("#e_" + q.ref).value = a.evidence || "";
      updateQuestion(q);
    });
    $("#declConfirm").checked = !!state.confirmed;
    var st = $("#socToggle"); if (st) st.checked = !!state.includeSoc;
    applyFilter();
    update();
  }

  function updateQuestion(q) {
    var a = state.answers[q.ref] || {};
    var el = $("#q-" + q.ref);
    el.classList.toggle("ans-nej", a.resp === NO);
    var w = $(".q-warn", el), msg = "";
    if (q.critical && a.resp === NO) msg = L.warnCrit;
    else if ((a.resp === PART || a.resp === NO) && !(a.comment || "").trim()) msg = L.warnGap;
    else if (a.resp === NA && !(a.comment || "").trim()) msg = L.warnNa;
    w.textContent = msg; w.hidden = !msg;
  }

  // ---------- förlopp, filter och kontroll ----------
  var filter = "all";
  function answered(q) { return !!(state.answers[q.ref] && state.answers[q.ref].resp); }

  function applyFilter() {
    var shown = 0;
    Q.forEach(function (q) {
      var show = (!isD(q) || state.includeSoc) &&
        (filter === "all" || (filter === "open" && !answered(q)) || (filter === "crit" && q.critical));
      $("#q-" + q.ref).classList.toggle("is-hidden", !show);
      if (show) shown++;
    });
    $all(".section-title").forEach(function (h) {
      var any = Q.some(function (q) { return q.section === h.dataset.section && !$("#q-" + q.ref).classList.contains("is-hidden"); });
      h.classList.toggle("is-hidden", !any);
    });
    $("#emptyMsg").hidden = shown > 0;
  }

  function update() {
    var act = active(), n = act.filter(answered).length;
    $("#progCount").textContent = n + L.of + act.length;
    $("#progBar").style.width = (100 * n / act.length) + "%";
    renderSummary();
    if (filter === "open") applyFilter();
  }

  function renderSummary() {
    var c = {}; RV.forEach(function (v) { c[v] = 0; });
    var act = active();
    act.forEach(function (q) { var r = (state.answers[q.ref] || {}).resp; if (r) c[r]++; });
    var open = act.filter(function (q) { return !answered(q); });
    var critNo = act.filter(function (q) { return q.critical && (state.answers[q.ref] || {}).resp === NO; });
    var noComment = act.filter(function (q) {
      var a = state.answers[q.ref] || {};
      return (a.resp === PART || a.resp === NO || a.resp === NA) && !(a.comment || "").trim();
    });
    function links(list) { return list.map(function (q) { return '<a href="#q-' + q.ref + '">' + q.ref + "</a>"; }).join(", "); }
    var issues = [];
    if (critNo.length) issues.push(["bad", L.issCrit(links(critNo))]);
    if (open.length) issues.push(["warn", L.issOpen(open.length, links(open))]);
    if (noComment.length) issues.push(["warn", L.issComment(links(noComment))]);
    if (!(state.supplier.name || "").trim()) issues.push(["warn", L.issName]);
    if (!state.confirmed || !(state.decl.name || "").trim()) issues.push(["warn", L.issDecl]);
    if (!issues.length) issues.push(["ok", L.issOk]);
    $("#summary").innerHTML =
      '<div class="sum-grid">' +
        RV.map(function (k) { return '<div class="stat"><b>' + c[k] + "</b><span>" + esc(k) + "</span></div>"; }).join("") +
        '<div class="stat"><b>' + open.length + "</b><span>" + L.unanswered + "</span></div>" +
      "</div>" +
      '<ul class="issues">' + issues.map(function (i) { return '<li class="' + i[0] + '">' + i[1] + "</li>"; }).join("") + "</ul>";
  }

  // ---------- händelser ----------
  function bind() {
    document.addEventListener("input", function (e) {
      var el = e.target;
      if (el.dataset.group) { state[el.dataset.group][el.dataset.key] = el.value; }
      else if (el.dataset.certscope) {
        var k = el.dataset.certscope; state.certs[k] = state.certs[k] || {}; state.certs[k].scope = el.value;
      } else if (el.dataset.ref && el.dataset.key) {
        ans(el.dataset.ref)[el.dataset.key] = el.value;
        updateQuestion(Q.filter(function (q) { return q.ref === el.dataset.ref; })[0]);
      } else return;
      renderSummary(); save();
    });
    document.addEventListener("change", function (e) {
      var el = e.target;
      if (el.type === "radio" && el.dataset.ref) {
        ans(el.dataset.ref).resp = el.value;
        updateQuestion(Q.filter(function (q) { return q.ref === el.dataset.ref; })[0]);
        update(); save();
      } else if (el.type === "radio" && el.dataset.cert) {
        var k = el.dataset.cert; state.certs[k] = state.certs[k] || {}; state.certs[k].held = el.value; save();
      } else if (el.id === "socToggle") {
        state.includeSoc = el.checked; applyFilter(); update(); save();
        toast(el.checked ? L.socOn : L.socOff);
      } else if (el.id === "declConfirm") {
        state.confirmed = el.checked; renderSummary(); save();
      }
    });
    $all(".chip").forEach(function (b) {
      b.addEventListener("click", function () {
        filter = b.dataset.filter;
        $all(".chip").forEach(function (x) { var on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", on); });
        applyFilter();
      });
    });
    $("#btnJson").addEventListener("click", exportJson);
    $("#btnJson2").addEventListener("click", exportJson);
    $("#btnCsv").addEventListener("click", exportCsv);
    $("#btnPrint").addEventListener("click", function () { window.print(); });
    $("#btnPrint2").addEventListener("click", function () { window.print(); });
    $("#fileImport").addEventListener("change", importJson);
    $("#btnClear").addEventListener("click", function () {
      if (!window.confirm(L.confirmClear)) return;
      state = blank();
      try { window.localStorage.removeItem(STORE_KEY); } catch (e) { /* ignoreras */ }
      fillValues(); $("#saveState").textContent = ""; toast(L.cleared);
    });
    window.addEventListener("beforeprint", renderPrint);
  }

  // ---------- export och import ----------
  function exportJson() {
    var out = {
      format: FORMAT, formatVersion: 1, language: LANG, questionnaire: D.version, buyer: BUYER,
      procurement: procName(), exported: new Date().toISOString(),
      supplier: state.supplier, certifications: state.certs, declaration: state.decl, confirmed: state.confirmed,
      includeSoc: !!state.includeSoc,
      answers: Q.map(function (q) {
        var a = state.answers[q.ref] || {};
        return { ref: q.ref, topic: q.topic, critical: q.critical, included: !isD(q) || !!state.includeSoc, response: a.resp || "", comment: a.comment || "", evidence: a.evidence || "" };
      })
    };
    download(fileBase() + ".json", "application/json", JSON.stringify(out, null, 2));
    toast(L.jsonDone);
  }

  function csvCell(v) {
    v = String(v == null ? "" : v);
    if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;          // skydd mot formler i Excel
    return '"' + v.replace(/"/g, '""') + '"';
  }
  function exportCsv() {
    // Alla frågor i samma ordning som utvärderingsfilen, så att kolumnen Svar kan klistras in direkt.
    var rows = [L.csvHead];
    Q.forEach(function (q) {
      var a = state.answers[q.ref] || {}, inc = !isD(q) || !!state.includeSoc;
      rows.push([q.ref, q.topic, q.critical ? YES : NO, inc ? YES : NO, inc ? (a.resp || "") : "", inc ? (a.comment || "") : "", inc ? (a.evidence || "") : ""]);
    });
    // Semikolon för svensk Excel, kommatecken för engelsk.
    var sep = LANG === "en" ? "," : ";";
    var text = "﻿" + rows.map(function (r) { return r.map(csvCell).join(sep); }).join("\r\n");
    download(fileBase() + ".csv", "text/csv;charset=utf-8", text);
    toast(L.csvDone);
  }

  function importJson(e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var o = JSON.parse(reader.result);
        if (o.format !== FORMAT || !Array.isArray(o.answers)) throw new Error("format");
        var s = { supplier: o.supplier, certs: o.certifications, decl: o.declaration, confirmed: o.confirmed, includeSoc: o.includeSoc, answers: {} };
        o.answers.forEach(function (a) {
          if (a && typeof a.ref === "string") s.answers[a.ref] = { resp: a.response, comment: a.comment, evidence: a.evidence };
        });
        state = normalize(s);
        ["supplier", "certs", "decl"].forEach(function (k) {
          var clean = {};
          Object.keys(state[k]).forEach(function (key) {
            var v = state[k][key];
            if (typeof v === "string") clean[key] = v;
            else if (v && typeof v === "object") clean[key] = { held: typeof v.held === "string" ? mapResp(v.held) : "", scope: typeof v.scope === "string" ? v.scope : "" };
          });
          state[k] = clean;
        });
        fillValues(); save(); toast(L.imported);
      } catch (err) {
        toast(L.importFail);
      }
      e.target.value = "";
    };
    reader.readAsText(f);
  }

  function renderPrint() {
    var s = state;
    var h = "<h1>" + esc(L.printTitle) + "</h1>" +
      '<p class="p-sub">' + esc(BUYER) + (procName() ? " · " + esc(procName()) : "") + " · CIS Controls v8.1" + L.printed + new Date().toISOString().slice(0, 10) + "</p>";
    h += "<h2>" + L.pSupplier + "</h2><table>" + SUPPLIER.map(function (f) {
      return "<tr><th>" + esc(f[1]) + "</th><td>" + esc(s.supplier[f[0]] || "") + "</td></tr>";
    }).join("") + "</table>";
    h += "<h2>" + L.pCerts + "</h2><table>" + CERTS.map(function (c) {
      var x = s.certs[c[0]] || {};
      return "<tr><th>" + esc(c[1]) + "</th><td>" + esc(x.held || "–") + (x.scope ? " · " + esc(x.scope) : "") + "</td></tr>";
    }).join("") + "</table>";
    var cur = null;
    active().forEach(function (q) {
      if (q.section !== cur) { cur = q.section; h += "<h2>" + esc(sectionLabel(q.section)) + "</h2>"; }
      var a = s.answers[q.ref] || {};
      h += '<div class="p-q' + (q.critical ? " crit" : "") + '"><div class="p-qh">' + q.ref + " " + esc(q.topic) + (q.critical ? L.pCrit : "") + "</div>" +
        '<div class="p-qb"><p>' + esc(q.question) + "</p>" +
        "<p>" + L.pAnswer + '<span class="p-ans' + (a.resp ? "" : " p-empty") + '">' + esc(a.resp || L.pNone) + "</span></p>" +
        (a.comment ? "<p><strong>" + L.pComment + "</strong></p><pre>" + esc(a.comment) + "</pre>" : "") +
        (a.evidence ? "<p><strong>" + L.pEvidence + "</strong> " + esc(a.evidence) + "</p>" : "") + "</div></div>";
    });
    h += "<h2>" + L.pDecl + "</h2><p>" + esc($("#declText").textContent) + "</p><table>" + DECL.map(function (f) {
      return "<tr><th>" + esc(f[1]) + "</th><td>" + esc(s.decl[f[0]] || "") + "</td></tr>";
    }).join("") + "<tr><th>" + L.pConfirmed + "</th><td>" + (s.confirmed ? YES : NO) + "</td></tr></table>";
    $("#printView").innerHTML = h;
  }

  // ---------- start ----------
  renderStatic();
  renderQuestions();
  bind();
  fillValues();
  // Platshållaren i bilagans data ersätts med beställarens namn
  $all(".help-body, #guideText").forEach(function (el) { el.innerHTML = withBuyer(el.innerHTML); });
})();

/* Leverantörsenkät – körs helt i webbläsaren. Inga uppgifter skickas någonstans. */
(function () {
  "use strict";

  var D = window.ENKAT_DATA;
  var CFG = window.ENKAT_CONFIG || {};
  var BUYER = (CFG.buyer || "[Upphandlande organisation]").trim();
  var STORE_KEY = "leverantorsenkat-cis81-v1";
  var FORMAT = "leverantorsenkat-cis81";
  var Q = D.questions;

  var RESP = [
    { v: "Ja", cls: "v-ja" },
    { v: "Delvis", cls: "v-delvis" },
    { v: "Nej", cls: "v-nej" },
    { v: "Ej tillämpligt", cls: "v-ej" }
  ];
  var SUPPLIER = [
    ["name", "Företagets juridiska namn", "text"],
    ["orgnr", "Organisationsnummer", "text"],
    ["services", "Tjänst(er) som svaret avser", "text"],
    ["contact", "Kontaktperson", "text"],
    ["title", "Befattning", "text"],
    ["email", "E-post", "email"],
    ["phone", "Telefon", "tel"],
    ["date", "Datum för ifyllande", "date"],
    ["countries", "Länder där beställarens data kommer att lagras eller behandlas", "text"]
  ];
  var CERTS = [
    ["iso27001", "ISO/IEC 27001"],
    ["soc2", "SOC 2 Type II"],
    ["ce", "Cyber Essentials / Cyber Essentials Plus"],
    ["other", "Annan (ange vilken)"]
  ];
  var DECL = [
    ["name", "Behörig firmatecknare (namn)", "text"],
    ["title", "Befattning", "text"],
    ["date", "Datum", "date"]
  ];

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
  function withBuyer(html) { return String(html).split("[Upphandlande organisation]").join(esc(BUYER)); }
  function blank() { return { supplier: {}, certs: {}, answers: {}, decl: {}, confirmed: false, includeSoc: socFromUrl() }; }
  // Del D (SOC och MDR) besvaras bara när upphandlingen avser en sådan tjänst.
  function socFromUrl() {
    try { if (/^(soc|d|mdr)$/i.test(new URLSearchParams(location.search).get("del") || "")) return true; } catch (e) { /* ignoreras */ }
    return !!CFG.includeSoc;
  }
  function isD(q) { return q.ref.charAt(0) === "D"; }
  function active() { return Q.filter(function (q) { return !isD(q) || state.includeSoc; }); }
  function sectionLabel(sec) { return sec.replace(/^([A-D]) –/, "Del $1 –"); }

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
      $("#saveState").textContent = ok ? "· utkast sparat i webbläsaren" : "· kunde inte spara utkast, exportera för att spara";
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
        resp: RESP.some(function (r) { return r.v === x.resp; }) ? x.resp : "",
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
    var n = (state.supplier.name || "leverantor").toLowerCase()
      .replace(/[åä]/g, "a").replace(/ö/g, "o").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "leverantor";
    return "leverantorsenkat_" + n + "_" + new Date().toISOString().slice(0, 10);
  }

  var state = load() || blank();

  // ---------- rendering ----------
  function renderStatic() {
    $("#buyerLine").textContent = BUYER;
    var proc = [];
    if (CFG.procurement) proc.push(CFG.procurement);
    if (CFG.deadline) proc.push("Sista svarsdag: " + CFG.deadline);
    $("#procLine").textContent = proc.join(" · ");
    $("#versionLine").textContent = "Version: " + D.version;
    document.title = "Leverantörsenkät informationssäkerhet" + (BUYER.charAt(0) !== "[" ? " – " + BUYER : "");

    $("#introText").innerHTML =
      "<p>" + esc(BUYER) + " använder detta frågeformulär för att bedöma grundläggande informationssäkerhet hos leverantörer som lämnar anbud på IT-tjänster. Svaren ingår i utvärderingen av anbudet, kan komma att verifieras och kan bli en del av avtalet.</p>" +
      "<p>Besvara frågorna för de system, personer och platser som kommer att användas för att leverera tjänsterna, inklusive eventuella underleverantörer. Välj ett svar per fråga, beskriv nuvarande arbetssätt och ange vilka dokument ni bifogar som underlag. Vid <strong>Delvis</strong> eller <strong>Nej</strong>, beskriv bristen och planerade åtgärder med datum. Under varje fråga finns vägledning om god praxis och teknikval.</p>" +
      "<p><strong>Del D</strong> om SOC- och MDR-tjänster besvaras bara när upphandlingen avser en sådan tjänst. Markera i så fall rutan före del D.</p>";

    var G = D.guidance;
    $("#guideText").innerHTML =
      G.intro.filter(function (x) { return x[0] === "Om produktnamn"; }).map(function (x) { return "<p>" + rich(x[1]) + "</p>"; }).join("") +
      "<h3>Gemensamma principer</h3><ul>" + G.principles.map(function (p) { return "<li>" + rich(p) + "</li>"; }).join("") + "</ul>" +
      "<h3>Koppling till svenska och europeiska krav</h3><ul>" + G.requirements.map(function (p) { return "<li>" + rich(p) + "</li>"; }).join("") + "</ul>" +
      "<h3>Referenser</h3><ul>" + G.references.map(function (r) {
        return "<li>" + esc(r[0]) + " – <a href=\"https://" + esc(r[1]) + "\" rel=\"noopener\" target=\"_blank\">" + esc(r[1]) + "</a></li>";
      }).join("") + "</ul>";

    $("#supplierFields").innerHTML = SUPPLIER.map(function (f) {
      return '<div class="field"><label for="s_' + f[0] + '">' + esc(f[1]) + '</label>' +
        '<input id="s_' + f[0] + '" type="' + f[2] + '" data-group="supplier" data-key="' + f[0] + '" autocomplete="off"></div>';
    }).join("");

    $("#certFields").innerHTML = CERTS.map(function (c) {
      return '<div class="cert"><div class="name" id="c_' + c[0] + '_l">' + esc(c[1]) + '</div>' +
        '<div class="seg" role="radiogroup" aria-labelledby="c_' + c[0] + '_l">' +
        ["Ja", "Nej"].map(function (v) {
          return '<label class="opt ' + (v === "Ja" ? "v-ja" : "v-ej") + '"><input type="radio" name="cert_' + c[0] + '" value="' + v + '" data-cert="' + c[0] + '"><span>' + v + '</span></label>';
        }).join("") + '</div>' +
        '<input type="text" aria-label="' + esc(c[1]) + ': omfattning, certifieringsorgan och giltighetstid" placeholder="Omfattning, certifieringsorgan och giltighetstid" data-certscope="' + c[0] + '"></div>';
    }).join("");

    $("#declText").textContent = "Jag intygar att uppgifterna i detta frågeformulär är korrekta och fullständiga enligt min bästa kännedom, och att leverantören kommer att underrätta " + BUYER + " om väsentliga förändringar under upphandlingen och avtalsperioden.";
    $("#declFields").innerHTML = DECL.map(function (f) {
      return '<div class="field"><label for="d_' + f[0] + '">' + esc(f[1]) + '</label>' +
        '<input id="d_' + f[0] + '" type="' + f[2] + '" data-group="decl" data-key="' + f[0] + '" autocomplete="off"></div>';
    }).join("");

    if (CFG.submitEmail) {
      $("#submitLine").innerHTML = "Skicka den exporterade filen och era bilagor till <a href=\"mailto:" + esc(CFG.submitEmail) + "\">" + esc(CFG.submitEmail) + "</a>, eller enligt upphandlingsdokumenten.";
    } else {
      $("#submitLine").textContent = "Skicka den exporterade filen och era bilagor enligt upphandlingsdokumenten.";
    }
  }

  function renderQuestions() {
    var html = "", cur = null;
    Q.forEach(function (q) {
      if (q.section !== cur) {
        cur = q.section;
        if (isD(q)) {
          html += '<div class="module" id="socModule"><label class="module-check"><input type="checkbox" id="socToggle"> ' +
            '<span><strong>Upphandlingen avser en SOC- eller MDR-tjänst – besvara del D</strong>' +
            '<span class="module-note">Del D har ' + Q.filter(isD).length + " frågor om säkerhetsövervakning, detektering och respons. Lämna rutan omarkerad om upphandlingen inte avser en sådan tjänst; frågorna räknas då inte med.</span></span></label></div>";
        }
        html += '<h3 class="section-title" data-section="' + esc(q.section) + '">' + esc(sectionLabel(q.section)) + "</h3>";
      }
      var g = q.guidance;
      var help =
        "<h4>Så ser god praxis ut</h4><ul>" + g.practice.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
        "<h4>Implementationsexempel</h4><ul>" + g.examples.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
        '<h4>Teknikval</h4><table class="tech"><thead><tr><th scope="col">Kategori</th><th scope="col">Exempel (eller likvärdigt)</th></tr></thead><tbody>' +
        g.tech.map(function (t) { return "<tr><td>" + esc(t[0]) + "</td><td>" + esc(t[1]) + "</td></tr>"; }).join("") + "</tbody></table>" +
        (g.targets ? '<div class="targets"><strong>Riktvärden:</strong> ' + esc(g.targets) + "</div>" : "") +
        '<p class="refs"><strong>Referenser:</strong> ' + esc(g.refs) + "</p>";
      html +=
        '<article class="q' + (q.critical ? " is-crit" : "") + '" id="q-' + q.ref + '" data-ref="' + q.ref + '">' +
          '<div class="q-top"><div class="q-title"><span class="q-ref">' + q.ref + "</span> " + esc(q.topic) +
            (q.critical ? ' <span class="badge badge-crit">Kritisk</span>' : "") + "</div>" +
            '<div class="q-cis">' + esc(cisMeta(q)) + "</div></div>" +
          '<div class="q-body"><fieldset><legend>' + esc(q.question) + "</legend>" +
            '<p class="q-meta"><strong>Efterfrågat underlag:</strong> ' + esc(q.evidence) + "</p>" +
            '<p class="q-meta q-threat"><strong>Därför frågar vi:</strong> ' + esc(q.threat) + "</p>" +
            '<div class="opts">' + RESP.map(function (r) {
              return '<label class="opt ' + r.cls + '"><input type="radio" name="r_' + q.ref + '" value="' + esc(r.v) + '" data-ref="' + q.ref + '"><span>' + esc(r.v) + "</span></label>";
            }).join("") + "</div>" +
            '<p class="q-warn" hidden></p>' +
            '<div class="q-fields">' +
              '<div class="field"><label for="c_' + q.ref + '">Leverantörens kommentarer</label>' +
              '<textarea id="c_' + q.ref + '" data-ref="' + q.ref + '" data-key="comment"></textarea></div>' +
              '<div class="field"><label for="e_' + q.ref + '">Hänvisning till underlag <span class="hint">(filnamn och avsnitt)</span></label>' +
              '<input type="text" id="e_' + q.ref + '" data-ref="' + q.ref + '" data-key="evidence"></div>' +
            "</div></fieldset>" +
            '<details class="help"><summary>Vägledning: god praxis och teknikval</summary><div class="help-body">' + help + "</div></details>" +
          "</div></article>";
    });
    $("#questions").innerHTML = html;
  }

  function fillValues() {
    $all("[data-group]").forEach(function (el) {
      el.value = (state[el.dataset.group] || {})[el.dataset.key] || "";
    });
    $all("input[data-cert]").forEach(function (el) {
      el.checked = ((state.certs[el.dataset.cert] || {}).held === el.value);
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
    el.classList.toggle("ans-nej", a.resp === "Nej");
    var w = $(".q-warn", el), msg = "";
    if (q.critical && a.resp === "Nej") msg = "Detta är ett minimikrav. Svaret Nej innebär att anbudet inte godtas.";
    else if ((a.resp === "Delvis" || a.resp === "Nej") && !(a.comment || "").trim()) msg = "Beskriv bristen och planerade åtgärder med datum i kommentaren.";
    else if (a.resp === "Ej tillämpligt" && !(a.comment || "").trim()) msg = "Förklara i kommentaren varför frågan inte gäller.";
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
    $("#progCount").textContent = n + " av " + act.length;
    $("#progBar").style.width = (100 * n / act.length) + "%";
    renderSummary();
    if (filter === "open") applyFilter();
  }

  function renderSummary() {
    var c = { "Ja": 0, "Delvis": 0, "Nej": 0, "Ej tillämpligt": 0 };
    var act = active();
    act.forEach(function (q) { var r = (state.answers[q.ref] || {}).resp; if (r) c[r]++; });
    var open = act.filter(function (q) { return !answered(q); });
    var critNo = act.filter(function (q) { return q.critical && (state.answers[q.ref] || {}).resp === "Nej"; });
    var noComment = act.filter(function (q) {
      var a = state.answers[q.ref] || {};
      return (a.resp === "Delvis" || a.resp === "Nej" || a.resp === "Ej tillämpligt") && !(a.comment || "").trim();
    });
    function links(list) { return list.map(function (q) { return '<a href="#q-' + q.ref + '">' + q.ref + "</a>"; }).join(", "); }
    var issues = [];
    if (critNo.length) issues.push(["bad", "Minimikrav ej uppfyllt: " + links(critNo) + ". Anbudet godtas inte med svaret Nej på en kritisk fråga."]);
    if (open.length) issues.push(["warn", open.length + " obesvarade frågor: " + links(open)]);
    if (noComment.length) issues.push(["warn", "Kommentar saknas för Delvis, Nej eller Ej tillämpligt: " + links(noComment)]);
    if (!(state.supplier.name || "").trim()) issues.push(["warn", 'Företagets namn saknas under <a href="#h-supp">Leverantörsuppgifter</a>.']);
    if (!state.confirmed || !(state.decl.name || "").trim()) issues.push(["warn", 'Försäkran är inte <a href="#h-decl">ifylld och bekräftad</a>.']);
    if (!issues.length) issues.push(["ok", "Allt är ifyllt. Exportera svaren och skicka filen enligt upphandlingsdokumenten."]);
    $("#summary").innerHTML =
      '<div class="sum-grid">' +
        ["Ja", "Delvis", "Nej", "Ej tillämpligt"].map(function (k) { return '<div class="stat"><b>' + c[k] + "</b><span>" + k + "</span></div>"; }).join("") +
        '<div class="stat"><b>' + open.length + "</b><span>Obesvarade</span></div>" +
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
        toast(el.checked ? "Del D ingår och visas nu." : "Del D ingår inte och är dold. Svar som redan lämnats sparas.");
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
      if (!window.confirm("Rensa alla svar i den här webbläsaren? Exportera först om ni vill behålla dem.")) return;
      state = blank();
      try { window.localStorage.removeItem(STORE_KEY); } catch (e) { /* ignoreras */ }
      fillValues(); $("#saveState").textContent = ""; toast("Alla svar är rensade.");
    });
    window.addEventListener("beforeprint", renderPrint);
  }

  // ---------- export och import ----------
  function exportJson() {
    var out = {
      format: FORMAT, formatVersion: 1, questionnaire: D.version, buyer: BUYER,
      procurement: CFG.procurement || "", exported: new Date().toISOString(),
      supplier: state.supplier, certifications: state.certs, declaration: state.decl, confirmed: state.confirmed,
      includeSoc: !!state.includeSoc,
      answers: Q.map(function (q) {
        var a = state.answers[q.ref] || {};
        return { ref: q.ref, topic: q.topic, critical: q.critical, included: !isD(q) || !!state.includeSoc, response: a.resp || "", comment: a.comment || "", evidence: a.evidence || "" };
      })
    };
    download(fileBase() + ".json", "application/json", JSON.stringify(out, null, 2));
    toast("Svaren är exporterade som JSON.");
  }

  function csvCell(v) {
    v = String(v == null ? "" : v);
    if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;          // skydd mot formler i Excel
    return '"' + v.replace(/"/g, '""') + '"';
  }
  function exportCsv() {
    // Alla frågor i samma ordning som utvärderingsfilen, så att kolumnen Svar kan klistras in direkt.
    var rows = [["Ref", "Område", "Kritisk", "Ingår", "Svar", "Leverantörens kommentarer", "Hänvisning till underlag"]];
    Q.forEach(function (q) {
      var a = state.answers[q.ref] || {}, inc = !isD(q) || !!state.includeSoc;
      rows.push([q.ref, q.topic, q.critical ? "Ja" : "Nej", inc ? "Ja" : "Nej", inc ? (a.resp || "") : "", inc ? (a.comment || "") : "", inc ? (a.evidence || "") : ""]);
    });
    var text = "﻿" + rows.map(function (r) { return r.map(csvCell).join(";"); }).join("\r\n");
    download(fileBase() + ".csv", "text/csv;charset=utf-8", text);
    toast("Tabellen är exporterad som CSV.");
  }

  function importJson(e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var o = JSON.parse(reader.result);
        if (o.format !== FORMAT || !Array.isArray(o.answers)) throw new Error("fel format");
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
            else if (v && typeof v === "object") clean[key] = { held: typeof v.held === "string" ? v.held : "", scope: typeof v.scope === "string" ? v.scope : "" };
          });
          state[k] = clean;
        });
        fillValues(); save(); toast("Svaren är importerade.");
      } catch (err) {
        toast("Filen kunde inte läsas. Välj en JSON-fil som exporterats från detta formulär.");
      }
      e.target.value = "";
    };
    reader.readAsText(f);
  }

  function renderPrint() {
    var s = state;
    var h = "<h1>Självskattning av informationssäkerhet för leverantörer</h1>" +
      '<p class="p-sub">' + esc(BUYER) + (CFG.procurement ? " · " + esc(CFG.procurement) : "") + " · CIS Controls v8.1 · utskrivet " + new Date().toISOString().slice(0, 10) + "</p>";
    h += "<h2>Leverantörsuppgifter</h2><table>" + SUPPLIER.map(function (f) {
      return "<tr><th>" + esc(f[1]) + "</th><td>" + esc(s.supplier[f[0]] || "") + "</td></tr>";
    }).join("") + "</table>";
    h += "<h2>Certifieringar och intyg</h2><table>" + CERTS.map(function (c) {
      var x = s.certs[c[0]] || {};
      return "<tr><th>" + esc(c[1]) + "</th><td>" + esc(x.held || "–") + (x.scope ? " · " + esc(x.scope) : "") + "</td></tr>";
    }).join("") + "</table>";
    var cur = null;
    active().forEach(function (q) {
      if (q.section !== cur) { cur = q.section; h += "<h2>" + esc(sectionLabel(q.section)) + "</h2>"; }
      var a = s.answers[q.ref] || {};
      h += '<div class="p-q' + (q.critical ? " crit" : "") + '"><div class="p-qh">' + q.ref + " " + esc(q.topic) + (q.critical ? " [KRITISK]" : "") + "</div>" +
        '<div class="p-qb"><p>' + esc(q.question) + "</p>" +
        '<p>Svar: <span class="p-ans' + (a.resp ? "" : " p-empty") + '">' + esc(a.resp || "Ej besvarad") + "</span></p>" +
        (a.comment ? "<p><strong>Kommentar:</strong></p><pre>" + esc(a.comment) + "</pre>" : "") +
        (a.evidence ? "<p><strong>Underlag:</strong> " + esc(a.evidence) + "</p>" : "") + "</div></div>";
    });
    h += "<h2>Försäkran</h2><p>" + esc($("#declText").textContent) + "</p><table>" + DECL.map(function (f) {
      return "<tr><th>" + esc(f[1]) + "</th><td>" + esc(s.decl[f[0]] || "") + "</td></tr>";
    }).join("") + "<tr><th>Bekräftad</th><td>" + (s.confirmed ? "Ja" : "Nej") + "</td></tr></table>";
    $("#printView").innerHTML = h;
  }

  // ---------- start ----------
  renderStatic();
  renderQuestions();
  bind();
  fillValues();
  // Placeholdertexten i bilagans data ersätts med beställarens namn
  $all(".help-body, #guideText").forEach(function (el) { el.innerHTML = withBuyer(el.innerHTML); });
})();

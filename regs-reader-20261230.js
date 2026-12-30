/* Regulation reader. Mounts into <div id="reg-reader"></div>. Regulation text comes from eCFR via build.py. */
(function () {
'use strict';
var INDEX = {"date":"2026-12-23","regs":[{"n":"1002","r":"B","t":"Equal Credit Opportunity Act","f":"regs-1002-20261223.js"},{"n":"1003","r":"C","t":"Home Mortgage Disclosure","f":"regs-1003-20261223.js"},{"n":"1004","r":"D","t":"Alternative Mortgage Transaction Parity","f":"regs-other-20261223.js"},{"n":"1005","r":"E","t":"Electronic Fund Transfers","f":"regs-1005-20261223.js"},{"n":"1006","r":"F","t":"Debt Collection Practices","f":"regs-1006-20261223.js"},{"n":"1007","r":"G","t":"S.A.F.E. Mortgage Licensing Act\u2014Federal Registration of Residential Mortgage Loan Originators","f":"regs-other-20261223.js"},{"n":"1008","r":"H","t":"S.A.F.E. Mortgage Licensing Act\u2014State Compliance and Bureau Registration System","f":"regs-other-20261223.js"},{"n":"1009","r":"I","t":"Disclosure Requirements for Depository Institutions Lacking Federal Deposit Insurance","f":"regs-other-20261223.js"},{"n":"1010","r":"J","t":"Land Registration","f":"regs-1010-20261223.js"},{"n":"1011","r":"K","t":"Purchasers' Revocation Rights, Sales Practices and Standards","f":"regs-other-20261223.js"},{"n":"1012","r":"L","t":"Special Rules of Practice","f":"regs-other-20261223.js"},{"n":"1013","r":"M","t":"Consumer Leasing","f":"regs-other-20261223.js"},{"n":"1014","r":"N","t":"Mortgage Acts and Practices\u2014Advertising","f":"regs-other-20261223.js"},{"n":"1015","r":"O","t":"Mortgage Assistance Relief Services","f":"regs-other-20261223.js"},{"n":"1016","r":"P","t":"Privacy of Consumer Financial Information","f":"regs-other-20261223.js"},{"n":"1022","r":"V","t":"Fair Credit Reporting","f":"regs-1022-20261223.js"},{"n":"1024","r":"X","t":"Real Estate Settlement Procedures Act","f":"regs-1024-20261223.js"},{"n":"1026","r":"Z","t":"Truth in Lending","f":"regs-1026-20261223.js"},{"n":"1030","r":"DD","t":"Truth in Savings","f":"regs-1030-20261223.js"},{"n":"1033","r":"","t":"Personal Financial Data Rights","f":"regs-other-20261223.js"},{"n":"1041","r":"","t":"Payday, Vehicle Title, and Certain High-Cost Installment Loans","f":"regs-1041-20261223.js"},{"n":"cafin","r":"","k":"Student Loan Servicing Act","t":"Financial Code, Division 12.5","f":"regs-california-20261230.js","j":"California","x":{"28100":"cafin-28100","28102":"cafin-28102","28104":"cafin-28104","28106":"cafin-28106","28108":"cafin-28108","28110":"cafin-28110","28111":"cafin-28111","28112":"cafin-28112","28114":"cafin-28114","28116":"cafin-28116","28117":"cafin-28117","28118":"cafin-28118","28120":"cafin-28120","28122":"cafin-28122","28124":"cafin-28124","28125":"cafin-28125","28125.1":"cafin-28125p1","28125.2":"cafin-28125p2","28126":"cafin-28126","28128":"cafin-28128","28130":"cafin-28130","28132":"cafin-28132","28138":"cafin-28138","28140":"cafin-28140","28142":"cafin-28142","28144":"cafin-28144","28146":"cafin-28146","28148":"cafin-28148","28150":"cafin-28150","28152":"cafin-28152","28153":"cafin-28153","28153.5":"cafin-28153p5","28154":"cafin-28154","28156":"cafin-28156","28158":"cafin-28158","28160":"cafin-28160","28162":"cafin-28162","28164":"cafin-28164","28166":"cafin-28166","28168":"cafin-28168","28170":"cafin-28170","28172":"cafin-28172","28174":"cafin-28174","28176":"cafin-28176","28178":"cafin-28178","28180":"cafin-28180","28182":"cafin-28182"},"d":"2026-12-30"},{"n":"caciv","r":"","k":"Student Loans: Borrower Rights","t":"Civil Code, Title 1.6C.10","f":"regs-california-20261230.js","j":"California","x":{"1788.100":"caciv-1788p100","1788.101":"caciv-1788p101","1788.102":"caciv-1788p102","1788.103":"caciv-1788p103","1788.104":"caciv-1788p104","1788.105":"caciv-1788p105"},"d":"2026-12-30"},{"n":"caedc","r":"","k":"Student Tuition Recovery Fund","t":"Education Code, with related articles of the Private Postsecondary Education Act","f":"regs-california-20261230.js","j":"California","x":{"94923":"caedc-94923","94924":"caedc-94924","94925":"caedc-94925","94919":"caedc-94919","94920":"caedc-94920","94921":"caedc-94921","94922":"caedc-94922","94926":"caedc-94926","94926.5":"caedc-94926p5","94927":"caedc-94927","94927.5":"caedc-94927p5","94874":"caedc-94874","94874.1":"caedc-94874p1","94874.2":"caedc-94874p2","94874.5":"caedc-94874p5","94874.7":"caedc-94874p7","94874.8":"caedc-94874p8","94874.9":"caedc-94874p9","95000":"caedc-95000","95010":"caedc-95010","94810":"caedc-94810","94812":"caedc-94812","94813":"caedc-94813","94814":"caedc-94814","94815":"caedc-94815","94816":"caedc-94816","94817":"caedc-94817","94817.5":"caedc-94817p5","94818":"caedc-94818","94819":"caedc-94819","94820":"caedc-94820","94821":"caedc-94821","94822":"caedc-94822","94823":"caedc-94823","94823.5":"caedc-94823p5","94824":"caedc-94824","94825":"caedc-94825","94826":"caedc-94826","94827":"caedc-94827","94828":"caedc-94828","94829":"caedc-94829","94830":"caedc-94830","94831":"caedc-94831","94832":"caedc-94832","94833":"caedc-94833","94834":"caedc-94834","94835":"caedc-94835","94836":"caedc-94836","94837":"caedc-94837","94838":"caedc-94838","94839":"caedc-94839","94840":"caedc-94840","94841":"caedc-94841","94842":"caedc-94842","94843":"caedc-94843","94844":"caedc-94844","94845":"caedc-94845","94846":"caedc-94846","94847":"caedc-94847","94848":"caedc-94848","94849":"caedc-94849","94850":"caedc-94850","94850.2":"caedc-94850p2","94850.5":"caedc-94850p5","94851":"caedc-94851","94852":"caedc-94852","94853":"caedc-94853","94854":"caedc-94854","94855":"caedc-94855","94856":"caedc-94856","94857":"caedc-94857","94858":"caedc-94858","94858.5":"caedc-94858p5","94859":"caedc-94859","94860":"caedc-94860","94861":"caedc-94861","94862":"caedc-94862","94865":"caedc-94865","94866":"caedc-94866","94867":"caedc-94867","94868":"caedc-94868","94869":"caedc-94869","94870":"caedc-94870","94871":"caedc-94871"},"d":"2026-12-30"},{"n":"ca10ccr","r":"","k":"Student Loan Servicing Regulations","t":"10 CCR, Chapter 3, Subchapter 15","f":"regs-california-20261230.js","j":"California","x":{"2032":"ca10ccr-2032","2032.5":"ca10ccr-2032p5","2033":"ca10ccr-2033","2033.5":"ca10ccr-2033p5","2033.75":"ca10ccr-2033p75","2034":"ca10ccr-2034","2034.5":"ca10ccr-2034p5","2035":"ca10ccr-2035","2035.5":"ca10ccr-2035p5","2036":"ca10ccr-2036","2036.5":"ca10ccr-2036p5","2037":"ca10ccr-2037","2037.5":"ca10ccr-2037p5","2038":"ca10ccr-2038","2038.5":"ca10ccr-2038p5","2039":"ca10ccr-2039","2039.5":"ca10ccr-2039p5","2040":"ca10ccr-2040","2040.5":"ca10ccr-2040p5","2041":"ca10ccr-2041","2041.5":"ca10ccr-2041p5","2042":"ca10ccr-2042","2042.5":"ca10ccr-2042p5","2042.65":"ca10ccr-2042p65","2042.75":"ca10ccr-2042p75","2043":"ca10ccr-2043","2043.5":"ca10ccr-2043p5","2044":"ca10ccr-2044","2044.1":"ca10ccr-2044p1","2044.5":"ca10ccr-2044p5"},"d":"2026-12-30"},{"n":"ca5ccr","r":"","k":"Student Tuition Recovery Fund Regulations","t":"5 CCR, Division 7.5, Chapter 6","f":"regs-california-20261230.js","j":"California","x":{"76000":"ca5ccr-76000","76020":"ca5ccr-76020","76120":"ca5ccr-76120","76130":"ca5ccr-76130","76140":"ca5ccr-76140","76200":"ca5ccr-76200","76210":"ca5ccr-76210","76212":"ca5ccr-76212","76215":"ca5ccr-76215","76240":"ca5ccr-76240","76245":"ca5ccr-76245"},"d":"2026-12-30"}]};
var self = document.currentScript, BASE = self && self.src ? self.src.replace(/[^\/]*$/, '') : '';
var CASED = { act:1, state:1, rules:1, term:1, hud:1, ftc:1, respa:1, gfe:1, ilsrp:1, fdcpa:1, bureau:1, isa:1, apr:1, nmls:1, slsa:1 };

var CSS = `
:host{display:block;contain:content;--link:var(--rr-accent,#0a4f8f);--ink:#1a1f2b;--soft:#5a6272;--rule:#d9dde4;--side:#f5f6f8;--pad:#fff6c9;--padline:#e8d98a;--note:#e9f4f2;--noteline:#b9d9d4}
*{box-sizing:border-box}
.app{container-type:inline-size;height:var(--rr-height,calc(100vh - 40px));min-height:520px;background:#fff;color:var(--ink);border:1px solid var(--rule);display:flex;flex-direction:column;font-size:16px;line-height:1.6;text-align:left;letter-spacing:normal;text-transform:none;-webkit-font-smoothing:auto}
button,input,select{font:inherit;color:inherit;letter-spacing:inherit}
a{color:var(--link);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:2px}
a:hover{text-decoration-thickness:2px}
:focus-visible{outline:3px solid var(--link);outline-offset:2px}main:focus,aside:focus{outline:0}
.bar{display:flex;gap:10px;align-items:center;padding:10px 16px;border-bottom:1px solid var(--rule);flex:none}
.bar select,.bar input{height:44px;border:1px solid #8b93a3;border-radius:4px;background:#fff;padding:0 12px;min-width:0;margin:0}
.bar select{flex:0 1 380px;text-overflow:ellipsis}.bar form{flex:1 1 300px;display:flex;gap:6px;margin:0;min-width:0}.bar input{flex:1;width:100%}
.btn{height:44px;padding:0 16px;border:1px solid var(--link);border-radius:4px;background:var(--link);color:#fff;cursor:pointer;white-space:nowrap}
.btn.lt{background:#fff;color:var(--link)}.menu{display:none}
.cols{flex:1;min-height:0;display:flex;position:relative}
nav{flex:0 0 310px;background:var(--side);border-right:1px solid var(--rule);overflow-y:auto;padding:14px 0 40px;font-size:15px;line-height:1.4}
nav h2{font-size:15px;font-weight:700;margin:18px 16px 4px;line-height:1.35}nav h2:first-child{margin-top:2px}
nav ul{list-style:none;margin:0;padding:0}nav li{margin:0}
nav a{display:block;padding:7px 16px;color:var(--ink);text-decoration:none}
nav a:hover{background:#e7eaf0}nav a[aria-current]{background:var(--link);color:#fff;font-weight:600}
nav ul ul{padding:4px 0 8px}nav ul ul a{padding:4px 16px 4px 32px;font-size:14px}nav ul ul a.on{font-weight:700;background:#e1e6ee}
main{flex:1;min-width:0;overflow-y:auto;padding:26px 40px 60px;overscroll-behavior:contain;scroll-padding-top:20px;outline:0}
article{max-width:46rem}
h1{font-size:29px;line-height:1.2;font-weight:700;margin:0 0 10px;text-wrap:balance;letter-spacing:-.01em}
.sub{color:var(--soft);margin:0 0 6px;font-size:15px}
.tools{display:flex;flex-wrap:wrap;gap:6px 20px;align-items:center;margin:0 0 20px;padding:8px 0 14px;border-bottom:1px solid var(--rule);font-size:15px}
.tools button{background:none;border:0;padding:6px 0;color:var(--link);cursor:pointer;text-decoration:underline;text-underline-offset:2px}
.tools label{display:flex;gap:7px;align-items:center;cursor:pointer}
.p{margin:0 0 12px;padding-left:calc(var(--l,0)*1.6em);overflow-wrap:break-word;border-radius:3px}
.p.hit{background:var(--pad);box-shadow:0 0 0 6px var(--pad)}
.mk{font-weight:700;text-decoration:none;color:inherit}.mk:hover{color:var(--link);text-decoration:underline}
.h{font-size:18px;font-weight:700;line-height:1.35;margin:24px 0 8px}
.dash{border-bottom:1px solid #8b93a3;margin:0 0 12px}.fp{margin:0 0 6px;padding-left:1.6em}
.nt{font-size:15px;color:#3c4454;margin:0 0 12px}
.amend{background:var(--pad);border:1px solid var(--padline);padding:10px 14px;margin:0 0 16px;font-size:15px}
.tw{overflow-x:auto;margin:14px 0}table{border-collapse:collapse;font-size:14px;line-height:1.4;width:100%}caption{text-align:left;font-weight:700;padding-bottom:6px}
th,td{border:1px solid var(--rule);padding:6px 9px;text-align:left;vertical-align:top}th{background:var(--side)}
img{max-width:100%;height:auto;display:block;border:1px solid var(--rule);margin:12px 0}
.oi{margin:0 0 14px;margin-left:calc(var(--l,0)*1.6em);background:var(--note);border:1px solid var(--noteline);border-radius:4px}
.oi summary{cursor:pointer;padding:9px 14px;font-weight:600;font-size:15px;line-height:1.4}.oi summary span{font-weight:400}
.oi .in{--l:0;padding:4px 16px 8px}.oi .p{font-size:15.5px;margin-bottom:10px}
.t{color:inherit;text-decoration:underline dotted #7a8294 1.5px;text-underline-offset:3px;cursor:pointer}.t:hover{background:var(--pad);text-decoration-style:solid}
.noterms .t{text-decoration:none;cursor:inherit;pointer-events:none}
.pn{display:flex;justify-content:space-between;gap:20px;margin:30px 0 0;padding-top:16px;border-top:1px solid var(--rule)}.pn a{max-width:46%;padding:6px 0}.pn a:last-child{margin-left:auto;text-align:right}
.src{font-size:14px;color:var(--soft);margin:22px 0 0}
aside{flex:0 0 320px;background:var(--pad);border-left:1px solid var(--padline);overflow-y:auto;padding:16px 18px 30px;font-size:15px;line-height:1.55}
aside[hidden]{display:none}aside h2{font-size:19px;line-height:1.25;margin:0 0 4px;font-weight:700}
aside .top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
.x-close{border:0;background:none;width:44px;height:44px;margin:-10px -12px 0 0;font-size:26px;line-height:1;cursor:pointer;flex:none}
aside .p{margin-bottom:9px}.go{display:block;margin:10px 0 0}
.reglist{list-style:none;padding:0;margin:8px 0 0;border-top:1px solid var(--rule)}.st a{grid-template-columns:1fr!important;gap:0!important}.reglist li{border-bottom:1px solid var(--rule);margin:0}
.reglist a{display:grid;grid-template-columns:8.6em 1fr;gap:4px 16px;padding:11px 4px;text-decoration:none;color:var(--ink)}.reglist a:hover{background:var(--side)}.reglist b{color:var(--link)}
.res{list-style:none;padding:0;margin:0}.res li{padding:12px 0;border-bottom:1px solid var(--rule);margin:0}.res p{margin:3px 0 0;font-size:15px}mark{background:#ffe680;color:inherit;padding:0 1px}
.full{font-weight:600;margin-right:10px}.foot{flex:none;border-top:1px solid var(--rule);padding:7px 16px;font-size:13px;line-height:1.4;color:var(--soft)}
@container (max-width:1080px){aside{position:absolute;right:0;top:0;bottom:0;width:min(340px,88%);box-shadow:-6px 0 18px rgba(26,31,43,.18)}nav{flex-basis:270px}main{padding:22px 28px 50px}}
@container (max-width:760px){.menu{display:block}.bar{flex-wrap:wrap;padding:8px 10px;gap:8px}.bar select{flex:1 1 0}.bar form{flex:1 0 100%}
nav{position:absolute;inset:0 auto 0 0;width:min(330px,88%);z-index:2;transform:translateX(-101%);visibility:hidden;box-shadow:6px 0 18px rgba(26,31,43,.18)}.open nav{transform:none;visibility:visible}
main{padding:18px 16px 50px}h1{font-size:24px}.p,.oi{--s:1em}.p{padding-left:calc(var(--l,0)*.9em)}.oi{margin-left:0}
aside{top:auto;left:0;width:100%;max-height:62%;border-left:0;border-top:1px solid var(--padline);z-index:1}.reglist a{grid-template-columns:1fr}}
@media (prefers-reduced-motion:no-preference){nav{transition:transform .18s}}
`;

var books = {}, waiting = {}, host, root, ui = {}, state = { n: null, page: null, all: false, terms: true };
var regs = INDEX.regs, byN = {}; regs.forEach(function (r) { byN[r.n] = r; });

/* ---------- loading ---------- */
function accept() {
  Array.prototype.forEach.call(arguments, function (b) {
    if (books[b.n]) return;
    b.pages = {}; b.ids = {}; b.by = {}; b.order = b.s.map(function (p) { return p.i; });
    b.s.forEach(function (p) { reg(b, p, false); }); b.c.forEach(function (p) { reg(b, p, true); if (p.for) b.by[p.for] = p; });
    books[b.n] = b;
  });
}
function reg(b, p, c) { p.c = c; b.pages[p.i] = p; b.ids[p.i] = p.i; p.p.forEach(function (x) { x[2].forEach(function (i) { b.ids[i] = p.i; }); }); }
(window.__regs || []).forEach(function (b) { accept(b); }); window.__regs = { push: accept };
function need(n) {
  if (books[n]) return Promise.resolve(books[n]);
  var f = byN[n].f;
  if (!waiting[f]) waiting[f] = new Promise(function (ok, no) {
    var s = document.createElement('script'); s.src = BASE + f; s.async = true; s.onload = ok;
    s.onerror = function () { delete waiting[f]; s.remove(); no(new Error(f)); };
    document.head.appendChild(s);
  });
  return waiting[f].then(function () { if (!books[n]) throw new Error(f); return books[n]; });
}

/* ---------- small helpers ---------- */
function el(tag, attrs, kids) {
  var e = document.createElement(tag);
  for (var k in attrs || {}) { if (k === 'html') e.innerHTML = attrs[k]; else if (k === 'text') e.textContent = attrs[k]; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]); else if (attrs[k] != null) e.setAttribute(k, attrs[k]); }
  (kids || []).forEach(function (c) { if (c) e.append(c); }); return e;
}
var plain = function (h) { return h.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'); };
var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
var name = function (r) { return r.k ? r.k : r.r ? 'Regulation ' + r.r : 'Part ' + r.n; };
var full = function (r) { return name(r) + (r.k ? ' (' + r.j + ')' : ': ' + r.t); };
var day = function (d) { d = d.split('-'); return ['January','February','March','April','May','June','July','August','September','October','November','December'][d[1] - 1] + ' ' + +d[2] + ', ' + d[0]; };
var isSec = function (pg) { return !!pg.q || /^\d+-\d/.test(pg.i); };
var short = function (t) { return t.replace(/^Appendix(es)? /, 'App. ').replace(/ to Part \d+/, ''); };

/* ---------- paragraphs ---------- */
var MK = /^((?:\((?:<i>)?\s*[A-Za-z0-9]{1,5}\s*(?:<\/i>)?\)|(?:\d{1,3}|[ivxl]{1,6}|[A-Z]{1,2})\.|<i>\w{1,5}\.?<\/i>\.?)\s*)(?=[\s\S])/;
function para(x, c) {
  var k = x[0], h = x[3], e;
  if (k === 'h') return el('div', { class: 'h', role: 'heading', 'aria-level': 2, html: h });
  if (k === 'g') { e = el('div', { class: 'h', role: 'heading', 'aria-level': 3, html: h }); mark(e, x[2]); return e; }
  if (k === 'amend') return el('div', { class: 'amend', html: '<b>This provision has a published amendment that is not in the text below.</b> ' + h });
  if (k === 'newlaw') return el('div', { class: 'amend', html: h });
  if (k === 'note') return el('p', { class: 'nt tx', html: h });
  if (k === 'dash' || k === 'fp') return el('div', { class: k, html: h });
  if (k === 'html' || k === 'img') return el('div', { html: h });
  e = el('p', { class: 'p tx' });
  if (x[1]) e.style.setProperty('--l', Math.min(x[1], 5));
  if (x[2].length) {
    var n = 0, out = '', m;
    while (n < x[2].length && (m = MK.exec(h))) { if (/^<i>/.test(m[1]) && !c) break; out += '<a class="mk" title="Link to this paragraph" href="#' + x[2][n] + '">' + m[1].trim() + '</a> '; h = h.slice(m[1].length); n++; }
    h = out + h;
  }
  e.innerHTML = h; mark(e, x[2]); return e;
}
var spots;
function mark(e, ids) { ids.forEach(function (i) { spots[i] = e; }); e._ids = ids; }
function finish(box, b, sid) {
  box.querySelectorAll('a.x').forEach(function (a) { a.target = '_blank'; a.rel = 'noopener'; });
  box.querySelectorAll('img').forEach(function (i) {
    i.loading = 'lazy'; i.referrerPolicy = 'no-referrer';
    i.onerror = function () { i.replaceWith(el('p', { class: 'nt' }, [el('a', { href: i.src.replace('_large', '_original_size'), target: '_blank', rel: 'noopener', text: 'Open this form or figure (' + i.src.split('/')[3] + ')' })])); };
  });
  terms(box, b, sid);
}

/* ---------- defined terms ---------- */
function vocab(b, sid) {
  b.voc = b.voc || {}; if (b.voc[sid]) return b.voc[sid];
  var g = -1; b.g.forEach(function (x, i) { if (x[1].indexOf(sid) > -1) g = i; });
  var rank = { p: 0, u: 1, s: 2 }, map = {};
  b.d.forEach(function (d) {
    if (d[2] === 'u' && d[3] !== g || d[2] === 's' && d[3] !== sid || /^you$/i.test(d[0])) return;
    var k = d[0].toLowerCase(); if (!map[k] || rank[d[2]] > rank[map[k][2]]) map[k] = d;
  });
  var ks = Object.keys(map).sort(function (a, c) { return c.length - a.length; });
  var rx = ks.length && new RegExp('\\b(' + ks.map(function (k) {
    var q = k.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&').replace(/ /g, '\\s');
    return /[^aeiou]y$/.test(k) ? q.slice(0, -1) + '(?:y|ies)' : q + '(?:e?s)?';
  }).join('|') + ')(?![\\w-])', 'gi');
  return (b.voc[sid] = { map: map, rx: rx });
}
function pgState(b) { return !!byN[b.n].j; }
function lookup(v, w) {
  var k = w.toLowerCase().replace(/\s/g, ' ');
  return v.map[k] || v.map[k.replace(/ies$/, 'y')] || v.map[k.replace(/s$/, '')] || v.map[k.replace(/es$/, '')];
}
function terms(box, b, sid) {
  var v = vocab(b, sid); if (!v.rx) return;
  (box.matches && box.matches('.tx') ? [box] : Array.from(box.querySelectorAll('.tx'))).forEach(function (p) {
    var w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.parentNode.closest('a') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } }), ns = [], n;
    while ((n = w.nextNode())) ns.push(n);
    ns.forEach(function (n) {
      var s = n.data, at = 0, m, f = null; v.rx.lastIndex = 0;
      while ((m = v.rx.exec(s))) {
        var d = lookup(v, m[0]), k = d && d[0].toLowerCase();
        if (!d || (p._ids || []).indexOf(d[1]) > -1) continue;
        if (CASED[k] && !(k === 'bureau' && pgState(b)) && m[0][0] !== d[0][0]) continue;
        if (k === 'act' && /[A-Z][\w.]*\s$/.test(s.slice(0, m.index))) continue;   /* e.g. Fair Credit Reporting Act */
        f = f || document.createDocumentFragment();
        f.append(s.slice(at, m.index), el('a', { class: 't', href: '#' + d[1], 'data-t': d[0], title: 'Show definition', text: m[0] })); at = m.index + m[0].length;
      }
      if (f) { f.append(s.slice(at)); n.replaceWith(f); }
    });
  });
}
function define(term, id) {
  var b = books[id.split('-')[0]], pg = b.pages[b.ids[id]], keep = spots; spots = {};
  var at = pg.p.findIndex(function (x) { return x[2].indexOf(id) > -1; }), x = pg.p[at], body = el('div');
  var first = para(x); first.style.setProperty('--l', 0); body.append(first);
  for (var j = at + 1, n = 0; j < pg.p.length && n < 40; j++, n++) {
    var y = pg.p[j]; if (y[0] !== 'p') { if (y[0] === 'h') break; continue; }
    if (y[2].length ? y[2][0].indexOf(id + '-') !== 0 : true) break;
    var q = para(y); q.style.setProperty('--l', Math.max(0, y[1] - x[1])); body.append(q);
  }
  finish(body, b, pg.i); spots = keep;
  var has = (b.by[pg.i] ? b.by[pg.i].p : []).find(function (g) { return g[0] === 'g' && (g[4] === id || g[4].indexOf(id + '-') === 0); });
  ui.aside.replaceChildren.apply(ui.aside, [
    el('div', { class: 'top' }, [el('h2', { text: term }), el('button', { class: 'x-close', 'aria-label': 'Close definition', text: '\u00d7', onclick: closeDef })]),
    el('p', { class: 'sub', text: 'Defined in ' + cite(id, pg) }), body,
    el('a', { class: 'go', href: '#' + id, text: 'Go to this definition' }),
    has ? el('a', { class: 'go', href: '#' + has[2][0], text: 'Official interpretation of this term' }) : null].filter(Boolean));
  ui.aside.hidden = false; ui.aside.scrollTop = 0; ui.aside.focus({ preventScroll: true });
}
function closeDef() { ui.aside.hidden = true; }
function cite(id, pg) {
  var rest = id.slice(pg.i.length + 1).split('-'), tail = '';
  if (rest[0]) rest.forEach(function (r) { if (/^([a-z]{1,2}|[ivxl]+|[A-Z]|\d+)$/.test(r)) tail += '(' + r + ')'; });
  return (pg.q ? pg.q : /^\d+-\d/.test(pg.i) ? '\u00a7 ' + pg.i.replace('-', '.') : pg.t.split('\u2014')[0]) + tail;
}

/* ---------- pages ---------- */
function groups(cp) {
  var out = [], g = { at: cp.for, h: null, x: [] };
  cp.p.forEach(function (x) { if (x[0] === 'g') { if (g.x.length || g.h) out.push(g); g = { at: x[4], h: x, x: [] }; } else g.x.push(x); });
  if (g.x.length || g.h) out.push(g); return out;
}
function interp(g, b, sid, lv) {
  var ids = []; if (g.h) ids = ids.concat(g.h[2]); g.x.forEach(function (x) { ids = ids.concat(x[2]); });
  if (!g.x.length) return null;
  var d = el('details', { class: 'oi' }, [el('summary', { html: 'Official interpretation <span>' + (g.h ? plainEsc(g.h[3]) : 'of this ' + (/^\d+-\d/.test(sid) ? 'section' : 'appendix') + ' generally') + '</span>' })]), done = false;
  if (lv) d.style.setProperty('--l', Math.min(lv, 5));
  d._fill = function () { if (done) return; done = true; var i = el('div', { class: 'in' }); g.x.forEach(function (x) { i.append(para(x, 1)); }); finish(i, b, sid); d.append(i); if (g.h) spots[g.h[2][0]] = d; };
  d.addEventListener('toggle', function () { if (d.open) d._fill(); });
  ids.forEach(function (i) { spots[i] = d; }); d._any = true; return d;
}
var plainEsc = function (h) { return esc(plain(h)); };

function render(b, pg) {
  spots = {}; state.page = pg.i;
  var a = el('article'), sid = pg.for || pg.i, r = byN[b.n], gs = [];
  a.append(el('p', { class: 'sub', text: r.k ? r.j + ' ' + (r.t.indexOf(',') > 0 ? r.t.slice(0, r.t.indexOf(',')) : r.t) + ', ' + r.k : '12 CFR Part ' + b.n + (r.r ? ' (Regulation ' + r.r + ')' : '') + (pg.c ? ', Supplement I' : '') }));
  a.append(el('h1', { text: pg.c ? 'Official interpretation of ' + pg.t.replace(/^Section /, '\u00a7 ') : pg.t }));
  if (pg.c && pg.t === 'Introduction') a.lastChild.textContent = 'Introduction to the official interpretations';
  var cp = !pg.c && b.by[pg.i]; if (cp) gs = groups(cp);
  var tools = el('div', { class: 'tools' });
  if (gs.length) { var ex = el('button', { type: 'button', text: 'Show all interpretations', onclick: function () { var o = ex.dataset.o = ex.dataset.o ? '' : '1'; a.querySelectorAll('.oi').forEach(function (d) { if (o) d._fill(); d.open = !!o; }); ex.textContent = o ? 'Hide all interpretations' : 'Show all interpretations'; } }); tools.append(ex); }
  if (pg.c && pg.for) tools.append(el('a', { href: '#' + pg.for, text: 'Go to the regulation text' }));
  tools.append(el('label', {}, [el('input', { type: 'checkbox', id: 'terms', onchange: function () { state.terms = this.checked; ui.app.classList.toggle('noterms', !this.checked); } }), 'Mark defined terms']));
  tools.querySelector('input').checked = state.terms;
  tools.append(el('a', { class: 'x', href: pg.u || 'https://www.ecfr.gov/current/title-12/' + (!pg.c && /^\d+-\d/.test(pg.i) ? 'section-' + pg.i.replace('-', '.') : 'part-' + b.n), text: pg.ul ? pg.ul : pg.u ? 'View on the state\u2019s site' : 'View on eCFR' }));
  a.append(tools);
  var put = function (at, lv) { gs.forEach(function (g) { if (!g.used && g.at === at) { g.used = 1; var d = interp(g, b, sid, lv); if (d) a.append(d); } }); };
  put(pg.i, 0);
  pg.p.forEach(function (x) { a.append(para(x, pg.c)); x[2].forEach(function (i) { put(i, x[1]); }); });
  gs.forEach(function (g) { if (!g.used) { var d = interp(g, b, sid, 0); if (d) a.append(d); } });
  if (pg.s) a.append(el('p', { class: 'src', html: pg.s }));
  if (pg.q && /\[/.test(pg.t)) a.append(el('p', { class: 'src', text: 'The bracketed heading was added for navigation. It is not part of the statute.' }));
  var list = pg.c ? b.c.map(function (p) { return p.i; }) : b.order, k = list.indexOf(pg.i), lab = function (i) { return b.pages[i].t; };
  a.append(el('div', { class: 'pn' }, [k > 0 && el('a', { href: '#' + list[k - 1], text: 'Previous: ' + lab(list[k - 1]) }), k < list.length - 1 && el('a', { href: '#' + list[k + 1], text: 'Next: ' + lab(list[k + 1]) })]));
  finish(a, b, sid); ui.main.replaceChildren(a); side(b, pg);
}
function side(b, pg) {
  var f = document.createDocumentFragment(), item = function (i, t, sub) {
    var on = i === pg.i, li = el('li', {}, [el('a', { href: '#' + i, 'aria-current': on ? 'page' : null, text: t })]);
    if (on && sub) {
      var ul = el('ul');
      b.pages[i].p.forEach(function (x) {
        if (pg.c ? x[0] !== 'g' || x[4].split('-').length > 3 : x[0] !== 'p' || !x[2].length || x[1] > 0 || /-text$/.test(x[2][0])) return;
        var h = plain(x[3]), m = pg.c ? [h] : /^\((\w+)\)/.exec(h), body = h.replace(/^(?:\(\w+\)\s*)+/, ''), it = /^\u201c([^\u201d]+)\u201d/.exec(body) || /<i>([^<]{2,})<\/i>/.exec(x[3].slice(0, 130));
        var t2 = pg.c ? h : (m ? m[0] + ' ' : '') + (it ? it[1].replace(/[.:]$/, '') : body.split(' ').slice(0, 7).join(' ').replace(/[.,;:]$/, '') + '\u2026');
        ul.append(el('li', {}, [el('a', { href: '#' + x[2][0], 'data-i': x[2][0], text: t2 })]));
      });
      if (ul.children.length) li.append(ul);
    }
    return li;
  };
  b.g.forEach(function (g) { if (g[0]) f.append(el('h2', { text: g[0] })); var ul = el('ul'); g[1].forEach(function (i) { ul.append(item(i, short(b.pages[i].t), true)); }); f.append(ul); });
  if (b.c.length) { f.append(el('h2', { text: 'Supplement I: official interpretations' })); var u = el('ul'); b.c.forEach(function (p) { u.append(item(p.i, p.t.replace(/^Section /, '\u00a7 '), true)); }); f.append(u); }
  if (b.n !== ui.nav._n || !ui.nav._k) ui.nav.scrollTop = 0;
  var top = ui.nav.scrollTop; ui.nav.replaceChildren(f); ui.nav._n = b.n; ui.nav._k = 1; ui.nav.scrollTop = top;
  var c = ui.nav.querySelector('[aria-current]');
  if (c) { var y = c.offsetTop - ui.nav.offsetTop; if (y < ui.nav.scrollTop || y > ui.nav.scrollTop + ui.nav.clientHeight - 120) ui.nav.scrollTop = y - 90; }
}
function home() {
  state.page = null; state.n = null; ui.sel.value = ''; ui.app.classList.remove('open'); closeDef(); spots = {};
  var sets = []; regs.forEach(function (r) { var j = r.j || 'Federal'; var g = sets.find(function (x) { return x[0] === j; }); if (!g) sets.push(g = [j, []]); g[1].push(r); });
  var a = el('article', {}, [el('h1', { text: sets.length > 1 ? 'Consumer financial law' : 'Consumer financial regulations' }), el('p', { text: 'Click a dotted term to see its definition. In the federal regulations, official interpretations open beside the paragraphs they explain.' })]);
  sets.forEach(function (g) {
    a.append(el('div', { class: 'h', role: 'heading', 'aria-level': 2, text: g[0] === 'Federal' ? 'Federal: CFPB regulations' : g[0] + ' statutes and regulations' }),
      el('ul', { class: 'reglist' + (g[0] === 'Federal' ? '' : ' st') }, g[1].map(function (r) { return el('li', {}, [el('a', { href: '#' + r.n }, [el('b', { text: name(r) }), el('span', { text: r.t + (r.r ? ' (Part ' + r.n + ')' : '') })])]); })));
  });
  ui.main.replaceChildren(a); ui.main.scrollTop = 0;
  ui.nav.replaceChildren(); ui.nav._k = 0;
  sets.forEach(function (g) { ui.nav.append(el('h2', { text: g[0] }), el('ul', {}, g[1].map(function (r) { return el('li', {}, [el('a', { href: '#' + r.n, text: full(r) .replace(/ \([A-Z]\w+\)$/, '') })]); }))); });
}

/* ---------- moving around ---------- */
function show(id, first) {
  var n = id.split('-')[0];
  if (!byN[n]) { if (!id || first) home(); return; }
  if (!books[n]) ui.main.replaceChildren(el('p', { role: 'status', text: 'Loading ' + name(byN[n]) + '\u2026' }));
  state.want = id;
  need(n).then(function (b) {
    if (state.want !== id) return;
    var i = id; while (!b.ids[i] && i.indexOf('-') > 0) i = i.slice(0, i.lastIndexOf('-'));
    if (i === n || !b.ids[i]) i = b.order[0];
    var pid = b.ids[i], pg = b.pages[pid];
    if (state.n !== n) closeDef(); state.n = n; ui.sel.value = n;
    /* a comment opens beside the paragraph it explains, unless you are already reading the commentary page */
    if (pg.c && i !== pid && pg.for && state.page !== pid) pg = b.pages[pg.for];
    if (state.page !== pg.i || !spots[i] && i !== pg.i) render(b, pg);
    ui.app.classList.remove('open');
    ui.main.querySelectorAll('.hit').forEach(function (e) { e.classList.remove('hit'); });
    var e = i !== pg.i && spots[i];
    if (e && e._any) { e._fill(); e.open = true; e = spots[i] || e; }
    if (e) { if (e.classList.contains('p')) e.classList.add('hit'); ui.main.scrollTop += e.getBoundingClientRect().top - ui.main.getBoundingClientRect().top - 24; } else ui.main.scrollTop = 0;
    var top = i.split('-').slice(0, 3).join('-'); ui.nav.querySelectorAll('[data-i]').forEach(function (x) { x.classList.toggle('on', x.dataset.i === top || x.dataset.i === i); });
    if (!first) ui.main.focus({ preventScroll: true });
    if (first && location.hash) host.scrollIntoView();
  }).catch(function (e) {
    ui.main.replaceChildren(el('p', { role: 'alert', text: 'This regulation\u2019s file (' + e.message + ') did not load. Reload the page to try again. If you manage this site, check that the file was uploaded with the others.' }));
  });
}
function go(id) { if (location.hash === '#' + id) show(id); else location.hash = id; }

/* ---------- search ---------- */
var TOK = /\(\s*([A-Za-z0-9]{1,5})\s*\)/g;
function toks(s) { var o = [], m; TOK.lastIndex = 0; while ((m = TOK.exec(s || ''))) o.push(m[1]); return o; }
function find(q) {
  q = q.trim(); if (!q) return;
  var m = /^(?:12\s*c\.?f\.?r\.?\s*)?(?:\u00a7+\s*)?(?:part\s+)?(10\d\d)(?:[.\-](\d+[a-z]?))?\s*((?:\(\w+\)\s*)*)$/i.exec(q);
  if (m && byN[m[1]]) return go([m[1]].concat(m[2] || [], toks(m[3])).join('-'));
  m = /^(?:cal\.?\s*)?(?:(?:fin|civ|educ?)\w*\.?\s*(?:code)?\s*)?(?:(?:\d+\s*)?c\.?c\.?r\.?\s*)?(?:\u00a7+\s*)?(\d{4,5}(?:\.\d+)?)\s*((?:\(\w+\)\s*)*)$/i.exec(q);
  if (m) { var st = regs.find(function (r) { return r.x && r.x[m[1]]; }); if (st) return go([st.x[m[1]]].concat(toks(m[2])).join('-')); }
  m = /^comment\s+(\d+[a-z]?)((?:\(\w+\))*)-(\d+)((?:\.\w+)*)$/i.exec(q);
  if (m && state.n) return go([state.n, m[1]].concat(toks(m[2]), 'cmt', m[3], m[4] ? m[4].slice(1).split('.') : []).join('-'));
  m = /^reg(?:ulation)?\.?\s+([a-z]{1,2})$/i.exec(q);
  if (m) { var r = regs.find(function (x) { return x.r === m[1].toUpperCase(); }); if (r) return go(r.n); }
  results(q, state.n ? [state.n] : null);
}
function results(q, ns) {
  var all = !ns; ns = ns || regs.map(function (r) { return r.n; }); state.want = null; state.page = null; closeDef();
  ui.app.classList.remove('open'); ui.main.replaceChildren(el('p', { role: 'status', text: 'Searching\u2026' }));
  Promise.all(ns.map(need)).then(function (bs) {
    var rx = new RegExp(q.replace(/^["\u201c]|["\u201d]$/g, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['\u2019]/g, "['\u2019]").replace(/\s+/g, '\\s+'), 'i'), out = [], n = 0;
    bs.forEach(function (b) { b.s.concat(b.c).forEach(function (pg) { var last = pg.i; pg.p.forEach(function (x) {
      if (x[2].length) last = x[2][0];
      var t = x[5] || (x[5] = plain(x[3])), m = rx.exec(t); if (!m) return; n++; if (out.length >= 150) return;
      var s = Math.max(0, m.index - 90), e = m.index + m[0].length + 130;
      var where = last.indexOf('-cmt') > 0 ? 'Comment ' + last.slice(5).replace(/-cmt-?/, '#').replace(/^(\w+)((?:-[^#-]+)*)#?(.*)$/, function (_, a, p, c) { return a + p.replace(/-(\w+)/g, '($1)') + (c ? '-' + c.replace(/-/g, '.') : ''); }) : cite(last, pg);
      out.push(el('li', {}, [el('a', { href: '#' + last, text: (all ? name(byN[b.n]) + ', ' : '') + where }), el('p', { html: (s ? '\u2026' : '') + esc(t.slice(s, m.index)) + '<mark>' + esc(m[0]) + '</mark>' + esc(t.slice(m.index + m[0].length, e)) + (e < t.length ? '\u2026' : '') })]));
    }); }); });
    var a = el('article', {}, [el('h1', { text: n ? n.toLocaleString() + (n === 1 ? ' paragraph mentions \u201c' : ' paragraphs mention \u201c') + q + '\u201d' : 'Nothing matches \u201c' + q + '\u201d' }),
      el('p', { class: 'sub', text: (all ? 'Everything' : name(byN[ns[0]])) + (n > 150 ? '. Showing the first 150.' : '') + (n ? '' : '. Try fewer words, or a citation such as 1026.19(e).') }),
      all ? null : el('p', {}, [el('button', { class: 'btn lt', type: 'button', text: 'Search everything', onclick: function () { results(q); } })]), el('ul', { class: 'res' }, out)]);
    ui.main.replaceChildren(a); ui.main.scrollTop = 0; ui.main.focus({ preventScroll: true });
  }).catch(function (e) { ui.main.replaceChildren(el('p', { role: 'alert', text: 'Search could not load ' + e.message + '. Reload the page to try again.' })); });
}

/* ---------- start ---------- */
function mount() {
  host = document.getElementById('reg-reader'); if (!host || host.shadowRoot) return;
  if (host.dataset.height) host.style.setProperty('--rr-height', host.dataset.height);
  if (host.dataset.accent) host.style.setProperty('--rr-accent', host.dataset.accent);
  root = host.attachShadow({ mode: 'open' });
  ui.sel = el('select', { 'aria-label': 'Regulation', id: 'reg', onchange: function () { if (this.value) go(this.value); else { location.hash = ''; home(); } } }, [el('option', { value: '', text: 'All laws' })].concat(regs.map(function (r) { return el('option', { value: r.n, text: full(r) }); })));
  var q = el('input', { type: 'search', id: 'q', 'aria-label': 'Search or enter a citation', placeholder: regs.some(function (r) { return r.x; }) ? 'Search, or go to 1026.19(e) or 94923(b)' : 'Search, or go to 1026.19(e)' });
  ui.nav = el('nav', { 'aria-label': 'Sections' }); ui.main = el('main', { tabindex: -1 }); ui.aside = el('aside', { tabindex: -1, 'aria-label': 'Definition', hidden: '' });
var when = day(INDEX.date), st = regs.find(function (r) { return r.d; });
  ui.app = el('div', { class: 'app' }, [
    el('div', { class: 'bar' }, [el('button', { class: 'btn lt menu', type: 'button', text: 'Sections', onclick: function () { ui.app.classList.toggle('open'); } }), ui.sel,
      el('form', { role: 'search', onsubmit: function (e) { e.preventDefault(); find(q.value); } }, [q, el('button', { class: 'btn', text: 'Search' })])]),
    el('div', { class: 'cols' }, [ui.nav, ui.main, ui.aside]),
    el('div', { class: 'foot', html: 'Federal text from the <a class="x" target="_blank" rel="noopener" href="https://www.ecfr.gov/current/title-12/chapter-X">eCFR</a> as of ' + when + (st ? ' and ' + st.j + ' text retrieved ' + day(st.d) : '') + '. Not an official edition, and not affiliated with any agency. Check the official source before relying on it.' })]);
  if (window.self !== window.top) {   /* embedded in another site: offer a full-page link to the current provision */
    var fl = el('a', { href: location.href, target: '_blank', rel: 'noopener', class: 'full', text: 'Open this page in its own tab' });
    fl.addEventListener('mousedown', function () { fl.href = location.href; }); fl.addEventListener('focus', function () { fl.href = location.href; });
    ui.app.lastChild.prepend(fl, ' ');
  }
  root.append(el('style', { text: CSS }), ui.app);
  root.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) { if (e.target.closest('main')) ui.app.classList.remove('open'); return; }
    var h = a.getAttribute('href') || ''; if (h[0] !== '#' || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); e.stopPropagation();   /* keep site themes from hijacking in-page links */
    if (a.dataset.t) define(a.dataset.t, h.slice(1)); else go(h.slice(1));
  });
  root.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeDef(); ui.app.classList.remove('open'); } });
  window.addEventListener('hashchange', function () { var h = decodeURIComponent(location.hash.slice(1)); if (!h) home(); else show(h); });
  show(decodeURIComponent(location.hash.slice(1)) || host.dataset.start || '', true);
}
if (document.getElementById('reg-reader')) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();

/* Pasvers : application (PWA). Données réelles : ../data/opportunites.json (vérifiées le 15 déc. 2026). */
(() => {
'use strict';
const $app = document.getElementById('app'), $nav = document.getElementById('nav');
const MOIS = ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const MOIS_L = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
const JOURS = ['L','M','M','J','V','S','D'];
const I = {
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  board:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16M15 4v16"/>',
  book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8.5 7.5h7"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a5.5 5.5 0 0 1 3.5 5.8"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7"/>',
  verif:'<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="m8.7 12 2.3 2.3 4.4-4.6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  back:'<path d="m15 5-7 7 7 7"/>',
  right:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>',
  pin:'<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  star:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  calplus:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>',
  follow:'<path d="M6 3.5h12v17l-6-4-6 4z"/>',
  share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.6M8.2 13.2l7.6 4.6"/>',
  wa:'<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2z"/>',
  flame:'<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 2 1 3 2 3 0-3-1-5.5.5-8z"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9.5 17h5"/>',
  doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  shield:'<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/>',
  grad:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
  code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  case:'<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 12.5h18"/>',
  rocket:'<path d="M5 15c-1.5 1.5-2 4-2 6 2 0 4.5-.5 6-2M9 15l-3-3c1-4 4.5-8 12-9-1 7.5-5 11-9 12z"/><circle cx="14.5" cy="9.5" r="1.5"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>'
};
const ic = (n, s = 22, w = 2) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (I[n] || '') + '</svg>';
const TYPES = { 'Bourse':{ic:'grad',cls:'',label:'Bourse / Master'}, 'Stage':{ic:'case',cls:'ch',label:'Stage'}, 'Hackathon':{ic:'code',cls:'sun',label:'Hackathon'}, "École d'été":{ic:'sun',cls:'sun',label:"École d'été"}, 'Programme':{ic:'rocket',cls:'ch',label:'Programme'} };
const CHIPS = [['Tous',null],['Bourses','Bourse'],['Stages','Stage'],['Hackathons','Hackathon'],["Écoles d'été","École d'été"],['Programmes','Programme']];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const motif = (s = 120, c1 = '#fff', c2 = '#F5B700') => '<svg class="motif" aria-hidden="true" width="' + s + '" height="' + s + '" viewBox="0 0 120 120"><rect x="0" y="82" width="38" height="38" rx="8" fill="' + c1 + '"/><rect x="24" y="58" width="38" height="38" rx="8" fill="' + c1 + '"/><rect x="48" y="34" width="38" height="38" rx="8" fill="' + c1 + '"/><path d="M96 24 L112 8 M94 6.5 H113.5 V26" fill="none" stroke="' + c2 + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ---------- dates ---------- */
const TODAY = new Date(); TODAY.setHours(0,0,0,0);
const parseD = s => { if (!s) return null; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const daysLeft = s => { const d = parseD(s); return d ? Math.round((d - TODAY) / 864e5) : null; };
const fmt = d => d.getDate() + ' ' + MOIS[d.getMonth()];
const fmtY = d => d.getDate() + ' ' + MOIS[d.getMonth()] + ' ' + d.getFullYear();
const fmtS = s => s ? fmtY(parseD(s)) : '';

/* ---------- état local (uniquement sur cet appareil) ---------- */
const KEY = 'pasvers-app-v1';
const DEF = { onboarded:false, profil:null, suivis:[], cands:{}, checks:{}, xp:0, notifs:{ push:false, wa:false, rappels:true }, filtre:'Tous', tri:'deadline', fenetre:'tout', eligibleSeul:false, adminDone:{}, quiz:{}, signalements:[] };
let S;
try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = Object.assign({}, DEF); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const params = new URLSearchParams(location.search);
if (params.get('demo') === '1') {
  /* Profil de démonstration neutre (aucune personne réelle ou fictive) */
  S = Object.assign({}, DEF, { onboarded:true, profil:{ prenom:'', niveau:'L3', filiere:'Informatique', langues:['Français','Anglais'], interets:['Bourse','Hackathon'] } });
  save();
}

let DATA = null, OPPS = [], obSlide = 0, setup = null, query = '', quizState = { i:0, pick:null, score:0 };

/* ---------- éligibilité (champs réels de chaque fiche) ---------- */
const NIV_L = { 'L1':'Licence 1', 'L2':'Licence 2', 'L3':'Licence 3', 'M1':'Master 1', 'M2':'Master 2', 'Diplômé·e':'Diplômé·e' };
function eligibilite(o) {
  const p = S.profil;
  const res = [];
  const niv = o.niveaux || [];
  res.push({ k:'niveau', ok: !p || niv.includes(p.niveau), lib: 'Niveau accepté : ' + niv.map(n => NIV_L[n] || n).join(', '), manque: 'ton niveau (' + (p ? NIV_L[p.niveau] || p.niveau : '') + ')' });
  if ((o.filieres || []).length) res.push({ k:'filiere', ok: !p || o.filieres.includes(p.filiere), lib: 'Filières : ' + o.filieres.join(', '), manque: 'une filière acceptée' });
  else res.push({ k:'filiere', ok:true, neutre:true, lib:'Pas de filière imposée dans notre résumé (voir les conditions officielles)' });
  (o.langues || []).forEach(l => res.push({ k:'langue', ok: !p || (p.langues || []).includes(l), lib: 'Langue : ' + l, manque: 'l’' + l.toLowerCase() }));
  const manque = res.filter(r => !r.ok);
  let etat = 'ok', texte = 'Tu es éligible';
  if (manque.length === 1) { etat = 'presque'; texte = 'Presque, il te manque ' + manque[0].manque; }
  else if (manque.length > 1) { etat = 'non'; texte = 'Pas encore'; }
  return { res, manque, etat, texte, score: res.filter(r => r.ok).length / res.length };
}
const eligPill = e => !S.profil ? '' : '<span class="elig ' + e.etat + '"><i></i>' + esc(e.texte) + '</span>';
function dlPill(o) {
  if (o.statut === 'cloture') return '<span class="jn closed">' + ic('clock',14) + 'Clôturée</span>';
  if (!o.date_limite) return '<span class="jn tbc">' + ic('clock',14) + 'Date à confirmer</span>';
  const j = daysLeft(o.date_limite);
  return '<span class="jn' + (j <= 7 ? ' urgent' : '') + '">' + ic('clock',14,2.4) + 'J-' + j + ' · ' + fmt(parseD(o.date_limite)) + '</span>';
}
const verifLine = o => '<span class="verif">' + ic('verif', 14, 2.2) + 'Vérifié le ' + fmtS(o.verifie_le) + '</span>';

/* ---------- outils UI ---------- */
function toast(msg) { document.querySelectorAll('.toast').forEach(t => t.remove()); const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role','status'); t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }
function sheet(html, label) { const s = document.createElement('div'); s.className = 'scrim'; s.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(label || 'Fenêtre') + '"><div class="grab"></div>' + html + '</div>'; s.addEventListener('click', e => { if (e.target === s || e.target.closest('[data-close]')) s.remove(); }); document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { s.remove(); document.removeEventListener('keydown', k); } }); document.body.appendChild(s); const f = s.querySelector('button, a, input, textarea'); if (f) f.focus(); return s; }
function gainXP(n, why) { S.xp += n; save(); toast('+' + n + ' XP · ' + why); }
function toggleSuivi(id) { const i = S.suivis.indexOf(id); if (i >= 0) { S.suivis.splice(i,1); toast('Tu ne suis plus cette opportunité'); } else { S.suivis.push(id); if (!S.cands[id]) S.cands[id] = 'preparer'; S.xp += 5; toast('Suivie · ajoutée à « À préparer »'); } save(); render(); }
const byId = id => OPPS.find(o => o.id === id);

/* .ics (Ajouter au calendrier) */
function ics(o) {
  const d = parseD(o.date_limite); if (!d) return;
  const p = n => String(n).padStart(2, '0');
  const ymd = x => x.getFullYear() + p(x.getMonth() + 1) + p(x.getDate());
  const end = new Date(d); end.setDate(end.getDate() + 1);
  const now = new Date(); const stamp = now.getUTCFullYear() + p(now.getUTCMonth()+1) + p(now.getUTCDate()) + 'T' + p(now.getUTCHours()) + p(now.getUTCMinutes()) + '00Z';
  const escI = s => String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Pasvers//FR','CALSCALE:GREGORIAN','BEGIN:VEVENT',
    'UID:' + o.id + '@pasvers', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + ymd(d), 'DTEND;VALUE=DATE:' + ymd(end),
    'SUMMARY:' + escI('Date limite : ' + o.titre),
    'DESCRIPTION:' + escI((o.heure_limite ? 'Heure : ' + o.heure_limite + '\n' : '') + 'Site officiel : ' + o.url_officielle + '\nVérifie toujours la date sur le site officiel. (Pasvers)'),
    'URL:' + o.url_officielle,
    'BEGIN:VALARM','TRIGGER:-P7D','ACTION:DISPLAY','DESCRIPTION:' + escI('J-7 : ' + o.titre),'END:VALARM',
    'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:' + escI('J-1 : ' + o.titre),'END:VALARM',
    'END:VEVENT','END:VCALENDAR'];
  const blob = new Blob([lines.join('\r\n')], { type:'text/calendar;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'pasvers-' + o.id + '.ics'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('Fichier calendrier téléchargé (rappels J-7 et J-1)');
}
function partager(o) {
  const url = location.origin + location.pathname + '#/opp/' + o.id;
  const txt = o.titre + (o.date_limite ? ' · date limite ' + fmtS(o.date_limite) : '') + ' · via Pasvers';
  if (navigator.share) { navigator.share({ title:o.titre, text:txt, url }).catch(() => {}); return; }
  sheet('<h2>Partager</h2><p class="small mut mt8">' + esc(o.titre) + '</p><a class="btn mt16" style="background:#1E8E4E" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(txt + ' ' + url) + '">' + ic('wa',20) + 'Partager sur WhatsApp</a><button class="btn light mt8" data-act="copy" data-v="' + esc(url) + '">Copier le lien</button><button class="btn light mt8" data-close>Fermer</button>', 'Partager');
}

/* ---------- navigation ---------- */
const NAV = [ ['accueil','home','Accueil'], ['candidatures','board','Candidatures'], ['apprendre','book','Apprendre'], ['communaute','users','Communauté'], ['profil','user','Profil'] ];
function route() { const h = location.hash.replace(/^#\/?/, ''); const [path, q] = h.split('?'); const parts = path.split('/'); return { name: parts[0] || '', arg: decodeURIComponent(parts[1] || ''), q: new URLSearchParams(q || '') }; }
const go = h => { location.hash = h; };
function renderNav(active, show) {
  $nav.hidden = !show;
  $nav.innerHTML = NAV.map(([r, i, l]) => '<a href="#/' + r + '"' + (r === active ? ' class="on" aria-current="page"' : '') + '><span class="ic">' + ic(i, 22, r === active ? 2.3 : 1.9) + '</span>' + l + '</a>').join('');
}

/* ---------- onboarding ---------- */
const OB = [
  { t:'Des opportunités <span class="em">vérifiées</span>, au même endroit', d:'Bourses, Masters financés, stages, hackathons et écoles d\'été accessibles aux étudiants béninois. Chaque fiche renvoie au site officiel et indique sa date de vérification.', art:'cards' },
  { t:'Sache si tu es <span class="em">éligible</span>', d:'Pasvers compare ton profil (niveau, filière, langues) aux critères de chaque fiche et te dit ce qu\'il manque. C\'est une aide : les conditions officielles font foi.', art:'elig' },
  { t:'Avance <span class="em">pas à pas</span>', d:'Suis tes dossiers, ajoute les dates limites à ton calendrier et apprends avec des parcours courts : lettre, CV, entretien.', art:'steps' }
];
function artFor(k) {
  if (k === 'cards') return '<svg width="280" height="250" viewBox="0 0 300 270" role="img" aria-label="Cartes d\'opportunités"><rect x="34" y="30" width="232" height="200" rx="28" fill="#E1EFE9"/><g transform="rotate(-6 150 110)"><rect x="52" y="54" width="196" height="92" rx="18" fill="#fff" stroke="#E8E3D7"/><rect x="68" y="70" width="62" height="18" rx="9" fill="#E1EFE9"/><rect x="68" y="98" width="132" height="12" rx="6" fill="#1C1C1E"/><rect x="68" y="118" width="90" height="9" rx="4.5" fill="#C9C4B8"/><rect x="196" y="70" width="38" height="20" rx="7" fill="#1C1C1E"/></g><g transform="rotate(4 150 180)"><rect x="60" y="140" width="196" height="92" rx="18" fill="#fff" stroke="#E8E3D7"/><rect x="76" y="156" width="62" height="18" rx="9" fill="#FFF1CC"/><rect x="76" y="184" width="120" height="12" rx="6" fill="#1C1C1E"/><rect x="76" y="204" width="80" height="9" rx="4.5" fill="#C9C4B8"/><rect x="204" y="156" width="38" height="20" rx="7" fill="#F5B700"/></g><circle cx="244" cy="46" r="26" fill="#0B6E4F"/><path d="m233 46 8 8 14-15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  if (k === 'elig') return '<svg width="280" height="250" viewBox="0 0 300 270" role="img" aria-label="Score d\'éligibilité"><circle cx="150" cy="125" r="104" fill="#FFF1CC"/><circle cx="150" cy="110" r="58" fill="none" stroke="#fff" stroke-width="16"/><circle cx="150" cy="110" r="58" fill="none" stroke="#0B6E4F" stroke-width="16" stroke-linecap="round" stroke-dasharray="243 365" transform="rotate(-90 150 110)"/><text x="150" y="122" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="34" fill="#1C1C1E">2/3</text><rect x="56" y="190" width="188" height="44" rx="14" fill="#fff" stroke="#E8E3D7"/><circle cx="80" cy="212" r="5" fill="#B88A00"/><rect x="94" y="206" width="128" height="12" rx="6" fill="#7A5A00" opacity=".7"/></svg>';
  return '<svg width="280" height="250" viewBox="0 0 300 270" role="img" aria-label="Marches vers l\'objectif"><rect x="40" y="160" width="70" height="70" rx="16" fill="#0B6E4F"/><rect x="115" y="110" width="70" height="70" rx="16" fill="#0B6E4F"/><rect x="190" y="60" width="70" height="70" rx="16" fill="#0B6E4F"/><path d="M226 38l24-24M222 12h30v30" fill="none" stroke="#F5B700" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="75" cy="136" r="18" fill="#F5B700"/></svg>';
}
function vOnboarding() {
  const s = OB[obSlide];
  return '<div class="ob fade-in"><div class="row between"><a href="../" aria-label="Retour au site Pasvers"><img src="../img/pasvers-horizontal-color.svg" alt="Pasvers" style="height:28px"></a>' + (obSlide < 2 ? '<button class="mut small linkbtn" data-act="ob-skip">Passer</button>' : '') + '</div>'
    + '<div class="art">' + artFor(s.art) + '</div>'
    + '<h1>' + s.t + '</h1><p class="mut mt12">' + s.d + '</p>'
    + '<div class="dots" aria-hidden="true">' + OB.map((_, i) => '<i class="' + (i === obSlide ? 'on' : '') + '"></i>').join('') + '</div>'
    + '<button class="btn" data-act="ob-next">' + (obSlide < 2 ? 'Suivant' : 'Créer mon profil') + ic('right', 20) + '</button>'
    + (obSlide === 2 ? '<button class="btn light mt8" data-act="ob-explore">Explorer sans profil</button>' : '') + '</div>';
}
const OPTS = { niveau:['L1','L2','L3','M1','M2','Diplômé·e'], filiere:['Informatique','Mathématiques','Data / IA','Ingénierie','Physique / Sciences','Économie / Gestion','Santé','Droit','Lettres / Sciences humaines','Autre'], langues:['Français','Anglais','Allemand','Espagnol','Arabe'], interets:[['Bourse','Bourses / Masters'],['Stage','Stages'],['Hackathon','Hackathons'],["École d'été","Écoles d'été"],['Programme','Programmes']] };
function vSetup() {
  if (!setup) setup = S.profil ? JSON.parse(JSON.stringify(S.profil)) : { prenom:'', niveau:'', filiere:'', langues:['Français'], interets:[] };
  const grp = (k, label, multi) => '<fieldset class="field"><legend class="row between w100"><h3>' + label + '</h3><span class="xs mut">' + (multi ? 'Plusieurs choix' : 'Un choix') + '</span></legend><div class="opts">'
    + OPTS[k].map(v => { const val = Array.isArray(v) ? v[0] : v, lab = Array.isArray(v) ? v[1] : (k === 'niveau' ? NIV_L[v] : v); const on = multi ? setup[k].includes(val) : setup[k] === val; return '<button class="opt2' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-act="pick" data-k="' + k + '" data-v="' + esc(val) + '" data-m="' + (multi ? 1 : 0) + '">' + esc(lab) + '</button>'; }).join('') + '</div></fieldset>';
  const ok = setup.niveau && setup.filiere && setup.langues.length;
  return '<div class="view nonav fade-in"><div class="topbar"><button class="back" data-act="back-ob">' + ic('back',20) + 'Retour</button><span class="xs mut">Profil rapide</span></div>'
    + '<h1>Ton profil en 30 secondes</h1><p class="mut mt8">Il sert uniquement à calculer ton éligibilité. Il reste sur ton téléphone : aucun compte, aucun envoi.</p>'
    + '<div class="field"><label for="prenom"><h3>Ton prénom <span class="xs mut">(facultatif)</span></h3></label><input id="prenom" autocomplete="given-name" value="' + esc(setup.prenom) + '" placeholder="Ton prénom" class="input mt8"></div>'
    + grp('niveau','Niveau d\'études actuel') + grp('filiere','Filière') + grp('langues','Langues maîtrisées', true) + grp('interets','Ce qui t\'intéresse', true)
    + '<button class="btn mt24" data-act="setup-done"' + (ok ? '' : ' aria-disabled="true" style="opacity:.5"') + '>Voir mes opportunités' + ic('right',20) + '</button></div>';
}

/* ---------- accueil ---------- */
function oppCard(o) {
  const e = eligibilite(o), on = S.suivis.includes(o.id), closed = o.statut === 'cloture', T = TYPES[o.type] || TYPES.Bourse;
  return '<article class="card opp' + (closed ? ' closedcard' : '') + '"><a class="cover" href="#/opp/' + o.id + '" aria-label="' + esc(o.titre) + '"></a><div class="row1"><span class="tag ' + T.cls + '">' + ic(T.ic, 13, 2.4) + esc(T.label) + '</span>'
    + (o.statut === 'bientot' ? '<span class="xs st-soon">Ouvre le ' + fmt(parseD(o.ouverture)) + '</span>' : verifLine(o)) + '</div>'
    + '<h3>' + esc(o.titre) + '</h3><div class="org">' + esc(o.organisation) + ' · ' + esc(o.lieu) + '</div>'
    + '<div class="meta">' + dlPill(o) + (closed ? '' : eligPill(e)) + '</div>'
    + '<div class="foot"><a class="offlink" href="' + esc(o.url_officielle) + '" target="_blank" rel="noopener">' + ic('ext',15) + 'Site officiel</a>'
    + (closed ? '<span class="xs mut">Clôturée</span>' : '<button class="follow' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-act="follow" data-id="' + o.id + '">' + (on ? ic('check',15,2.6) + 'Suivie' : ic('plus',15,2.6) + 'Suivre') + '</button>') + '</div></article>';
}
function filtered() {
  const map = Object.fromEntries(CHIPS);
  const q = query.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let list = OPPS.filter(o => {
    if (S.filtre !== 'Tous' && o.type !== map[S.filtre]) return false;
    if (q) { const hay = (o.titre + ' ' + o.organisation + ' ' + o.lieu + ' ' + (o.themes || []).join(' ') + ' ' + o.type).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); if (!q.split(/\s+/).every(w => hay.includes(w))) return false; }
    if (S.fenetre !== 'tout') { const j = daysLeft(o.date_limite); if (o.statut === 'cloture') return false; if (S.fenetre === 'tbc') return !o.date_limite; if (j === null) return false; if (j > +S.fenetre) return false; }
    if (S.eligibleSeul && S.profil && eligibilite(o).etat !== 'ok') return false;
    if (S.niveauF && !(o.niveaux || []).includes(S.niveauF)) return false;
    return true;
  });
  const closedLast = (a, b) => (a.statut === 'cloture') - (b.statut === 'cloture');
  if (S.tri === 'deadline') list.sort((a, b) => closedLast(a, b) || (!a.date_limite) - (!b.date_limite) || (a.date_limite || '').localeCompare(b.date_limite || ''));
  else if (S.tri === 'elig') list.sort((a, b) => closedLast(a, b) || eligibilite(b).score - eligibilite(a).score || (a.date_limite || '9').localeCompare(b.date_limite || '9'));
  else list.sort((a, b) => closedLast(a, b) || a.titre.localeCompare(b.titre, 'fr'));
  return list;
}
function vAccueil() {
  const list = filtered();
  const ouverts = OPPS.filter(o => o.statut === 'ouvert' || o.statut === 'bientot').length;
  const urg = OPPS.filter(o => S.suivis.includes(o.id) && o.date_limite && o.statut !== 'cloture' && daysLeft(o.date_limite) <= 14).length;
  const p = S.profil;
  const nbFiltres = (S.fenetre !== 'tout') + !!S.eligibleSeul + !!S.niveauF + (S.tri !== 'deadline');
  return '<div class="view fade-in"><div class="topbar"><a href="../" aria-label="Site Pasvers"><img class="logo" src="../img/pasvers-horizontal-color.svg" alt="Pasvers"></a><button class="iconbtn" data-act="go" data-v="#/candidatures?vue=cal" aria-label="Mes dates limites">' + ic('bell',20) + (urg ? '<span class="dot"></span>' : '') + '</button></div>'
    + '<div class="hello"><p class="mut">' + (p && p.prenom ? 'Salut ' + esc(p.prenom) + ',' : 'Salut,') + '</p><h1>Ton prochain pas <span>commence ici.</span></h1></div>'
    + '<div class="row" style="gap:8px"><label class="search" style="flex:1">' + ic('search',18) + '<span class="sr">Rechercher</span><input id="q" type="search" placeholder="Rechercher : IA, Erasmus, Zindi…" value="' + esc(query) + '" autocomplete="off"></label><button class="iconbtn" data-act="filtres" aria-label="Filtres et tri">' + ic('filter',20) + (nbFiltres ? '<span class="dot"></span>' : '') + '</button></div>'
    + '<div class="chips" role="tablist" aria-label="Type d\'opportunité">' + CHIPS.map(([f]) => '<button role="tab" aria-selected="' + (S.filtre === f) + '" class="chip' + (S.filtre === f ? ' on' : '') + '" data-act="filtre" data-v="' + esc(f) + '">' + esc(f) + '</button>').join('') + '</div>'
    + (!p ? '<div class="card row mt12 hint"><span>' + ic('sparkle',22) + '</span><div style="flex:1"><b class="small">Calcule ton éligibilité</b><div class="xs mut">Renseigne ton niveau, ta filière et tes langues.</div></div><a class="small strong em" href="#/profil-setup">Créer</a></div>' : '')
    + (urg ? '<div class="card row mt12 alert"><span>' + ic('clock',22) + '</span><div style="flex:1"><b class="small">' + urg + ' date' + (urg > 1 ? 's' : '') + ' limite' + (urg > 1 ? 's' : '') + ' dans les 14 jours</b><div class="xs">Parmi les opportunités que tu suis</div></div><a href="#/candidatures?vue=cal" class="small strong">Voir</a></div>' : '')
    + '<div class="sec-h"><h2>' + (query || S.filtre !== 'Tous' || nbFiltres ? 'Résultats' : 'À ne pas rater') + '</h2><span class="xs mut">' + list.length + ' sur ' + OPPS.length + ' · ' + ouverts + ' ouvertes</span></div>'
    + (list.length ? list.map(oppCard).join('') : '<div class="empty"><span>' + ic('search',30) + '</span><h3>Aucun résultat</h3><p class="small mut">Essaie un autre mot-clé ou réinitialise les filtres.</p><button class="btn light small mt12" data-act="reset-filtres">Réinitialiser</button></div>')
    + '<p class="xs mut center mt12">Sources : sites officiels, vérifiés le ' + fmtS(DATA.meta.verifie_le) + '. Vérifie toujours avant de candidater.</p></div>';
}
function filtresSheet() {
  const opt = (k, v, l) => '<button class="opt2' + (String(S[k]) === String(v) ? ' on' : '') + '" data-act="setf" data-k="' + k + '" data-v="' + esc(v) + '">' + l + '</button>';
  return sheet('<h2>Filtrer et trier</h2>'
    + '<h3 class="mt16">Date limite</h3><div class="opts">' + opt('fenetre','tout','Toutes') + opt('fenetre','7','≤ 7 jours') + opt('fenetre','30','≤ 30 jours') + opt('fenetre','90','≤ 3 mois') + opt('fenetre','tbc','Date à confirmer') + '</div>'
    + '<h3 class="mt16">Niveau</h3><div class="opts">' + opt('niveauF','','Tous') + OPTS.niveau.map(n => opt('niveauF', n, NIV_L[n])).join('') + '</div>'
    + '<h3 class="mt16">Trier par</h3><div class="opts">' + opt('tri','deadline','Date limite') + opt('tri','elig','Éligibilité') + opt('tri','az','A → Z') + '</div>'
    + (S.profil ? '<div class="set mt12"><div class="tx"><b class="small">Seulement si je suis éligible</b><div class="xs mut">Selon ton profil</div></div><button class="sw' + (S.eligibleSeul ? ' on' : '') + '" role="switch" aria-checked="' + !!S.eligibleSeul + '" data-act="setf" data-k="eligibleSeul" data-v="' + (!S.eligibleSeul) + '" aria-label="Seulement éligibles"></button></div>' : '')
    + '<button class="btn mt16" data-close>Voir les résultats</button><button class="btn light mt8" data-act="reset-filtres" data-close>Réinitialiser</button>', 'Filtres');
}

/* ---------- fiche ---------- */
function ringSvg(score, etat) {
  const C = 2 * Math.PI * 22, col = etat === 'ok' ? '#0B6E4F' : etat === 'presque' ? '#F5B700' : '#B9B3A6';
  return '<svg class="ring" viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="22" fill="none" stroke="#EFEBE1" stroke-width="7"/><circle cx="27" cy="27" r="22" fill="none" stroke="' + col + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + (C * score).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 27 27)"/><text x="27" y="31.5" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="13" fill="#1C1C1E">' + Math.round(score * 100) + '%</text></svg>';
}
function vOpp(id) {
  const o = byId(id); if (!o) return '<div class="view"><div class="empty mt24"><h3>Fiche introuvable</h3><a class="btn mt12" href="#/accueil">Retour à l\'accueil</a></div></div>';
  const e = eligibilite(o), on = S.suivis.includes(o.id), done = S.checks[o.id] || [], closed = o.statut === 'cloture', T = TYPES[o.type] || TYPES.Bourse;
  const docs = o.documents || [];
  const dlText = closed ? 'Clôturée (' + fmtS(o.date_limite) + ')' : o.date_limite ? 'J-' + daysLeft(o.date_limite) + ' · ' + fmtS(o.date_limite) : 'Date à confirmer';
  return '<div class="view fade-in"><div class="dhero">' + motif(130) + '<div class="topbar"><button class="iconbtn" data-act="back" aria-label="Retour">' + ic('back',20) + '</button><div class="row"><button class="iconbtn" data-act="share" data-id="' + o.id + '" aria-label="Partager">' + ic('share',19) + '</button><button class="iconbtn' + (on ? ' onw' : '') + '" data-act="follow" data-id="' + o.id + '" aria-pressed="' + on + '" aria-label="Suivre">' + ic('follow',19) + '</button></div></div>'
    + '<div class="row" style="gap:8px;flex-wrap:wrap"><span class="tag">' + ic(T.ic,13,2.4) + esc(T.label) + '</span><span class="verif xs">' + ic('verif',14,2.2) + 'Vérifié le ' + fmtS(o.verifie_le) + '</span></div>'
    + '<h1>' + esc(o.titre) + '</h1><div class="org">' + esc(o.organisation) + '</div></div>'
    + '<div class="kpis"><div class="kpi dl"><div class="k">Date limite</div><div class="v">' + esc(dlText) + '</div>' + (o.heure_limite && !closed ? '<div class="xs" style="opacity:.8">' + esc(o.heure_limite) + '</div>' : '') + (o.statut === 'bientot' ? '<div class="xs">Ouverture : ' + fmtS(o.ouverture) + '</div>' : '') + '</div>'
    + '<div class="kpi"><div class="k">Lieu</div><div class="v">' + esc(o.lieu) + '</div></div>'
    + '<div class="kpi"><div class="k">Format</div><div class="v">' + esc(o.format) + '</div></div>'
    + '<div class="kpi"><div class="k">Niveau</div><div class="v">' + esc((o.niveaux || []).map(n => NIV_L[n] || n).join(', ')) + '</div></div></div>'
    + '<div class="card mt12"><div class="lab">Financement</div><p class="small mt8">' + (o.financement ? esc(o.financement) : '<span class="mut">Non précisé sur la page officielle consultée.</span>') + '</p></div>'
    + '<div class="row mt12" style="gap:8px"><a class="btn" href="' + esc(o.url_candidature || o.url_officielle) + '" target="_blank" rel="noopener">' + ic('ext',18) + 'Site officiel</a>'
    + (o.date_limite && !closed ? '<button class="btn light" data-act="ics" data-id="' + o.id + '">' + ic('calplus',18) + 'Calendrier</button>' : '') + '</div>'
    + (closed ? '' : '<div class="card eligbox mt16"><div class="head">' + (S.profil ? ringSvg(e.score, e.etat) : '<span class="ringph">' + ic('user',24) + '</span>') + '<div><div class="lab">Ton éligibilité</div><div class="pop" style="font-size:16px;margin-top:2px">' + (S.profil ? esc(e.texte) : 'Crée ton profil pour la calculer') + '</div></div></div><div class="mt12">'
    + e.res.map(r => '<div class="crit"><span class="s ' + (r.neutre ? 'nt' : r.ok ? 'ok' : 'ko') + '">' + (r.neutre ? 'i' : r.ok ? ic('check',13,3) : '!') + '</span><div>' + esc(r.lib) + '</div></div>').join('')
    + '</div><p class="xs mut mt8">Estimation à partir de ton profil. Les conditions officielles font foi.' + (S.profil ? '' : ' <a class="em strong" href="#/profil-setup">Créer mon profil</a>') + '</p></div>')
    + '<div class="sec-h"><h2>Conditions officielles (résumé)</h2></div><div class="card"><ul class="bul">' + (o.eligibilite || []).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>'
    + '<div class="sec-h"><h2>Documents à préparer</h2><span class="xs mut">' + (docs.length ? done.length + '/' + docs.length : '') + '</span></div>'
    + (docs.length ? '<div class="card"><div class="progress" role="progressbar" aria-valuenow="' + done.length + '" aria-valuemin="0" aria-valuemax="' + docs.length + '"><b style="width:' + Math.round(done.length / docs.length * 100) + '%"></b></div><div class="mt8">'
      + docs.map((d, i) => '<button class="check' + (done.includes(i) ? ' on' : '') + '" role="checkbox" aria-checked="' + done.includes(i) + '" data-act="check" data-id="' + o.id + '" data-i="' + i + '"><span class="box">' + ic('check',14,3) + '</span><span class="t">' + esc(d) + '</span></button>').join('') + '</div></div>'
      : '<div class="card small mut">La liste des pièces n\'est pas reprise ici : consulte-la sur le site officiel.</div>')
    + ((o.a_verifier || []).length ? '<details class="card mt16"><summary class="strong small">' + ic('info',16) + ' Points à vérifier sur le site officiel (' + o.a_verifier.length + ')</summary><ul class="bul mt8">' + o.a_verifier.map(x => '<li class="small">' + esc(x) + '</li>').join('') + '</ul></details>' : '')
    + '<div class="sec-h"><h2>Expériences</h2></div><div class="empty card"><span>' + ic('chat',26) + '</span><h3>Sois le premier à partager ton expérience</h3><p class="small mut">Tu as déjà candidaté à ce programme ? Tes conseils aideront les prochains.</p><button class="btn light small mt12" data-act="soon" data-v="Le partage d\'expérience arrive bientôt">Partager mon expérience</button></div>'
    + '<div class="card mt12 row groupcta"><span>' + ic('users',24) + '</span><div style="flex:1"><h3>Postuler en groupe</h3><div class="small mut">Prépare ce dossier avec d\'autres étudiants.</div></div><button class="btn small" data-act="soon" data-v="Les groupes arrivent bientôt. On te prévient !">Bientôt</button></div>'
    + '<div class="row mt16" style="gap:8px"><button class="btn light" data-act="share" data-id="' + o.id + '">' + ic('share',18) + 'Partager</button><button class="btn light" data-act="signaler" data-id="' + o.id + '">' + ic('flag',18) + 'Signaler une erreur</button></div>'
    + (closed ? '' : '<div class="stickycta"><button class="btn ' + (on ? 'ghost' : 'sun') + '" data-act="follow" data-id="' + o.id + '" aria-pressed="' + on + '">' + (on ? ic('check',18,2.6) + 'Suivie' : ic('plus',18,2.6) + 'Suivre') + '</button><button class="btn" data-act="addcand" data-id="' + o.id + '">' + (S.cands[o.id] ? 'Voir mon suivi' : 'Je postule') + '</button></div>')
    + '<p class="xs mut center mt16">Source : <a class="ul" href="' + esc(o.url_officielle) + '" target="_blank" rel="noopener">' + esc(o.url_officielle.replace(/^https?:\/\//, '').slice(0, 60)) + '</a></p></div>';
}

/* ---------- candidatures ---------- */
const COLS = [ ['preparer','À préparer'], ['encours','En cours'], ['envoyee','Envoyée'], ['resultat','Résultat'] ];
function vCandidatures(q) {
  const vue = q.get('vue') || 'kanban';
  const items = Object.entries(S.cands).map(([id, st]) => ({ o: byId(id), st })).filter(x => x.o);
  let body = '';
  if (!items.length) body = '<div class="empty card mt8"><span>' + ic('board',30) + '</span><h3>Aucun dossier pour l\'instant</h3><p class="small mut">Appuie sur « Suivre » ou « Je postule » sur une fiche pour la retrouver ici, avec ses dates limites.</p><a class="btn small mt12" href="#/accueil">Explorer les opportunités</a></div>';
  else if (vue === 'kanban') {
    body = '<div class="kanban">' + COLS.map(([k, l], ci) => { const its = items.filter(x => x.st === k).sort((a, b) => (a.o.date_limite || '9').localeCompare(b.o.date_limite || '9'));
      return '<section class="col" aria-label="' + l + '"><div class="ch"><span>' + l + '</span><span class="cnt">' + its.length + '</span></div>'
        + (its.length ? its.map(({ o }) => { const docs = o.documents || [], d = (S.checks[o.id] || []).length, p = docs.length ? Math.round(d / docs.length * 100) : 0;
          return '<div class="kcard"><div class="row between"><span class="tag ' + (TYPES[o.type] || {}).cls + ' tiny">' + esc((TYPES[o.type] || {}).label || o.type) + '</span>' + dlPill(o) + '</div><a href="#/opp/' + o.id + '" class="t">' + esc(o.titre) + '</a>'
            + (docs.length ? '<div class="bar progress"><b style="width:' + p + '%"></b></div>' : '<div class="mt8"></div>') + '<div class="r"><span class="xs mut">' + (docs.length ? d + '/' + docs.length + ' documents' : 'Pièces : site officiel') + '</span>' + (ci < 3 ? '<button class="next" data-act="move" data-id="' + o.id + '" data-to="' + COLS[ci + 1][0] + '">' + COLS[ci + 1][1] + ' →</button>' : '<button class="next" data-act="move" data-id="' + o.id + '" data-to="preparer">↺</button>') + '</div></div>'; }).join('')
          : '<div class="xs mut colempty">Rien ici pour l\'instant</div>') + '</section>'; }).join('') + '</div>'
      + '<p class="xs mut mt8">Fais défiler horizontalement · « → » fait avancer un dossier.</p>';
  } else {
    const m = +(q.get('m') || 0), base = new Date(TODAY.getFullYear(), TODAY.getMonth() + m, 1);
    const off = (base.getDay() + 6) % 7, nb = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
    const dls = items.filter(x => x.o.date_limite && x.o.statut !== 'cloture').map(x => ({ ...x, d: parseD(x.o.date_limite) }));
    let cells = JOURS.map(j => '<div class="wd" aria-hidden="true">' + j + '</div>').join('');
    for (let i = 0; i < off; i++) cells += '<div class="d muted"></div>';
    for (let day = 1; day <= nb; day++) {
      const hits = dls.filter(x => x.d.getMonth() === base.getMonth() && x.d.getFullYear() === base.getFullYear() && x.d.getDate() === day);
      const isT = m === 0 && day === TODAY.getDate();
      cells += '<div class="d' + (isT ? ' today' : '') + (hits.length ? ' has' : '') + '"' + (hits.length ? ' title="' + esc(hits.map(h => h.o.titre).join(' · ')) + '"' : '') + '>' + day + (hits.length ? '<span class="pip" style="background:' + (daysLeft(hits[0].o.date_limite) <= 7 ? '#C8402F' : '#F5B700') + '"></span>' : '') + '</div>';
    }
    const up = dls.sort((a, b) => a.d - b.d);
    body = '<div class="cal"><div class="mh"><button class="iconbtn sm" data-act="go" data-v="#/candidatures?vue=cal&m=' + (m - 1) + '" aria-label="Mois précédent">' + ic('back',16) + '</button><h3>' + MOIS_L[base.getMonth()] + ' ' + base.getFullYear() + '</h3><button class="iconbtn sm" data-act="go" data-v="#/candidatures?vue=cal&m=' + (m + 1) + '" aria-label="Mois suivant"><span style="display:inline-block;transform:rotate(180deg)">' + ic('back',16) + '</span></button></div><div class="g">' + cells + '</div></div>'
      + '<div class="sec-h"><h2>Prochaines dates limites</h2></div>' + (up.length ? '<div class="card" style="padding:4px 16px">'
      + up.map(({ o, d }) => '<div class="dl-item"><div class="date"><b>' + d.getDate() + '</b><span>' + MOIS[d.getMonth()] + '</span></div><a href="#/opp/' + o.id + '" style="flex:1;min-width:0"><b class="small clamp2">' + esc(o.titre) + '</b><div class="xs mut">' + (o.heure_limite ? esc(o.heure_limite.split(';')[0].slice(0, 40)) : 'Heure : voir site officiel') + '</div></a><button class="iconbtn sm" data-act="ics" data-id="' + o.id + '" aria-label="Ajouter au calendrier">' + ic('calplus',17) + '</button></div>').join('') + '</div>'
      : '<p class="small mut">Aucune date limite connue parmi tes dossiers suivis.</p>');
  }
  const actifs = items.filter(x => x.st !== 'resultat' && x.o.statut !== 'cloture').length;
  const sem = items.filter(x => x.o.date_limite && x.o.statut !== 'cloture' && daysLeft(x.o.date_limite) <= 7).length;
  return '<div class="view fade-in"><div class="topbar"><h1 class="h1s">Mes candidatures</h1></div>'
    + '<div class="grid2 mt8"><div class="stat"><b>' + actifs + '</b><span class="xs mut">dossiers actifs</span></div><div class="stat sunstat"><b>' + sem + '</b><span class="xs">à rendre sous 7 jours</span></div></div>'
    + '<div class="seg" role="tablist"><button role="tab" aria-selected="' + (vue === 'kanban') + '" class="' + (vue === 'kanban' ? 'on' : '') + '" data-act="go" data-v="#/candidatures">Tableau</button><button role="tab" aria-selected="' + (vue === 'cal') + '" class="' + (vue === 'cal' ? 'on' : '') + '" data-act="go" data-v="#/candidatures?vue=cal">Calendrier</button></div>' + body + '</div>';
}

/* ---------- apprendre (conseils généraux, sans statistiques inventées) ---------- */
const PARCOURS = [
  { id:'lettre', titre:'Réussir sa lettre de motivation', ic:'edit', col:['#E1EFE9','#0B6E4F'],
    lecon:{ titre:'Une lettre claire et ciblée', contenu:[
      'Une lettre de motivation répond à une question : pourquoi toi, pour ce programme précis ?',
      'Respecte d\'abord la consigne officielle (longueur, format, questions posées). Beaucoup de programmes demandent un nombre de mots ou de pages précis.',
      'Une structure simple marche bien : ton parcours et ce qui te motive ; pourquoi ce programme (cours, laboratoire, projet précis) ; ce que tu apporteras et ton projet après.',
      'Remplace les adjectifs (« motivé », « passionné ») par des faits : un projet réalisé, un résultat, ce que tu as appris.',
      'Écris une lettre par programme, fais-la relire, puis vérifie l\'orthographe et le nom exact du programme.'],
      quiz:[ {q:'Que faut-il vérifier en premier ?',options:['La consigne officielle (longueur, questions)','La police la plus originale','Le nombre de pages d\'un ami'],bonne:0},
             {q:'Comment rendre ta motivation crédible ?',options:['Répéter « je suis très motivé »','Donner des faits : projets, résultats, apprentissages','Écrire le plus long possible'],bonne:1},
             {q:'Peut-on envoyer la même lettre partout ?',options:['Oui, c\'est plus rapide','Non : adapte-la à chaque programme'],bonne:1} ] } },
  { id:'cv', titre:'Un CV clair et lisible par les logiciels de tri', ic:'doc', col:['#FFF1CC','#7A5A00'],
    lecon:{ titre:'Les bases d\'un CV académique', contenu:[
      'Garde une mise en page simple : titres standards (Formation, Projets, Expérience, Compétences), une seule colonne, sans tableau complexe ni texte dans les images.',
      'Mets en avant ce qui correspond à l\'appel : cours, projets et compétences cités dans les critères.',
      'Pour chaque projet : ce que tu as fait, avec quels outils, et le résultat (lien GitHub ou démo si possible).',
      'Une à deux pages suffisent en général. Respecte le format demandé (par exemple Europass si exigé).',
      'Exporte en PDF et nomme le fichier clairement : Nom_Prenom_CV.pdf.'],
      quiz:[ {q:'Quelle mise en page est la plus sûre ?',options:['Une colonne, titres standards','Trois colonnes avec icônes','Tout dans une image'],bonne:0},
             {q:'Que montrer pour un projet ?',options:['Seulement son nom','Ce que tu as fait, les outils et le résultat'],bonne:1} ] } },
  { id:'entretien', titre:'Préparer un entretien de sélection', ic:'chat', col:['#1C1C1E','#F5B700'],
    lecon:{ titre:'Se préparer sans réciter', contenu:[
      'Relis ton dossier : le jury pose souvent des questions sur ta lettre et tes projets.',
      'Prépare des réponses courtes pour les questions classiques : te présenter, pourquoi ce programme, un projet dont tu es fier, une difficulté surmontée, tes projets après.',
      'Entraîne-toi à voix haute, idéalement avec quelqu\'un, et chronomètre-toi.',
      'Pour un entretien en ligne : teste ta connexion, ton micro et ta caméra, et choisis un endroit calme et éclairé.',
      'Prépare une ou deux questions sincères à poser au jury.'],
      quiz:[ {q:'Sur quoi le jury interroge-t-il souvent ?',options:['Ton dossier : lettre et projets','La météo','Des sujets sans lien'],bonne:0},
             {q:'Avant un entretien en ligne, il faut :',options:['Tester connexion, micro et caméra','Improviser'],bonne:0} ] } },
  { id:'appel', titre:'Lire un appel à candidatures', ic:'search', col:['#E1EFE9','#0B6E4F'],
    lecon:{ titre:'Repérer l\'essentiel en 5 minutes', contenu:[
      'Cherche d\'abord la date limite, avec l\'heure et le fuseau horaire : convertis-la en heure du Bénin.',
      'Lis ensuite les critères d\'éligibilité : nationalité, niveau, diplôme (obtenu ou en cours), langue, âge éventuel.',
      'Note ce qui est financé et ce qui ne l\'est pas : scolarité, allocation, voyage, assurance, frais de visa.',
      'Fais la liste des pièces demandées et repère celles qui prennent du temps : lettres de recommandation, tests de langue, traductions.',
      'Utilise toujours le site officiel. Méfie-toi des pages qui demandent de l\'argent pour « garantir » une bourse.'],
      quiz:[ {q:'Que faut-il convertir pour la date limite ?',options:['Le fuseau horaire','La couleur du site'],bonne:0},
             {q:'Quelles pièces anticiper en priorité ?',options:['Recommandations et tests de langue','La photo de profil'],bonne:0},
             {q:'Une page demande des frais pour « garantir » une bourse :',options:['Je paie vite','Je me méfie et vérifie sur le site officiel'],bonne:1} ] } }
];
const niveauXP = () => ({ lv: Math.floor(S.xp / 100) + 1, cur: S.xp % 100, max: 100 });
function vApprendre() {
  const n = niveauXP();
  return '<div class="view fade-in"><div class="topbar"><h1 class="h1s">Apprendre</h1></div>'
    + '<div class="streak">' + motif(110) + '<div class="bigav sm">' + ic('trophy',24,2.2) + '</div><div style="flex:1;position:relative"><div class="xs" style="opacity:.75">Niveau ' + n.lv + ' · ' + S.xp + ' XP</div><div class="pop" style="font-size:17px">Tes progrès sur cet appareil</div><div class="progress mt8 dark"><b style="width:' + (n.cur / n.max * 100) + '%"></b></div></div></div>'
    + '<div class="sec-h"><h2>Parcours guidés</h2><span class="xs mut">conseils pratiques</span></div>'
    + PARCOURS.map(p => { const qd = S.quiz[p.id]; const pct = qd ? 100 : 0;
      return '<a class="card path" href="#/lecon/' + p.id + '"><div class="pic" style="background:' + p.col[0] + ';color:' + p.col[1] + '">' + ic(p.ic, 26) + '</div><div style="flex:1;min-width:0"><h3>' + esc(p.titre) + '</h3><div class="xs mut">1 leçon · ' + p.lecon.quiz.length + ' questions' + (qd ? ' · ' + qd.score + '/' + p.lecon.quiz.length : '') + '</div><div class="row mt8"><div class="progress" style="flex:1"><b style="width:' + pct + '%"></b></div><span class="xs strong">' + pct + '%</span></div></div></a>'; }).join('')
    + '<p class="xs mut center mt12">D\'autres parcours arrivent : tests de langue, recommandations, budget et visa.</p></div>';
}
function vLecon(id) {
  const p = PARCOURS.find(x => x.id === id) || PARCOURS[0], L = p.lecon, Q = L.quiz, st = quizState;
  const fin = st.i >= Q.length, q = Q[Math.min(st.i, Q.length - 1)];
  const head = '<div class="topbar"><button class="back" data-act="go" data-v="#/apprendre" aria-label="Fermer la leçon">' + ic('x',20) + '</button><span class="small mut strong">' + esc(p.titre) + '</span><span class="xs strong em">+' + (Q.length * 10 + 20) + ' XP</span></div>'
    + '<div class="steps" aria-hidden="true">' + Q.map((_, i) => '<i class="' + (i < st.i || fin ? 'on' : '') + '"></i>').join('') + '</div>';
  if (fin) return '<div class="view nonav fade-in">' + head + '<div class="center" style="padding:30px 0"><div class="bigav" style="margin:0 auto;width:92px;height:92px;border-radius:28px">' + ic('trophy',44,2) + '</div><h1 class="mt20">Leçon terminée</h1><p class="mut mt8">' + st.score + ' bonne' + (st.score > 1 ? 's' : '') + ' réponse' + (st.score > 1 ? 's' : '') + ' sur ' + Q.length + '.</p></div><button class="btn" data-act="lecon-fin" data-id="' + p.id + '">Continuer</button></div>';
  return '<div class="view nonav fade-in">' + head
    + '<div class="lab">Leçon · ' + esc(L.titre) + '</div>'
    + '<div class="card mt12">' + L.contenu.map((c, i) => '<p class="small' + (i ? ' mt8' : '') + '"' + (i === 0 ? ' style="font-weight:600;font-size:15px"' : '') + '>' + esc(c) + '</p>').join('') + '</div>'
    + '<div class="quiz mt20"><span class="lab">Quiz · question ' + (st.i + 1) + '/' + Q.length + '</span><h2 class="mt8">' + esc(q.q) + '</h2>'
    + q.options.map((o, i) => { let c = ''; if (st.pick !== null) { if (i === q.bonne) c = ' good'; else if (i === st.pick) c = ' bad'; }
      return '<button class="opt' + c + '" data-act="quiz" data-i="' + i + '"' + (st.pick !== null ? ' aria-disabled="true"' : '') + '><span class="l">' + 'ABC'[i] + '</span>' + esc(o) + '</button>'; }).join('')
    + (st.pick !== null ? '<div class="card mt12 small" role="status" style="background:' + (st.pick === q.bonne ? 'var(--em-l)' : 'var(--sun-l)') + ';border:0"><b>' + (st.pick === q.bonne ? 'Bien vu !' : 'Pas tout à fait.') + '</b> ' + (st.pick === q.bonne ? '+10 XP' : 'La bonne réponse est en vert.') + '</div><button class="btn mt12" data-act="quiz-next">' + (st.i + 1 < Q.length ? 'Question suivante' : 'Terminer') + '</button>' : '') + '</div></div>';
}

/* ---------- communauté : états vides honnêtes ---------- */
function vCommunaute() {
  return '<div class="view fade-in"><div class="topbar"><h1 class="h1s">Communauté</h1></div>'
    + '<p class="mut small">L\'entraide entre étudiants est au cœur de Pasvers. Cet espace s\'ouvre avec les premiers membres.</p>'
    + '<div class="sec-h"><h2>Groupes de candidature</h2></div><div class="empty card"><span>' + ic('users',28) + '</span><h3>Aucun groupe pour l\'instant</h3><p class="small mut">Bientôt : rejoindre ou créer un groupe pour préparer le même dossier (checklist partagée, relectures, rappels).</p><button class="btn small mt12" data-act="soon" data-v="Noté ! Tu seras prévenu·e à l\'ouverture des groupes.">Me prévenir</button></div>'
    + '<div class="sec-h"><h2>Mentors</h2></div><div class="card mentorcta"><div class="row"><div class="bigav sm">' + ic('star',24) + '</div><div style="flex:1"><h3>Devenir mentor</h3><p class="small mut">Tu as obtenu une bourse, un stage ou gagné un hackathon ? Donne quelques conseils aux suivants.</p></div></div><button class="btn mt12" data-act="mentor">Je veux devenir mentor</button></div>'
    + '<div class="sec-h"><h2>Questions et réponses</h2></div><div class="empty card"><span>' + ic('chat',28) + '</span><h3>Sois le premier à poser une question</h3><p class="small mut">Le forum s\'ouvrira avec la communauté. En attendant, partage les fiches utiles à tes camarades.</p></div></div>';
}

/* ---------- profil ---------- */
const BADGES = () => [
  ['Premier pas','flag', !!S.profil], ['Curieux·se','search', S.suivis.length >= 1], ['Organisé·e','board', Object.keys(S.cands).length >= 3],
  ['Plume','edit', !!S.quiz.lettre], ['Prêt·e','doc', Object.values(S.checks).some(a => a.length >= 3)], ['Studieux·se','book', Object.keys(S.quiz).length >= 4],
  ['Candidat·e','right', Object.values(S.cands).includes('envoyee')], ['Vigilant·e','shield', (S.signalements || []).length >= 1] ];
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; });
function vProfil() {
  const p = S.profil || {}, n = niveauXP(), N = S.notifs, B = BADGES();
  const sw = (k, t, d, icn) => '<div class="set">' + icn + '<div class="tx"><b class="small">' + t + '</b><div class="xs mut">' + d + '</div></div><button class="sw' + (N[k] ? ' on' : '') + '" role="switch" aria-checked="' + !!N[k] + '" data-act="sw" data-k="' + k + '" aria-label="' + esc(t) + '"></button></div>';
  return '<div class="view fade-in"><div class="phead">' + motif(150) + '<div class="topbar"><span class="pop" style="font-size:18px">Profil</span><button class="iconbtn" data-act="edit-profil" aria-label="Modifier mon profil">' + ic('edit',18) + '</button></div>'
    + (S.profil ? '<div class="row rel" style="gap:14px"><div class="bigav">' + esc((p.prenom || 'P').trim()[0].toUpperCase()) + '</div><div><h2 style="color:#fff">' + esc(p.prenom || 'Mon profil') + '</h2><div class="small" style="opacity:.9">' + esc([NIV_L[p.niveau], p.filiere].filter(Boolean).join(' · ')) + '</div><div class="xs" style="opacity:.8">' + esc((p.langues || []).join(', ')) + '</div></div></div>'
      : '<div class="rel"><h2 style="color:#fff">Pas encore de profil</h2><p class="small" style="opacity:.9">Crée-le pour calculer ton éligibilité.</p><a class="btn sun mt12" href="#/profil-setup">Créer mon profil</a></div>')
    + '<div class="xp"><div class="row between small"><b>Niveau ' + n.lv + '</b><span>' + n.cur + ' / ' + n.max + ' XP</span></div><div class="progress mt8"><b style="width:' + (n.cur / n.max * 100) + '%"></b></div><div class="xs mt8" style="opacity:.85">Gagne de l\'XP en suivant des opportunités, en préparant tes documents et en terminant les leçons.</div></div></div>'
    + '<div class="sec-h"><h2>Badges</h2><span class="xs mut">' + B.filter(b => b[2]).length + '/' + B.length + '</span></div><div class="card"><div class="badges">'
    + B.map(([l, i, on]) => '<div class="badge' + (on ? '' : ' locked') + '"><div class="b">' + ic(i,24) + '</div>' + l + '</div>').join('') + '</div></div>'
    + '<div class="sec-h"><h2>Alertes</h2></div><div class="card" style="padding:4px 16px">'
    + sw('push','Notifications','Rappels sur cet appareil (autorisation du navigateur)', '<span class="wa em-bg">' + ic('bell',18) + '</span>')
    + sw('rappels','Rappels de date limite','J-7, J-3 et J-1 pour tes opportunités suivies', '<span class="wa sun-bg">' + ic('clock',18) + '</span>')
    + sw('wa','Rappels WhatsApp (bientôt)','Opt-in : numéro confirmé par code, « STOP » pour arrêter', '<span class="wa" style="color:#1E8E4E">' + ic('wa',19) + '</span>') + '</div>'
    + '<p class="xs mut mt8">Astuce : le bouton « Calendrier » d\'une fiche ajoute la date limite à ton agenda, avec des rappels.</p>'
    + '<div class="card mt16" style="padding:4px 16px">'
    + '<button class="set w100" data-act="install"><span class="wa em-bg">' + ic('dl',18) + '</span><div class="tx"><b class="small">Installer l\'application</b><div class="xs mut">Accès depuis l\'écran d\'accueil, même hors ligne</div></div>' + ic('right',18) + '</button>'
    + '<a class="set" href="#/admin"><span class="wa" style="background:#1C1C1E;color:#F5B700">' + ic('shield',18) + '</span><div class="tx"><b class="small">Espace équipe · File à valider</b><div class="xs mut">Fiches à revérifier (données réelles)</div></div>' + ic('right',18) + '</a>'
    + '<a class="set" href="../"><span class="wa" style="background:#F2EEE5">' + ic('info',18) + '</span><div class="tx"><b class="small">À propos de Pasvers</b><div class="xs mut">Le projet, la FAQ et la confidentialité</div></div>' + ic('right',18) + '</a>'
    + '<button class="set w100" data-act="reset"><span class="wa" style="background:var(--red-l);color:var(--red)">' + ic('x',18) + '</span><div class="tx"><b class="small">Effacer mes données locales</b><div class="xs mut">Profil, suivis et progrès sur cet appareil</div></div></button></div>'
    + '<p class="xs mut center mt16">Pasvers · données vérifiées le ' + fmtS(DATA.meta.verifie_le) + '</p></div>';
}

/* ---------- admin : file à valider (à partir des vraies fiches) ---------- */
function adminQueue() {
  const q = [];
  OPPS.forEach(o => {
    if (o.statut === 'cloture') q.push({ o, raison:'Date limite passée', detail:'Clôture auto. Archiver ou mettre à jour pour la prochaine édition.' });
    else if (!o.date_limite) q.push({ o, raison:'Date à confirmer', detail:(o.a_verifier || [])[0] || 'Date 2027 non publiée sur la page officielle.' });
    else if ((o.controle_liens || {}).officiel >= 400 || (o.controle_liens || {}).officiel === null) q.push({ o, raison:'Lien officiel en erreur', detail:'Le contrôle automatique n\'a pas pu ouvrir la page officielle.' });
    else if ((o.a_verifier || []).length >= 3) q.push({ o, raison:'Points à vérifier', detail:o.a_verifier[0] });
  });
  return q.filter(x => !S.adminDone[x.o.id]);
}
function vAdmin() {
  const items = adminQueue();
  const pub = OPPS.filter(o => o.statut === 'ouvert' || o.statut === 'bientot').length;
  return '<div class="view fade-in"><div class="topbar"><button class="back" data-act="back">' + ic('back',20) + 'Retour</button></div>'
    + '<div class="lab">Espace équipe</div><h1 class="h1s">File à valider</h1>'
    + '<div class="pipeline mt12" aria-label="Pipeline de publication"><span>Veille</span>→<span>Filtre</span>→<span class="on">À valider</span>→<span>Publiée</span>→<span>Fermée</span></div>'
    + '<div class="grid3 mt16"><div class="stat"><b>' + items.length + '</b><span class="xs mut">à valider</span></div><div class="stat"><b>' + pub + '</b><span class="xs mut">publiées</span></div><div class="stat"><b>' + (S.signalements || []).length + '</b><span class="xs mut">signalements (local)</span></div></div>'
    + '<p class="xs mut mt12">File calculée à partir des vraies fiches : dates non publiées, liens en erreur, fiches avec plusieurs points à vérifier. Les décisions restent sur cet appareil (prototype sans serveur).</p>'
    + '<div class="mt12">' + (items.length ? items.map(({ o, raison, detail }) => '<div class="card adm"><div class="row between"><span class="tag sun">' + ic('flag',12,2.4) + esc(raison) + '</span><a class="xs em strong" href="' + esc(o.url_officielle) + '" target="_blank" rel="noopener">Source ↗</a></div><h3 class="mt8"><a href="#/opp/' + o.id + '">' + esc(o.titre) + '</a></h3><div class="xs mut">' + esc(detail) + '</div>'
        + '<div class="acts"><button class="ok" data-act="adm" data-id="' + o.id + '" data-v="Validée">Valider</button><button class="ed" data-act="adm" data-id="' + o.id + '" data-v="À corriger">Corriger</button><button class="no" data-act="adm" data-id="' + o.id + '" data-v="Masquée">Masquer</button></div></div>').join('')
      : '<div class="empty card"><span class="em">' + ic('check',36,2.4) + '</span><h3>File vide</h3><p class="small mut">Tout est traité.</p></div>') + '</div></div>';
}

/* ---------- rendu ---------- */
function render() {
  if (!DATA) return;
  const r = route();
  let name = r.name;
  if (!S.onboarded && !['onboarding','profil-setup','opp','admin'].includes(name)) name = 'onboarding';
  if (!name) name = 'accueil';
  const V = { onboarding: vOnboarding, 'profil-setup': vSetup, accueil: vAccueil, opp: () => vOpp(r.arg), candidatures: () => vCandidatures(r.q), apprendre: vApprendre, lecon: () => vLecon(r.arg), communaute: vCommunaute, profil: vProfil, admin: vAdmin };
  const focusQ = document.activeElement && document.activeElement.id === 'q';
  $app.innerHTML = (V[name] || vAccueil)();
  const active = name === 'opp' ? 'accueil' : name === 'admin' ? 'profil' : name === 'lecon' ? 'apprendre' : name;
  renderNav(active, !['onboarding','profil-setup','lecon'].includes(name));
  const t = { accueil:'Accueil', opp:(byId(r.arg) || {}).titre, candidatures:'Mes candidatures', apprendre:'Apprendre', communaute:'Communauté', profil:'Profil', admin:'File à valider', onboarding:'Bienvenue', 'profil-setup':'Mon profil', lecon:'Leçon' }[name];
  document.title = (t ? t + ' · ' : '') + 'Pasvers';
  const qi = document.getElementById('q');
  if (qi) { qi.addEventListener('input', () => { query = qi.value; const pos = qi.selectionStart; render(); const n = document.getElementById('q'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }); if (focusQ) qi.focus(); }
}
let lastPath = '';
window.addEventListener('hashchange', () => {
  const h = location.hash, path = h.split('?')[0];
  if (!h.startsWith('#/lecon')) quizState = { i:0, pick:null, score:0 };
  if (path !== lastPath) { window.scrollTo(0, 0); }
  lastPath = path; render();
  if (path !== lastPath) {} else { const m = document.querySelector('main h1, main h2'); }
});

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, id = b.dataset.id;
  if (b.tagName === 'BUTTON') e.preventDefault();
  switch (a) {
    case 'ob-next': if (obSlide < 2) { obSlide++; render(); } else go('#/profil-setup'); break;
    case 'ob-skip': obSlide = 2; render(); break;
    case 'ob-explore': S.onboarded = true; save(); go('#/accueil'); render(); break;
    case 'back-ob': if (S.onboarded) history.back(); else { obSlide = 2; go('#/onboarding'); } break;
    case 'pick': { const k = b.dataset.k, v = b.dataset.v; const pi = document.getElementById('prenom'); if (pi) setup.prenom = pi.value;
      if (b.dataset.m === '1') { const i = setup[k].indexOf(v); i >= 0 ? setup[k].splice(i, 1) : setup[k].push(v); } else setup[k] = v; const y = window.scrollY; render(); window.scrollTo(0, y); break; }
    case 'setup-done': { const pi = document.getElementById('prenom'); if (pi) setup.prenom = pi.value.trim().slice(0, 30);
      if (!setup.niveau || !setup.filiere || !setup.langues.length) { toast('Choisis ton niveau, ta filière et au moins une langue'); break; }
      const first = !S.profil; S.profil = setup; S.onboarded = true; setup = null; save(); if (first) gainXP(20, 'profil créé'); else toast('Profil mis à jour'); go('#/accueil'); break; }
    case 'filtre': S.filtre = b.dataset.v; save(); render(); break;
    case 'filtres': filtresSheet(); break;
    case 'setf': { const k = b.dataset.k; let v = b.dataset.v; if (v === 'true') v = true; else if (v === 'false') v = false; S[k] = v; save(); render(); const sc = document.querySelector('.scrim'); if (sc) { sc.remove(); filtresSheet(); } break; }
    case 'reset-filtres': S.filtre = 'Tous'; S.tri = 'deadline'; S.fenetre = 'tout'; S.eligibleSeul = false; S.niveauF = ''; query = ''; save(); render(); break;
    case 'follow': e.stopPropagation(); toggleSuivi(id); break;
    case 'back': if (history.length > 1) history.back(); else go('#/accueil'); break;
    case 'go': go(b.dataset.v); break;
    case 'check': { const i = +b.dataset.i, arr = S.checks[id] = S.checks[id] || []; const k = arr.indexOf(i); if (k >= 0) arr.splice(k, 1); else { arr.push(i); S.xp += 5; } save(); const y = window.scrollY; render(); window.scrollTo(0, y); if (k < 0) toast('+5 XP · document prêt'); break; }
    case 'addcand': if (!S.cands[id]) { S.cands[id] = 'preparer'; if (!S.suivis.includes(id)) S.suivis.push(id); S.xp += 5; save(); toast('Ajoutée à « À préparer »'); render(); } else go('#/candidatures'); break;
    case 'ics': ics(byId(id)); break;
    case 'share': partager(byId(id)); break;
    case 'copy': (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.v) : Promise.reject()).then(() => toast('Lien copié')).catch(() => toast(b.dataset.v)); break;
    case 'soon': toast(b.dataset.v); break;
    case 'mentor': sheet('<h2>Devenir mentor</h2><p class="small mut mt8">Merci ! Les inscriptions des mentors ouvriront avec la communauté. Laisse ton domaine pour qu\'on te recontacte quand ce sera prêt (enregistré sur cet appareil).</p><input class="input mt12" id="mentor-dom" placeholder="Ex. bourse Erasmus Mundus, stage data, hackathon"><button class="btn mt12" data-act="mentor-ok" data-close>Enregistrer</button><button class="btn light mt8" data-close>Annuler</button>', 'Devenir mentor'); break;
    case 'mentor-ok': { const v = (document.getElementById('mentor-dom') || {}).value; S.mentor = v || true; save(); toast('Intérêt enregistré. Merci !'); break; }
    case 'signaler': sheet('<h2>Signaler une erreur</h2><p class="small mut mt8">Ce qui ne va pas sur cette fiche ? Ton signalement remet la fiche en vérification.</p><div class="opts mt12" id="sig-opts">' + ['Date limite incorrecte','Lien cassé','Critères faux','Montant faux','Arnaque possible','Autre'].map(x => '<button class="opt2" aria-pressed="false" data-act="sig-pick">' + x + '</button>').join('') + '</div><label class="sr" for="sig-txt">Précisions</label><textarea id="sig-txt" class="input mt12" rows="3" placeholder="Précise si tu veux (facultatif)"></textarea><button class="btn mt12" data-act="signale" data-id="' + id + '">Envoyer le signalement</button><p class="xs mut mt8">Prototype : le signalement est enregistré sur cet appareil et apparaît dans la file à valider. Contact de l\'équipe : [adresse de contact à venir].</p>', 'Signaler une erreur'); break;
    case 'sig-pick': b.classList.toggle('on'); b.setAttribute('aria-pressed', b.classList.contains('on')); break;
    case 'signale': { const motifs = [...document.querySelectorAll('#sig-opts .on')].map(x => x.textContent); S.signalements = (S.signalements || []).concat([{ id, motifs, texte:(document.getElementById('sig-txt') || {}).value || '', date:new Date().toISOString() }]); save(); document.querySelector('.scrim') && document.querySelector('.scrim').remove(); gainXP(10, 'merci pour ton signalement'); break; }
    case 'move': S.cands[id] = b.dataset.to; save(); render(); toast('Dossier déplacé'); break;
    case 'quiz': if (quizState.pick === null) { const p = PARCOURS.find(x => x.id === route().arg) || PARCOURS[0]; quizState.pick = +b.dataset.i; if (quizState.pick === p.lecon.quiz[quizState.i].bonne) { quizState.score++; S.xp += 10; save(); } render(); } break;
    case 'quiz-next': quizState.i++; quizState.pick = null; render(); break;
    case 'lecon-fin': { const first = !S.quiz[id]; S.quiz[id] = { score: quizState.score, date: new Date().toISOString().slice(0, 10) }; save(); quizState = { i:0, pick:null, score:0 }; if (first) gainXP(20, 'leçon terminée'); go('#/apprendre'); break; }
    case 'sw': { const k = b.dataset.k;
      if (k === 'push' && !S.notifs.push && 'Notification' in window) { Notification.requestPermission().then(p => { S.notifs.push = p === 'granted'; save(); render(); toast(p === 'granted' ? 'Notifications activées' : 'Autorisation refusée par le navigateur'); }); break; }
      if (k === 'wa' && !S.notifs.wa) { toast('Les rappels WhatsApp arrivent bientôt (opt-in)'); break; }
      S.notifs[k] = !S.notifs[k]; save(); render(); break; }
    case 'edit-profil': setup = null; go('#/profil-setup'); break;
    case 'install': if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; } else toast('Menu du navigateur → « Ajouter à l\'écran d\'accueil »'); break;
    case 'reset': if (confirm('Effacer ton profil, tes suivis et tes progrès sur cet appareil ?')) { localStorage.removeItem(KEY); S = Object.assign({}, DEF); obSlide = 0; go('#/onboarding'); render(); } break;
    case 'adm': S.adminDone[id] = b.dataset.v; save(); render(); toast(b.dataset.v); break;
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'q') e.target.blur(); });

fetch('../data/opportunites.json', { cache:'no-cache' }).then(r => r.json()).then(d => {
  DATA = d;
  /* Clôture automatique : une date limite passée ferme la fiche côté client */
  OPPS = d.opportunites.map(o => (o.date_limite && daysLeft(o.date_limite) < 0) ? Object.assign({}, o, { statut:'cloture' }) : o);
  lastPath = location.hash.split('?')[0]; render();
  const sc = +params.get('scroll'); if (sc) setTimeout(() => window.scrollTo(0, sc), 60);
}).catch(() => { $app.innerHTML = '<div class="view"><div class="empty mt24"><h3>Impossible de charger les opportunités</h3><p class="small mut">Vérifie ta connexion puis réessaie.</p><button class="btn mt12" onclick="location.reload()">Réessayer</button></div></div>'; });
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js', { scope:'./' }).catch(() => {});
})();

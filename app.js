/* Pasvers — prototype PWA cliquable. Toutes les données sont des DONNÉES D'EXEMPLE (data/exemple.json). */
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
  follow:'<path d="M6 3.5h12v17l-6-4-6 4z"/>',
  wa:'<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2z"/>',
  flame:'<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 2 1 3 2 3 0-3-1-5.5.5-8z"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9.5 17h5"/>',
  doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  shield:'<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/>',
  bolt:'<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>',
  grad:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
  code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  case:'<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 12.5h18"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>'
};
const ic = (n, s = 22, w = 2) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[n] || '') + '</svg>';
const TYPE_IC = { 'Bourse':'grad', 'Stage':'case', 'Hackathon':'code', "École d'été":'sun' };
const TYPE_CLS = { 'Bourse':'', 'Stage':'ch', 'Hackathon':'sun', "École d'été":'sun' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const initials = n => n.split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase();
const motif = (s = 120, c1 = '#fff', c2 = '#F5B700') => '<svg class="motif" width="' + s + '" height="' + s + '" viewBox="0 0 120 120"><rect x="0" y="82" width="38" height="38" rx="8" fill="' + c1 + '"/><rect x="24" y="58" width="38" height="38" rx="8" fill="' + c1 + '"/><rect x="48" y="34" width="38" height="38" rx="8" fill="' + c1 + '"/><path d="M96 24 L112 8 M94 6.5 H113.5 V26" fill="none" stroke="' + c2 + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ---------- dates relatives (jamais de dates inventées en dur) ---------- */
const TODAY = new Date(); TODAY.setHours(0,0,0,0);
const addD = n => { const d = new Date(TODAY); d.setDate(d.getDate() + n); return d; };
const fmt = d => d.getDate() + ' ' + MOIS[d.getMonth()];
const relVerif = j => j === 0 ? "aujourd'hui" : j === -1 ? 'hier' : 'le ' + fmt(addD(j));

/* ---------- état local ---------- */
const KEY = 'pasvers-proto';
const DEF = { onboarded:false, profil:null, suivis:[], cands:{}, checks:{}, xp:0, notifs:{ push:true, wa:false, rappels:true, digest:true }, filtre:'Tous', adminDone:[], quizDone:false };
let S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
if (new URLSearchParams(location.search).get('demo') === '1') {
  S = Object.assign({}, DEF, {
    onboarded:true,
    profil:{ prenom:'Afi', niveau:'L3', filiere:'Mathématiques', langues:['Français'], interets:['Bourses','Stages','Data / IA','Développement web'] },
    suivis:['erasmus-mundus','stage-data-cotonou','hackathon-sante','ecole-ete-ia'],
    cands:{ 'erasmus-mundus':'preparer', 'ecole-ete-ia':'preparer', 'stage-data-cotonou':'encours', 'hackathon-sante':'envoyee', 'bourse-master-ia':'preparer', 'stage-web-ong':'resultat' },
    checks:{ 'erasmus-mundus':[0,1], 'stage-data-cotonou':[0,1], 'ecole-ete-ia':[0] },
    xp:340
  });
  save();
}

let DATA = null, obSlide = 0, quizI = 0, quizPick = null, quizScore = 0, setup = null;

/* ---------- éligibilité ---------- */
function eligibilite(o) {
  const p = S.profil || { niveau:'', filiere:'', langues:[], interets:[] };
  const val = { niveau:[p.niveau], filiere:[p.filiere], langues:p.langues || [], interets:p.interets || [] };
  const res = o.criteres.map(c => ({ ...c, ok: c.valeurs.some(v => (val[c.cle] || []).includes(v)) }));
  const manque = res.filter(r => !r.ok);
  let etat = 'ok', texte = 'Tu es éligible';
  if (manque.length === 1) { etat = 'presque'; texte = 'Presque, il te manque : ' + manque[0].libelle.toLowerCase(); }
  else if (manque.length > 1) { etat = 'non'; texte = 'Pas encore'; }
  return { res, manque, etat, texte, score: res.filter(r => r.ok).length / res.length };
}
const eligPill = (e, short) => '<span class="elig ' + e.etat + '"><i></i>' + esc(short && e.etat === 'presque' ? 'Presque, il te manque 1 critère' : e.texte) + '</span>';
const jn = o => o.deadlineJ < 0 ? '<span class="jn closed">' + ic('clock',14) + 'Clôturée</span>'
  : '<span class="jn' + (o.deadlineJ <= 5 ? ' urgent' : '') + '">' + ic('clock',14,2.4) + 'J-' + o.deadlineJ + '</span>';

/* ---------- UI utilitaires ---------- */
function toast(msg) { document.querySelectorAll('.toast').forEach(t => t.remove()); const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }
function sheet(html) { const s = document.createElement('div'); s.className = 'scrim'; s.innerHTML = '<div class="sheet"><div class="grab"></div>' + html + '</div>'; s.addEventListener('click', e => { if (e.target === s || e.target.closest('[data-close]')) s.remove(); }); document.body.appendChild(s); return s; }
const demoTag = '<span class="demo" title="Toutes les informations sont fictives ou à vérifier">Données d\'exemple</span>';
function gainXP(n, why) { S.xp += n; save(); toast('+' + n + ' XP · ' + why); }
function toggleSuivi(id) { const i = S.suivis.indexOf(id); if (i >= 0) { S.suivis.splice(i,1); toast('Tu ne suis plus cette opportunité'); } else { S.suivis.push(id); if (!S.cands[id]) S.cands[id] = 'preparer'; toast('Suivie · rappels J-7, J-3 et J-1 activés'); } save(); render(); }

/* ---------- navigation ---------- */
const NAV = [ ['accueil','home','Accueil'], ['candidatures','board','Candidatures'], ['apprendre','book','Apprendre'], ['communaute','users','Communauté'], ['profil','user','Profil'] ];
function route() { const h = location.hash.replace(/^#\/?/, ''); const [path, q] = h.split('?'); const parts = path.split('/'); return { name: parts[0] || '', arg: parts[1], q: new URLSearchParams(q || '') }; }
function go(h) { location.hash = h; }
function renderNav(active, show) {
  $nav.style.display = show ? 'flex' : 'none';
  $nav.innerHTML = NAV.map(([r, i, l]) => '<a href="#/' + r + '" class="' + (r === active ? 'on' : '') + '"><span class="ic">' + ic(i, 22, r === active ? 2.3 : 1.9) + '</span>' + l + '</a>').join('');
}

/* ---------- écrans ---------- */
const OB = [
  { t:'Toutes les opportunités, <span style="color:var(--em)">vérifiées</span>', d:'Bourses, stages, hackathons et écoles d\'été pour les étudiants béninois, au même endroit. Chaque fiche indique la date de sa dernière vérification.', art:'cards' },
  { t:'Sache tout de suite si tu es <span style="color:var(--em)">éligible</span>', d:'Pasvers compare ton profil aux critères et te dit ce qu\'il te manque. Tu suis tes dossiers et tu ne rates plus une date limite.', art:'elig' },
  { t:'On avance <span style="color:var(--em)">ensemble</span>', d:'Prépare tes dossiers en groupe, apprends avec des parcours courts et échange avec d\'anciens lauréats.', art:'people' }
];
function artFor(k) {
  if (k === 'cards') return '<svg width="300" height="290" viewBox="0 0 300 290"><rect x="34" y="40" width="232" height="200" rx="28" fill="#E1EFE9"/><g transform="rotate(-6 150 120)"><rect x="52" y="64" width="196" height="92" rx="18" fill="#fff" stroke="#E8E3D7"/><rect x="68" y="80" width="62" height="18" rx="9" fill="#E1EFE9"/><rect x="68" y="108" width="132" height="12" rx="6" fill="#1C1C1E"/><rect x="68" y="128" width="90" height="9" rx="4.5" fill="#C9C4B8"/><rect x="196" y="80" width="38" height="20" rx="7" fill="#1C1C1E"/></g><g transform="rotate(4 150 190)"><rect x="60" y="150" width="196" height="92" rx="18" fill="#fff" stroke="#E8E3D7"/><rect x="76" y="166" width="62" height="18" rx="9" fill="#FFF1CC"/><rect x="76" y="194" width="120" height="12" rx="6" fill="#1C1C1E"/><rect x="76" y="214" width="80" height="9" rx="4.5" fill="#C9C4B8"/><rect x="204" y="166" width="38" height="20" rx="7" fill="#F5B700"/></g><circle cx="244" cy="56" r="26" fill="#0B6E4F"/><path d="m233 56 8 8 14-15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  if (k === 'elig') return '<svg width="300" height="290" viewBox="0 0 300 290"><circle cx="150" cy="135" r="104" fill="#FFF1CC"/><circle cx="150" cy="120" r="58" fill="none" stroke="#fff" stroke-width="16"/><circle cx="150" cy="120" r="58" fill="none" stroke="#0B6E4F" stroke-width="16" stroke-linecap="round" stroke-dasharray="273 365" transform="rotate(-90 150 120)"/><text x="150" y="132" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="34" fill="#1C1C1E">3/4</text><rect x="56" y="200" width="188" height="44" rx="14" fill="#fff" stroke="#E8E3D7"/><circle cx="80" cy="222" r="5" fill="#B88A00"/><rect x="94" y="216" width="128" height="12" rx="6" fill="#7A5A00" opacity=".7"/></svg>';
  return '<svg width="300" height="290" viewBox="0 0 300 290"><rect x="40" y="170" width="70" height="70" rx="16" fill="#0B6E4F"/><rect x="115" y="120" width="70" height="70" rx="16" fill="#0B6E4F"/><rect x="190" y="70" width="70" height="70" rx="16" fill="#0B6E4F"/><path d="M226 48l24-24M222 22h30v30" fill="none" stroke="#F5B700" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="75" cy="146" r="18" fill="#F5B700"/><circle cx="150" cy="96" r="18" fill="#1C1C1E"/><circle cx="225" cy="46" r="0"/><circle cx="58" cy="262" r="0"/></svg>';
}
function vOnboarding() {
  const s = OB[obSlide];
  return '<div class="ob fade-in"><div class="row between"><img src="img/pasvers-horizontal-color.svg" alt="Pasvers" style="height:28px">' + (obSlide < 2 ? '<button class="mut small" data-act="ob-skip" style="font-weight:600">Passer</button>' : '') + '</div>'
    + '<div class="art">' + artFor(s.art) + '</div>'
    + '<h1>' + s.t + '</h1><p class="mut mt12">' + s.d + '</p>'
    + '<div class="dots">' + OB.map((_, i) => '<i class="' + (i === obSlide ? 'on' : '') + '"></i>').join('') + '</div>'
    + '<button class="btn" data-act="ob-next">' + (obSlide < 2 ? 'Suivant' : 'Créer mon profil') + ic('right', 20) + '</button>'
    + '<p class="xs mut" style="text-align:center;margin-top:14px">Prototype · ' + 'données d\'exemple</p></div>';
}
const OPTS = { niveau:['L1','L2','L3','Master','Doctorat'], filiere:['Informatique','Mathématiques','Data / IA','Ingénierie','Économie','Santé','Droit','Lettres'], langues:['Français','Anglais','Fon','Yoruba','Allemand','Espagnol'], interets:['Bourses','Stages','Hackathons',"Écoles d'été",'Data / IA','Développement web','Santé','Entrepreneuriat'] };
function vSetup() {
  if (!setup) setup = S.profil ? JSON.parse(JSON.stringify(S.profil)) : { prenom:'', niveau:'', filiere:'', langues:['Français'], interets:[] };
  const grp = (k, label, multi) => '<div class="field"><div class="row between"><h3>' + label + '</h3><span class="xs mut">' + (multi ? 'Plusieurs choix' : 'Un choix') + '</span></div><div class="opts">'
    + OPTS[k].map(v => { const on = multi ? setup[k].includes(v) : setup[k] === v; return '<button class="opt2' + (on ? ' on' : '') + '" data-act="pick" data-k="' + k + '" data-v="' + esc(v) + '" data-m="' + (multi ? 1 : 0) + '">' + esc(v) + '</button>'; }).join('') + '</div></div>';
  const ok = setup.niveau && setup.filiere && setup.langues.length;
  return '<div class="view nonav fade-in"><div class="topbar"><button class="back" data-act="back-ob">' + ic('back',20) + 'Retour</button><span class="xs mut">Profil rapide</span></div>'
    + '<div class="steps"><i class="on"></i><i class="on"></i><i class="on"></i><i class="' + (ok ? 'on' : '') + '"></i></div>'
    + '<h1>Ton profil en 30 secondes</h1><p class="mut mt8">On s\'en sert uniquement pour calculer ton éligibilité. Tu pourras le modifier.</p>'
    + '<div class="field"><h3>Ton prénom</h3><input id="prenom" value="' + esc(setup.prenom) + '" placeholder="Ex. Afi" style="margin-top:10px;width:100%;padding:14px;border-radius:14px;border:1.5px solid var(--line);font:inherit;background:#fff"></div>'
    + grp('niveau','Niveau d\'études') + grp('filiere','Filière') + grp('langues','Langues', true) + grp('interets','Ce qui t\'intéresse', true)
    + '<button class="btn mt24" data-act="setup-done"' + (ok ? '' : ' style="opacity:.45"') + '>C\'est parti' + ic('right',20) + '</button></div>';
}
function oppCard(o) {
  const e = eligibilite(o), on = S.suivis.includes(o.id), closed = o.deadlineJ < 0;
  return '<a class="card opp' + (closed ? ' closedcard' : '') + '" href="#/opp/' + o.id + '"><div class="row1"><span class="tag ' + (TYPE_CLS[o.type] || '') + '">' + ic(TYPE_IC[o.type], 13, 2.4) + esc(o.type) + '</span>'
    + (closed ? '<span class="xs mut">Fermée automatiquement</span>' : '<span class="verif">' + ic('verif', 15, 2.2) + 'Vérifiée</span>') + '</div>'
    + '<h3>' + esc(o.titre) + '</h3><div class="org">' + esc(o.organisation) + ' · ' + esc(o.lieu) + '</div>'
    + '<div class="meta">' + jn(o) + (closed ? '' : eligPill(e, true)) + '</div>'
    + '<div class="foot"><span class="social">' + o.suivis + ' suivent' + (o.groupes ? ' · ' + o.groupes + ' groupe' + (o.groupes > 1 ? 's' : '') : '') + '</span>'
    + (closed ? '<span class="xs mut">Clôturée</span>' : '<button class="follow' + (on ? ' on' : '') + '" data-act="follow" data-id="' + o.id + '">' + (on ? ic('check',15,2.6) + 'Suivie' : ic('plus',15,2.6) + 'Suivre') + '</button>') + '</div></a>';
}
function vAccueil() {
  const F = ['Tous','Bourses','Stages','Hackathons',"Écoles d'été"], map = { 'Bourses':'Bourse','Stages':'Stage','Hackathons':'Hackathon',"Écoles d'été":"École d'été" };
  let list = DATA.opportunites.filter(o => S.filtre === 'Tous' || o.type === map[S.filtre]);
  list = list.slice().sort((a, b) => (a.deadlineJ < 0) - (b.deadlineJ < 0) || a.deadlineJ - b.deadlineJ);
  const urg = DATA.opportunites.filter(o => o.deadlineJ >= 0 && o.deadlineJ <= 7 && S.suivis.includes(o.id)).length;
  return '<div class="view fade-in"><div class="topbar"><img class="logo" src="img/pasvers-horizontal-color.svg" alt="Pasvers"><div class="row">' + demoTag + '<button class="iconbtn" data-act="notifs" aria-label="Notifications">' + ic('bell',20) + '<span class="dot"></span></button></div></div>'
    + '<div class="hello"><p class="mut">Salut ' + esc((S.profil && S.profil.prenom) || 'toi') + ',</p><h1>Ton prochain pas <span>commence ici.</span></h1></div>'
    + '<div class="search">' + ic('search',18) + 'Rechercher une bourse, un stage…</div>'
    + '<div class="chips">' + F.map(f => '<button class="chip' + (S.filtre === f ? ' on' : '') + '" data-act="filtre" data-v="' + esc(f) + '">' + esc(f) + '</button>').join('') + '</div>'
    + (urg ? '<div class="card row mt12" style="background:var(--sun-l);border-color:#F3DE9E"><span style="color:#7A5A00">' + ic('clock',22) + '</span><div style="flex:1"><b class="small">' + urg + ' date' + (urg > 1 ? 's' : '') + ' limite' + (urg > 1 ? 's' : '') + ' cette semaine</b><div class="xs" style="color:#7A5A00">Dans tes opportunités suivies</div></div><a href="#/candidatures?vue=cal" class="small" style="font-weight:700;color:#7A5A00">Voir</a></div>' : '')
    + '<div class="sec-h"><h2>Pour toi</h2><span class="xs mut">' + list.length + ' résultat' + (list.length > 1 ? 's' : '') + '</span></div>'
    + list.map(oppCard).join('') + '<p class="xs mut" style="text-align:center;margin-top:6px">Les fiches fermées sont masquées automatiquement après la date limite.</p></div>';
}
function ringSvg(score, etat) {
  const C = 2 * Math.PI * 22, col = etat === 'ok' ? '#0B6E4F' : etat === 'presque' ? '#F5B700' : '#B9B3A6';
  return '<svg class="ring" viewBox="0 0 54 54"><circle cx="27" cy="27" r="22" fill="none" stroke="#EFEBE1" stroke-width="7"/><circle cx="27" cy="27" r="22" fill="none" stroke="' + col + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + (C * score).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 27 27)"/><text x="27" y="31.5" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="13" fill="#1C1C1E">' + Math.round(score * 100) + '%</text></svg>';
}
function vOpp(id) {
  const o = DATA.opportunites.find(x => x.id === id); if (!o) return vAccueil();
  const e = eligibilite(o), on = S.suivis.includes(o.id), done = S.checks[o.id] || [], closed = o.deadlineJ < 0;
  const tm = DATA.temoignages[o.id] || DATA.temoignages.default;
  const grp = DATA.groupes.filter(g => g.opp === o.id);
  return '<div class="view fade-in"><div class="dhero">' + motif(130) + '<div class="topbar"><button class="iconbtn" data-act="back" aria-label="Retour">' + ic('back',20) + '</button><div class="row"><button class="iconbtn" data-act="follow" data-id="' + o.id + '" aria-label="Suivre">' + ic('follow',19, 2) + '</button></div></div>'
    + '<div class="row" style="gap:8px;flex-wrap:wrap"><span class="tag">' + ic(TYPE_IC[o.type],13,2.4) + esc(o.type) + '</span><span class="verif xs">' + ic('verif',14,2.2) + 'Vérifiée ' + relVerif(o.verifJ) + '</span></div>'
    + '<h1>' + esc(o.titre) + '</h1><div class="org">' + esc(o.organisation) + '</div></div>'
    + '<div class="kpis"><div class="kpi dl"><div class="k">Date limite</div><div class="v">' + (closed ? 'Clôturée' : 'J-' + o.deadlineJ + ' · ' + fmt(addD(o.deadlineJ))) + '</div></div>'
    + '<div class="kpi"><div class="k">Financement</div><div class="v">' + esc(o.financement) + '</div></div>'
    + '<div class="kpi"><div class="k">Lieu</div><div class="v">' + esc(o.lieu) + '</div></div><div class="kpi"><div class="k">Format · niveau</div><div class="v">' + esc(o.format) + ' · ' + esc(o.niveau) + '</div></div></div>'
    + '<p class="mt16">' + esc(o.resume) + '</p>'
    + '<div class="card eligbox"><div class="head">' + ringSvg(e.score, e.etat) + '<div><div class="lab">Ton éligibilité</div><div class="pop" style="font-size:16px;margin-top:2px">' + esc(e.etat === 'presque' ? 'Presque, il te manque 1 critère' : e.texte) + '</div></div></div><div class="mt12">'
    + e.res.map(r => '<div class="crit"><span class="s ' + (r.ok ? 'ok' : 'ko') + '">' + (r.ok ? ic('check',13,3) : '!') + '</span><div><div>' + esc(r.libelle) + '</div>' + (r.ok ? '' : '<div class="xs" style="color:#7A5A00">Il te manque ce critère · <a href="#/profil" style="text-decoration:underline">mettre à jour mon profil</a></div>') + '</div></div>').join('') + '</div></div>'
    + '<div class="sec-h"><h2>Documents à préparer</h2><span class="xs mut">' + done.length + '/' + o.documents.length + '</span></div>'
    + '<div class="card"><div class="progress"><b style="width:' + Math.round(done.length / o.documents.length * 100) + '%"></b></div><div class="mt8">'
    + o.documents.map((d, i) => '<button class="check' + (done.includes(i) ? ' on' : '') + '" data-act="check" data-id="' + o.id + '" data-i="' + i + '"><span class="box">' + ic('check',14,3) + '</span><span class="t">' + esc(d) + '</span></button>').join('') + '</div></div>'
    + '<div class="card mt16" style="background:var(--em-l);border-color:#CFE3DA"><div class="row">' + ic('users',24) + '<div style="flex:1"><h3>Postuler en groupe</h3><div class="small mut">' + (grp.length ? grp[0].membres + ' étudiants préparent déjà ce dossier' : 'Crée le premier groupe pour ce dossier') + '</div></div></div><button class="btn mt12" data-act="groupe" data-id="' + o.id + '">' + (grp.length ? 'Rejoindre le groupe' : 'Créer un groupe') + '</button></div>'
    + '<div class="sec-h"><h2>Témoignages</h2><span class="xs mut">anciens lauréats</span></div>'
    + tm.map((t, i) => '<div class="card testi" style="margin-bottom:10px"><div class="av ' + (i % 2 ? 'sun' : '') + '">' + initials(t.nom) + '</div><div><b class="small">' + esc(t.nom) + '</b> <span class="xs mut">· ' + esc(t.role) + '</span><p class="small mt8">« ' + esc(t.texte) + ' »</p></div></div>').join('')
    + '<button class="btn light mt16" data-act="officiel">' + ic('ext',18) + 'Voir le site officiel</button>'
    + '<button class="report" data-act="signaler" data-id="' + o.id + '">' + ic('flag',16) + 'Signaler une erreur</button>'
    + '<div class="stickycta"><button class="btn ' + (on ? 'ghost' : 'sun') + '" data-act="follow" data-id="' + o.id + '">' + (on ? ic('check',18,2.6) + 'Suivie' : ic('plus',18,2.6) + 'Suivre') + '</button><button class="btn" data-act="addcand" data-id="' + o.id + '">' + (S.cands[o.id] ? 'Dans mes candidatures' : 'Je postule') + '</button></div>'
    + '<p class="xs mut" style="text-align:center;margin-top:14px">Fiche d\'exemple · montants et liens à vérifier sur le site officiel</p></div>';
}
const COLS = [ ['preparer','À préparer'], ['encours','En cours'], ['envoyee','Envoyée'], ['resultat','Résultat'] ];
function vCandidatures(q) {
  const vue = q.get('vue') || 'kanban';
  const items = Object.entries(S.cands).map(([id, st]) => ({ o: DATA.opportunites.find(x => x.id === id), st })).filter(x => x.o);
  let body = '';
  if (vue === 'kanban') {
    body = '<div class="kanban">' + COLS.map(([k, l], ci) => { const its = items.filter(x => x.st === k).sort((a, b) => a.o.deadlineJ - b.o.deadlineJ);
      return '<div class="col"><div class="ch"><span>' + l + '</span><span class="cnt">' + its.length + '</span></div>'
        + (its.length ? its.map(({ o }) => { const d = (S.checks[o.id] || []).length, p = Math.round(d / o.documents.length * 100);
          return '<div class="kcard"><div class="row between"><span class="tag ' + (TYPE_CLS[o.type] || '') + '" style="font-size:9.5px;padding:4px 8px">' + esc(o.type) + '</span>' + jn(o) + '</div><a href="#/opp/' + o.id + '" class="t" style="display:block;margin-top:8px">' + esc(o.titre) + '</a>'
            + (k === 'resultat' ? '<div class="small mut mt8">Résultat attendu · ' + '[date]' + '</div>' : '<div class="bar progress"><b style="width:' + p + '%"></b></div><div class="r"><span class="xs mut">' + d + '/' + o.documents.length + ' documents</span>' + (ci < 3 ? '<button class="next" data-act="move" data-id="' + o.id + '" data-to="' + COLS[ci + 1][0] + '">' + COLS[ci + 1][1] + ' →</button>' : '') + '</div>') + '</div>'; }).join('')
          : '<div class="xs mut" style="padding:18px 4px;text-align:center">Rien ici pour l\'instant</div>') + '</div>'; }).join('') + '</div>'
      + '<p class="xs mut mt8">Glisse horizontalement pour voir les colonnes · touche « → » pour avancer un dossier.</p>';
  } else {
    const first = new Date(TODAY.getFullYear(), TODAY.getMonth(), 1), off = (first.getDay() + 6) % 7, nb = new Date(TODAY.getFullYear(), TODAY.getMonth() + 1, 0).getDate();
    const dls = items.filter(x => x.o.deadlineJ >= 0).map(x => ({ ...x, d: addD(x.o.deadlineJ) }));
    let cells = JOURS.map(j => '<div class="wd">' + j + '</div>').join('');
    for (let i = 0; i < off; i++) cells += '<div class="d muted"></div>';
    for (let day = 1; day <= nb; day++) {
      const hit = dls.find(x => x.d.getMonth() === TODAY.getMonth() && x.d.getFullYear() === TODAY.getFullYear() && x.d.getDate() === day);
      const isT = day === TODAY.getDate();
      cells += '<div class="d' + (isT ? ' today' : '') + (hit ? ' has' : '') + '">' + day + (hit ? '<span class="pip" style="background:' + (hit.o.deadlineJ <= 5 ? '#C8402F' : '#F5B700') + '"></span>' : '') + '</div>';
    }
    const up = dls.sort((a, b) => a.o.deadlineJ - b.o.deadlineJ);
    body = '<div class="cal"><div class="mh"><h3>' + MOIS_L[TODAY.getMonth()] + ' ' + TODAY.getFullYear() + '</h3><span class="xs mut">' + up.filter(x => x.d.getMonth() === TODAY.getMonth()).length + ' dates ce mois</span></div><div class="g">' + cells + '</div></div>'
      + '<div class="sec-h"><h2>Prochaines dates limites</h2></div><div class="card" style="padding:4px 16px">'
      + up.map(({ o, d }) => '<a class="dl-item" href="#/opp/' + o.id + '"><div class="date"><b>' + d.getDate() + '</b><span>' + MOIS[d.getMonth()] + '</span></div><div style="flex:1"><b class="small">' + esc(o.titre) + '</b><div class="xs mut">Rappel ' + (S.notifs.wa ? 'push + WhatsApp' : 'push') + ' · J-7, J-3, J-1</div></div>' + jn(o) + '</a>').join('') + '</div>';
  }
  return '<div class="view fade-in"><div class="topbar"><h1 style="font-size:24px">Mes candidatures</h1>' + demoTag + '</div>'
    + '<div class="grid2 mt8"><div class="stat"><b>' + items.filter(x => x.st !== 'resultat').length + '</b><span class="xs mut">dossiers actifs</span></div><div class="stat" style="background:var(--sun);border-color:var(--sun)"><b>' + items.filter(x => x.o.deadlineJ >= 0 && x.o.deadlineJ <= 7).length + '</b><span class="xs">à rendre sous 7 jours</span></div></div>'
    + '<div class="seg"><button class="' + (vue === 'kanban' ? 'on' : '') + '" data-act="vue" data-v="kanban">Tableau</button><button class="' + (vue === 'cal' ? 'on' : '') + '" data-act="vue" data-v="cal">Calendrier</button></div>' + body + '</div>';
}
const PCOL = { emerald:['#E1EFE9','#0B6E4F'], sun:['#FFF1CC','#7A5A00'], charcoal:['#1C1C1E','#F5B700'] };
const PIC = { lettre:'edit', cv:'doc', entretien:'chat', appel:'search' };
function niveauXP() { const lv = Math.floor(S.xp / 200) + 1; return { lv, cur: S.xp % 200, max: 200 }; }
function vApprendre() {
  const n = niveauXP();
  return '<div class="view fade-in"><div class="topbar"><h1 style="font-size:24px">Apprendre</h1>' + demoTag + '</div>'
    + '<div class="streak">' + motif(110, '#fff', '#F5B700') + '<div class="bigav" style="width:52px;height:52px;border-radius:16px">' + ic('flame',26,2.2) + '</div><div style="flex:1;position:relative"><div class="xs" style="opacity:.75">Niveau ' + n.lv + ' · ' + S.xp + ' XP</div><div class="pop" style="font-size:17px">4 jours d\'affilée</div><div class="progress mt8" style="background:rgba(255,255,255,.18)"><b style="width:' + (n.cur / n.max * 100) + '%;background:#F5B700"></b></div></div></div>'
    + '<div class="sec-h"><h2>Parcours guidés</h2><span class="xs mut">courts et pratiques</span></div>'
    + DATA.parcours.map(p => { const [bg, fg] = PCOL[p.couleur], pct = Math.round(p.progres / p.lecons * 100);
      return '<a class="card path" href="#/lecon/' + p.id + '"><div class="pic" style="background:' + bg + ';color:' + fg + '">' + ic(PIC[p.id], 26) + '</div><div style="flex:1;min-width:0"><h3>' + esc(p.titre) + '</h3><div class="xs mut">' + p.lecons + ' leçons · ' + p.duree + (pct === 100 ? ' · terminé' : '') + '</div><div class="row mt8"><div class="progress" style="flex:1"><b style="width:' + pct + '%"></b></div><span class="xs" style="font-weight:700">' + pct + '%</span></div></div></a>'; }).join('')
    + '<div class="card mt8 row" style="background:var(--em-l);border-color:#CFE3DA">' + ic('sparkle',22) + '<div class="small" style="flex:1">Conseillé pour toi : <b>Réussir sa lettre de motivation</b>, utile pour 3 de tes dossiers.</div></div></div>';
}
function vLecon(id) {
  const p = DATA.parcours.find(x => x.id === id) || DATA.parcours[0], L = p.lecon || DATA.parcours[0].lecon;
  const Q = L.quiz, q = Q[Math.min(quizI, Q.length - 1)], fin = quizI >= Q.length;
  const head = '<div class="topbar"><button class="back" data-act="back">' + ic('x',20) + '</button><span class="small mut" style="font-weight:600">' + esc(p.titre) + '</span><span class="xs" style="font-weight:700;color:var(--em)">+30 XP</span></div>'
    + '<div class="steps">' + [0,1,2,3].map(i => '<i class="' + (i <= Math.min(quizI + 1, 3) ? 'on' : '') + '"></i>').join('') + '</div>';
  if (fin) return '<div class="view nonav fade-in">' + head + '<div style="text-align:center;padding:30px 0"><div class="bigav" style="margin:0 auto;width:92px;height:92px;border-radius:28px">' + ic('trophy',44,2) + '</div><h1 class="mt20">Leçon terminée !</h1><p class="mut mt8">' + quizScore + ' bonne' + (quizScore > 1 ? 's' : '') + ' réponse' + (quizScore > 1 ? 's' : '') + ' sur ' + Q.length + '. Badge « Plume » débloqué.</p></div><button class="btn" data-act="lecon-fin">Continuer</button></div>';
  return '<div class="view nonav fade-in">' + head
    + '<div class="lab">Leçon 3 · ' + esc(L.titre) + '</div>'
    + '<div class="card mt12" style="background:#fff">' + L.contenu.map((c, i) => '<p class="small' + (i ? ' mt8' : '') + '"' + (i === 0 ? ' style="font-weight:600;font-size:15px"' : '') + '>' + esc(c) + '</p>').join('') + '</div>'
    + '<div class="quiz mt20"><div class="row between"><span class="lab">Quiz · question ' + (quizI + 1) + '/' + Q.length + '</span></div><h2 class="mt8">' + esc(q.q) + '</h2>'
    + q.options.map((o, i) => { let c = ''; if (quizPick !== null) { if (i === q.bonne) c = ' good'; else if (i === quizPick) c = ' bad'; }
      return '<button class="opt' + c + '" data-act="quiz" data-i="' + i + '"><span class="l">' + 'ABC'[i] + '</span>' + esc(o) + '</button>'; }).join('')
    + (quizPick !== null ? '<div class="card mt12 small" style="background:' + (quizPick === q.bonne ? 'var(--em-l)' : 'var(--sun-l)') + ';border:0"><b>' + (quizPick === q.bonne ? 'Bien vu !' : 'Pas tout à fait.') + '</b> ' + (quizPick === q.bonne ? 'Tu gagnes 10 XP.' : 'La bonne réponse est surlignée en vert.') + '</div><button class="btn mt12" data-act="quiz-next">Question suivante</button>' : '') + '</div></div>';
}
function vCommunaute() {
  const cols = ['', 'sun', 'ch'];
  return '<div class="view fade-in"><div class="topbar"><h1 style="font-size:24px">Communauté</h1>' + demoTag + '</div>'
    + '<p class="mut small">Prépare tes dossiers à plusieurs et pose tes questions à celles et ceux qui sont passés avant toi.</p>'
    + '<div class="sec-h"><h2>Groupes de candidature</h2><a href="#/accueil">Créer</a></div>'
    + DATA.groupes.map((g, gi) => { const o = DATA.opportunites.find(x => x.id === g.opp);
      return '<div class="card grp" style="margin-bottom:10px"><div style="flex:1;min-width:0"><h3>' + esc(g.nom) + '</h3><div class="xs mut">' + g.membres + '/' + g.places + ' membres · ' + (o ? 'J-' + o.deadlineJ : '') + '</div><div class="row mt8"><div class="stack">' + ['AK','RD','MS','JB'].slice(0, Math.min(4, g.membres)).map((x, i) => '<span class="av ' + cols[(i + gi) % 3] + '">' + x + '</span>').join('') + '</div><span class="xs mut">' + esc(g.activite) + '</span></div></div><button class="follow" data-act="join" data-v="' + esc(g.nom) + '">Rejoindre</button></div>'; }).join('')
    + '<div class="sec-h"><h2>Mentors</h2><span class="xs mut">anciens lauréats</span></div><div class="hscroll">'
    + DATA.mentors.map((m, i) => '<div class="card mentor"><div class="row"><div class="av ' + cols[i % 3] + '" style="width:46px;height:46px">' + initials(m.nom) + '</div><div><b class="small">' + esc(m.nom) + '</b><div class="xs" style="color:var(--em);font-weight:600">' + ic('verif',12,2.4) + ' ' + esc(m.dispo) + '</div></div></div><div class="xs mut mt8">' + esc(m.titre) + '</div><div class="pills">' + m.domaines.map(d => '<span>' + esc(d) + '</span>').join('') + '</div><button class="btn small ghost mt12" style="width:100%" data-act="mentor" data-v="' + esc(m.nom) + '">Demander un conseil</button></div>').join('') + '</div>'
    + '<div class="sec-h"><h2>Questions récentes</h2></div>'
    + [['Comment traduire ses relevés de notes ?','12 réponses · Erasmus Mundus'],['Quel niveau d\'anglais pour l\'école d\'été IA ?','5 réponses · École d\'été IA & Data'],['Quelqu\'un pour relire ma lettre ce soir ?','3 réponses · Lettre de motivation']]
      .map(([t, s]) => '<div class="card row" style="margin-bottom:10px"><span style="color:var(--em)">' + ic('chat',22) + '</span><div style="flex:1"><b class="small">' + t + '</b><div class="xs mut">' + s + '</div></div></div>').join('') + '</div>';
}
const BADGES = [ ['Premier pas','flag',true], ['Plume','edit',true], ['Ponctuel','clock',true], ['Entraide','users',false], ['Dossier complet','doc',false], ['Lauréat','trophy',false], ['Mentor','star',false], ['Série 7 j','flame',false] ];
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; });
function vProfil() {
  const p = S.profil || {}, n = niveauXP(), N = S.notifs;
  const sw = (k, t, d, icn) => '<div class="set">' + icn + '<div class="tx"><b class="small">' + t + '</b><div class="xs mut">' + d + '</div></div><button class="sw' + (N[k] ? ' on' : '') + '" data-act="sw" data-k="' + k + '" aria-label="' + t + '"></button></div>';
  return '<div class="view fade-in"><div class="phead">' + motif(150) + '<div class="topbar"><span class="pop" style="font-size:18px">Profil</span><button class="iconbtn" data-act="edit-profil" aria-label="Modifier">' + ic('edit',18) + '</button></div>'
    + '<div class="row" style="gap:14px;position:relative"><div class="bigav">' + initials(p.prenom || 'P') + '</div><div><h2 style="color:#fff">' + esc(p.prenom || 'Étudiant·e') + '</h2><div class="small" style="opacity:.85">' + esc([p.niveau, p.filiere].filter(Boolean).join(' · ')) + '</div><div class="xs" style="opacity:.7">' + esc((p.langues || []).join(', ')) + '</div></div></div>'
    + '<div class="xp"><div class="row between small"><b>Niveau ' + n.lv + '</b><span>' + n.cur + ' / ' + n.max + ' XP</span></div><div class="progress mt8"><b style="width:' + (n.cur / n.max * 100) + '%"></b></div><div class="xs mt8" style="opacity:.8">Gagne de l\'XP en complétant tes dossiers, tes leçons et en aidant les autres.</div></div></div>'
    + '<div class="sec-h"><h2>Badges</h2><span class="xs mut">' + BADGES.filter(b => b[2]).length + '/' + BADGES.length + '</span></div><div class="card"><div class="badges">'
    + BADGES.map(([l, i, on]) => '<div class="badge' + (on ? '' : ' locked') + '"><div class="b" style="color:var(--em)">' + ic(i,24) + '</div>' + l + '</div>').join('') + '</div></div>'
    + '<div class="sec-h"><h2>Notifications</h2></div><div class="card" style="padding:4px 16px">'
    + sw('push','Notifications push','Nouvelles opportunités éligibles', '<span class="wa" style="background:var(--em-l);color:var(--em)">' + ic('bell',18) + '</span>')
    + sw('wa','Rappels WhatsApp','Opt-in · numéro confirmé par code, « STOP » pour arrêter', '<span class="wa" style="color:#1E8E4E">' + ic('wa',19) + '</span>')
    + sw('rappels','Rappels de date limite','J-7, J-3 et J-1 pour tes opportunités suivies', '<span class="wa" style="background:var(--sun-l);color:#7A5A00">' + ic('clock',18) + '</span>')
    + sw('digest','Résumé de la semaine','Le dimanche soir, en un message', '<span class="wa" style="background:#F2EEE5">' + ic('cal',18) + '</span>') + '</div>'
    + '<div class="card mt16" style="padding:4px 16px">'
    + '<button class="set" style="width:100%;text-align:left" data-act="install"><span class="wa" style="background:var(--em-l);color:var(--em)">' + ic('dl',18) + '</span><div class="tx"><b class="small">Installer l\'application</b><div class="xs mut">Accès depuis l\'écran d\'accueil, même hors ligne</div></div>' + ic('right',18) + '</button>'
    + '<a class="set" href="#/admin"><span class="wa" style="background:#1C1C1E;color:#F5B700">' + ic('shield',18) + '</span><div class="tx"><b class="small">Espace équipe · File à valider</b><div class="xs mut">Réservé aux modérateurs</div></div>' + ic('right',18) + '</a>'
    + '<button class="set" style="width:100%;text-align:left" data-act="reset"><span class="wa" style="background:var(--red-l);color:var(--red)">' + ic('x',18) + '</span><div class="tx"><b class="small">Réinitialiser le prototype</b><div class="xs mut">Revoir l\'onboarding</div></div></button></div>'
    + '<p class="xs mut" style="text-align:center;margin-top:16px">Pasvers · prototype · données d\'exemple</p></div>';
}
function vAdmin() {
  const items = DATA.file_admin.filter((_, i) => !S.adminDone.includes(i));
  return '<div class="view fade-in"><div class="topbar"><button class="back" data-act="back">' + ic('back',20) + 'Retour</button>' + demoTag + '</div>'
    + '<div class="lab">Espace équipe</div><h1 style="font-size:24px">File à valider</h1>'
    + '<div class="pipeline mt12"><span>Veille</span>→<span>Filtre IA</span>→<span class="on">À valider</span>→<span>Publiée</span>→<span>Fermée</span></div>'
    + '<div class="grid2 mt16" style="grid-template-columns:1fr 1fr 1fr"><div class="stat"><b>' + items.length + '</b><span class="xs mut">à valider</span></div><div class="stat"><b>9</b><span class="xs mut">publiées auto (24 h)</span></div><div class="stat"><b>2</b><span class="xs mut">signalements</span></div></div>'
    + '<p class="xs mut mt12">Les fiches publiées automatiquement portent « Vérifiée le [date] ». Ici n\'arrivent que les cas douteux (score de confiance faible, source non officielle, doublon…). Compteurs d\'exemple.</p>'
    + '<div class="mt12">' + (items.length ? items.map(it => { const i = DATA.file_admin.indexOf(it);
      return '<div class="card adm" style="margin-bottom:12px"><div class="row between"><span class="tag sun">' + ic('flag',12,2.4) + esc(it.raison) + '</span><span class="score" title="Score de confiance du filtre">' + Math.round(it.score * 100) + '%</span></div><h3 class="mt8">' + esc(it.titre) + '</h3><div class="xs mut">Source : ' + esc(it.source) + ' · détectée ' + relVerif(it.detecte) + '</div>'
        + '<div class="acts"><button class="ok" data-act="adm" data-i="' + i + '" data-v="Publiée">Publier</button><button class="ed" data-act="adm" data-i="' + i + '" data-v="Envoyée en correction">Corriger</button><button class="no" data-act="adm" data-i="' + i + '" data-v="Rejetée">Rejeter</button></div></div>'; }).join('')
      : '<div class="card" style="text-align:center;padding:30px"><span style="color:var(--em)">' + ic('check',36,2.4) + '</span><h3 class="mt8">File vide</h3><p class="small mut">Tout est traité.</p></div>') + '</div></div>';
}

/* ---------- rendu ---------- */
function render() {
  if (!DATA) return;
  const r = route();
  let name = r.name;
  if (!S.onboarded && !['onboarding','profil-setup','admin'].includes(name)) name = 'onboarding';
  if (!name) name = 'accueil';
  const V = { onboarding: vOnboarding, 'profil-setup': vSetup, accueil: vAccueil, opp: () => vOpp(r.arg), candidatures: () => vCandidatures(r.q), apprendre: vApprendre, lecon: () => vLecon(r.arg), communaute: vCommunaute, profil: vProfil, admin: vAdmin };
  $app.innerHTML = (V[name] || vAccueil)();
  const active = name === 'opp' ? 'accueil' : name === 'admin' ? 'profil' : name;
  renderNav(active, !['onboarding','profil-setup','lecon'].includes(name));
}
let lastRoute = '';
window.addEventListener('hashchange', () => { const h = location.hash; if (!h.startsWith('#/lecon')) { quizI = 0; quizPick = null; quizScore = 0; } if (h.split('?')[0] !== lastRoute.split('?')[0]) window.scrollTo(0, 0); lastRoute = h; render(); });

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, id = b.dataset.id;
  if (b.tagName === 'BUTTON') { e.preventDefault(); e.stopPropagation(); }
  switch (a) {
    case 'ob-next': if (obSlide < 2) { obSlide++; render(); } else go('#/profil-setup'); break;
    case 'ob-skip': obSlide = 2; render(); break;
    case 'back-ob': obSlide = 2; go('#/onboarding'); break;
    case 'pick': { const k = b.dataset.k, v = b.dataset.v; setup.prenom = (document.getElementById('prenom') || {}).value || setup.prenom;
      if (b.dataset.m === '1') { const i = setup[k].indexOf(v); i >= 0 ? setup[k].splice(i, 1) : setup[k].push(v); } else setup[k] = v; render(); break; }
    case 'setup-done': setup.prenom = (document.getElementById('prenom') || {}).value || 'toi';
      if (!setup.niveau || !setup.filiere || !setup.langues.length) { toast('Choisis ton niveau, ta filière et une langue'); break; }
      S.profil = setup; S.onboarded = true; setup = null; save(); gainXP(50, 'profil complété'); go('#/accueil'); break;
    case 'filtre': S.filtre = b.dataset.v; save(); render(); break;
    case 'follow': toggleSuivi(id); break;
    case 'back': history.length > 1 ? history.back() : go('#/accueil'); break;
    case 'check': { const i = +b.dataset.i, arr = S.checks[id] = S.checks[id] || []; const k = arr.indexOf(i); if (k >= 0) arr.splice(k, 1); else { arr.push(i); S.xp += 5; } save(); render(); if (k < 0) toast('+5 XP · document prêt'); break; }
    case 'addcand': if (!S.cands[id]) { S.cands[id] = 'preparer'; if (!S.suivis.includes(id)) S.suivis.push(id); save(); toast('Ajoutée à « À préparer »'); render(); } else go('#/candidatures'); break;
    case 'groupe': sheet('<h2>Postuler en groupe</h2><p class="small mut mt8">Un groupe = 3 à 6 étudiants qui visent la même opportunité. Vous partagez la checklist, vous relisez vos lettres et vous vous rappelez les échéances.</p><div class="card mt16 row"><div class="stack"><span class="av">AK</span><span class="av sun">RD</span><span class="av ch">MS</span></div><div class="small" style="flex:1">Relecture des lettres ce soir</div></div><button class="btn mt16" data-close data-act="joined">Rejoindre le groupe</button><button class="btn light mt8" data-close>Plus tard</button>'); break;
    case 'joined': gainXP(20, 'groupe rejoint'); break;
    case 'join': gainXP(20, 'tu as rejoint ' + b.dataset.v); break;
    case 'mentor': toast('Demande envoyée à ' + b.dataset.v + ' (démo)'); break;
    case 'officiel': toast('Lien officiel : [à renseigner] · démo'); break;
    case 'signaler': sheet('<h2>Signaler une erreur</h2><p class="small mut mt8">Merci ! Ton signalement remet la fiche dans la file de vérification.</p><div class="opts mt12">' + ['Date limite incorrecte','Lien cassé','Critères faux','Opportunité frauduleuse','Autre'].map(x => '<button class="opt2" onclick="this.classList.toggle(\'on\')">' + x + '</button>').join('') + '</div><textarea placeholder="Précise si tu veux (facultatif)" style="width:100%;margin-top:14px;padding:12px;border-radius:14px;border:1.5px solid var(--line);font:inherit;min-height:80px;background:#fff"></textarea><button class="btn mt12" data-close data-act="signale">Envoyer le signalement</button>'); break;
    case 'signale': gainXP(10, 'merci pour ton signalement'); break;
    case 'move': S.cands[id] = b.dataset.to; save(); render(); toast('Dossier déplacé'); break;
    case 'vue': go('#/candidatures?vue=' + b.dataset.v); break;
    case 'quiz': if (quizPick === null) { quizPick = +b.dataset.i; const p = DATA.parcours[0].lecon.quiz[quizI]; if (quizPick === p.bonne) { quizScore++; S.xp += 10; save(); } render(); } break;
    case 'quiz-next': quizI++; quizPick = null; render(); break;
    case 'lecon-fin': gainXP(30, 'leçon terminée'); quizI = 0; quizScore = 0; go('#/apprendre'); break;
    case 'sw': S.notifs[b.dataset.k] = !S.notifs[b.dataset.k]; save(); render(); if (b.dataset.k === 'wa' && S.notifs.wa) toast('Un code de confirmation sera envoyé (démo)'); break;
    case 'edit-profil': setup = null; go('#/profil-setup'); break;
    case 'install': if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; } else toast('Menu du navigateur → « Ajouter à l\'écran d\'accueil »'); break;
    case 'reset': localStorage.removeItem(KEY); S = Object.assign({}, DEF); obSlide = 0; go('#/onboarding'); render(); break;
    case 'notifs': toast(S.suivis.length + ' opportunités suivies · rappels actifs'); break;
    case 'adm': S.adminDone.push(+b.dataset.i); save(); render(); toast(b.dataset.v + ' · démo'); break;
  }
});

fetch('data/exemple.json').then(r => r.json()).then(d => { DATA = d; lastRoute = location.hash; render(); const sc = +new URLSearchParams(location.search).get('scroll'); if (sc) setTimeout(() => window.scrollTo(0, sc), 50); });
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();

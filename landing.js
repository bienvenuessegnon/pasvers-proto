(() => {
  const MOIS = ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
  const TODAY = new Date(); TODAY.setHours(0,0,0,0);
  const parseD = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
  const days = s => Math.round((parseD(s) - TODAY) / 864e5);
  const fmtY = d => d.getDate() + ' ' + MOIS[d.getMonth()] + ' ' + d.getFullYear();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const LAB = { 'Bourse':'Bourses / Masters', 'Stage':'Stages', 'Hackathon':'Hackathons', "École d'été":"Écoles d'été", 'Programme':'Programmes' };
  const LAB1 = { 'Bourse':'Bourse / Master', 'Stage':'Stage', 'Hackathon':'Hackathon', "École d'été":"École d'été", 'Programme':'Programme' };
  const hdr = document.querySelector('.hdr');
  addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 8), { passive:true });
  const set = (k, v) => document.querySelectorAll('[data-stat="' + k + '"]').forEach(el => el.textContent = v);
  fetch('data/opportunites.json', { cache:'no-cache' }).then(r => r.json()).then(d => {
    const ops = d.opportunites.map(o => (o.date_limite && days(o.date_limite) < 0) ? Object.assign({}, o, { statut:'cloture' }) : o);
    const live = ops.filter(o => o.statut !== 'cloture');
    set('total', ops.length); set('open', live.length); set('verif', fmtY(parseD(d.meta.verifie_le)));
    const next = live.filter(o => o.date_limite).sort((a, b) => a.date_limite.localeCompare(b.date_limite));
    if (next[0]) set('next', 'Prochaine date limite : J-' + days(next[0].date_limite));
    document.getElementById('deadlines').innerHTML = next.slice(0, 3).map(o => { const j = days(o.date_limite);
      return '<a class="dl" href="app/#/opp/' + encodeURIComponent(o.id) + '"><div class="top"><span class="tag">' + esc(LAB1[o.type] || o.type) + '</span><span class="jn' + (j <= 7 ? ' urgent' : '') + '">J-' + j + '</span></div><h3>' + esc(o.titre) + '</h3><div class="org">' + esc(o.lieu) + '</div><div class="org">Date limite : <b>' + fmtY(parseD(o.date_limite)) + '</b></div><div class="v">Vérifié le ' + fmtY(parseD(o.verifie_le)) + ' · voir la fiche →</div></a>'; }).join('');
    const cnt = {}; live.forEach(o => cnt[o.type] = (cnt[o.type] || 0) + 1);
    const tbc = live.filter(o => !o.date_limite).length;
    document.getElementById('types').innerHTML = Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([t, n]) => '<li><b>' + n + '</b>' + esc((n > 1 ? LAB : LAB1)[t] || t) + '</li>').join('') + (tbc ? '<li><b>' + tbc + '</b>avec date à confirmer</li>' : '');
  }).catch(() => { document.getElementById('deadlines').innerHTML = '<p class="muted">Ouvre l\'appli pour voir les opportunités.</p>'; });
  let deferred = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; });
  document.getElementById('install').addEventListener('click', () => {
    if (deferred) { deferred.prompt(); deferred = null; return; }
    location.href = 'app/#/profil';
  });
  if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => { if (!r.scope.endsWith('/app/')) r.unregister(); })).catch(() => {});
})();

#!/usr/bin/env python3
"""Pasvers : revérifie les liens officiels et signale les dates limites passées.

Usage :
  python3 scripts/update_data.py            # rapport seulement (data/link_report.json)
  python3 scripts/update_data.py --write    # met aussi à jour le champ "statut" (clôture auto)

Point de départ du pipeline d'auto-publication : veille → filtre → publication « Vérifié le [date] »
→ clôture automatique après la date limite → file « à valider » pour les cas douteux.
Aucune donnée n'est inventée : ce script ne modifie que "statut" et ajoute "controle_liens".
"""
import json, sys, datetime, urllib.request, urllib.error, ssl, os, concurrent.futures as cf
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'data', 'opportunites.json')
REPORT = os.path.join(ROOT, 'data', 'link_report.json')
UA = 'Mozilla/5.0 (compatible; PasversLinkCheck/1.0; +https://bienvenuessegnon.github.io/pasvers-proto/)'

def check(url, timeout=20):
    ctx = ssl.create_default_context()
    for method in ('HEAD', 'GET'):
        try:
            req = urllib.request.Request(url, method=method, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=timeout, context=ctx) as r:
                return {'url': url, 'status': r.status, 'final_url': r.geturl(), 'method': method}
        except urllib.error.HTTPError as e:
            if method == "HEAD" and e.code in (400, 403, 405, 429, 501):
                continue
            return {'url': url, 'status': e.code, 'final_url': url, 'method': method}
        except Exception as e:
            if method == 'HEAD':
                continue
            return {'url': url, 'status': None, 'error': type(e).__name__ + ': ' + str(e)[:120], 'method': method}

def main():
    write = '--write' in sys.argv
    today = datetime.date.today()
    data = json.load(open(DATA, encoding='utf-8'))
    items = data['opportunites']
    urls = sorted({u for it in items for u in [it.get('url_officielle'), it.get('url_candidature')] if u and u.startswith('http')})
    with cf.ThreadPoolExecutor(8) as ex:
        res = {r['url']: r for r in ex.map(check, urls)}
    flags = []
    for it in items:
        dl = it.get('date_limite')
        if dl and datetime.date.fromisoformat(dl) < today and it.get('statut') != 'cloture':
            flags.append({'id': it['id'], 'probleme': 'date limite passée', 'date_limite': dl})
            if write: it['statut'] = 'cloture'
        if it.get('statut') == 'bientot' and it.get('ouverture') and datetime.date.fromisoformat(it['ouverture']) <= today:
            flags.append({'id': it['id'], 'probleme': 'ouverture atteinte : passer en « ouvert » après vérification'})
            if write: it['statut'] = 'ouvert'
        r = res.get(it.get('url_officielle'))
        if r and (r.get('status') is None or r['status'] >= 400):
            flags.append({'id': it['id'], 'probleme': 'lien officiel en erreur → file « à valider »', 'detail': r})
        it['controle_liens'] = {'date': today.isoformat(), 'officiel': (r or {}).get('status')}
    report = {'date': today.isoformat(), 'liens': list(res.values()), 'alertes': flags}
    json.dump(report, open(REPORT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    if write:
        json.dump(data, open(DATA, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    ok = sum(1 for r in res.values() if r.get('status') and r['status'] < 400)
    print(f"{ok}/{len(res)} liens OK · {len(flags)} alerte(s) · rapport : {os.path.relpath(REPORT, ROOT)}")
    for f in flags: print(' -', f['id'], ':', f['probleme'], f.get('detail', {}).get('status', '') if f.get('detail') else '')

if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""Construit data/opportunites.json à partir de la veille vérifiée (state.json) + ajouts vérifiés le 2026-12-15."""
import json, datetime, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATE = '/workspace/veille-opportunites/state.json'
TODAY = datetime.date(2026, 12, 15)
VERIF = '2026-12-15'
ALL = ['L1','L2','L3','M1','M2','Diplômé·e']
ML = ['L3','M1','M2','Diplômé·e']
STEM = ['Informatique','Mathématiques','Data / IA','Ingénierie','Physique / Sciences']
INFO = ['Informatique','Data / IA','Mathématiques','Ingénierie']
EN = ['Anglais']

OV = {
 'mbzuai-msc-2027': dict(titre='MBZUAI : Master entièrement financé en IA (rentrée 2027)', type='Bourse', niveaux=ML, filieres=STEM, langues=EN, lieu="Abou Dabi, Émirats arabes unis", format='Présentiel', themes=['IA','Master']),
 'epfl-excellence-2027': dict(titre='EPFL : Master Excellence Fellowship 2027', type='Bourse', niveaux=['L3','M1','Diplômé·e'], filieres=[], langues=[], lieu='Lausanne, Suisse', format='Présentiel', themes=['Master','Excellence']),
 'emjm-ediss-2027': dict(titre='Erasmus Mundus EDISS : logiciels intelligents et données (2027-2029)', type='Bourse', niveaux=ML, filieres=INFO, langues=EN, lieu='Finlande et pays du consortium', format='Présentiel, mobilité', themes=['Erasmus Mundus','Data','IA']),
 'cmu-africa-mcf-2027': dict(titre='CMU-Africa : MS Engineering AI (bourse Mastercard Foundation possible)', type='Bourse', niveaux=ML, filieres=INFO, langues=EN, lieu='Kigali, Rwanda', format='Présentiel', themes=['IA','Mastercard Foundation']),
 'kaust-ms-fall-2027': dict(titre='KAUST : Master avec KAUST Fellowship (automne 2027)', type='Bourse', niveaux=ML, filieres=STEM, langues=EN, lieu='Thuwal, Arabie saoudite', format='Présentiel', themes=['Master','Sciences']),
 'emjm-deai-2027': dict(titre='Erasmus Mundus DEAI : Data Engineering & IA (2027-2029)', type='Bourse', niveaux=ML, filieres=INFO, langues=EN, lieu='Belgique, Espagne, Autriche, France, Italie', format='Présentiel, mobilité', themes=['Erasmus Mundus','Data','IA']),
 'emjm-ipcvai-2027': dict(titre='Erasmus Mundus IPCV-AI : vision par ordinateur et IA (2027-2029)', type='Bourse', niveaux=ML, filieres=INFO, langues=EN, lieu='Hongrie, Espagne, France', format='Présentiel, mobilité', themes=['Erasmus Mundus','IA','Vision']),
 'emjm-intermaths-2027': dict(titre='Erasmus Mundus InterMaths : mathématiques appliquées (2027-2029)', type='Bourse', niveaux=ML, filieres=['Mathématiques','Ingénierie','Physique / Sciences'], langues=EN, lieu='Italie, Allemagne, Autriche, Espagne, France', format='Présentiel, mobilité', themes=['Erasmus Mundus','Maths']),
 'eiffel-2027': dict(titre='Bourse France Excellence Eiffel : volet Master (session 2027)', type='Bourse', niveaux=ML, filieres=[], langues=[], lieu='France', format='Présentiel', themes=['France','Master']),
 'emjm-aiss-2027': dict(titre='Erasmus Mundus AISS : IA pour des sociétés durables (rentrée 2027)', type='Bourse', niveaux=ML, filieres=[], langues=EN, lieu='Estonie et pays du consortium', format='Présentiel, mobilité', themes=['Erasmus Mundus','IA']),
 'emjm-codas-2027': dict(titre='Erasmus Mundus CoDaS : télécoms et data science (2027)', type='Bourse', niveaux=ML, filieres=INFO, langues=EN, lieu='Finlande, Portugal, Allemagne, Espagne, France', format='Présentiel, mobilité', themes=['Erasmus Mundus','Data']),
 'zindi-amd-physical-ai-safety-2027': dict(titre='Zindi : AMD Global Physical AI Behavioral Safety Challenge', type='Hackathon', niveaux=ALL, filieres=[], langues=[], lieu='En ligne', format='Compétition en ligne', themes=['Zindi','IA']),
 'zindi-itu-telcoretrieve-2027': dict(titre='Zindi × UIT : TelcoRetrieve Challenge', type='Hackathon', niveaux=ALL, filieres=[], langues=[], lieu='En ligne', format='Compétition en ligne (équipes ≤ 3)', themes=['Zindi','IA générative']),
 'zindi-itu-ai-agents-ran-2027': dict(titre='Zindi × UIT : AI Agents for RAN Challenge', type='Hackathon', niveaux=ALL, filieres=[], langues=[], lieu='En ligne', format='Compétition en ligne', themes=['Zindi','Agents IA','Télécoms']),
 'zindi-itu-farmedge-tinyml-2027': dict(titre='Zindi × UIT : FarmEdge TinyML Challenge', type='Hackathon', niveaux=ALL, filieres=[], langues=[], lieu='En ligne', format='Compétition en ligne', themes=['Zindi','TinyML','Agriculture']),
 'ucl-gatsby-interns-2027': dict(titre='UCL Gatsby Unit : stages de recherche rémunérés en ML (2027)', type='Stage', niveaux=ML, filieres=STEM, langues=EN, lieu='Londres, Royaume-Uni', format='Présentiel (jusqu’à 3 mois)', themes=['Recherche','ML']),
 'zindi-green-rising-methane-2027': dict(titre='Zindi : Green Rising Methane Innovation Challenge', type='Hackathon', niveaux=ALL, filieres=[], langues=[], lieu='En ligne', format='Compétition en ligne', themes=['Zindi','Climat']),
 'aims-masters-2027': dict(titre='AIMS : Master en sciences mathématiques et AMMI (2027)', type='Bourse', niveaux=['M1','M2','Diplômé·e'], filieres=['Mathématiques','Physique / Sciences','Informatique','Data / IA','Ingénierie'], langues=[], lieu='Afrique (plusieurs centres)', format='Présentiel', themes=['Afrique','Maths','IA'], force_tbc=True),
 'trend-camina-2027': dict(titre='TReND-CaMinA 2027 : école d’été en neurosciences computationnelles et ML', type="École d'été", niveaux=ALL, filieres=[], langues=[], lieu='Yaoundé, Cameroun', format='Présentiel (5-21 juillet 2027)', themes=['Afrique','ML','Neurosciences']),
 'tef-2027': dict(titre='Tony Elumelu Foundation : programme d’entrepreneuriat 2027', type='Programme', niveaux=ALL, filieres=[], langues=[], lieu='Afrique (54 pays)', format='En ligne + accompagnement', themes=['Entrepreneuriat'], force_tbc=True),
 'kaist-fall-2027': dict(titre='KAIST : admission internationale Master (automne 2027)', type='Bourse', niveaux=ML, filieres=[], langues=[], lieu='Daejeon, Corée du Sud', format='Présentiel', themes=['Master','Asie'], force_tbc=True),
 'turkiye-burslari-2027': dict(titre='Türkiye Bursları 2027 : bourse du gouvernement turc', type='Bourse', niveaux=ML, filieres=[], langues=[], lieu='Turquie', format='Présentiel', themes=['Gouvernement'], force_tbc=True),
 'paris-saclay-idex-2027': dict(titre='Université Paris-Saclay : bourses IDEX de Master international', type='Bourse', niveaux=ML, filieres=[], langues=[], lieu='Île-de-France, France', format='Présentiel', themes=['France','Master'], force_tbc=True),
 'dli-2027': dict(titre='Deep Learning Indaba 2027 (10e édition)', type="École d'été", niveaux=ALL, filieres=[], langues=[], lieu='Afrique du Sud', format='Présentiel', themes=['Afrique','IA'], force_tbc=True),
 'emjm-mathsdisc-2027': dict(titre='Erasmus Mundus MATHS-DISC : modélisation et simulation (2027)', type='Bourse', niveaux=ML, filieres=['Mathématiques','Ingénierie','Physique / Sciences'], langues=EN, lieu='Italie, Allemagne et pays du consortium', format='Présentiel, mobilité', themes=['Erasmus Mundus','Maths']),
}
DROP = {'defi-num-pigier-2026': "Date limite connue seulement par une source secondaire (non confirmée sur le site officiel)."}

NEW = [
 dict(id='utwente-uts-2027', titre='University of Twente Scholarship (UTS) : Master 2027', organisation='University of Twente', type='Bourse', niveaux=ML, filieres=[], langues=EN,
      lieu='Enschede, Pays-Bas', format='Présentiel', themes=['Pays-Bas','Master'], ouverture='2026-10-15', date_limite='2027-04-01', heure_limite='16:00 CET',
      financement="De 3 000 € à 22 000 € pour un an (bourse partielle), prolongeable en 2e année sous conditions de réussite.",
      eligibilite=["Ressortissants des pays listés (le Bénin y figure), hors UE/EEE.","Être admis (même provisoirement) dans un Master éligible de l'UT débutant en septembre 2027.","Ne pas être éligible à un prêt étudiant néerlandais.","Bourse partielle : le candidat doit pouvoir financer le reste des frais."],
      documents=[], a_verifier=["Liste exacte des Masters éligibles : voir la page officielle."],
      url_officielle='https://www.utwente.nl/en/education/scholarship-finder/university-of-twente-scholarship/', url_candidature='https://www.utwente.nl/en/education/scholarship-finder/university-of-twente-scholarship/'),
 dict(id='emjm-geotech-2027', titre='Erasmus Mundus GeoTech : Master en technologies géospatiales (2027)', organisation='Consortium GeoTech (Münster, Castellón, Lisbonne)', type='Bourse', niveaux=['M1','M2','Diplômé·e'], filieres=[], langues=[],
      lieu='Allemagne, Espagne, Portugal', format='Présentiel, mobilité (18 mois)', themes=['Erasmus Mundus','Géospatial','Data'], ouverture=None, date_limite='2027-01-07', heure_limite='18:00 CET',
      financement="Environ 17 bourses Erasmus Mundus : 1 400 €/mois pendant 18 mois (25 200 € au total), frais de scolarité couverts, assurance incluse.",
      eligibilite=["Candidats de pays tiers non associés à Erasmus+ (dont le Bénin) : Licence obtenue au plus tard le 7 janvier 2027.","Ne pas avoir déjà reçu une bourse Erasmus Mundus Joint Master.","Mobilité obligatoire dans au moins deux pays du consortium."],
      documents=[], a_verifier=["Exigences linguistiques et filières acceptées : voir « Formal Requirements » sur le site."],
      url_officielle='https://mastergeotech.info/fees-fundings/erasmus-mundus-scholarships/', url_candidature='https://mastergeotech.info/how-to-apply/dates-and-deadlines/'),
 dict(id='emjm-cyberus-2027', titre='Erasmus Mundus CYBERUS : Master en cybersécurité (2027)', organisation='Consortium CYBERUS (Université Bretagne Sud, coordinateur)', type='Bourse', niveaux=ML, filieres=['Informatique','Ingénierie','Data / IA'], langues=[],
      lieu='France et pays partenaires', format='Présentiel, mobilité', themes=['Erasmus Mundus','Cybersécurité'], ouverture='2026-12-01', date_limite='2027-03-31', heure_limite=None,
      financement="Bourses Erasmus Mundus ouvertes aux étudiants de tous les pays (montants : voir le site officiel).",
      eligibilite=["Bourse Erasmus Mundus ouverte à toutes les nationalités, sauf anciens boursiers Erasmus Mundus.","Candidature possible si la Licence est obtenue au plus tard le 15 juillet 2027.","Programme à dominante technique (informatique ; génie électrique accepté selon le profil)."],
      documents=[], a_verifier=["Montant des bourses et exigences d'anglais : voir le site officiel."],
      url_officielle='https://master-cyberus.eu/', url_candidature='https://master-cyberus.eu/faq'),
 dict(id='28digital-master-2027', titre='28DIGITAL Master School (ex-EIT Digital) : Masters du numérique, période 1', organisation="28DIGITAL Master School (initiée par l'EIT)", type='Bourse', niveaux=ML, filieres=INFO, langues=EN,
      lieu='Europe (deux universités)', format='Présentiel, double diplôme', themes=['Europe','Data','IA','Cybersécurité'], ouverture='2026-10-30', date_limite='2027-01-31', heure_limite='23:59 CET',
      financement="Bourses disponibles (conditions et montants sur la page « Fees and Scholarships »).",
      eligibilite=["Licence complète et adaptée au domaine (les Licences de 180 ECTS sont étudiées au cas par cas).","Preuve de niveau d'anglais : tous les programmes sont enseignés en anglais.","La période 1 vise surtout les non-Européens qui doivent demander un titre de séjour."],
      documents=[], a_verifier=["Montants et critères des bourses : non lus en détail."],
      url_officielle='https://masterschool.28digital.eu/admissions', url_candidature='https://masterschool.28digital.eu/admissions'),
 dict(id='wbg-pioneers-2027', titre='Banque mondiale : stages « WBG Pioneers » (cycle printemps/été 2027)', organisation='Groupe de la Banque mondiale', type='Stage', niveaux=['L3','M1','M2'], filieres=[], langues=[],
      lieu='Selon le poste', format='Stage rémunéré', themes=['Développement','Institutions'], ouverture=None, date_limite=None, heure_limite=None,
      financement="Stage rémunéré (salaire horaire), selon la page officielle.",
      eligibilite=["Licence : être étudiant en dernière année.","Master ou doctorat : être étudiant en cours de cursus.","Au maximum 3 candidatures par personne.","Le cycle printemps/été ouvre ses candidatures en janvier-février (dates exactes non publiées)."],
      documents=["CV (2 pages max.)","Lettre de motivation (1 page max.)","Relevés de notes ou attestation d'inscription"], a_verifier=["Dates exactes du cycle 2027."],
      url_officielle='https://www.worldbank.org/en/about/careers/programs-and-internships/internship', url_candidature='https://www.worldbank.org/en/about/careers/programs-and-internships/internship'),
 dict(id='m2l-2027', titre='M2L 2027 : Mediterranean Machine Learning Summer School', organisation='M2L School', type="École d'été", niveaux=['M1','M2','Diplômé·e'], filieres=['Informatique','Mathématiques','Data / IA','Ingénierie'], langues=[],
      lieu='Barcelone, Espagne', format='Présentiel (30 août - 3 sept. 2027)', themes=['ML','Recherche'], ouverture=None, date_limite=None, heure_limite=None, financement=None,
      eligibilite=["Public visé : principalement des doctorants (voir le site pour les autres profils)."],
      documents=[], a_verifier=["Dates de candidature 2027 non publiées.","Frais et bourses non indiqués."],
      url_officielle='https://www.m2lschool.org/', url_candidature='https://www.m2lschool.org/'),
 dict(id='oxml-2027', titre='OxML 2027 : Oxford Machine Learning School', organisation='AI for Global Goals', type="École d'été", niveaux=['M1','M2','Diplômé·e'], filieres=['Informatique','Mathématiques','Data / IA','Ingénierie','Physique / Sciences'], langues=[],
      lieu='Oxford (Royaume-Uni) et en ligne', format='Juin et août 2027, hybride', themes=['ML','IA'], ouverture=None, date_limite=None, heure_limite=None,
      financement="Inscription payante (tarif étudiant de 200 £ à 1 000 £ selon le programme). Bourses couvrant uniquement les frais d'inscription (voyage et logement non couverts).",
      eligibilite=["Étudiants de Master ou doctorat, ingénieurs et professionnels ayant une solide base en maths, statistiques et programmation.","Le tarif étudiant demande une référence académique en cours de validité."],
      documents=[], a_verifier=["Date limite du formulaire de bourse non publiée."],
      url_officielle='https://www.oxfordml.school/faq', url_candidature='https://www.oxfordml.school/'),
]

def fund_summary(f):
    if isinstance(f, str): return f or None
    parts = []
    lab = {'scolarite':'Scolarité','allocation':'Allocation','hebergement':'Logement','transport':'Voyage','assurance':'Assurance','frais_candidature':'Candidature'}
    for k in ['scolarite','allocation','hebergement','transport','assurance','frais_candidature']:
        v = f.get(k)
        if not v or 'non confirm' in str(v).lower() or str(v).strip() in ('—','-','Sans objet'): continue
        parts.append(f"{lab[k]} : {v}")
    return ' · '.join(parts) or None

def statut(o):
    dl = o.get('date_limite')
    if not dl: return 'date_a_confirmer'
    d = datetime.date.fromisoformat(dl)
    if d <= TODAY: return 'cloture'
    op = o.get('ouverture')
    if op and datetime.date.fromisoformat(op) > TODAY: return 'bientot'
    return 'ouvert'

st = json.load(open(STATE))
items, dropped = [], []
for o in st['opportunities']:
    if o['id'] in DROP: dropped.append({'id':o['id'],'titre':o['name'],'raison':DROP[o['id']]}); continue
    ov = OV[o['id']]
    kf = o['key_facts']
    tbc = ov.get('force_tbc')
    iso = lambda s: s if (s and len(s)==10 and s[4]=='-') else None
    it = dict(id=o['id'], titre=ov['titre'], organisation=o['org'], type=ov['type'], niveaux=ov['niveaux'], filieres=ov['filieres'], langues=ov['langues'],
              lieu=ov['lieu'], format=ov['format'], themes=ov['themes'],
              ouverture=None if tbc else iso(o.get('opens')), date_limite=None if tbc else iso(o.get('deadline')),
              heure_limite=None if tbc else (o.get('deadline_time') if 'non confirm' not in (o.get('deadline_time') or '') else None),
              financement=fund_summary(kf.get('funding', {})),
              eligibilite=[e for e in kf.get('eligibility', [])],
              documents=kf.get('documents', []) or [],
              a_verifier=o.get('uncertain', []) or [],
              url_officielle=o['url'], url_candidature=o['apply_url'] if str(o.get('apply_url','')).startswith('http') else o['url'])
    if tbc and o.get('deadline') and iso(o.get('deadline')):
        it['a_verifier'] = it['a_verifier'] + [f"Date indicative issue des éditions précédentes ou d'une source secondaire ({o['deadline']}) : non publiée officiellement pour 2027."]
    items.append(it)
items += NEW
for it in items:
    it['statut'] = statut(it)
    it['verifie_le'] = VERIF
    it['sources'] = sorted(set([it['url_officielle'], it['url_candidature']]))
    it['pays_eligibles'] = None
items.sort(key=lambda x: (x['statut']=='cloture', x['date_limite'] is None, x['date_limite'] or '9999'))
out = {
  'meta': {'genere_le': VERIF, 'verifie_le': VERIF, 'fuseau': 'Africa/Porto-Novo', 'nb': len(items),
           'avertissement': "Informations relevées sur les pages officielles le 15 déc. 2026. Vérifie toujours sur le site officiel avant de candidater. Aucun montant ni aucune date n'est inventé : champ vide = non publié.",
           'statuts': {'ouvert':'Candidatures ouvertes','bientot':'Ouverture annoncée','date_a_confirmer':'Date à confirmer','cloture':'Clôturée'}},
  'opportunites': items,
  'ecartees': dropped + [{'id':e['id'],'titre':e['name'],'raison':e['reason']} for e in st.get('excluded', [])],
}
os.makedirs(os.path.join(ROOT,'data'), exist_ok=True)
json.dump(out, open(os.path.join(ROOT,'data','opportunites.json'),'w'), ensure_ascii=False, indent=1)
from collections import Counter
print(len(items), Counter(i['type'] for i in items), Counter(i['statut'] for i in items))

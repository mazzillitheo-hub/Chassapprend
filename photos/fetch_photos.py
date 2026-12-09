"""Télécharge une photo libre de droits par espèce depuis Wikimedia Commons, avec ses crédits.
Usage : python3 fetch_photos.py [--only clé1,clé2] [--override clé=File:Nom.jpg ...]
Écrit site/img/<clé>.webp, site/d-especes.js et review/contact.jpg (planche de contrôle)."""
import json, re, html, io, os, sys, time, urllib.parse
import requests
from PIL import Image, ImageDraw, ImageFont
Image.MAX_IMAGE_PIXELS = 130_000_000

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, 'site'); IMG = os.path.join(SITE, 'img'); REV = os.path.join(HERE, 'review')
os.makedirs(IMG, exist_ok=True); os.makedirs(REV, exist_ok=True)
S = requests.Session()
S.headers['User-Agent'] = 'PermisChasseRevision/1.1 (personal study app; https://claude.ai) python-requests'
WP = 'https://fr.wikipedia.org/w/api.php'; CM = 'https://commons.wikimedia.org/w/api.php'
CAT = json.load(open(os.path.join(HERE, 'species.json'), encoding='utf8'))
STATE = os.path.join(HERE, 'photos-state.json')
state = json.load(open(STATE, encoding='utf8')) if os.path.exists(STATE) else {}

args = sys.argv[1:]; only = None; overrides = {}
for i, a in enumerate(args):
    if a == '--only': only = set(args[i + 1].split(','))
    if a == '--override':
        for kv in args[i + 1:]:
            if kv.startswith('--'): break
            k, v = kv.split('=', 1); overrides[k] = v

def api(url, **p):
    p.update(format='json', formatversion='2')
    for attempt in range(40):
        r = S.get(url, params=p, timeout=30)
        if r.status_code == 429:
            time.sleep(max(10, int(r.headers.get('Retry-After', 0) or 0))); continue
        r.raise_for_status(); time.sleep(1.5); return r.json()
    r.raise_for_status()

def download(url):
    for attempt in range(7):
        r = S.get(url, timeout=60)
        if r.status_code == 429 or r.status_code >= 500:
            time.sleep(max(5, int(r.headers.get('Retry-After', 0) or 0))); continue
        r.raise_for_status(); return r.content
    r.raise_for_status()

def clean(h):
    t = re.sub(r'<[^>]+>', ' ', h or ''); t = html.unescape(t); t = re.sub(r'\s+', ' ', t).strip()
    return t[:90]

def lic_ok(name):
    n = (name or '').strip().lower()
    if 'nc' in n.split() or '-nc' in n or 'nd' in n.split() or '-nd' in n: return False
    return n.startswith('cc by') or n.startswith('cc0') or n.startswith('public domain') or n == 'pd'

def pageimages(titles):
    out = {}
    for i in range(0, len(titles), 20):
        d = api(WP, action='query', prop='pageimages', piprop='name', redirects=1, titles='|'.join(titles[i:i + 20]))
        q = d['query']; back = {}
        for n in q.get('normalized', []): back[n['to']] = n['from']
        for n in q.get('redirects', []): back[n['to']] = back.get(n['from'], n['from'])
        for p in q['pages']:
            src = back.get(p['title'], p['title'])
            if p.get('pageimage'): out[src] = 'File:' + p['pageimage'].replace('_', ' ')
    return out

def search(q):
    d = api(CM, action='query', list='search', srnamespace=6, srlimit=12, srsearch=q + ' filetype:bitmap')
    return [h['title'] for h in d['query']['search']]

def info(titles):
    res = {}
    for i in range(0, len(titles), 40):
        d = api(CM, action='query', prop='imageinfo', iiprop='url|size|mime|extmetadata', iiurlwidth=960,
                iiextmetadatafilter='Artist|LicenseShortName|LicenseUrl|Credit', titles='|'.join(titles[i:i + 40]))
        for p in d['query']['pages']:
            if p.get('imageinfo'): res[p['title']] = p['imageinfo'][0]
    return res

wp_titles = [e[6]['wp'] for e in CAT if 'wp' in e[6] and e[0] not in overrides and (not only or e[0] in only)
             and not (e[0] in state and os.path.exists(os.path.join(IMG, e[0] + '.webp')))]
pimg = pageimages(wp_titles) if wp_titles else {}
cands = {}
for key, n, lat, st, tag, cues, src in CAT:
    if only and key not in only: continue
    if key not in overrides and key in state and os.path.exists(os.path.join(IMG, key + '.webp')): continue
    if key in overrides: cands[key] = [overrides[key]]; continue
    c = []
    if 'wp' in src and src['wp'] in pimg: c.append(pimg[src['wp']])
    if 'q' in src or not c: c += search(src.get('q') or lat.split(' (')[0])
    cands[key] = c
allt = sorted({t for c in cands.values() for t in c})
inf = info(allt)

for key, n, lat, st, tag, cues, src in CAT:
    if key not in cands: continue
    chosen = None
    for t in cands[key]:
        ii = inf.get(t)
        if not ii or ii.get('mime') not in ('image/jpeg', 'image/png'): continue
        md = ii.get('extmetadata', {})
        lic = md.get('LicenseShortName', {}).get('value', '')
        if not lic_ok(lic) or ii.get('width', 0) < 640: continue
        if key not in overrides and (ii.get('size', 0) > 30_000_000 or ii.get('width', 0) * ii.get('height', 0) > 120_000_000): continue
        chosen = (t, ii, md, lic); break
    if not chosen:
        extra = [t for t in search(src.get('q') or lat.split(' (')[0]) if t not in cands[key]]
        inf.update(info(extra)) if extra else None
        for t in extra:
            ii = inf.get(t)
            if not ii or ii.get('mime') not in ('image/jpeg', 'image/png'): continue
            md = ii.get('extmetadata', {}); lic = md.get('LicenseShortName', {}).get('value', '')
            if not lic_ok(lic) or ii.get('width', 0) < 640 or ii.get('size', 0) > 30_000_000: continue
            chosen = (t, ii, md, lic); break
    if not chosen: print('AUCUNE PHOTO pour', key, cands[key][:3]); continue
    t, ii, md, lic = chosen
    url = ii.get('thumburl') or ii['url']  # vignette en taille standard, comme le demande Wikimedia
    try:
        raw = download(url)
    except Exception as ex:
        print('ÉCHEC téléchargement', key, t, ex); continue
    im = Image.open(io.BytesIO(raw)).convert('RGB'); im.thumbnail((960, 720), Image.LANCZOS)
    path = os.path.join(IMG, key + '.webp'); im.save(path, 'WEBP', quality=72, method=6)
    state[key] = {'title': t, 'w': im.width, 'h': im.height,
                  'a': clean(md.get('Artist', {}).get('value', '')) or 'Auteur inconnu',
                  'l': lic, 'u': md.get('LicenseUrl', {}).get('value', ''),
                  'p': 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(t.replace(' ', '_'))}
    print('OK', key, '|', t, '|', lic, '|', state[key]['a'], '|', os.path.getsize(path) // 1024, 'Ko')
    json.dump(state, open(STATE, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    time.sleep(1.0)

json.dump(state, open(STATE, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
# d-especes.js
SP = {}
for key, n, lat, st, tag, cues, src in CAT:
    s = state.get(key)
    if not s or not os.path.exists(os.path.join(IMG, key + '.webp')): continue
    SP[key] = {'n': n, 'lat': lat, 'st': st, 'tag': tag, 'cues': cues, 'f': 'img/' + key + '.webp', 'w': s['w'], 'h': s['h'],
               'cr': {'a': s['a'], 'l': s['l'], 'u': s['u'], 'p': s['p']}}
    if s.get('cr2'): SP[key]['cr2'] = s['cr2']  # encart incrusté dans la photo (ex. défenses du sanglier)
js = ('/* Espèces illustrées : photos de Wikimedia Commons sous licence libre, crédits ci-dessous (générés). */\n'
      'window.SPECIES=' + json.dumps(SP, ensure_ascii=False, indent=0).replace('</', '<\\/') + ';\n')
open(os.path.join(SITE, 'd-especes.js'), 'w', encoding='utf8').write(js)
print('espèces illustrées :', len(SP), '/', len(CAT))
# planche de contrôle
th = 220; cols = 6; keys = list(SP); rows = (len(keys) + cols - 1) // cols
sheet = Image.new('RGB', (cols * th, rows * (th + 26)), 'white'); dr = ImageDraw.Draw(sheet)
for i, k in enumerate(keys):
    im = Image.open(os.path.join(IMG, k + '.webp')); im.thumbnail((th, th))
    x, y = (i % cols) * th, (i // cols) * (th + 26)
    sheet.paste(im, (x + (th - im.width) // 2, y + (th - im.height) // 2)); dr.text((x + 4, y + th + 6), k, fill='black')
sheet.save(os.path.join(REV, 'contact.jpg'), quality=80)
print('planche :', os.path.join(REV, 'contact.jpg'))

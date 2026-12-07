# -*- coding: utf-8 -*-
"""فحص آلي: يعيد حساب الإجابة من نص المصحف ويقارنها بالإجابة المعلّمة."""
import json, glob, re
from collections import defaultdict
Q = json.load(open('/tmp/noor/upload/quran.json'))['surahs']
MARKS = re.compile('[\u0610-\u061A\u064B-\u065F\u06D6-\u06ED\u0640]')
def clean(s): return re.sub(r'\s+',' ',MARKS.sub('',s)).strip()
SUR = {s['name']: s for s in Q}
AY = {}
for s in Q:
    for i,a in enumerate(s['ayat'],1):
        AY[(s['name'],i)] = clean(a).split()
heads = {}
for s in Q:
    for i,a in enumerate(s['ayat'],1):
        w = AY[(s['name'],i)]
        heads[(s['name'],i)] = ' '.join(w[:5]) + ('…' if len(w)>5 else '')
occ = defaultdict(list)
for s in Q:
    for i in range(1, s['count']+1):
        for t in AY[(s['name'],i)]: occ[t].append((s['name'], i))

pats = [
 ('last', r'^في سورة (.+?)، ما آخر كلمة في الآية رقم (\d+)؟$'),
 ('first', r'^في سورة (.+?)، ما أول كلمة في الآية رقم (\d+)؟$'),
 ('afterpair', r'^في سورة (.+?)، الآية (\d+): ما الكلمة التي تأتي بعد «(\S+ \S+)»؟$'),
 ('after1', r'^في سورة (.+?)، الآية (\d+): ما الكلمة التي تأتي بعد «(.+)»؟$'),
 ('before1', r'^في سورة (.+?)، الآية (\d+): ما الكلمة التي تأتي قبل «(.+)»؟$'),
 ('after2', r'^في سورة (.+?)، الآية (\d+): ما الكلمتان اللتان تأتيان بعد «(.+)»؟$'),
 ('third', r'^في سورة (.+?)، ما الكلمة الثالثة في الآية رقم (\d+)؟$'),
 ('prelast', r'^في سورة (.+?)، ما الكلمة التي قبل الأخيرة في الآية رقم (\d+)؟$'),
 ('complete', r'^من سورة (.+?)، أكمل الآية رقم (\d+): «(.+) …»$'),
 ('next', r'^في سورة (.+?)، ما الآية التي تأتي بعد الآية رقم (\d+)؟$'),
 ('prev', r'^في سورة (.+?)، ما الآية التي تأتي قبل الآية رقم (\d+)؟$'),
 ('wsurah', r'^في أي سورة وردت كلمة «(.+)»؟$'),
 ('wayah', r'^في أي آية وردت كلمة «(.+)»؟$'),
]
def expected(kind, g):
    if kind == 'last': return AY[(g[0], int(g[1]))][-1]
    if kind == 'first': return AY[(g[0], int(g[1]))][0]
    if kind == 'third': return AY[(g[0], int(g[1]))][2]
    if kind == 'prelast': return AY[(g[0], int(g[1]))][-2]
    if kind == 'after1':
        w = AY[(g[0], int(g[1]))]; k = w.index(g[2]); return w[k+1]
    if kind == 'after1b':
        return None
    if kind == 'before1':
        w = AY[(g[0], int(g[1]))]; k = w.index(g[2]); return w[k-1]
    if kind == 'after2':
        w = AY[(g[0], int(g[1]))]; k = w.index(g[2]); return w[k+1]+' '+w[k+2]
    if kind == 'afterpair':
        a, b = g[2].split(' ', 1); w = AY[(g[0], int(g[1]))]; k = w.index(a); return w[k+2]
    if kind == 'complete':
        w = AY[(g[0], int(g[1]))]; stem = g[2]
        full = ' '.join(w)
        if not full.startswith(stem): return None
        return full[len(stem):].strip()
    if kind == 'next':
        n = int(g[1]); return heads[(g[0], n+1)] if n+1 <= SUR[g[0]]['count'] else None
    if kind == 'prev':
        n = int(g[1]); return heads[(g[0], n-1)] if n-1 >= 1 else None
    if kind == 'wsurah':
        v = occ.get(g[0], []); return v[0][0] if len(v) == 1 else None
    if kind == 'wayah':
        v = occ.get(g[0], []); return heads[v[0]] if len(v) == 1 else None
    return None

bad = []; checked = 0; unknown = 0
files = sorted(glob.glob('/tmp/noor/upload/quiz-*.json'))
for p in files:
    d = json.load(open(p)); qs = d if isinstance(d, list) else d.get('q', [])
    for x in qs:
        q = x['q']; hit = None
        for kind, pat in pats:
            m = re.match(pat, q)
            if m: hit = (kind, m.groups()); break
        if not hit: unknown += 1; continue
        kind, g = hit
        try:
            exp = expected(kind, g)
        except Exception as e:
            bad.append((q, 'EXC:'+str(e)[:40])); continue
        if exp is None: bad.append((q, 'UNRESOLVED')); continue
        ans = x['o'][x['a']]
        checked += 1
        if ans != exp: bad.append((q, 'ans='+ans[:40]+' exp='+exp[:40]))
print('checked', checked, 'unverified-other-templates', unknown, 'mismatches', len(bad))
for q, r in bad[:15]: print(' BAD:', q[:90], '|', r)

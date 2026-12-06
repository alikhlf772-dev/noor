# -*- coding: utf-8 -*-
"""يولّد أسئلة «فكر وجاوب» من ملفات البيانات: seerah/sahaba/prophets/mothers/quran_stories.
كل سؤال له 4 اختيارات وشرح وسطر مصدر مأخوذ من ملف البيانات.
أي معلومة مكرّرة بين أكثر من عنصر تُستبعد أسئلتها (لأن أكثر من إجابة تصبح صحيحة)."""
import json, random
from collections import Counter
D = '/tmp/noor/quizsrc/'
rnd = random.Random(2027)
L = lambda f: json.load(open(D + f))
SE, SA, PR, MO, ST = L('seerah.json'), L('sahaba.json'), L('prophets.json'), L('mothers.json'), L('quran_stories.json')
out = []
def S(p, k=3):
    p = list(dict.fromkeys([x for x in p if x]))
    return rnd.sample(p, k) if len(p) >= k else []
def add(t, q, o, e, s):
    o = list(dict.fromkeys(o))
    if len(o) != 4: return
    c = o[0]; rnd.shuffle(o)
    out.append({'t': t, 'q': q, 'o': o, 'a': o.index(c), 'e': e, 's': s})
ev = SE['events']; yrs = Counter(x['y'] for x in ev)
for e in ev:
    add('seerah', 'في أي سنة هجرية كانت ' + e['n'] + '؟',
        [str(e['y'])] + S([str(y) for y in range(1, 12) if y != e['y']]),
        e['n'] + ' كانت في السنة ' + str(e['y']) + ' للهجرة، و' + e['r'] + '.', SE['source'])
    add('seerah', 'أين كانت ' + e['n'] + '؟', [e['p']] + S([x['p'] for x in ev if x['p'] != e['p']]),
        'كانت ' + e['n'] + ' في ' + e['p'] + '.', SE['source'])
    add('seerah', 'ما نتيجة ' + e['n'] + '؟', [e['r']] + S([x['r'] for x in ev if x['r'] != e['r']]),
        'نتيجتها: ' + e['r'] + '، سنة ' + str(e['y']) + ' هـ.', SE['source'])
    if e['l'] and e['l'] != 'النبي ﷺ' and sum(1 for x in ev if x['l'] == e['l']) == 1:
        add('seerah', 'من قاد ' + e['n'] + '؟', [e['l']] + S([x['l'] for x in ev if x['l'] and x['l'] != e['l']]),
            'قادها ' + e['l'] + '، و' + e['r'] + '.', SE['source'])
for y, c in yrs.items():
    if c == 1:
        n = [x['n'] for x in ev if x['y'] == y][0]
        add('seerah', 'ما الحدث الذي كان في السنة ' + str(y) + ' للهجرة؟',
            [n] + S([x['n'] for x in ev if x['y'] != y]), 'في سنة ' + str(y) + ' هـ كانت ' + n + '.', SE['source'])
mk, md = SE['early_muslims_makkah'], SE['medinah_converts']
for p in mk: add('seerah', 'أي هؤلاء أسلم بمكة من السابقين قبل الهجرة؟', [p] + S(md), p + ' رضي الله عنه من السابقين إلى الإسلام بمكة.', SE['source'])
for p in md: add('seerah', 'أي هؤلاء من الأنصار الذين أسلموا بالمدينة؟', [p] + S(mk), p + ' رضي الله عنه من الأنصار الذين أسلموا بالمدينة.', SE['source'])
pp = SA['people']; lq = Counter(x['l'] for x in pp); fc = Counter(x['f'] for x in pp)
for x in pp:
    fem = x.get('g') == 'f'
    hon = 'رضي الله عنها' if fem else 'رضي الله عنه'
    who = 'الصحابية' if fem else 'الصحابي'
    rel2 = 'التي' if fem else 'الذي'
    prn = ('المشهورة بأنها ' if fem else 'المشهور بأنه ')
    if lq[x['l']] == 1 and x['l'] and 'العشرة' not in x['l']:
        add('sahaba', 'من ' + who + ' ' + rel2 + ' لُقّب بـ«' + x['l'] + '»؟', [x['n']] + S([y['n'] for y in pp if y['n'] != x['n']]),
            x['n'] + ' ' + hon + ' لُقّب بـ«' + x['l'] + '»، و' + x['f'] + '.', SA['source'])
        add('sahaba', 'بماذا لُقّب ' + x['n'] + ' ' + hon + '؟', [x['l']] + S([y['l'] for y in pp if y['l'] != x['l'] and y['l']]),
            'لُقّب ' + x['n'] + ' بـ«' + x['l'] + '».', SA['source'])
    if fc[x['f']] == 1:
        add('sahaba', 'من ' + who + ' ' + prn + x['f'] + '؟', [x['n']] + S([y['n'] for y in pp if y['n'] != x['n']]),
            x['n'] + ' ' + hon + '، و' + x['f'] + '.', SA['source'])
rl = Counter(x.get('rel','') for x in pp)
for x in pp:
    r = (x.get('rel') or '').strip()
    if not r or rl[r] != 1 or len(r) < 12: continue
    fem = x.get('g') == 'f'
    who = 'الصحابية' if fem else 'الصحابي'
    prn = 'التي' if fem else 'الذي'
    ana = 'بأنها' if fem else 'بأنه'
    hon = 'رضي الله عنها' if fem else 'رضي الله عنه'
    add('sahaba', 'من ' + who + ' ' + prn + ' يُعرف ' + ana + ' ' + r + '؟',
        [x['n']] + S([y['n'] for y in pp if y['n'] != x['n']]),
        x['n'] + ' ' + hon + '، و' + x['f'] + '.', SA['source'])
pr = PR['people']; mc = Counter(x['m'] for x in pr); pc = Counter(x['p'] for x in pr)
for x in pr:
    if pc[x['p']] == 1:
        add('anbiya', 'من النبي الذي أُرسل إلى ' + x['p'] + '؟', [x['n']] + S([y['n'] for y in pr if y['n'] != x['n']]),
            'الذي أُرسل إلى ' + x['p'] + ' هو ' + x['n'] + ' عليه السلام.', PR['source'])
        add('anbiya', 'إلى أي قوم أُرسل ' + x['n'] + ' عليه السلام؟', [x['p']] + S([y['p'] for y in pr if y['p'] != x['p']]),
            'أُرسل ' + x['n'] + ' إلى ' + x['p'] + '.', PR['source'])
    if mc[x['m']] == 1:
        add('anbiya', 'من النبي الذي ارتبطت به هذه المعجزة: ' + x['m'] + '؟', [x['n']] + S([y['n'] for y in pr if y['n'] != x['n']]),
            x['n'] + ' عليه السلام كانت من آياته ' + x['m'] + '.', PR['source'])
    if x['b']:
        add('anbiya', 'ما الكتاب الذي أُنزل على ' + x['n'] + ' عليه السلام؟',
            [x['b']] + S([b for b in ['التوراة', 'الإنجيل', 'الزبور', 'الصحف', 'القرآن'] if b != x['b']]),
            'أُنزل ' + x['b'] + ' على ' + x['n'] + '.', PR['source'])
mo = MO['women']
for x in mo:
    add('seerah', 'من أم المؤمنين ' + x['rel'] + '؟', [x['n']] + S([y['n'] for y in mo if y['n'] != x['n']]),
        'هي ' + x['n'] + ' رضي الله عنها، و' + x['f'] + '.', MO['source'])
    add('seerah', 'أي أمهات المؤمنين يُقال عنها: «' + x['f'] + '»؟', [x['n']] + S([y['n'] for y in mo if y['n'] != x['n']]),
        'هي ' + x['n'] + ' رضي الله عنها، ' + x['rel'] + '.', MO['source'])
bt = SE.get('battles', [])
ALLN = sorted(set([str(x['m']) for x in bt if x.get('m')] + [str(x['e']) for x in bt if x.get('e')]))
for b in bt:
    if b.get('m'):
        add('seerah', 'كم كان عدد المسلمين في ' + b['n'] + '؟', [str(b['m'])] + S([v for v in ALLN if v != str(b['m'])]),
            'كان عدد المسلمين في ' + b['n'] + ' نحو ' + str(b['m']) + '، سنة ' + str(b['y']) + ' هـ.', SE['source'])
    if b.get('e'):
        add('seerah', 'كم كان عدد المشركين في ' + b['n'] + '؟', [str(b['e'])] + S([v for v in ALLN if v != str(b['e'])]),
            'كان عدد المشركين في ' + b['n'] + ' نحو ' + str(b['e']) + '.', SE['source'])
ss = ST['stories']; sc = Counter(x['s'] for x in ss)
for x in ss:
    add('quran', 'في أي سورة وردت قصة ' + x['t'] + '؟', [x['s']] + S([y['s'] for y in ss if y['s'] != x['s']]),
        'قصة ' + x['t'] + ' في سورة ' + x['s'] + '، و' + x['e'] + '.', ST['source'] + '، ' + x['s'])
    add('quran', 'ما نهاية قصة ' + x['t'] + ' كما في القرآن؟', [x['e']] + S([y['e'] for y in ss if y['e'] != x['e']]),
        x['t'] + ': ' + x['e'] + ' — سورة ' + x['s'] + '.', ST['source'] + '، ' + x['s'])
    if sc[x['s']] == 1:
        add('quran', 'أي هذه القصص وردت في سورة ' + x['s'] + '؟', [x['t']] + S([y['t'] for y in ss if y['s'] != x['s']]),
            'قصة ' + x['t'] + ' في سورة ' + x['s'] + '.', ST['source'] + '، ' + x['s'])
seen = set(); fin = []
for x in out:
    if x['q'] in seen: continue
    seen.add(x['q']); fin.append(x)
json.dump(fin, open(D + 'banks_q.json', 'w'), ensure_ascii=False)
print('generated', len(fin), Counter(x['t'] for x in fin))

# -*- coding: utf-8 -*-
"""يولّد أسئلة «الأذكار» من ملف الأذكار المستخدم في التطبيق (حصن المسلم)."""
import json, random, re
from collections import Counter
rnd = random.Random(4321)
D = json.load(open('/tmp/noor/upload/adhkar.json'))
SRC = 'حصن المسلم (ملف الأذكار داخل التطبيق)'
cats = []
for g in D['groups']:
    for c in g.get('cats', []):
        items = [i['t'] for i in c.get('items', []) if i.get('t')]
        if items: cats.append({'g': g['title'], 'c': c['title'], 't': items[0]})
def head(t, n=8):
    w = re.sub(r'\s+', ' ', t).split()
    return ' '.join(w[:n]) + ('…' if len(w) > n else '')
out = []
def add(q, o, e, s):
    o = list(dict.fromkeys(o))
    if len(o) != 4: return
    c = o[0]; rnd.shuffle(o)
    out.append({'t': 'adhkar', 'q': q, 'o': o, 'a': o.index(c), 'e': e, 's': s})
titles = [c['c'] for c in cats]
heads = [head(c['t']) for c in cats]
hc = Counter(heads)
for c in cats:
    h = head(c['t'])
    add('ما الذكر الذي يُقال في ' + c['c'] + '؟', [h] + rnd.sample([x for x in heads if x != h], 3),
        'الذكر في باب «' + c['c'] + '» يبدأ بـ: «' + h + '»، وهو من أذكار ' + c['g'] + '.', SRC + ' — باب: ' + c['c'])
    if hc[h] == 1:
        add('في أي باب من أبواب الأذكار يُقال هذا الذكر: «' + h + '»؟',
            [c['c']] + rnd.sample([x for x in titles if x != c['c']], 3),
            'هذا الذكر من باب «' + c['c'] + '» ضمن ' + c['g'] + '.', SRC + ' — باب: ' + c['c'])
json.dump(out, open('/tmp/noor/quizsrc/adhkar_q.json', 'w'), ensure_ascii=False)
print('cats', len(cats), 'questions', len(out))

# -*- coding: utf-8 -*-
"""يدمج أسئلة القرآن القديمة (T1-T7) مع الجديدة (qgen_big) ويعيد تقسيم الشاردات."""
import json, glob, random, os
rnd = random.Random(20261207)
old = []
for p in sorted(glob.glob('/tmp/noor/upload/quiz-*.json')):
    d = json.load(open(p))
    qs = d if isinstance(d, list) else d.get('q', [])
    for x in qs:
        if x.get('t') == 'quran':
            old.append({'t':'quran','q':x['q'],'o':x['o'],'a':x['a'],'e':x['e'],'s':x.get('s','')})
new = json.load(open('/tmp/noor/src/qgen_out.json'))
seen = set(); allq = []
for x in old + new:
    q = x['q'].strip()
    if q in seen: continue
    if len(set(x['o'])) != 4: continue
    if not (0 <= x['a'] < 4): continue
    seen.add(q)
    allq.append(x)
rnd.shuffle(allq)
SH = 3000
shards = []
for k in range(0, len(allq), SH):
    part = allq[k:k+SH]
    for j, x in enumerate(part): x['id'] = 'g%d' % (k + j + 1)
    name = 'quiz-%02d.json' % (k // SH + 1)
    json.dump({'q': part}, open('/tmp/noor/upload/' + name, 'w'), ensure_ascii=False, separators=(',', ':'))
    shards.append(name)
    print(name, len(part), os.path.getsize('/tmp/noor/upload/' + name)//1024, 'KB')
json.dump({'shards': shards, 'gen': len(allq)}, open('/tmp/noor/src/shards.json', 'w'), ensure_ascii=False)
print('old', len(old), 'new', len(new), 'merged', len(allq), 'shards', len(shards))

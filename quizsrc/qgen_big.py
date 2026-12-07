# -*- coding: utf-8 -*-
"""مولّد أسئلة القرآن الكبير — كل الإجابات محسوبة من نص المصحف."""
import json, re, random, os, glob, sys
rnd = random.Random(20261207)
Q = json.load(open('/tmp/noor/upload/quran.json'))['surahs']
MARKS = re.compile('[\u0610-\u061A\u064B-\u065F\u06D6-\u06ED\u0640]')
def clean(s): return re.sub(r'\s+',' ',MARKS.sub('',s)).strip()
SUR = {s['n']: s for s in Q}
AY = {}   # (surah, ayah) -> [words]
for s in Q:
    for i,a in enumerate(s['ayat'],1):
        AY[(s['n'],i)] = clean(a).split()
NAMES = [s['name'] for s in Q]
PARTS = {'و','ف','ثم','يا','ايها','أيها','قال','قالوا','ان','إن','انا','إنا','لا','ما','هو','هي','من','في','علي','على','الا','ألا'}
CAP = 60
CAP_POS = 150
CAP_AYA = 100
out = []
def add(q, opts, correct, e, src):
    o = [correct] + [x for x in opts if x != correct]
    if len(set(o)) != 4: return False
    if any(not str(x).strip() for x in o): return False
    rnd.shuffle(o)
    out.append({'t':'quran','q':q,'o':o,'a':o.index(correct),'e':e,'s':src})
    return True
def pick_distinct(correct, pool, k=3):
    seen = {correct}; res = []
    for x in pool:
        if x in seen: continue
        seen.add(x); res.append(x)
        if len(res) == k: return res
    return None
def surah_tokens(n):
    toks = []
    for i,a in enumerate(SUR[n]['ayat'],1):
        toks.extend(AY[(n,i)])
    return toks

# ---------- قالب 1: آخر كلمة في الآية ----------
for s in Q:
    n = s['n']; used = 0
    ends = [AY[(n,i)][-1] for i in range(1, s['count']+1)]
    for i in range(1, s['count']+1):
        if used >= CAP: break
        w = AY[(n,i)]
        if len(w) < 3 or len(w[-1]) < 3: continue
        ds = pick_distinct(w[-1], rnd.sample(ends, len(ends)))
        if not ds: continue
        if add('في سورة '+s['name']+'، ما آخر كلمة في الآية رقم '+str(i)+'؟', ds, w[-1],
               'آخر الآية '+str(i)+' من سورة '+s['name']+' هو: «'+w[-1]+'».',
               'مصحف التنزيل، '+s['name']+': '+str(i)):
            used += 1

# ---------- قالب 2: أول كلمة في الآية ----------
for s in Q:
    n = s['n']; used = 0
    firsts = [AY[(n,i)][0] for i in range(1, s['count']+1)]
    for i in range(1, s['count']+1):
        if used >= CAP: break
        w = AY[(n,i)]
        if len(w) < 4 or len(w[0]) < 4 or w[0] in PARTS: continue
        ds = pick_distinct(w[0], rnd.sample(firsts, len(firsts)))
        if not ds: continue
        if add('في سورة '+s['name']+'، ما أول كلمة في الآية رقم '+str(i)+'؟', ds, w[0],
               'أول الآية '+str(i)+' من سورة '+s['name']+' هو: «'+w[0]+'».',
               'مصحف التنزيل، '+s['name']+': '+str(i)):
            used += 1

# ---------- قالب 3: الكلمة التي تأتي بعد ----------
for s in Q:
    n = s['n']; used = 0; CAPL = CAP_POS
    toks = surah_tokens(n)
    for i in range(1, s['count']+1):
        if used >= CAPL: break
        w = AY[(n,i)]
        for k in range(len(w)-1):
            if used >= CAPL: break
            if len(w[k]) < 3 or len(w[k+1]) < 3: continue
            if w.count(w[k]) != 1: continue          # الكلمة المفتاحية مرة واحدة في الآية
            ds = pick_distinct(w[k+1], rnd.sample(toks, min(len(toks), 400)))
            if not ds: continue
            if add('في سورة '+s['name']+'، الآية '+str(i)+': ما الكلمة التي تأتي بعد «'+w[k]+'»؟', ds, w[k+1],
                   'الآية: «'+' '.join(w)+'» — وبعد «'+w[k]+'» تأتي «'+w[k+1]+'».',
                   'مصحف التنزيل، '+s['name']+': '+str(i)):
                used += 1

# ---------- قالب 4: الكلمة التي تأتي قبل ----------
for s in Q:
    n = s['n']; used = 0; CAPL = CAP_POS
    toks = surah_tokens(n)
    for i in range(1, s['count']+1):
        if used >= CAPL: break
        w = AY[(n,i)]
        for k in range(1, len(w)):
            if used >= CAPL: break
            if len(w[k]) < 3 or len(w[k-1]) < 3: continue
            if w.count(w[k]) != 1: continue
            ds = pick_distinct(w[k-1], rnd.sample(toks, min(len(toks), 400)))
            if not ds: continue
            if add('في سورة '+s['name']+'، الآية '+str(i)+': ما الكلمة التي تأتي قبل «'+w[k]+'»؟', ds, w[k-1],
                   'الآية: «'+' '.join(w)+'» — وقبل «'+w[k]+'» تأتي «'+w[k-1]+'».',
                   'مصحف التنزيل، '+s['name']+': '+str(i)):
                used += 1


# ---------- قالب 5: الكلمتان اللتان تأتيان بعد ----------
for s in Q:
    n = s['n']; used = 0; CAPL = CAP_POS
    w_all = surah_tokens(n)
    bigrams = [' '.join(w_all[k:k+2]) for k in range(len(w_all)-1) if len(w_all[k])>=3 and len(w_all[k+1])>=3]
    for i in range(1, s['count']+1):
        if used >= CAPL: break
        w = AY[(n,i)]
        for k in range(len(w)-2):
            if used >= CAPL: break
            if len(w[k])<3 or len(w[k+1])<3 or len(w[k+2])<3: continue
            if w.count(w[k])!=1: continue
            corr = w[k+1]+' '+w[k+2]
            ds = pick_distinct(corr, rnd.sample(bigrams, min(len(bigrams),400)))
            if not ds: continue
            if add('في سورة '+s['name']+'، الآية '+str(i)+': ما الكلمتان اللتان تأتيان بعد «'+w[k]+'»؟', ds, corr,
                   'الآية: «'+' '.join(w)+'» — وبعد «'+w[k]+'» تأتي «'+corr+'».',
                   'مصحف التنزيل، '+s['name']+': '+str(i)):
                used += 1

# ---------- قالب 7 و8: كلمات تظهر مرة واحدة في القرآن ----------
from collections import defaultdict
occ = defaultdict(list)
for s in Q:
    for i in range(1, s['count']+1):
        for t in AY[(s['n'],i)]:
            occ[t].append((s['n'], i))
uniq = [t for t,v in occ.items() if len(v) == 1 and len(t) >= 4]
rnd.shuffle(uniq)
heads = {}
for s in Q:
    for i in range(1, s['count']+1):
        ww = AY[(s['n'],i)]
        heads[(s['n'],i)] = ' '.join(ww[:5]) + ('…' if len(ww)>5 else '')
for t in uniq:
    n, i = occ[t][0]
    nm = SUR[n]['name']
    ds = pick_distinct(nm, rnd.sample(NAMES, len(NAMES)))
    if ds:
        add('في أي سورة وردت كلمة «'+t+'»؟', ds, nm,
            'كلمة «'+t+'» وردت في سورة '+nm+'، الآية '+str(i)+'.',
            'مصحف التنزيل، '+nm+': '+str(i))
    pool = []
    tries = 0
    while len(pool) < 3 and tries < 200:
        tries += 1
        s2 = SUR[rnd.randint(1,114)]
        j = rnd.randint(1, s2['count'])
        if (s2['n'], j) == (n, i): continue
        h = heads[(s2['n'], j)]
        if h != heads[(n,i)] and h not in pool: pool.append(h)
    if len(pool) == 3:
        add('في أي آية وردت كلمة «'+t+'»؟', pool, heads[(n,i)],
            'وردت في سورة '+nm+'، الآية '+str(i)+': «'+' '.join(AY[(n,i)])+'».',
            'مصحف التنزيل، '+nm+': '+str(i))

# ---------- قالب 9: الآية التي بعد الآية / قبلها ----------
for s in Q:
    n = s['n']; used_b = 0; used_a = 0; CAPL = CAP_AYA
    if s['count'] < 5: continue
    for i in range(1, s['count']+1):
        if used_b >= CAPL and used_a >= CAPL: break
        if used_b < CAPL and i+1 <= s['count']:
            corr = heads[(n,i+1)]
            ds = []
            for _ in range(60):
                s2 = SUR[rnd.randint(1,114)]; j = rnd.randint(1, s2['count'])
                h = heads[(s2['n'],j)]
                if h != corr and h not in ds: ds.append(h)
                if len(ds) == 3: break
            if len(ds) == 3:
                if add('في سورة '+s['name']+'، ما الآية التي تأتي بعد الآية رقم '+str(i)+'؟', ds, corr,
                       'الآية التي بعد الآية '+str(i)+' هي الآية '+str(i+1)+': «'+' '.join(AY[(n,i+1)])+'».',
                       'مصحف التنزيل، '+s['name']+': '+str(i+1)):
                    used_b += 1
        if used_a < CAPL and i-1 >= 1:
            corr = heads[(n,i-1)]
            ds = []
            for _ in range(60):
                s2 = SUR[rnd.randint(1,114)]; j = rnd.randint(1, s2['count'])
                h = heads[(s2['n'],j)]
                if h != corr and h not in ds: ds.append(h)
                if len(ds) == 3: break
            if len(ds) == 3:
                if add('في سورة '+s['name']+'، ما الآية التي تأتي قبل الآية رقم '+str(i)+'؟', ds, corr,
                       'الآية التي قبل الآية '+str(i)+' هي الآية '+str(i-1)+': «'+' '.join(AY[(n,i-1)])+'».',
                       'مصحف التنزيل، '+s['name']+': '+str(i-1)):
                    used_a += 1


# ---------- قالب 10: الكلمة الثالثة في الآية ----------
for s in Q:
    n = s['n']; used = 0
    third = [AY[(n,i)][2] for i in range(1, s['count']+1) if len(AY[(n,i)]) >= 3]
    for i in range(1, s['count']+1):
        if used >= CAP: break
        w = AY[(n,i)]
        if len(w) < 5 or len(w[2]) < 3: continue
        ds = pick_distinct(w[2], rnd.sample(third, len(third)))
        if not ds: continue
        if add('في سورة '+s['name']+'، ما الكلمة الثالثة في الآية رقم '+str(i)+'؟', ds, w[2],
               'الآية '+str(i)+': «'+' '.join(w)+'» — والكلمة الثالثة فيها «'+w[2]+'».',
               'مصحف التنزيل، '+s['name']+': '+str(i)):
            used += 1

# ---------- قالب 11: الكلمة قبل الأخيرة ----------
for s in Q:
    n = s['n']; used = 0
    pre = [AY[(n,i)][-2] for i in range(1, s['count']+1) if len(AY[(n,i)]) >= 3]
    for i in range(1, s['count']+1):
        if used >= CAP: break
        w = AY[(n,i)]
        if len(w) < 5 or len(w[-2]) < 3: continue
        ds = pick_distinct(w[-2], rnd.sample(pre, len(pre)))
        if not ds: continue
        if add('في سورة '+s['name']+'، ما الكلمة التي قبل الأخيرة في الآية رقم '+str(i)+'؟', ds, w[-2],
               'الآية '+str(i)+': «'+' '.join(w)+'» — والتي قبل الأخيرة فيها «'+w[-2]+'».',
               'مصحف التنزيل، '+s['name']+': '+str(i)):
            used += 1

# ---------- قالب 12: الكلمة التي تأتي بعد كلمتين ----------
for s in Q:
    n = s['n']; used = 0; CAPL = CAP_POS
    toks = surah_tokens(n)
    for i in range(1, s['count']+1):
        if used >= CAPL: break
        w = AY[(n,i)]
        for k in range(len(w)-2):
            if used >= CAPL: break
            if len(w[k])<3 or len(w[k+1])<3 or len(w[k+2])<3: continue
            key = w[k]+' '+w[k+1]
            if w.count(w[k]) != 1: continue
            ds = pick_distinct(w[k+2], rnd.sample(toks, min(len(toks), 400)))
            if not ds: continue
            if add('في سورة '+s['name']+'، الآية '+str(i)+': ما الكلمة التي تأتي بعد «'+key+'»؟', ds, w[k+2],
                   'الآية: «'+' '.join(w)+'» — وبعد «'+key+'» تأتي «'+w[k+2]+'».',
                   'مصحف التنزيل، '+s['name']+': '+str(i)):
                used += 1

# ---------- قالب 13: أكمل الآية من سورة ----------
for s in Q:
    n = s['n']; used = 0
    tails = []
    for i in range(1, s['count']+1):
        w = AY[(n,i)]
        if len(w) >= 6: tails.append(' '.join(w[max(3,len(w)//2):]))
    if len(tails) < 4: continue
    for i in range(1, s['count']+1):
        if used >= CAP: break
        w = AY[(n,i)]
        if len(w) < 6: continue
        cut = max(3, len(w)//2)
        stem = ' '.join(w[:cut]); corr = ' '.join(w[cut:])
        ds = pick_distinct(corr, rnd.sample(tails, len(tails)))
        if not ds: continue
        if add('من سورة '+s['name']+'، أكمل الآية رقم '+str(i)+': «'+stem+' …»', ds, corr,
               'تمام الآية '+str(i)+': «'+' '.join(w)+'».',
               'مصحف التنزيل، '+s['name']+': '+str(i)):
            used += 1

print('new generated', len(out))
json.dump(out, open('/tmp/noor/src/qgen_out.json','w'), ensure_ascii=False)

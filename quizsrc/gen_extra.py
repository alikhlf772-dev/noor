# -*- coding: utf-8 -*-
# أسئلة قرآنية إضافية من بيانات ثابتة (مواضع السجود، الحروف المقطعة، السور المكية/المدنية)
import json, random, re
rnd = random.Random(7)
Q = json.load(open('/tmp/noor/upload/quran.json'))['surahs']
by = {s['n']: s for s in Q}
MK = re.compile('[\u0610-\u061A\u064B-\u065F\u06D6-\u06ED\u0640]')
def clean(s): return re.sub(r'\s+', ' ', MK.sub('', s)).strip()
nm = lambda n: by[n]['name']
out = []
def add(t, q, opts, e, s):
    o = opts[:]; c = o[0]; rnd.shuffle(o)
    out.append({'t': t, 'q': q, 'o': o, 'a': o.index(c), 'e': e, 's': s})
SAJDA = [(7,206),(13,15),(16,50),(17,109),(19,58),(22,18),(22,77),(25,60),(27,26),(32,15),(38,24),(41,38),(53,62),(84,21),(96,19)]
for n, i in SAJDA:
    ay = clean(by[n]['ayat'][i-1]); w = ay.split()
    head = ' '.join(w[:6]) + ('…' if len(w) > 6 else '')
    others = [x for x in by if x not in [a for a, _ in SAJDA]]
    add('quran', 'في أي سورة موضع سجدة التلاوة الذي فيه: «' + head + '»؟',
        [nm(n)] + [nm(x) for x in rnd.sample(others, 3)],
        'موضع سجدة تلاوة في سورة ' + nm(n) + '، الآية ' + str(i) + ' (من مواضع السجود الخمسة عشر عند الجمهور).',
        'مصحف التنزيل، ' + nm(n) + ': ' + str(i) + '؛ وكتب الفقه (الجمهور)')
sj = sorted(set(n for n, _ in SAJDA))
add('quran', 'كم عدد مواضع سجود التلاوة في القرآن عند الجمهور؟', ['خمسة عشر موضعًا', 'أربعة عشر موضعًا', 'عشرة مواضع', 'عشرون موضعًا'],
    'عدّها الجمهور خمسة عشر موضعًا، وبعضهم يعدّ أربعة عشر.', 'كتب الفقه (الجمهور، وفيها خلاف)')
HURUF = [2,3,7,10,11,12,13,14,15,19,20,26,27,28,29,30,31,32,36,38,40,41,42,43,44,45,46,50,68]
from collections import Counter
cnt = Counter(clean(by[n]['ayat'][0]) for n in HURUF)
for n in HURUF:
    f = clean(by[n]['ayat'][0])
    if cnt[f] != 1: continue
    add('quran', 'ما السورة التي تبدأ بقوله تعالى «' + f + '»؟',
        [nm(n)] + [nm(x) for x in rnd.sample([k for k in by if k not in HURUF], 3)],
        'سورة ' + nm(n) + ' تفتتح بحروف مقطعة، وهي ' + f + '.', 'مصحف التنزيل، ' + nm(n) + ': 1')
add('quran', 'كم عدد السور التي تبدأ بحروف مقطعة؟', ['تسع وعشرون سورة', 'أربع عشرة سورة', 'سبع وعشرون سورة', 'ثلاثون سورة'],
    'تسع وعشرون سورة تبدأ بحروف مقطعة.', 'مصحف التنزيل')
json.dump(out, open('/tmp/noor/src/extra_quran.json', 'w'), ensure_ascii=False)
print(len(out))

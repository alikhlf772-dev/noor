# -*- coding: utf-8 -*-
import json, sys, random
sys.path.insert(0,'/tmp/noor/src')
from c_quiz1 import QUIZ1
from c_quiz2 import QUIZ2
from c_quiz3 import QUIZ3
from c_quiz4 import QUIZ4
from c_quiz5 import QUIZ5
from c_quiz6 import QUIZ6
from c_quiz7 import QUIZ7
from c_quiz8 import Q8
from c_quiz9 import Q9
from c_quiz10 import Q10
from c_quiz11 import Q11
EXTRA=json.load(open('/tmp/noor/src/extra_quran.json'))
PEOPLE=json.load(open('/tmp/noor/src/people_q.json'))
BANKS=json.load(open('/tmp/noor/quizsrc/banks_q.json'))
ADHKAR_Q=json.load(open('/tmp/noor/quizsrc/adhkar_q.json'))
TOP={'quran':'القرآن وعلومه','aqida':'العقيدة','salah':'الصلاة','taharah':'الطهارة',
 'siyam':'الصيام','zakah':'الزكاة','hajj':'الحج','seerah':'السيرة النبوية',
 'sahaba':'الصحابة','anbiya':'الأنبياء','akhlaq':'الأخلاق والآداب','adhkar':'الأذكار','fiqh':'الفقه والمعاملات'}
sh=json.load(open('/tmp/noor/src/shards.json'))
rnd=random.Random(20261206)
out=[]; BADLQ=0
seen=set()
for i,it in enumerate(QUIZ1+QUIZ2+QUIZ3+QUIZ4+QUIZ5+QUIZ6+QUIZ7+Q8+Q9+Q10+Q11+EXTRA+PEOPLE+BANKS+ADHKAR_Q):
    q=it['q'].strip()
    if 'لُقّب' in q and it['o'][it['a']].startswith('من '): BADLQ+=1; continue
    if q in seen: continue
    seen.add(q)
    opts=list(it['o']); correct=opts[it['a']]
    rnd.shuffle(opts)
    out.append({'id':'q%d'%(i+1),'t':it['t'],'q':q,'o':opts,'a':opts.index(correct),
                'e':it['e'],'s':it.get('s','')})
topics=[{'id':k,'t':v,'n':sum(1 for x in out if x['t']==k)+(sh['gen'] if k=='quran' else 0)} for k,v in TOP.items() if any(x['t']==k for x in out)]
total=len(out)+sh['gen']
json.dump({'topics':topics,'n':total,'shards':sh['shards'],'q':out},open('/tmp/noor/upload/quiz.json','w'),ensure_ascii=False,separators=(',',':'))
print('dropped-bad-laqab',BADLQ); print('curated',len(out),'generated',sh['gen'],'total',total,'topics',len(topics))
for t in topics: print(' ',t['t'],t['n'])
print('bytes',len(open('/tmp/noor/upload/quiz.json','rb').read()))

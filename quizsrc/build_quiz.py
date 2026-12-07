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
from c_quiz12 import Q12
from c_quiz13 import Q13
from c_quiz14 import Q14
from c_quiz15 import Q15
from c_quiz16 import Q16
from c_quiz17 import Q17
from c_quiz18 import Q18
from c_quiz19 import Q19
from c_quiz20 import Q20
from c_quiz21 import Q21
from c_quiz22 import Q22
from c_quiz23 import Q23
from c_quiz24 import Q24
from c_quiz25 import Q25
from c_quiz26 import Q26
from c_quiz27 import Q27
from c_quiz28 import Q28
from c_quiz29 import Q29
from c_quiz30 import Q30
from c_quiz31 import Q31
from c_quiz32 import Q32
from c_quiz33 import Q33
from c_quiz34 import Q34
from c_quiz35 import Q35
from c_quiz36 import Q36
from c_quiz37 import Q37
from c_quiz38 import Q38
from c_quiz39 import Q39
from c_quiz40 import Q40
from c_quiz41 import Q41
from c_quiz42 import Q42
from c_quiz43 import Q43
from c_quiz44 import Q44
from c_quiz45 import Q45
from c_quiz46 import Q46
from c_quiz47 import Q47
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
for i,it in enumerate(QUIZ1+QUIZ2+QUIZ3+QUIZ4+QUIZ5+QUIZ6+QUIZ7+Q8+Q9+Q10+Q11+Q12+Q13+Q14+Q15+Q16+Q17+Q18+Q19+Q20+Q21+Q22+Q23+Q24+Q25+Q26+Q27+Q28+Q29+Q30+Q31+Q32+Q33+Q34+Q35+Q36+Q37+Q38+Q39+Q40+Q41+Q42+Q43+Q44+Q45+Q46+Q47+EXTRA+PEOPLE+BANKS+ADHKAR_Q):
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

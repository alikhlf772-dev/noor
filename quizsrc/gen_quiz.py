# -*- coding: utf-8 -*-
import json, random, re, os, sys
rnd=random.Random(20261206)
Q=json.load(open('/tmp/noor/upload/quran.json'))['surahs']
MARKS=re.compile('[\u0610-\u061A\u064B-\u065F\u06D6-\u06ED\u0640]')
def norm(s):
    s=MARKS.sub('',s)
    s=re.sub('[أإآٱ]','ا',s); s=re.sub('ى','ي',s); s=re.sub('ؤ','و',s); s=re.sub('ئ','ي',s); s=re.sub('ة','ه',s)
    return re.sub(r'\s+',' ',s).strip()
def clean(s):  # remove diacritics only, keep readable uthmani letters
    return re.sub(r'\s+',' ',MARKS.sub('',s)).strip()
names=[s['name'] for s in Q]
by_num={s['n']:s for s in Q}
# duplicate detection across surahs
occ={}
for s in Q:
    for i,a in enumerate(s['ayat'],1):
        occ.setdefault(norm(a),[]).append((s['n'],i))
def uniq(s,a):
    return len(occ[norm(a)])==1

out=[]
def add(t,q,opts,ans,e,src):
    o=opts[:]; correct=o[ans]; rnd.shuffle(o)
    out.append({'t':t,'q':q,'o':o,'a':o.index(correct),'e':e,'s':src})

def others(n,k):
    pool=[x for x in names if x!=by_num[n]['name']]
    return rnd.sample(pool,k)

# T1: which surah does this ayah belong to
for s in Q:
    for i,a in enumerate(s['ayat'],1):
        w=clean(a).split()
        if len(w)<4 or not uniq(s,a): continue
        head=' '.join(w[:6])+('…' if len(w)>6 else '')
        opts=[s['name']]+others(s['n'],3)
        add('quran','في أي سورة وردت الآية التي تبدأ بـ«'+head+'»؟',opts,0,
            'الآية في سورة '+s['name']+'، وهي الآية رقم '+str(i)+' فيها.','مصحف التنزيل، '+s['name']+': '+str(i))

# T2: ayah number inside its surah
for s in Q:
    if s['count']<4: continue
    for i,a in enumerate(s['ayat'],1):
        w=clean(a).split()
        if len(w)<4 or not uniq(s,a): continue
        head=' '.join(w[:6])+('…' if len(w)>6 else '')
        cand=set()
        while len(cand)<3:
            d=rnd.choice([-2,-1,1,2,3,-3,5])
            v=i+d
            if 1<=v<=s['count'] and v!=i: cand.add(v)
        opts=[i]+sorted(cand)
        add('quran','في سورة '+s['name']+'، ما رقم الآية التي تبدأ بـ«'+head+'»؟',opts,0,
            'هي الآية رقم '+str(i)+' من سورة '+s['name']+'.','مصحف التنزيل، '+s['name']+': '+str(i))

# T3: complete the ayah
pool=[]
for s in Q:
    for i,a in enumerate(s['ayat'],1):
        w=clean(a).split()
        if len(w)>=6 and uniq(s,a): pool.append((s,i,clean(a),w))
rnd.shuffle(pool)
for s,i,txt,w in pool:
    cut=max(3,len(w)//2)
    stem=' '.join(w[:cut]); tail=' '.join(w[cut:])
    d1=rnd.choice(pool); d2=rnd.choice(pool); d3=rnd.choice(pool)
    def t2(x):
        ww=x[3]; c=max(3,len(ww)//2); return ' '.join(ww[c:])
    tails=[tail,t2(d1),t2(d2),t2(d3)]
    if len(set(tails))<4: continue
    add('quran','أكمل الآية: «'+stem+' …»',tails,0,
        'تمام الآية: «'+txt+'» — وهي في سورة '+s['name']+'، الآية '+str(i)+'.','مصحف التنزيل، '+s['name']+': '+str(i))

# T4: per-surah facts
for s in Q:
    n=s['n']; nm=s['name']
    add('quran','كم عدد آيات سورة '+nm+'؟',[str(s['count'])+' آية',str(s['count']+rnd.choice([2,3,5]))+' آية',str(max(3,s['count']-rnd.choice([2,3,5])))+' آية',str(s['count']+rnd.choice([8,10,12]))+' آية'],0,
        'سورة '+nm+' عدد آياتها '+str(s['count'])+'.','مصحف التنزيل')
    add('quran','هل سورة '+nm+' مكية أم مدنية؟',['مكية','مدنية','مكية في أولها ومدنية في آخرها','نزلت مرتين'],0 if s['type']=='مكية' else 1,
        'سورة '+nm+' '+(s['type'] if s['type']=='مكية' else 'مدنية')+'، وعدد آياتها '+str(s['count'])+'.','مصحف التنزيل')
    add('quran','ما ترتيب سورة '+nm+' في المصحف؟',['السورة رقم '+str(n),'السورة رقم '+str(min(114,n+rnd.choice([1,2,3]))),'السورة رقم '+str(max(1,n-rnd.choice([1,2,3]))),'السورة رقم '+str(rnd.randint(1,114))],0,
        'ترتيب سورة '+nm+' هو '+str(n)+' في المصحف.','مصحف التنزيل')
    f=clean(s['ayat'][0]); l=clean(s['ayat'][-1])
    add('quran','بأي آية تبدأ سورة '+nm+'؟',['«'+f+'»','«'+clean(by_num[(n%114)+1]['ayat'][0])+'»','«'+clean(by_num[((n+50)%114)+1]['ayat'][0])+'»','«'+clean(by_num[((n+80)%114)+1]['ayat'][0])+'»'],0,
        'أول آية في سورة '+nm+' هي: «'+f+'».','مصحف التنزيل، '+nm+': 1')
    add('quran','بأي آية تنتهي سورة '+nm+'؟',['«'+l+'»','«'+clean(by_num[n]['ayat'][max(0,len(s['ayat'])//2)])+'»','«'+clean(by_num[(n%114)+1]['ayat'][-1])+'»','«'+clean(by_num[((n+40)%114)+1]['ayat'][-1])+'»'],0,
        'آخر آية في سورة '+nm+' هي: «'+l+'».','مصحف التنزيل، '+nm+': '+str(s['count']))
    if n<114:
        nx=by_num[n+1]['name']
        add('quran','ما السورة التي تأتي بعد سورة '+nm+' في المصحف؟',[nx]+others(n,3),0,
            'بعد سورة '+nm+' تأتي سورة '+nx+'.','مصحف التنزيل (ترتيب السور)')
    if n>1:
        pv=by_num[n-1]['name']
        add('quran','ما السورة التي تسبق سورة '+nm+' في المصحف؟',[pv]+others(n,3),0,
            'قبل سورة '+nm+' تأتي سورة '+pv+'.','مصحف التنزيل (ترتيب السور)')


# T5: which of these ayahs belongs to surah X
rnd.shuffle(pool)
for s,i,txt,w in pool:
    ds=[]
    while len(ds)<3:
        d=rnd.choice(pool)
        if d[0]['n']!=s['n']: ds.append(d)
    heads=[' '.join(clean(x[2]).split()[:6])+'…' for x in ds]
    add('quran','أي هذه الآيات من سورة '+s['name']+'؟',[' '.join(w[:6])+'…']+heads,0,
        'الآية من سورة '+s['name']+': «'+txt+'» (الآية '+str(i)+').','مصحف التنزيل، '+s['name']+': '+str(i))

# dedupe by question text, assign ids
seen=set(); final=[]
for x in out:
    if x['q'] in seen: continue
    seen.add(x['q']); final.append(x)
rnd.shuffle(final)
for i,x in enumerate(final): x['id']='g%d'%(i+1)
print('generated',len(final))
# shard
SH=1500
os.makedirs('/tmp/noor/upload/quizbank',exist_ok=True)
shards=[]
for k in range(0,len(final),SH):
    part=final[k:k+SH]; nm='quiz-%02d.json'%(k//SH+1)
    p='/tmp/noor/upload/'+nm
    json.dump({'q':part},open(p,'w'),ensure_ascii=False,separators=(',',':'))
    shards.append(nm)
    print(nm,len(part),os.path.getsize(p)//1024,'KB')
print('shards',len(shards),'total',len(final))
json.dump({'shards':shards,'gen':len(final)},open('/tmp/noor/src/shards.json','w'),ensure_ascii=False)

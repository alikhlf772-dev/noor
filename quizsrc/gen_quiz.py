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

CAP=60  # اقصى عدد اسئلة من نفس القالب في السورة الواحدة

def distinct(correct, pool, k=3):
    seen={correct}; out=[]
    for x in pool:
        if x in seen: continue
        seen.add(x); out.append(x)
        if len(out)==k: return out
    return None

# T1: which surah does this ayah belong to
for s in Q:
    used=0
    for i,a in enumerate(s['ayat'],1):
        if used>=CAP: break
        w=clean(a).split()
        if len(w)<4 or not uniq(s,a): continue
        head=' '.join(w[:6])+('…' if len(w)>6 else '')
        ds=distinct(s['name'], rnd.sample(names,len(names)))
        if not ds: continue
        add('quran','في أي سورة وردت الآية التي تبدأ بـ«'+head+'»؟',[s['name']]+ds,0,
            'الآية في سورة '+s['name']+'، وهي الآية رقم '+str(i)+' فيها.','مصحف التنزيل، '+s['name']+': '+str(i))
        used+=1

# T2: ayah number inside its surah
for s in Q:
    if s['count']<4: continue
    used=0
    for i,a in enumerate(s['ayat'],1):
        if used>=CAP: break
        w=clean(a).split()
        if len(w)<4 or not uniq(s,a): continue
        head=' '.join(w[:6])+('…' if len(w)>6 else '')
        cand=set()
        tries=0
        while len(cand)<3 and tries<200:
            tries+=1
            v=i+rnd.choice([-2,-1,1,2,3,-3,5])
            if 1<=v<=s['count'] and v!=i: cand.add(v)
        if len(cand)<3: continue
        add('quran','في سورة '+s['name']+'، ما رقم الآية التي تبدأ بـ«'+head+'»؟',[i]+sorted(cand),0,
            'هي الآية رقم '+str(i)+' من سورة '+s['name']+'.','مصحف التنزيل، '+s['name']+': '+str(i))
        used+=1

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
    _nums=[]
    while len(_nums)<3:
        v=rnd.randint(1,114)
        if v!=n and v not in _nums: _nums.append(v)
    add('quran','ما ترتيب سورة '+nm+' في المصحف؟',['السورة رقم '+str(n)]+['السورة رقم '+str(v) for v in _nums],0,
        'ترتيب سورة '+nm+' هو '+str(n)+' في المصحف.','مصحف التنزيل')
    f=clean(s['ayat'][0]); l=clean(s['ayat'][-1])
    _fs=[]
    for off in (7,31,53,77,101):
        v=((n+off-1)%114)+1
        t='«'+clean(by_num[v]['ayat'][0])+'»'
        if t!='«'+f+'»' and t not in _fs: _fs.append(t)
        if len(_fs)==3: break
    if len(_fs)==3:
        add('quran','بأي آية تبدأ سورة '+nm+'؟',['«'+f+'»']+_fs,0,
            'أول آية في سورة '+nm+' هي: «'+f+'».','مصحف التنزيل، '+nm+': 1')
    _ls=[]
    for off in (5,29,57,83,107):
        v=((n+off-1)%114)+1
        t='«'+clean(by_num[v]['ayat'][-1])+'»'
        if t!='«'+l+'»' and t not in _ls: _ls.append(t)
        if len(_ls)==3: break
    if len(_ls)==3:
        add('quran','بأي آية تنتهي سورة '+nm+'؟',['«'+l+'»']+_ls,0,
            'آخر آية في سورة '+nm+' هي: «'+l+'».','مصحف التنزيل، '+nm+': '+str(s['count']))
    if n<114:
        nx=by_num[n+1]['name']
        ds=distinct(nx, rnd.sample(names,len(names)))
        if ds:
            add('quran','ما السورة التي تأتي بعد سورة '+nm+' في المصحف؟',[nx]+ds,0,
                'بعد سورة '+nm+' تأتي سورة '+nx+'.','مصحف التنزيل (ترتيب السور)')
    if n>1:
        pv=by_num[n-1]['name']
        ds=distinct(pv, rnd.sample(names,len(names)))
        if ds:
            add('quran','ما السورة التي تسبق سورة '+nm+' في المصحف؟',[pv]+ds,0,
                'قبل سورة '+nm+' تأتي سورة '+pv+'.','مصحف التنزيل (ترتيب السور)')


# T6: ayah number by its ending
for s in Q:
    if s['count']<4: continue
    used=0
    for i,a in enumerate(s['ayat'],1):
        if used>=CAP: break
        w=clean(a).split()
        if len(w)<5 or not uniq(s,a): continue
        tail=' '.join(w[-6:])
        cand=set(); tries=0
        while len(cand)<3 and tries<200:
            tries+=1
            v=i+rnd.choice([-2,-1,1,2,3,-3,5])
            if 1<=v<=s['count'] and v!=i: cand.add(v)
        if len(cand)<3: continue
        add('quran','في سورة '+s['name']+'، ما رقم الآية التي تنتهي بـ«…'+tail+'»؟',[i]+sorted(cand),0,
            'هي الآية رقم '+str(i)+' من سورة '+s['name']+'.','مصحف التنزيل، '+s['name']+': '+str(i))
        used+=1

# T7: which surah has this ayah ending
for s in Q:
    used=0
    for i,a in enumerate(s['ayat'],1):
        if used>=CAP: break
        w=clean(a).split()
        if len(w)<5 or not uniq(s,a): continue
        tail=' '.join(w[-6:])
        ds=distinct(s['name'], rnd.sample(names,len(names)))
        if not ds: continue
        add('quran','الآية التي تنتهي بـ«…'+tail+'» من أي سورة؟',[s['name']]+ds,0,
            'الآية من سورة '+s['name']+'، الآية '+str(i)+'.','مصحف التنزيل، '+s['name']+': '+str(i))
        used+=1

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
    if len(set(x['o']))!=4 or any(not str(v).strip() for v in x['o']): continue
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

import json,re,collections,sys,glob
rows=[];src={'55':'https://www.garantiedesdepots.fr/en/node/22','147':'https://www.garantiedesdepots.fr/en/node/22','266':'https://www.garantiedesdepots.fr/en/node/22','267':'https://www.garantiedesdepots.fr/en/node/22','150':'https://finance.ec.europa.eu/capital-markets-union-and-financial-markets/financial-markets/securities-markets/investor-compensation-schemes_en','137':'https://www.eba.europa.eu/node/18875','185':'https://www.esma.europa.eu/sites/default/files/2026-01/IE_Ireland_en_-_Finfluencers_factsheet.pdf','227':'https://finance.ec.europa.eu/consumer-finance-and-payments/retail-financial-services/access-bank-accounts_en?prefLang=el'}
yr='https://europa.eu/youreurope/citizens/consumers/financial-products-and-services/payments-transfers-cheques/index_fr.htm'
for k in('194','211','221','241'):src[k]=yr
src['26']='https://gocardless.com/guides/sepa/protection'
src['8']='https://www.dlapiper.com/en/insights/publications/2026/10/the-duty-to-immediately-refund-unauthorised-payment-transactions'
for f in('a_old.txt','b_inv.txt','c_bank.txt'):
    for l in open('/tmp/qa/'+f,encoding='utf8'):
        p=l.rstrip('\n').split('|')
        assert len(p)==9 or len(p)==10,(len(p),l)
        rows.append(p)
STOP=set("a an the is are do does i my me you your to of in on for it and or what how can with this that be if when why at from have has was will should not no we our am much many get so as about there one".split())
def tok(s): return [w for w in re.findall(r"[a-zà-ÿ0-9%€]+",s.lower().replace("'",'')) if w not in STOP and len(w)>1]
out=[];df=collections.Counter()
for p in rows:
    kw=[];
    for w in tok(p[3]+' '+p[4]):
        if w not in kw: kw.append(w)
    df.update(kw)
    n,topic,st,q,alt,a,b,t,flag=(p+[''])[:9]
    out.append(dict(code='QA-'+n,topic=topic,stage=int(st),question=q,alsoAskedAs=[x.strip() for x in alt.split(';')],keywords=kw,answer=a,button={'label':b,'target':t} if b else None,related=[],urgent=topic=='Urgent help' or 'U' in flag,usesDemoData='D' in flag,source=src.get(n)))
import math
N=len(out)
for r in out:
    if r['topic']=='Small talk': r['related']=['QA-35','QA-14','QA-57'] ;continue
    s=[]
    for o in out:
        if o is r or o['stage']>r['stage'] or o['topic']=='Small talk':continue
        v=sum(math.log(N/df[w]) for w in set(r['keywords'])&set(o['keywords']))/math.sqrt(len(o['keywords']))+(1.2 if o['topic']==r['topic'] else 0)
        s.append((v,o['code']))
    r['related']=[c for _,c in sorted(s,reverse=True)[:3]]
if __name__=='__main__':
    err=0
    codes=[int(r['code'][3:]) for r in out]; assert codes==list(range(1,N+1)),'codes'
    qs=collections.Counter(r['question'].lower() for r in out); print('dupq',[q for q,c in qs.items() if c>1])
    seen={}
    for r in out:
        w=len(r['answer'].split())
        if w>60: print('LONG',r['code'],w)
        if len(r['alsoAskedAs'])<5: print('FEWALT',r['code'],len(r['alsoAskedAs']))
        for s in re.split(r'(?<=[.!?])\s',r['answer']):
            if len(s.split())>25: print('SENT',r['code'],len(s.split()),s)
        for a in [r['question']]+r['alsoAskedAs']:
            k=' '.join(sorted(w for w in re.findall(r"[a-zà-ÿ0-9%€]+",a.lower().replace("'",'')) if w not in ('a','an','the','is','are','do','does','i','my','to','of')))
            if k in seen and seen[k]!=r['code']: print('CLASH',a,'|',seen[k],r['code'])
            seen.setdefault(k,r['code'])
        if re.search('—|–',r['answer']):print('DASH',r['code'])
    print(N,collections.Counter(r['topic'] for r in out),collections.Counter(r['stage'] for r in out))
    print(sorted({r['button']['target'] for r in out if r['button']}))
    json.dump({'version':'2026-12-29','fallback':"This is a prototype and isn't connected to a real AI, so I can't answer that one yet. Here are some questions I can answer.",'answers':out},open('/mnt/project-files/assistant/answers.json','w',encoding='utf8'),ensure_ascii=False,indent=1)

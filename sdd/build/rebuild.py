import json,re,glob,os,shutil,collections
os.chdir('/mnt/project-files/sdd/pages/')
A=json.load(open('/mnt/project-files/assistant/answers.json'))['answers']
T=["Urgent help","Payments","Cards","My money","Account and security","Life changes","Documents","Using the app","Banking words","Saving","Travel and currencies","Investing basics","Investment products","Risk and returns","Costs and tax","How to invest","My investments","Investment scams","Credit","Insurance","About the prototype","Small talk"]
s=open('../build/09-intro.txt',encoding='utf8').read()
e=lambda x:x.replace('|','\\|')
for t in T:
    s+=f"\n### {t}\n\n| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n"
    for r in A:
        if r['topic']==t: s+=f"| {r['code'][3:]} | {e(r['question'])} | {e(r['answer'])} | {e('; '.join(r['alsoAskedAs']))} | {(r['button'] or {'label':''})['label']} | {r['stage']} | {'Yes' if r['usesDemoData'] else ''} | {('[Link]('+r['source']+')') if r['source'] else ''} |\n"
open('09-prepared-answers.md','w',encoding='utf8').write(s)
F=sorted(glob.glob('[01]*.md'));print(F)
uc=ec=0
for f in F:
    x=open(f,encoding='utf8').read()
    c=re.findall(r'^\| ([A-Z]{3,4}-E?\d+) \|',x,re.M); assert len(c)==len(set(c)),f
    by=collections.defaultdict(list)
    for k in c: a,n=re.match(r'(.*?-E?)(\d+)$',k).groups();by[a].append(int(n))
    for a,n in by.items(): assert n==list(range(1,len(n)+1)),(f,a,n)
    u=[k for k in c if '-E' not in k];uc+=len(u);ec+=len(c)-len(u);print(f,len(x.split()),len(u),len(c)-len(u))
    for tb in re.findall(r'(?:^\|.*\n)+',x,re.M):
        n={len(re.findall(r'(?<!\\)\|',l)) for l in tb.strip().split('\n')}; assert len(n)==1,(f,tb[:80],n)
print(uc,ec)
O='/mnt/project-files/sdd/'
os.makedirs(O+'pages',exist_ok=True)

al='\n\n---\n\n'.join(open(f,encoding='utf8').read().strip() for f in F)+'\n'
slug=lambda t:re.sub(r'[^a-z0-9 -]','',t.lower()).replace(' ','-')
for f in F:
    h=open(f,encoding='utf8').readline()[2:].strip(); al=al.replace(f']({f})',f'](#{slug(h)})')
open(O+'Plainly-SDD.md','w',encoding='utf8').write(al); print(len(al))

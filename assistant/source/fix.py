import re
F={51:("my savings goal","how far am I from my goal"),34:("how rich am I","money in all my accounts"),4:("portfolio","whose portfolio is this"),78:("should I sell","should I sell now that prices are down"),
168:("should I cash out","is it time to sell"),
103:None,288:("relevé","list of my transactions"),
138:("buy bitcoin","how do I buy bitcoin"),114:("loan to invest","take a loan to invest"),135:("no risk investment","get all my money back investment"),143:("What","What")}
F={k:v for k,v in F.items() if v}
for f in('a_old.txt','b_inv.txt','c_bank.txt'):
    L=open(f,encoding='utf8').read().split('\n')
    for i,l in enumerate(L):
        p=l.split('|')
        if p[0].isdigit() and int(p[0]) in F and F[int(p[0])][0]!='What':
            a,b=F[int(p[0])]; A=[x.strip() for x in p[4].split(';')]; assert a in A,(p[0],a,A)
            A[A.index(a)]=b; p[4]='; '.join(A); L[i]='|'.join(p)
        if l.startswith('147|'): L[i]=l.replace("savings are the better choice: deposits are guaranteed up to €100,000 per person and per bank in the European Union.","savings are the better choice. In the European Union, deposits are guaranteed up to €100,000 per person and per bank.")
    open(f,'w',encoding='utf8').write('\n'.join(L))
s=open('build.py').read()
s=s.replace("k=' '.join(sorted(tok(a)))","k=' '.join(sorted(w for w in re.findall(r\"[a-zà-ÿ0-9%€]+\",a.lower().replace(\"'\",'')) if w not in ('a','an','the','is','are','do','does','i','my','to','of')))")
open('build.py','w').write(s)

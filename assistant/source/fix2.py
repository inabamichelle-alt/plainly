R={182:("my worst case","worst case for my funds"),205:("put money in","pay money in"),211:("amount reserved","amount held on my card"),281:("down payment","how much down payment"),56:("share expenses","shared bank account")}
ADD={8:"money disappeared from my account",69:"best etf",270:"get cash abroad",248:"open an account for my daughter",233:"is this message real",55:"is my money safe if the bank goes bust",99:"start with 50 euros"}
for f in('a_old.txt','b_inv.txt','c_bank.txt'):
    L=open(f,encoding='utf8').read().split('\n')
    for i,l in enumerate(L):
        p=l.split('|')
        if not p[0].isdigit(): continue
        n=int(p[0]); A=[x.strip() for x in p[4].split(';')]
        if n in R: assert R[n][0] in A,n; A[A.index(R[n][0])]=R[n][1]
        if n in ADD: A.append(ADD[n])
        p[4]='; '.join(A); L[i]='|'.join(p)
    open(f,'w',encoding='utf8').write('\n'.join(L))

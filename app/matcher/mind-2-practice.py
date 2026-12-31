# Step 2: practice sentences. Examples with words swapped or left out, questions from patterns, and questions after an unrelated first sentence.
# The big open model says what each of them means. Usage: python3 matcher/mind-2-practice.py
import json,os,random,re,sys,numpy as np
from mind_embed import enc,DIR
HERE=os.path.dirname(os.path.abspath(__file__)); os.chdir(DIR)
random.seed(5); HOLD=set(); tag=''
D=json.load(open('data.json')); np.save('mini.npy',enc([e['q'] for e in D])); np.save('miniQ.npy',enc([e['q'] for e in json.load(open('sets.json'))])); V=json.load(open('package/wink-embeddings-sg-100d.json'))['vectors']
from collections import Counter
cO=Counter(w for e in D if e['part']=='own' for w in set(e['w'])); dom={w for e in D if e['part']!='test' for w in e['w']}
cand=[w for w in list(V)[:45000] if re.fullmatch(r'[a-z]{2,}',w) and w not in dom]; core=[w for w in cO if w in V]
g=lambda L:(lambda a:a/np.linalg.norm(a,axis=1,keepdims=True))(np.array([V[w][:100] for w in L],np.float32))
sc=(enc(cand)@enc(core).T)*.5+(g(cand)@g(core).T)*.5; best=sc.max(1); add=[cand[i] for i in np.argsort(-best)[:5500]]; print('added',add[:12],add[-12:],best[np.argsort(-best)[5499]])
words=sorted(dom|set(add)); json.dump(words,open('words.json','w')); print(len(dom),len(words),'vanish' in words)
WE=enc(words); G=np.array([V[w][:100] if w in V else [0]*100 for w in words],np.float32); G/=np.linalg.norm(G,axis=1,keepdims=True)+1e-6
S=(WE@WE.T)*.5+(G@G.T)*.5; np.fill_diagonal(S,0); NN=np.argsort(-S,1)[:,:8]; near={w:[words[j] for j in NN[i] if S[i,j]>.5] for i,w in enumerate(words)}
own=[e for e in D if e['part']=='own' and e.get('fold') not in HOLD]; pub=[e for e in D if e['part']=='train']
PRE=['','','','','can you tell me ','please ','hi, ','i was wondering, ','quick question, ','my husband asks, ','sorry, ','ok so ','i would like to know ','tell me ','help me understand ','so ','and ','what about: ']; SUF=['','','','','',' please',' for me',' at plainly',' here',' in simple words',' right now',' thanks',' today',' then',' or not']
def mut(q,p):
    t=re.findall(r"[a-zA-Z']+|\d[\d.,]*|[%€?]",q); o=[]
    for w in t:
        l=w.lower().replace("'",''); r=random.random()
        if r<p and near.get(l): o.append(random.choice(near[l]))
        elif r<p+.04: continue
        else: o.append(w)
    if random.random()<.06 and len(o)>3: i=random.randrange(len(o)-1); o[i],o[i+1]=o[i+1],o[i]
    s=' '.join(o); return (random.choice(PRE)+s.strip(' ?')+random.choice(SUF)) if random.random()<.5 else s
N='fund|a fund|the fund|funds|my funds|a share|shares|my shares|stocks|a stock|bonds|a bond|my bonds|an etf|etfs|bitcoin|crypto|my crypto|my investments|an investment|investments|my portfolio|the monthly plan|my monthly plan|global shares|euro bonds|the money market fund|emerging markets|a sustainable fund|green funds|gold|property|a savings account|my savings|a pension|dividends|the stock market|an index fund|my money|my profile|my order|the suggestion|the key document|the practice portfolio|a loan|the lessons|a share of norrvik|my investment plan|risk|fees|costs|tax|inflation|interest rates|the dollar|an adviser|a broker|a trading platform|an influencer|this company'.split('|')
F='what is {}|what are {} exactly|explain {}|how does {} work|how do {} work|is {} safe|is {} risky|can i lose money with {}|should i buy {}|should i sell {}|when should i sell {}|how do i buy {}|how do i sell {}|where do i find {}|where can i see {}|what does {} cost|how much does {} cost|is there a fee for {}|do i pay tax on {}|what happens to {} if i die|what happens to {} if plainly fails|what happens to {} in a crash|is now a good time for {}|how long should i keep {}|how much should i put in {}|can i move {} from another bank|why did {} go down|why did {} go up|{} went down, what now|{} is falling, should i worry|{} or {}|what is the difference between {} and {}|is {} better than {}|can i trust {}|is {} a scam|who checks {}|how do i change {}|how do i stop {}|can i pause {}|can i cancel {}|how is {} doing|how much did i make with {}|how much could {} fall|what return can i expect from {}|is {} guaranteed|is {} protected|is {} right for me|does {} fit my profile|what is inside {}|which {} is best|how do i choose {}|how do i compare {}|do i need {}|why do i need {}|do i need to check {} every day|am i too old for {}|am i too young for {}|can my child have {}|can i borrow money for {}|i have debts, should i still buy {}|someone promised me profits with {}|someone called me about {}|i saw {} on tiktok|a famous person advertises {}|i lost money on {}|i lost money on {} and someone wants to recover it|how do i start with {}|what is the minimum for {}|can i start small with {}|teach me about {}|are there lessons about {}|what does {} mean|{} meaning|{} explained|is {} worth it|what are the risks of {}|how does inflation affect {}|what do interest rates do to {}|does the exchange rate change {}|when does {} arrive|when is {} paid|my {} is late|how long does {} take|can i set a price for {}|can i practise with {}|how do i read {}|how often should i look at {}|is it too late for {}|would you recommend {}|why did you suggest {}|what if i need {} back early|should i put my house deposit in {}|is {} like gambling|how do i protect {}|how can i make {} less risky|do i have to declare {}|what do you know about {}|i want {}|i do not understand {}|i am afraid of {}|show me {}|show {}'.split('|')
P=[]
for f in F:
    for n in N: P.append(f.format(n,random.choice(N)) if f.count('{}')>1 else f.format(n))
A=[]
for e in own:
    for _ in range(5): A.append(mut(e['q'],random.choice([.12,.25,.4])))
for e in pub:
    if random.random()<.8: A.append(mut(e['q'],.2))
P+= [mut(random.choice(P),.2) for _ in range(6000)]
for _ in range(4000): A.append(' '.join(random.sample(near.get(random.choice(words)) or ['money'],1)+[random.choice(words) for _ in range(random.randint(0,2))]))
pool=[*dict.fromkeys(A+P)]
# The same question after an unrelated first sentence: it should mean the same as the question alone
C=[c.strip() for c in open(HERE+'/mind-openers.txt').read().split(';')]; ctx=[(random.choice(C)+' '+q if random.random()<.75 else q+'. '+random.choice(C),q) for q in random.sample([e['q'] for e in own],len(own))+random.sample([e['q'] for e in pub],2500)]
json.dump(ctx,open(f'ctx{tag}.json','w')); np.save(f'ctxX{tag}.npy',(.75*enc([b for a,b in ctx])+.25*enc([a for a,b in ctx])).astype(np.float16)); print(len(ctx))
print(len(pool),random.sample(pool,12)); json.dump(pool,open(f'pool{tag}.json','w')); np.save(f'poolX{tag}.npy',enc(pool).astype(np.float16))

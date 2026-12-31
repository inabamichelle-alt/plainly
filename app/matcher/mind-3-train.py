# Step 3: the small model learns to give the same meaning and the same answer as the big one. About 5 minutes on 4 processors.
# Usage: python3 matcher/mind-3-train.py, then python3 matcher/mind-4-pack.py
import json,os,re,sys,time,warnings,numpy as np,jax,jax.numpy as jnp,optax; warnings.filterwarnings('ignore')
from mind_embed import enc,DIR; os.chdir(DIR); tag,HOLD,H=('',set(),128); EPO=int(sys.argv[1]) if len(sys.argv)>1 else 20
words=json.load(open('words.json')); ix={w:i+2 for i,w in enumerate(words)}; L=32
def tok(s):
    s=re.sub(r"[’']",'',s.lower()); s=re.sub(r'([€$£])',r' \1 ',s); s=re.sub(r'\d[\d.,]*',' 0 ',s); return re.findall(r'[a-z0€$£]+',s)
def ids(Q): 
    a=np.zeros((len(Q),L),np.int32)
    for i,q in enumerate(Q):
        t=[ix.get(w,1) for w in tok(q)][:L]; a[i,:len(t)]=t
    return a
D=json.load(open('data.json')); XM=np.load('mini.npy'); lab=[i for i,e in enumerate(D) if e['part']!='test' and e.get('fold') not in HOLD]
pool=json.load(open(f'pool{tag}.json')); PX=np.load(f'poolX{tag}.npy').astype(np.float32); cx=json.load(open(f'ctx{tag}.json')); CX=np.load(f'ctxX{tag}.npy').astype(np.float32); CX/=np.linalg.norm(CX,axis=1,keepdims=True); pool=pool+[a for a,b in cx]; PX=np.concatenate([PX,CX])
Q=[D[i]['q'] for i in lab]+pool; X=np.concatenate([XM[lab],PX]); I=ids(Q)
cls=sorted({c for i in lab for c in D[i]['set']}); ci={c:k for k,c in enumerate(cls)}; Y=np.zeros((len(lab),len(cls)),np.float32); W=np.zeros(len(lab),np.float32)
from collections import Counter; cc=Counter((D[i]['src'],D[i]['c']) for i in lab)
for r,i in enumerate(lab):
    e=D[i]; Y[r,[ci[c] for c in e['set']]]=1; n=cc[(e['src'],e['c'])]; W[r]=min(1,15/n)*(1.5 if e['src']=='own' else 1) if e['src']!='off' else .25
print(len(lab),len(pool),len(cls))
# teacher classifier: softmax on the open model's vectors
def fit(X,Y,W,steps=1500,l2=1e-5):
    p={'w':jnp.zeros((X.shape[1],Y.shape[1])),'b':jnp.zeros(Y.shape[1])}; o=optax.adam(.02); s=o.init(p); X,Y,W=map(jnp.array,(X,Y,W))
    def loss(p): z=X@p['w']+p['b']; lp=z-jax.nn.logsumexp(z,1,keepdims=True); return -(W*jax.nn.logsumexp(jnp.where(Y>0,lp,-1e9),1)).sum()/W.sum()+l2*(p['w']**2).sum()
    @jax.jit
    def st(p,s): g=jax.grad(loss)(p); u,s=o.update(g,s); return optax.apply_updates(p,u),s
    for _ in range(steps): p,s=st(p,s)
    return p
t=time.time(); T=fit(XM[lab],Y,W,600,2e-6); prob=lambda X:np.array(jax.nn.softmax(jnp.array(X)@T['w']+T['b'])); TP=prob(X).astype(np.float32); print('teacher',time.time()-t)
te=[i for i,e in enumerate(D) if e['part']=='own' and e.get('fold') in HOLD] ; SQ=json.load(open('sets.json')); SX=np.load('miniQ.npy'); PT=[i for i,e in enumerate(D) if e['part']=='test'][::4]
def score(P,sets): 
    o=np.argsort(-P,1); return round(np.mean([cls[o[r,0]] in s for r,s in enumerate(sets)]),3),round(np.mean([any(cls[k] in s for k in o[r,:3]) for r,s in enumerate(sets)]),3)
def report(f,n):
    if te: print(n,'fold',score(f([D[i]['q'] for i in te],XM[te]),[D[i]['set'] for i in te]),end=' ')
    S=[r for r,e in enumerate(SQ) if isinstance(e['set'],list)]; inv=[r for r in S if e_inv(SQ[r])]; print('sets',score(f([SQ[r]['q'] for r in S],SX[S]),[SQ[r]['set'] for r in S]),'inv',score(f([SQ[r]['q'] for r in inv],SX[inv]),[SQ[r]['set'] for r in inv]),'public',score(f([D[i]['q'] for i in PT],XM[PT]),[D[i]['set'] for i in PT]),flush=True)
def e_inv(e): return e['s'] in('set18','set19')
report(lambda q,x:prob(x),'teacher')
# student: word vectors, two small layers that look at neighbouring words, then a summary of the sentence
WV=enc(words); mu=WV.mean(0); U,S_,Vt=np.linalg.svd(WV-mu,full_matrices=False); K=64; e0=(WV-mu)@Vt[:K].T; e0/=e0.std()*1.0
rng=np.random.default_rng(0); gl=lambda a,b:rng.normal(0,np.sqrt(2/(a+b)),(a,b)).astype(np.float32); O=128
XU=(X-X.mean(0)); xm=X.mean(0); _,_,Xt=np.linalg.svd(XU[::3],full_matrices=False); R=Xt[:O].T; TX=XU@R; TX/=TX.std(); 
p={'e':np.concatenate([np.zeros((2,K)),e0*.5]).astype(np.float32),'p':rng.normal(0,.05,(L,K)).astype(np.float32),'c1':gl(3*K,H),'b1':np.zeros(H,np.float32),'c2':gl(3*H,H),'b2':np.zeros(H,np.float32),'a':gl(H,4),'o':gl(4*H+H+K,O),'ob':np.zeros(O,np.float32),'k':gl(O,len(cls)),'kb':np.zeros(len(cls),np.float32),'s':gl(4*H+H+K,len(cls))*.1}
p=jax.tree.map(jnp.array,p)
def fwd(p,I,key=None,dr=.0):
    m=(I>0).astype(jnp.float32)[...,None]; x=p['e'][I]
    if key is not None: k1,k2,k3=jax.random.split(key,3); x=x*jax.random.bernoulli(k1,1-dr,x.shape[:2]+(1,))
    x=x*m; pad=lambda h:jnp.concatenate([jnp.pad(h,((0,0),(1,0),(0,0)))[:,:-1],h,jnp.pad(h,((0,0),(0,1),(0,0)))[:,1:]],-1)
    h=jax.nn.relu(pad(x+p['p']*m)@p['c1']+p['b1'])*m; h2=(h+jax.nn.relu(pad(h)@p['c2']+p['b2']))*m
    a=h2@p['a']; a=jnp.where(m>0,a,-1e9); a=jax.nn.softmax(a,1); v=jnp.einsum('blk,blh->bkh',a,h2).reshape(I.shape[0],-1); mx=h2.max(1); av=x.sum(1)/jnp.maximum(m.sum(1),1)
    f=jnp.concatenate([v,mx,av],1)
    if key is not None: f=f*jax.random.bernoulli(k2,.8,f.shape)/.8
    o=f@p['o']+p['ob']; return o,o@p['k']+p['kb']+f@p['s']
N=len(lab); I=jnp.array(I); TX=jnp.array(TX); TPj=jnp.array(TP); Yj=jnp.array(np.concatenate([Y,np.zeros((len(pool),len(cls)),np.float32)])); Wj=jnp.array(np.concatenate([W,np.zeros(len(pool),np.float32)]))
B=256; tot=EPO*(len(Q)//B); opt=optax.chain(optax.clip_by_global_norm(1.),optax.adamw(optax.warmup_cosine_decay_schedule(1e-4,3e-3,200,tot,1e-5),weight_decay=1e-3)); s=opt.init(p)
def loss(p,b,key):
    o,z=fwd(p,I[b],key,.05); lp=jax.nn.log_softmax(z); d=((o-TX[b])**2).mean(); kl=-(TPj[b]*lp).sum(1).mean(); w=Wj[b]; ce=-(w*jax.nn.logsumexp(jnp.where(Yj[b]>0,lp,-1e9),1)).sum()/jnp.maximum(w.sum(),1); return d*1.0+kl*1.0+ce*.3
@jax.jit
def step(p,s,b,key): l,g=jax.value_and_grad(loss)(p,b,key); u,s=opt.update(g,s,p); return optax.apply_updates(p,u),s,l
pf=jax.jit(lambda p,I:jax.nn.softmax(fwd(p,I)[1])); key=jax.random.PRNGKey(0); n=0; t=time.time()
for ep in range(EPO):
    o=rng.permutation(len(Q)); ls=0
    for i in range(0,len(Q)-B+1,B): key,k=jax.random.split(key); p,s,l=step(p,s,jnp.array(o[i:i+B]),k); ls+=l
    if ep%4==3 or ep==EPO-1: print(ep,round(float(ls)/(len(Q)//B),3),round(time.time()-t),end='s '); report(lambda q,x:np.array(pf(p,jnp.array(ids(q)))),'student')
np.savez(f'student{tag}.npz',**{k:np.array(v) for k,v in p.items()}); json.dump(cls,open(f'cls{tag}.json','w'))

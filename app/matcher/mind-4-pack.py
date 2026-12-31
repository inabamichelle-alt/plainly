# Step 4: packs the small model as text: word numbers in 4 bits, the rest in 6 bits (one letter each)
import json,os,numpy as np
DIR=os.environ.get('MATCH_DATA','/tmp/matchdata'); out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../src/mind.json'); tag=''; os.chdir(DIR); p=dict(np.load(f'student{tag}.npz')); words=json.load(open('words.json')); cls=json.load(open(f'cls{tag}.json'))
A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
def pack(v,bits,ax):
    h=2**(bits-1)-1; s=np.abs(v).max(ax,keepdims=True)/h+1e-12; q=(np.round(v/s)+h).astype(int).ravel()
    if bits==3: q=q.reshape(-1,2); q=q[:,0]*8+q[:,1]
    if bits==4: # three numbers in two letters
        q=np.concatenate([q,np.zeros(-len(q)%3,int)]).reshape(-1,3); n=q[:,0]*256+q[:,1]*16+q[:,2]; q=np.stack([n>>6,n&63],1).ravel()
    return ''.join(A[i] for i in q),[float(f'{x:.4g}') for x in s.ravel()]
M={'words':' '.join(words),'c':cls}; M['e'],M['es']=pack(p['e'][2:],4,1)
for k in ('p','c1','c2','a','o','k','s'): M[k],M[k+'s']=pack(p[k],6,0)
for k in ('b1','b2','ob','kb'): M[k]=[float(f'{x:.4g}') for x in p[k]]
t=json.dumps(M,separators=(',',':')); open(out,'w').write(t); print(len(t)//1024,'KB')

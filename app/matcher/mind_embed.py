# The big open model (all-MiniLM-L6-v2, Apache 2.0): turns a sentence into 384 numbers. Only used to teach, never in the app
import json,os,numpy as np,onnxruntime as ort
from tokenizers import Tokenizer
DIR=os.environ.get('MATCH_DATA','/tmp/matchdata'); j=json.load(open(DIR+'/onnx/tokenizer.json')); j['padding']=None; T=Tokenizer.from_str(json.dumps(j)).compile()
o=ort.SessionOptions(); o.intra_op_num_threads=4; S=ort.InferenceSession(DIR+'/onnx/model.onnx',o); names=[i.name for i in S.get_inputs()]
def enc(L,bs=128):
    L=list(L); order=sorted(range(len(L)),key=lambda i:len(L[i])); out=np.zeros((len(L),384),np.float32)
    for i in range(0,len(L),bs):
        ix=order[i:i+bs]; b=T.encode_batch([L[j] for j in ix]); n=max(len(x.ids) for x in b); a=np.zeros((len(b),n),np.int64); m=a.copy()
        for r,x in enumerate(b): a[r,:len(x.ids)]=list(x.ids); m[r,:len(x.ids)]=1
        f={'input_ids':a,'attention_mask':m,'token_type_ids':np.zeros_like(a)}; h=S.run(None,{k:f[k] for k in names})[0]
        v=(h*m[...,None]).sum(1)/m.sum(1,keepdims=True); out[ix]=v/np.linalg.norm(v,axis=1,keepdims=True)
    return out

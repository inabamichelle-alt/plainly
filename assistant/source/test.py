import json,re,math,collections
D=json.load(open('/mnt/project-files/assistant/answers.json'))['answers']
SW=set("a an the is are do does i my me to of in on for it and or you your what how can".split())
SYN={'bank':'bank','cheque':'cheque'}
def t(s): return [w.rstrip('s') if len(w)>3 else w for w in re.findall(r"[a-zà-ÿ0-9]+",s.lower().replace("'",'')) if w not in SW]
df=collections.Counter(); 
for r in D: df.update(set(t(' '.join([r['question']]+r['alsoAskedAs']))))
def m(q):
    q=set(t(q)); best=[]
    for r in D:
        b=0
        for ph in [r['question']]+r['alsoAskedAs']:
            p=set(t(ph)); c=q&p
            if c: 
                w=lambda S:sum(math.log(400/(1+df[x])) for x in S); b=max(b,2*w(c)/(w(q)+w(p)))
        best.append((round(b,2),r['code'],r['question']))
    return sorted(best,reverse=True)[:2]
for q in """how do i cancel a transfer|what is an etf|is my money safe if the bank goes bust|i lost my card|forgot my passcode|can i invest with 50 euros|what is a bic|my dad died what do i do|should i buy bitcoin|how much tax on dividends|contactless limit|shop wont give me a refund|do i need an adviser|what happens when interest rates go up|how to open an account for my daughter|i cant pay my loan|is this message from plainly real|what is sepa|savings interest|can i get cash out abroad|iban|best etf|money disappeared from my account|weather tomorrow|recipe for pasta""".split('|'): print(q,'=>',m(q))

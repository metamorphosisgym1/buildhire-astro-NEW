"""One-off: raise every listed hire price 10% (25 Dec 2026). Refuses to run twice."""
import re,os,sys
from decimal import Decimal
sys.stdout.reconfigure(encoding='utf8')
if 'priceNum: "220"' in open('src/data/equipment.ts',encoding='utf8').read(): sys.exit('already applied')
OLD={50,75,130,140,150,180,190,200,205,230,250,340,370,410,480,490,615,680,740,1000,1020,1025,1100,1550,1650,1700,1850,2000,2450,6150,10250,20500}
KEEP={8000,10000,20000,10,5}
def up(n): return Decimal(n)*11/10
def fmt(n,comma=True):
    v=up(n); s=f'{v:,.2f}' if v!=int(v) else f'{int(v):,}'
    return s if comma else s.replace(',','')
log=[]; left=[]
for d,_,fs in os.walk('src'):
    for f in fs:
        if not f.endswith(('.astro','.ts','.tsx','.js','.md','.mdx','.json')): continue
        p=os.path.join(d,f).replace('\\','/'); raw=open(p,encoding='utf8',newline='').read(); L=raw.split('\n'); ch=False
        for i,l in enumerate(L):
            o=l
            if p.endswith('terms.astro'): continue
            prev=L[i-1] if i else ''
            def dol(m):
                n=int(m[1].replace(',','')); tail=l[m.end():m.end()+20]
                if tail.startswith(' + GST') or ' refundable bond' in tail or (n==200 and 'Bond (refundable)' in (prev+l[max(0,m.start()-130):m.start()])): left.append((p,i+1,m[0]+tail)); return m[0]
                if n in KEEP and not(n==10): left.append((p,i+1,m[0]+tail)); return m[0]
                if n not in OLD: left.append((p,i+1,m[0]+tail)); return m[0]
                return '$'+fmt(n)
            l2=re.sub(r'\$(\d{1,3}(?:,\d{3})+|\d+)(?![\d{])',dol,l)
            # bare numbers in code and schema
            def js(m): 
                n=int(m[2]); return m[1]+(str(fmt(374,False)) if 0 else fmt(n,False))+m[3]
            l2=re.sub(r'("?(?:price|priceNum|lowPrice|highPrice)"?\s*:\s*")(\d+)(")',lambda m:m[1]+('374' if m[2]=='325' else fmt(int(m[2]),False))+m[3],l2)
            l2=re.sub(r'(\b(?:rate|weeklyRate|daily|weekly)\s*:\s*)(\d+)\b',lambda m:m[1]+str(up(int(m[2])).normalize() if up(int(m[2]))%1 else int(up(int(m[2])))),l2)
            if l2!=o: L[i]=l2; ch=True; log.append(f'{p}:{i+1}')
        if ch: open(p,'w',encoding='utf8',newline='').write('\n'.join(L))
print(len(log),'lines changed'); print('LEFT:'); [print(*x) for x in left]

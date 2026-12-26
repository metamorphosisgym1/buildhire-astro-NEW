"""One-off (27 Dec 2026): listed hire prices back to their figures before 25 Dec, plus GST. Refuses to run twice.
14.5T is 450 a day (Will, 27 Dec), not the old 490. Bond 200, 50 + GST and 150 + GST are not touched."""
import re,os,sys
from decimal import Decimal
sys.stdout.reconfigure(encoding='utf8')
if 'priceNum: "200"' in open('src/data/equipment.ts',encoding='utf8').read(): sys.exit('already applied')
OLD={50,75,130,140,150,180,190,200,205,230,250,340,370,410,480,615,680,740,1000,1020,1025,1100,1550,1650,1700,1850,2000,6150,10250,20500}
MAP={Decimal(o)*11/10:Decimal(o) for o in OLD}
MAP[Decimal(539)]=Decimal(450); MAP[Decimal(2695)]=Decimal(2250)   # 14.5T, and 5 days of it
def back(s): return MAP.get(Decimal(s.replace(',','')))
n_ch=0; left=[]
for d,_,fs in os.walk('src'):
    for f in fs:
        if not f.endswith(('.astro','.ts','.tsx','.js','.md','.mdx','.json')) or f=='terms.astro': continue
        p=os.path.join(d,f).replace('\\','/'); raw=open(p,encoding='utf8',newline='').read()
        def dol(m):
            v=back(m[1]); tail=raw[m.end():m.end()+20]
            if v is None or tail.startswith(' + GST') or 'refundable bond' in tail:
                left.append((p,m[0]+tail.replace('\n',' '))); return m[0]
            return f'${v:,}'
        out=re.sub(r'\$(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)(?![\d{])',dol,raw)
        num=lambda m:m[1]+(str(back(m[2])) if back(m[2]) is not None else m[2])+m[3]
        out=re.sub(r'("?(?:price|priceNum|lowPrice|highPrice)"?\s*:\s*")(\d+(?:\.\d+)?)(")',num,out)
        out=re.sub(r'(\b(?:rate|weeklyRate|daily|weekly)\s*:\s*)(\d+(?:\.\d+)?)(\b)',num,out)
        out=re.sub(r'\bincl(?:\.|udes|uding|usive of)? GST\b','plus GST',out)
        out=re.sub(r'("valueAddedTaxIncluded"\s*:\s*)true',r'\1false',out); out=re.sub(r'(valueAddedTaxIncluded\s*:\s*)true',r'\1false',out)
        if out!=raw: n_ch+=1; open(p,'w',encoding='utf8',newline='').write(out)
print(n_ch,'files'); [print(*x) for x in left]

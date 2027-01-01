"""1 Jan 2027, Will: 1.7T $200 a day, 0.8T and 1T $190 a day, all plus GST. Week rates, dumpers, auger and bond stay.
Run once from the repo root. Afterwards by hand: dumper page, 3.5T and 5.5T auger rows back to $200, cost blog line 41 sums."""
import re, subprocess
files = subprocess.check_output(['git', 'ls-files', 'src'], text=True).split()
KEEP = re.compile(r'[Aa]uger[^.$]{0,40}$|[Dd]umper[^.$]{0,70}$|C7[Xx][^.$]{0,70}$|C85[^.$]{0,90}$|[Cc]ormidi[^$]{0,110}$|requires? a \$?$|take the $|[Bb]ond[^$]{0,110}$')
SUMS = [  # day rate sums, done before the plain swaps
 ('$200 to $410', '$190 to $400'), ('$410 to $615', '$400 to $600'), ('$200 to $205', '$190 to $200'), ('$205 to $680', '$200 to $680'),
 ('On the 0.8T and 1T a week costs the same as 5 days ($1,000), and on the 1.7T it costs $75 more ($1,100 vs $1,025).',
  'On the 0.8T and 1T a week costs $50 more than 5 days ($1,000 vs $950), and on the 1.7T it costs $100 more ($1,100 vs $1,000).'),
 ('At $205 a day, a 2 day hire is $410 plus GST', 'At $200 a day, a 2 day hire is $400 plus GST')]
kept = []
for f in files:
    if not f.endswith(('.astro', '.ts', '.tsx')): continue
    b = open(f, encoding='utf8', newline='').read(); s = b
    for i, (a, c) in enumerate(SUMS): s = s.replace(a, f'@@{i}@@')
    def sub(m):
        pre = s[max(0, m.start()-130):m.start()]; post = s[m.end():m.end()+30]
        if KEEP.search(pre) or post.startswith('</span>') or 'refundable' in post:
            kept.append((f, (pre[-50:] + m[0] + post).replace('\n', ' '))); return m[0]
        return '$190'
    s = re.sub(r'\$200\b(?!,)', sub, s)
    s = re.sub(r'\$205\b', '$200', s)
    if 'dumper' not in f:
        out, name = [], ''
        for l in s.splitlines(keepends=True):
            if re.search(r'name:|slug:|machine:|^\s*rate: \'', l): name = l
            ex = not re.search(r'[Dd]umper|[Cc]ormidi|[Aa]uger|3\.5T"|5\.5T"', name)
            if ex: l = re.sub(r'((?:priceNum|rate|daily|"price"|"lowPrice"): ?"?)200\b', r'\g<1>190', l)
            l = re.sub(r'((?:priceNum|rate|daily|"price"|"lowPrice"): ?"?)205\b', r'\g<1>200', l)
            out.append(l)
        s = ''.join(out)
    for i, (a, c) in enumerate(SUMS): s = s.replace(f'@@{i}@@', c)
    if s != b: open(f, 'w', encoding='utf8', newline='').write(s)
for k in kept: print('KEPT', k[0].split('/')[-1][:28], '|', k[1])

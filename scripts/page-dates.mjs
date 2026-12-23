// Writes src/data/page-dates.json: when each answer and FAQ was first published
// and when its text last changed, read from git history (full clone needed).
// Run after editing src/data/aeo-answers.ts or src/data/faqs.ts and committing:
//   node scripts/page-dates.mjs
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { transformSync } from 'esbuild';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 28 });
if (git('rev-parse', '--is-shallow-repository').trim() === 'true') {
  console.error('Shallow clone: run "git fetch --unshallow" first, or the dates will be wrong.');
  process.exit(1);
}

async function read(rev, file, name) {
  const { code } = transformSync(git('show', `${rev}:${file}`), { loader: 'ts', format: 'esm' });
  const mod = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
  return new Map(mod[name].map((e) => [e.slug, JSON.stringify(e)]));
}

async function dates(file, name) {
  const log = git('log', '--first-parent', '--reverse', '--format=%H %ad', '--date=format-local:%Y-%m-%d', '--', file)
    .trim().split('\n').map((l) => l.split(' '));
  const out = {};
  let before = new Map();
  for (const [rev, day] of log) {
    const now = await read(rev, file, name);
    for (const [slug, text] of now) {
      out[slug] ??= { published: day, modified: day };
      if (before.has(slug) && before.get(slug) !== text) out[slug].modified = day;
    }
    before = now;
  }
  return Object.fromEntries([...before.keys()].sort().map((s) => [s, out[s]]));
}

process.env.TZ = 'Australia/Sydney';
const data = {
  answers: await dates('src/data/aeo-answers.ts', 'aeoAnswers'),
  faq: await dates('src/data/faqs.ts', 'faqs'),
};
writeFileSync('src/data/page-dates.json', JSON.stringify(data, null, 2) + '\n');
for (const [k, v] of Object.entries(data)) console.log(k, Object.keys(v).length);

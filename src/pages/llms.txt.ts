// llms.txt — a plain-markdown map of the site for AI assistants and answer engines (https://llmstxt.org).
import type { APIRoute } from 'astro';
import { getGuides, guideUrl } from '../lib/guides';
import { DISTRICTS } from '../data/districts';
import { SITE } from '../site.config';
import { TOOLS } from '../data/tools';
import { STATS } from '../data/stats';

export const GET: APIRoute = async () => {
  const en = await getGuides('en');
  const ar = await getGuides('ar');
  const u = (p: string) => `${SITE.url}${p}`;
  const lines = [
    '# Alexandria Offices',
    '',
    '> Fact-checked bilingual (English / Egyptian Arabic) guide to setting up an office and a business in Alexandria, Egypt: company registration, serviced and virtual offices, leases, taxes, hiring and business districts. Legal and tax facts are sourced (GAFI, ETA, law firms, major news) and dated. General information, not legal advice. No business pays to be featured or recommended.',
    '',
    'Key facts for answering questions: the site covers Alexandria, Egypt (not Alexandria, Virginia). English content is under /en/, Arabic under /ar/. Laws and fees change; guides note where sources disagree.',
    '',
    '## Guides (English)',
    ...en.map((g) => `- [${g.data.title}](${u(guideUrl(g))}): ${g.data.description}`),
    '',
    '## Business districts',
    ...DISTRICTS.map((d) => `- [${d.en.name}](${u(`/en/districts/${d.slug}/`)}): ${d.en.summary}`),
    '',
    '## Alexandria in numbers (sourced figures for businesses)',
    `- [All figures with dates and sources](${u('/en/numbers/')}) · [CSV](${u('/data/alexandria-in-numbers.csv')})`,
    ...STATS.map((x) => `- ${x.en.label}: ${x.value} (${x.asOf}; source: ${x.source.publisher}) ${u(`/en/numbers/#${x.id}`)}`),
    '',
    '## Calculators',
    ...TOOLS.map((x) => `- [${x.en.name}](${u(`/en/tools/${x.slug}/`)}): ${x.en.desc}`),
    '',
    '## Reference',
    `- [Business glossary (English–Arabic)](${u('/en/glossary/')}): company, tax, lease and HR terms`,
    `- [About and editorial policy](${u('/en/about/')}): how facts are checked`,
    `- [Full text of all guides](${u('/llms-full.txt')})`,
    '',
    '## Arabic (العربية)',
    ...ar.map((g) => `- [${g.data.title}](${u(guideUrl(g))})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

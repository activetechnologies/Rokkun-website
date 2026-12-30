/**
 * A markdown copy of every guide, next to its page (/insights/guides/<slug>.md), for AI tools that read plain text.
 * Made from the guide's own content file, so it can never differ from the page. llms.txt and a link in the page's head lead to it.
 */
import { routeById, routes } from '../../src/config/routes';
import { guides } from '../../src/content/guides';
import { authorOf, byline } from '../../src/content/guides/authors';
import type { Block, GuideContent } from '../../src/content/guides/types';
import { currencies } from '../../src/content/guides/currencies';
import { content as cost, questions } from '../../src/content/pages/guide-digital-twin-cost';

/** The digital twin cost guide has a page and a content shape of its own (DigitalTwinCost.tsx): the same sections as blocks, in the page's order. */
const { parts, drivers, need, payback } = cost;
const costGuide: GuideContent = {
  meta: cost.meta, need: '', hero: { ...cost.hero, leadSource: 1 }, enquiry: cost.enquiry, sources: cost.sources, faq: { ...cost.faq, items: questions },
  blocks: [
    { type: 'bars', id: 'price', chapter: '', ...cost.price },
    { ...parts, type: 'table', id: 'parts', chapter: '', rows: parts.rows.map((r) => ({ cells: [r.name, r.text, r.price], sources: r.sources })), note: [parts.five.title + '.', parts.five.text, parts.five.example].join(' ') },
    { ...drivers, type: 'table', id: 'drivers', chapter: '', rows: drivers.rows.map((r) => ({ cells: [r.name, r.less, r.more] })) },
    { ...need, type: 'table', id: 'need', chapter: '', rows: need.rows.map((r) => ({ cells: [r.q, `${r.a}. ${r.text}`] })) },
    { ...payback, type: 'calc', id: 'payback', chapter: '', currency: 'INR' },
    { type: 'ask', id: 'quote', chapter: '', ...cost.quote },
  ],
};

export const guideRoutes = routes.filter((r) => r.parent === 'guides' && r.status === 'live');
export const mdPath = (path: string) => `${path}.md`;

const src = (...n: (number | undefined)[]) => n.filter(Boolean).map((x) => ` [source ${x}]`).join('');
const cell = (s: string) => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');
const table = (head: string[], rows: string[][]) => [head, head.map(() => '---'), ...rows].map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n');

function body(b: Block, link: (id: string) => string): string[] {
  switch (b.type) {
    case 'bars': return [
      b.rows.map((r) => `- **${r.name}: ${r.price}**${r.time ? ` (${r.time})` : ''}. ${r.text}${src(r.source)}`).join('\n'),
      ...(b.notes ?? []).map((n) => `**${n.title}.** ${n.text}${src(n.source)}`.replace('?.**', '?**')),
    ];
    case 'table': return [table(b.head, b.rows.map(({ cells, sources = [] }) => cells.map((c, i) => c + (i === cells.length - 1 ? src(...sources) : '')))), ...(b.note ? [b.note + src(b.noteSource)] : [])];
    case 'flow': return [b.items.map((x, i) => `${i + 1}. **${x.name}**${x.time ? ` (${x.time})` : ''}: ${x.text}`).join('\n'), ...(b.note ? [b.note] : [])];
    case 'ask': return [b.items.map((x, i) => `${i + 1}. **${x.q}** ${x.why}`).join('\n')];
    case 'stats': return [b.items.map((x) => `- **${x.value}**: ${x.text}`).join('\n')];
    case 'links': return [b.items.map((x) => `- [${x.name}](${link(x.to)}): ${x.text}`).join('\n')];
    case 'calc': {
      const { sign } = currencies[b.currency], money = (n: number) => sign + n.toLocaleString(b.currency === 'INR' ? 'en-IN' : 'en-GB');
      return [
        'The calculator is on the web page. This is its example:',
        table(['You enter', 'Example', 'Note'], b.fields.map((f) => [f.label.replace(/, (\{cur\}|%)$/, ''), f.label.includes('{cur}') ? money(f.value) : f.value + (f.label.endsWith('%') ? '%' : ''), f.help])),
        [[b.result.label, b.example.big], [b.result.saved, b.example.saved], [b.result.net, b.example.net], [b.result.need, b.example.need]].map(([k, v]) => `- ${k}: **${v}**`).join('\n'),
      ];
    }
    case 'check': return [
      b.items.map((x, i) => `${i + 1}. **${x.text}.** ${x.help} If not: ${x.gap}`).join('\n'),
      'What the number of points in place means:',
      b.levels.map((l, i) => { const from = i ? b.levels[i - 1].upTo + 1 : 0; return `- **${from === l.upTo ? from : `${from} to ${l.upTo}`}: ${l.title}.** ${l.text}`; }).join('\n'),
    ];
  }
}

export function guideMarkdown(id: string, site: string): string {
  const slug = id.replace('guide-', ''), g = slug === 'digital-twin-cost' ? costGuide : guides[slug];
  if (!g) throw new Error(`${id}: no content for its markdown copy`);
  const link = (to: string) => { const [route, hash] = to.split('#'); return site + routeById(route).path + (hash ? `#${hash}` : ''); };
  return [
    `# ${g.hero.title}`,
    `> ${g.meta.description}`,
    `Web page: ${link(id)}  \n${byline(authorOf[id]!)}. Published by [Rokkun](${site}/), an applied AI engineering studio in the San Francisco Bay Area, London and Bengaluru. ${g.hero.facts.map((f) => `${f}.`).join(' ')}`,
    g.hero.lead + src(g.hero.leadSource),
    ...g.blocks.flatMap((b) => [`## ${b.title}`, b.lead + src(b.leadSource), ...body(b, link)]),
    `## ${g.faq.title}`,
    ...g.faq.items.flatMap((q) => [`### ${q.q}`, q.a + (q.link ? ` [${q.link.label}](${/^https?:/.test(q.link.to) ? q.link.to : link(q.link.to)})` : '')]),
    ...(g.sources ? ['## Sources', g.sources.lead, g.sources.items.map((s, i) => `${i + 1}. **${s.by}.** ${s.what}`).join('\n')] : []),
    `## ${g.enquiry.title}`,
    `${g.enquiry.text} [Contact Rokkun](${link('contact')})`,
  ].join('\n\n').replace(/\]\(([a-z0-9-]+)\)/g, (_, to) => `](${link(to)})`) + '\n';
}

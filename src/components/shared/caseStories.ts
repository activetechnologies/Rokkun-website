/** The case studies of one offering page, as stories for the shared section: what the client got, and what we engineered for this very offering. */
import { caseById } from '@/content/pages/case-studies';
import { offers } from '@/content/pages/case-offers';
import { picks, pickWords as w } from '@/content/pages/case-picks';
import { href } from '@/lib/href';
import type { CaseStory } from './CaseStudies';

export function storiesFor(offering: string): CaseStory[] {
  return picks[offering].map((id) => {
    const item = caseById(id), did = offers[id].filter(([route]) => route === offering).map(([, name, how]) => ({ name, how }));
    return {
      shot: id, name: item.industry, client: did[0].name, status: item.client === 'startup' ? w.startup : w.enterprise, title: item.title, text: item.text,
      did: { label: w.did, rows: did.slice(0, 1) }, result: { value: item.result, label: item.resultText }, more: { label: w.read, href: href(item.route!) },
    };
  });
}

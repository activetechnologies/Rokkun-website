/** The words of every industry page, by id. The type check fails when an industry of the list has no words yet. */
import type { IndustryId } from '../site/industries';
import type { IndustryContent } from './types';
import { manufacturing } from './manufacturing';
import { healthcare } from './healthcare';
import { fintech } from './fintech';
import { realEstate } from './real-estate';
import { legal } from './legal';
import { recruitment } from './recruitment';
import { education } from './education';
import { hospitality } from './hospitality';

export const industryContent: Record<IndustryId, IndustryContent> = {
  manufacturing, healthcare, fintech, 'real-estate': realEstate, legal, recruitment, education, hospitality,
};

/** Address of one use case on its page: "Contract review" is `use-contract-review`. */
export const caseAnchor = (name: string) =>
  'use-' + name.toLowerCase().replace(/é/g, 'e').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

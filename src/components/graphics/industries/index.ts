/** The drawings of every industry page, by id. The type check fails when an industry of the list has none yet. */
import type { IndustryId } from '@/content/site/industries';
import type { IndustryGraphics } from './types';
import { graphics as manufacturing } from './manufacturing';
import { graphics as healthcare } from './healthcare';
import { graphics as fintech } from './fintech';
import { graphics as realEstate } from './real-estate';
import { graphics as legal } from './legal';
import { graphics as recruitment } from './recruitment';
import { graphics as education } from './education';
import { graphics as hospitality } from './hospitality';

export const industryGraphics: Record<IndustryId, IndustryGraphics> = {
  manufacturing, healthcare, fintech, 'real-estate': realEstate, legal, recruitment, education, hospitality,
};

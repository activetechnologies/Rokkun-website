/** Who wrote which guide: business and costs by Akshay, technical ones by Sreeraj. Names and titles are those of the leadership section of Our story. */
import { content } from '@/content/pages/our-story';

export interface Author { name: string; role: string; /** File name in public/images/pages/our-story/people. */ photo: string; /** One sentence, in Akshay's words of 27 Dec 2026. */ about: string }

export const writtenBy = 'Written by';

const { people } = content.sections;
const akshay: Author = { name: people.akshayAgarwal, role: people.founderAndChiefExecutive, photo: 'akshay-agarwal', about: 'More than 20 years of experience in digital transformation and AI transformation.' };
const sreeraj: Author = { name: people.sreerajR, role: people.headOfAIEngineering, photo: 'sreeraj-r', about: 'More than 8 years of professional experience.' };

/** By route id. Every guide needs one: `npm run check:seo` stops the build of a guide without an author. */
export const authorOf: Record<string, Author> = {
  'guide-digital-twin-cost': akshay,
  'guide-ai-implementation-cost-india': akshay,
  'guide-ai-consulting-australia': akshay,
  'guide-ai-consultancy-uk': akshay,
  'guide-ai-companies-bangalore': akshay,
  'guide-ai-consulting-uae-saudi-arabia-oman': akshay,
  'guide-digital-twin-uk-manufacturers': akshay,
  'guide-ai-pilots-to-production': akshay,
  'guide-ai-agents-for-business': akshay,
  'guide-ai-for-recruitment-agencies': akshay,
  'guide-software-development-rates': akshay,
  'guide-digital-twin-existing-plc-data': sreeraj,
  'guide-digital-twin-in-manufacturing': sreeraj,
  'guide-predictive-maintenance-in-manufacturing': sreeraj,
  'guide-ai-in-manufacturing': sreeraj,
  'guide-rag-vs-fine-tuning': sreeraj,
  'guide-ai-for-existing-cctv-cameras': sreeraj,
  'guide-ai-knowledge-base-for-company-documents': sreeraj,
  'guide-forward-deployed-engineer': sreeraj,
};

export const byline = (a: Author) => `By ${a.name}, ${a.role}`;

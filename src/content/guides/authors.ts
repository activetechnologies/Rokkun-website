/** Who wrote which guide: business and costs by Akshay, technical ones by Sreeraj. Names and titles are those of the leadership section of Our story. */
import { content } from '@/content/pages/our-story';

export interface Author { name: string; role: string }

const { people } = content.sections;
const akshay: Author = { name: people.akshayAgarwal, role: people.founderAndChiefExecutive };
const sreeraj: Author = { name: people.sreerajR, role: people.technicalLead };

/** By route id. Every guide needs one: `npm run check:seo` stops the build of a guide without an author. */
export const authorOf: Record<string, Author> = {
  'guide-digital-twin-cost': akshay,
  'guide-ai-implementation-cost-india': akshay,
  'guide-ai-consulting-australia': akshay,
  'guide-ai-consulting-uae-saudi-arabia-oman': akshay,
  'guide-digital-twin-uk-manufacturers': akshay,
  'guide-ai-pilots-to-production': akshay,
  'guide-ai-agents-for-business': akshay,
  'guide-ai-for-recruitment-agencies': akshay,
  'guide-digital-twin-existing-plc-data': sreeraj,
  'guide-digital-twin-in-manufacturing': sreeraj,
  'guide-predictive-maintenance-in-manufacturing': sreeraj,
  'guide-ai-in-manufacturing': sreeraj,
  'guide-rag-vs-fine-tuning': sreeraj,
  'guide-ai-for-existing-cctv-cameras': sreeraj,
  'guide-forward-deployed-engineer': sreeraj,
};

export const byline = (a: Author) => `By ${a.name}, ${a.role}`;

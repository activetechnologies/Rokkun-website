/**
 * The case studies each offering page shows, best fit first. Rules, checked in tests/case-studies.spec.ts: the project lists that offering in case-offers.ts,
 * a For tech startups page shows startups, a For enterprises page shows enterprises where there are enough, and one page never shows an industry twice.
 * Forward deployment is not here: no project has been confirmed for it yet.
 */
import type { ArtId } from './case-studies';

export const picks: Record<string, ArtId[]> = {
  'ai-engineering': ['property', 'dental', 'supply'],
  'product-engineering': ['pay', 'coal', 'hotel'],
  'data-engineering': ['email', 'dental', 'parking'],
  'devops-cloud-engineering': ['cloud', 'care', 'wash'],
  'qa-engineering': ['cloud', 'deals', 'market'],
  'cybersecurity-ai-security': ['pay', 'medical', 'rent'],
  'remote-teams': ['rent', 'coach', 'supply'],
  'put-ai-to-work': ['press', 'desk', 'clinical'],
  'build-ai-first-software': ['cloud', 'portal', 'billboard'],
  'modernise-existing-systems': ['debt', 'ats', 'donors'],
};

export const pickWords = {
  /** The lead line on a phone, by page: one line, so that the section fits the screen. */
  short: {
    'ai-engineering': 'Three projects, without client names.',
    'product-engineering': 'Three projects, without client names.',
    'data-engineering': 'Three projects, without client names.',
    'devops-cloud-engineering': 'Three projects, without client names.',
    'qa-engineering': 'Three projects, without client names.',
    'cybersecurity-ai-security': 'Three projects, without client names.',
    'remote-teams': 'Three projects, without client names.',
    'put-ai-to-work': 'From a factory to a hospital group.',
    'build-ai-first-software': 'Three products, built around AI.',
    'modernise-existing-systems': 'Two CRMs and a hiring system.',
  } as Record<string, string>, did: 'What we engineered', read: 'Read the case study', enterprise: 'Enterprise', startup: 'Startup' };

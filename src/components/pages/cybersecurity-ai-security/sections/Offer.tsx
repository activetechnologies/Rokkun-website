/* cybersecurity-ai-security · What we do, in the shared tabs. Words live in src/content/pages/cybersecurity-ai-security.ts (`offer`). */
import StartupOffer from '@/components/shared/StartupOffer';
import type { Layout } from '@/components/shared/StudioSection';
import { offer } from '@/content/pages/cybersecurity-ai-security';

export default function Offer({ v }: { v: Layout }) {
  return <StartupOffer v={v} offer={offer} />;
}

/* ai-engineering · What we do, in the shared tabs. Words live in src/content/pages/ai-engineering.ts (`offer`). */
import StartupOffer from '@/components/shared/StartupOffer';
import type { Layout } from '@/components/shared/StudioSection';
import { offer } from '@/content/pages/ai-engineering';

export default function Offer({ v }: { v: Layout }) {
  return <StartupOffer v={v} offer={offer} />;
}

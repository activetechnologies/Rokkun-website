import LegalPage from '@/components/site/LegalPage';
import { terms } from '@/content/legal/terms';

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <LegalPage routeId="terms" doc={terms} />;
}

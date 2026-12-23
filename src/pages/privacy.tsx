import LegalPage from '@/components/site/LegalPage';
import { privacy } from '@/content/legal/privacy';

export const config = { unstable_runtimeJS: false };

export default function Page() {
  return <LegalPage routeId="privacy" doc={privacy} />;
}

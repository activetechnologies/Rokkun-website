/* digital-twin-physical-assets · desktop · section "run": the shared How we work section. */
import { HowWeWorkDesktop } from '@/components/shared/HowWeWork';
import { howWeWork } from '../howWeWork';

export default function Run() {
  return <HowWeWorkDesktop {...howWeWork} />;
}

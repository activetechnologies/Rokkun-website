/* ai-engineering · desktop · section "contact". Words live in src/content/pages/ai-engineering.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/ai-engineering';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <NextStep page="ai-engineering" eyebrow={c.contact.yourNextStep} title={c.contact.bringUsTheFeature} lead={c.contact.anAISpecialistWill} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

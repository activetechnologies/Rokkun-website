/* ai-strategy · desktop · section "contact". Words live in src/content/pages/ai-strategy.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <NextStep page="ai-strategy" eyebrow={c.contact.yourNextStep} title={c.contact.bringUsTheAI} lead={c.contact.wellShowYouWhere} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

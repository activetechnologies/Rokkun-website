/* put-ai-to-work · desktop · section "contact". Words live in src/content/pages/put-ai-to-work.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <NextStep page="put-ai-to-work" eyebrow={c.contact.yourNextStep} title={c.contact.bringUsTheUse} lead={c.contact.wellShowYouHow} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

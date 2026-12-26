/* data-and-systems · desktop · section "contact". Words live in src/content/pages/data-and-systems.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <NextStep page="data-and-systems" eyebrow={c.contact.yourNextStep} title={c.contact.bringUsTheAI} lead={c.contact.wellMapTheData} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

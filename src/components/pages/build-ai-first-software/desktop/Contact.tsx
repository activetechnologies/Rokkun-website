/* build-ai-first-software · desktop · section "contact". Words live in src/content/pages/build-ai-first-software.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close mos" id="contact" data-in="">
      <canvas className="mosaic" id="mosaic" aria-hidden="true" />
      <NextStep page="build-ai-first-software" eyebrow={c.contact.yourNextStep} title={c.contact.bringUsTheTool} lead={c.contact.wellTellYouWhat} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

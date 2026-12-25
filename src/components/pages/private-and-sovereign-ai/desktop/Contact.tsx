/* private-and-sovereign-ai · desktop · section "contact". Words live in src/content/pages/private-and-sovereign-ai.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/private-and-sovereign-ai';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close mos svc" id="contact" data-in="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <NextStep page="private-and-sovereign-ai" eyebrow={c.contact.yourNextStep} title={c.contact.bringUsOneAI} lead={c.contact.wellTellYouWhich} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

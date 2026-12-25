/* modernise-existing-systems · desktop · section "contact". Words live in src/content/pages/modernise-existing-systems.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close mos" id="contact" data-in="">
      <canvas className="vine" id="vine" aria-hidden="true" />
      <NextStep page="modernise-existing-systems" eyebrow={c.contact.yourNextStep} title={c.contact.bringUsTheSystem} lead={c.contact.wellTellYouWhat} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

/* qa-engineering · desktop · section "contact". Words live in src/content/pages/qa-engineering.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/qa-engineering';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <NextStep page="qa-engineering" eyebrow={c.contact.yourNextStep} title={c.contact.bringUsYourNext} lead={c.contact.aQASpecialistWill} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

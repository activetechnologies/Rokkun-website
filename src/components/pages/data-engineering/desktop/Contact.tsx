/* data-engineering · desktop · section "contact". Words live in src/content/pages/data-engineering.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/data-engineering';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <NextStep page="data-engineering" eyebrow={c.contact.yourNextStep} title={c.contact.bringUsYourSources} lead={c.contact.aDataSpecialistWill} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

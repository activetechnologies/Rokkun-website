/* remote-teams · desktop · section "contact". Words live in src/content/pages/remote-teams.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/remote-teams';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <NextStep page="remote-teams" eyebrow={c.contact.yourNextStep} title={c.contact.tellUsWhatsOn} lead={c.contact.aSpecialistWillLook} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

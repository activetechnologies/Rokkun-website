/* cybersecurity-ai-security · desktop · section "contact". Words live in src/content/pages/cybersecurity-ai-security.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/cybersecurity-ai-security';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <NextStep page="cybersecurity-ai-security" eyebrow={c.contact.yourNextStep} title={c.contact.bringUsTheQuestionnaire} lead={c.contact.aSecuritySpecialistWill} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

/* forward-deployment-engineering · desktop · section "contact". Words live in src/content/pages/forward-deployment-engineering.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/forward-deployment-engineering';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <NextStep page="forward-deployment-engineering" eyebrow={c.contact.yourNextStep} title={c.contact.bringUsTheCustomer} lead={c.contact.aSpecialistWillLook} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

/* devops-cloud-engineering · desktop · section "contact". Words live in src/content/pages/devops-cloud-engineering.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/devops-cloud-engineering';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <NextStep page="devops-cloud-engineering" eyebrow={c.contact.yourNextStep} title={c.contact.bringUsYourSetup} lead={c.contact.aCloudSpecialistWill} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

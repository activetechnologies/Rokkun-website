/* digital-twin-physical-assets · desktop · section "contact". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-twin="" aria-hidden="true" />
      <NextStep page="digital-twin-physical-assets" eyebrow={c.contact.yourNextStep} title={c.contact.whichMachineOrLine} lead={c.contact.tellUsWellLook} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

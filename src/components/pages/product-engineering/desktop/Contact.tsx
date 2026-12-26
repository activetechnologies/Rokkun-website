/* product-engineering · desktop · section "contact". Words live in src/content/pages/product-engineering.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/product-engineering';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <NextStep page="product-engineering" eyebrow={c.contact.yourNextStep} title={c.contact.bringUsTheIdea} lead={c.contact.aSpecialistWillTell} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

/* run-and-scale · desktop · section "contact". Words live in src/content/pages/run-and-scale.ts. */
import NextStep from '@/components/shared/NextStep';
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Contact() {
  return (
    <section className="close" id="contact" data-in="">
      <canvas className="nx-sq" data-mosaic="" aria-hidden="true" />
      <NextStep page="run-and-scale" eyebrow={c.contact.yourNextStep} title={c.contact.whereWillAIPay} lead={c.contact.everyScaledUseCase} note={c.contact.a30MinuteConversation} />
    </section>
  );
}

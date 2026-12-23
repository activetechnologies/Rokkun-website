/* contact · section "others": careers, partnerships and media. Careers opens its page; the other two open the form above on their own question
   (assets/js/pages/contact/03-form.js). Each drawing has one dark piece, which moves when the card is hovered. */
import { content, others } from '@/content/pages/contact';
import { href } from '@/lib/href';

const c = content.sections.others;

/** Isometric point: x runs right and down, y left and down, z up. */
const at = (x: number, y: number, z: number) => `${((x - y) * 0.866).toFixed(1)} ${((x + y) * 0.5 - z).toFixed(1)}`;
type P3 = [number, number, number];
const face = (...p: P3[]) => `M${p.map((q) => at(...q)).join('L')}Z`;
const line = (...p: P3[]) => `M${p.map((q) => at(...q)).join('L')}`;

/** A solid block from its near-top corner outwards: top, left and right faces. */
function Box({ x, y, z, w, d, h }: { x: number; y: number; z: number; w: number; d: number; h: number }) {
  const X = x + w, Y = y + d, Z = z + h;
  return (
    <>
      <path d={face([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} />
      <path className="l" d={face([x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z])} />
      <path className="r" d={face([X, y, Z], [X, Y, Z], [X, Y, z], [X, y, z])} />
    </>
  );
}
/** Lines of text on top of a sheet; `s` are their lengths. */
const Text = ({ x, y, z, s }: { x: number; y: number; z: number; s: number[] }) => <path className="n" d={s.map((n, i) => line([x, y + i * 14, z], [x + n, y + i * 14, z])).join('')} />;
const move = (x: string, y: string) => ({ '--mx': x, '--my': y }) as React.CSSProperties;

/** Role sheets in a stack; the one that fits slides out. */
const Roles = () => (
  <svg viewBox="-112 -92 270 226" aria-hidden="true">
    <Box x={0} y={0} z={0} w={120} d={120} h={7} />
    <Box x={0} y={0} z={24} w={120} d={120} h={7} />
    <g className="k" style={move('14px', '8px')}><Box x={52} y={0} z={48} w={120} d={120} h={7} /><Text x={70} y={24} z={55} s={[44, 84, 84, 60]} /></g>
    <Box x={0} y={0} z={72} w={120} d={120} h={7} />
    <Text x={18} y={24} z={79} s={[44, 84, 84, 60]} />
  </svg>
);
/** Two different blocks, held together by one piece. */
const Join = () => (
  <svg viewBox="-92 -76 208 194" aria-hidden="true">
    <Box x={0} y={0} z={0} w={48} d={96} h={48} />
    <Box x={76} y={0} z={0} w={48} d={96} h={48} />
    <g className="k" style={move('0', '6px')}><Box x={22} y={34} z={56} w={80} d={28} h={14} /></g>
  </svg>
);
/** A page of an article, with the quote standing out from it. */
const Article = () => (
  <svg viewBox="-104 -40 208 160" aria-hidden="true">
    <Box x={0} y={0} z={0} w={112} d={112} h={8} />
    <Text x={14} y={16} z={8} s={[84, 56]} />
    <Text x={66} y={48} z={8} s={[32, 32, 32, 20]} />
    <g className="k" style={move('0', '-8px')}><Box x={14} y={48} z={18} w={42} d={48} h={10} /></g>
  </svg>
);

const art: Record<string, () => React.JSX.Element> = { careers: Roles, partners: Join, media: Article };

export default function Others() {
  return (
    <section className="ab-band ab-paper ct-ot" id="others">
      <div className="ab-w">
        <span className="ab-k">{c.eyebrow}</span>
        <h2 className="ab-h2">{c.title}</h2>
        <div className="ct-og" data-st="">
          {others.map(({ id, label, title, text, action, need }) => {
            const Art = art[id];
            return (
              <article key={id} className="ab-card ct-o">
                <div>
                  <p className="ct-oc">{label}</p>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a className="ab-lk" href={need ? '#contact' : href('careers', 'roles')} data-need={need}><span>{action}</span><b aria-hidden="true">→</b></a>
                </div>
                <Art />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

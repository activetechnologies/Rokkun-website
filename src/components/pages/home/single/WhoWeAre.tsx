/* home · single · section "who". Words live in src/content/pages/home.ts. */
import { content } from '@/content/pages/home';
import { asset } from '@/lib/assets';

const c = content.sections.who;
const facts = [
  [c.s19, c.plus, c.yearsOfExperience],
  [c.s92, c.s10, c.csatScore],
  [c.s100, c.plus, c.engineers],
];

/** Each word is its own box, so who.js can bring the words in one by one. */
function Words({ text }: { text: string }) {
  return text.split(' ').map((word, i) => (
    <span key={i}>
      {i > 0 && ' '}
      <i className="who-w">{word}</i>
    </span>
  ));
}

export default function WhoWeAre() {
  return (
    <section id="who">
      <link rel="stylesheet" href={asset('css/pages/home/who.css')} />
      <div className="who-stage">
        <div className="who-sun" aria-hidden="true" />
        <div className="who-frame">
          <div className="who-say">
            <div className="eyebrow">{c.whoWeAre}</div>
            <h2>
              <span className="vh">{`${c.studio} ${c.weMakeAIWork} ${c.for} ${c.you}`}</span>
              <span className="who-l" aria-hidden="true"><Words text={c.studio} /></span>
              <span className="who-l" aria-hidden="true">
                <Words text={c.weMakeAIWork} />
                <br />
                <Words text={c.for} />{' '}
                <span className="who-roll">
                  {[c.enterprises, c.startups, c.you].map((word) => <i key={word} className="who-w">{word}</i>)}
                </span>
              </span>
            </h2>
          </div>
          <ul>
            {facts.map(([figure, unit, label]) => (
              <li key={label}>
                <b>{figure}<small className={unit === c.plus ? undefined : 'who-of'}>{unit}</small></b>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

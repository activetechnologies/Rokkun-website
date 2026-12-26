/* A list to tick, and what the ticks mean. The page arrives with nothing ticked and the lowest level shown; assets/js/pages/guides/01-guide.js follows the reader. */
import type { Check as Block } from '@/content/guides/types';
import { Head } from './parts';

export default function Check({ c }: { c: Block }) {
  const { count, sentence, none, levels } = c, first = levels[0]!;
  return (
    <section className="sec st-quiet" id={c.id}>
      <div className="ab-w">
        <Head c={c} />
        <div className="gd-calc gd-check" id="gdCheck" data-words={JSON.stringify({ count, sentence, none, levels })}>
          <form className="gd-ticks" autoComplete="off">
            {c.items.map((x, i) => (
              <label key={x.text} htmlFor={`gd-c${i}`}>
                <input type="checkbox" id={`gd-c${i}`} data-gap={x.gap} />
                <span><b>{x.text}</b><small>{x.help}</small></span>
              </label>
            ))}
          </form>
          <div className="gd-out"><div>
            <div role="status">
              <p className="gd-l" data-o="count">{count.replace('{n}', '0').replace('{total}', String(c.items.length))}</p>
              <p className="gd-big" data-o="title">{first.title}</p>
              <p className="gd-why" data-o="text">{first.text}</p>
            </div>
            <div className="gd-meter" aria-hidden="true">{c.items.map((x) => <i key={x.text} />)}</div>
            <p className="gd-l gd-gl">{c.missing}</p>
            <ul className="gd-gaps" data-o="gaps">{c.items.slice(0, 3).map((x) => <li key={x.gap}>{x.gap}</li>)}</ul>
            <a className="btn lt gd-send" href="#enquiry" data-send-numbers={c.chip}><span className="btn-lb">{c.send}</span><i aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></i></a>
            <p className="gd-n">{c.caveat}</p>
          </div></div>
        </div>
      </div>
    </section>
  );
}

/* The payback calculator. The page arrives with the example worked out; assets/js/pages/guides/01-guide.js follows what the reader types. */
import { Head } from './parts';

interface Field { id: string; label: string; help: string; value: number; step: number; money: boolean; max?: number }
interface Words {
  eyebrow: string; title: string; lead: string; fields: Field[]; example: Record<'big' | 'saved' | 'net' | 'need', string>;
  result: Record<'label' | 'months' | 'never' | 'neverText' | 'empty' | 'saved' | 'net' | 'need' | 'needValue' | 'needOver' | 'send' | 'sentence' | 'caveat', string>;
}

export default function Payback({ c }: { c: Words }) {
  const r = c.result;
  return (
    <section className="sec st-quiet" id="payback">
      <div className="ab-w">
        <Head c={c} />
        <div className="gd-calc" id="gdCalc" data-words={JSON.stringify(r)}>
          <form className="gd-form" autoComplete="off">
            {c.fields.map((f) => (
              <div key={f.id}>
                <label htmlFor={`gd-${f.id}`}>{f.label}</label>
                <input id={`gd-${f.id}`} name={f.id} inputMode="decimal" maxLength={16} defaultValue={f.value.toLocaleString('en-IN')} aria-describedby={`gd-${f.id}-h`} data-max={f.max} />
                <p id={`gd-${f.id}-h`}>{f.help}</p>
              </div>
            ))}
          </form>
          <div className="gd-out" role="status">
            <p className="gd-l" data-o="label">{r.label}</p>
            <p className="gd-big" data-o="big">{c.example.big}</p>
            <p className="gd-why" data-o="why" hidden />
            <dl>
              <div><dt>{r.saved}</dt><dd data-o="saved">{c.example.saved}</dd></div>
              <div><dt>{r.net}</dt><dd data-o="net">{c.example.net}</dd></div>
              <div><dt>{r.need}</dt><dd data-o="need">{c.example.need}</dd></div>
            </dl>
            <a className="gd-send" href="#enquiry" data-send-numbers="">{r.send} <b aria-hidden="true">→</b></a>
            <p className="gd-n">{r.caveat}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

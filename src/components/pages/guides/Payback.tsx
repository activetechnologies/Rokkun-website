/* The payback calculator. The page arrives with the example worked out; assets/js/pages/guides/01-guide.js follows what the reader types. */
import { enquiry } from '@/content/pages/guides';
import type { Calc } from '@/content/guides/types';
import { Head } from './parts';

export default function Payback({ c }: { c: Pick<Calc, 'eyebrow' | 'title' | 'lead' | 'fields' | 'example' | 'result'> & { currency?: Calc['currency'] } }) {
  const r = c.result, currency = c.currency ?? 'INR';
  return (
    <section className="sec st-quiet" id="payback">
      <div className="ab-w">
        <Head c={c} />
        <div className="gd-calc" id="gdCalc" data-currency={currency} data-words={JSON.stringify(r)}>
          <form className="gd-form" autoComplete="off">
            {c.fields.map((f) => (
              <div key={f.id}>
                <label htmlFor={`gd-${f.id}`}>{f.label}</label>
                <input id={`gd-${f.id}`} name={f.id} inputMode="decimal" maxLength={16} defaultValue={f.value.toLocaleString(currency === 'INR' ? 'en-IN' : 'en-GB')} aria-describedby={`gd-${f.id}-h`} data-max={f.max} />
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
            <a className="gd-send" href="#enquiry" data-send-numbers={enquiry.numbers}>{r.send} <b aria-hidden="true">→</b></a>
            <p className="gd-n">{r.caveat}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

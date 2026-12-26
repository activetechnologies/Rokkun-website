/* The payback calculator. The page arrives with the example worked out; assets/js/pages/guides/01-guide.js follows what the reader types. */
import { enquiry } from '@/content/pages/guides';
import { currencies, currencyWords, offered } from '@/content/guides/currencies';
import type { Calc } from '@/content/guides/types';
import { Head } from './parts';

export default function Payback({ c }: { c: Pick<Calc, 'eyebrow' | 'title' | 'lead' | 'fields' | 'example' | 'result'> & { currency?: Calc['currency'] } }) {
  const r = c.result, currency = c.currency ?? 'INR';
  const choices = offered.includes(currency) ? offered : [currency, ...offered];
  return (
    <section className="sec st-quiet" id="payback">
      <div className="ab-w">
        <Head c={c} />
        <div className="gd-calc" id="gdCalc" data-currency={currency} data-rates={JSON.stringify(currencies)} data-words={JSON.stringify(r)}>
          <form className="gd-form" autoComplete="off">
            <div className="gd-cur" role="radiogroup" aria-labelledby="gd-cur-l" aria-describedby="gd-cur-h">
              <span id="gd-cur-l">{currencyWords.label}</span>
              <div>
                {choices.map((k) => (
                  <label key={k}><input type="radio" name="currency" value={k} defaultChecked={k === currency} aria-label={currencies[k].name} /><span>{k}</span></label>
                ))}
              </div>
              <p id="gd-cur-h">{currencyWords.help}</p>
            </div>
            {c.fields.map((f) => (
              <div key={f.id}>
                <label htmlFor={`gd-${f.id}`}>{f.label.split('{cur}')[0]}{f.label.includes('{cur}') && <span data-cur>{currencies[currency].sign}</span>}</label>
                <input id={`gd-${f.id}`} name={f.id} inputMode="decimal" maxLength={16} defaultValue={f.value.toLocaleString(currency === 'INR' ? 'en-IN' : 'en-GB')} aria-describedby={`gd-${f.id}-h`} data-max={f.max} data-money={f.label.includes('{cur}') || undefined} />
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
            <a className="btn lt gd-send" href="#enquiry" data-send-numbers={enquiry.numbers}><span className="btn-lb">{r.send}</span><i aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></i></a>
            <p className="gd-n">{r.caveat}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

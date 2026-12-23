import { shared } from '@/content/industries/shared';
import type { IndustryContent } from '@/content/industries/types';
import { Head, Sep } from './parts';

export default function Control({ c }: { c: IndustryContent['control'] }) {
  const s = shared.control;
  return (
    <section className="sec" id="decides">
      <Sep />
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} intro={c.intro} />
        <div className="dtw" data-rv="">
          <table className="dt">
            <thead><tr><td /><th scope="col">{s.ai}</th><th scope="col">{s.team}</th></tr></thead>
            <tbody>{c.rows.map((r) => <tr key={r.work}><th scope="row">{r.work}</th><td><b className="m">{s.ai}</b>{r.ai}</td><td><b className="m">{s.team}</b>{r.team}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="dn"><p><b>{s.unsure.title}</b>{s.unsure.text}</p><p><b>{s.why.title}</b>{s.why.text}</p></div>
      </div>
    </section>
  );
}

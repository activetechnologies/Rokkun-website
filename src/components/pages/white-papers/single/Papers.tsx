/* One pop-up per paper (a drawer on phones and tablets): the short version, what the full paper covers, and the form that asks for it by email. All three fields are required. */
import { content, issuedText, papers } from '@/content/pages/white-papers';
import { href } from '@/lib/href';
import Arrow from '@/components/pages/contact/single/Arrow';
import Cover from './Cover';

const c = content.sections.paper;

export default function Papers() {
  return papers.map((p) => (
    <div key={p.id} className="rk-pop wp-d" id={p.id} aria-hidden="true">
      <div className="rk-pop-s" />
      <div className="rk-pop-p" role="dialog" aria-modal="true" aria-labelledby={`t-${p.id}`}>
      <div className="rk-pop-h"><span className="ab-k">{content.sections.stand.kind} · {issuedText(p)}</span><button type="button" className="rk-pop-x" aria-label={c.close} /></div>
      <div className="rk-pop-b wp-g">
        <div className="wp-m">
          <h2 id={`t-${p.id}`}>{p.title}</h2>
          <p className="wp-for">{p.readers}</p>
          <h3>{c.short}</h3>
          <p>{p.short}</p>
          <div className="wp-fig">
            <b>{p.figure}</b>
            <p>{p.figureText} <a href={p.sourceUrl}>{p.source}</a></p>
          </div>
          <h3>{c.doThis}</h3>
          <ol>{p.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          <h3>{c.full}</h3>
          <ul>{p.topics.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
        <div className="wp-s">
          <Cover paper={p} />
          <form noValidate>
            <h3>{c.formTitle}</h3>
            <label htmlFor={`f-${p.id}`}>{c.name}</label>
            <input id={`f-${p.id}`} name="name" type="text" autoComplete="name" maxLength={100} required aria-describedby={`m-${p.id}`} />
            <label htmlFor={`c-${p.id}`}>{c.company}</label>
            <input id={`c-${p.id}`} name="company" type="text" autoComplete="organization" maxLength={120} required aria-describedby={`m-${p.id}`} />
            <label htmlFor={`e-${p.id}`}>{c.email}</label>
            <input id={`e-${p.id}`} name="email" type="email" autoComplete="email" placeholder={c.placeholder} required aria-describedby={`m-${p.id}`} />
            <label className="wp-ck"><input id={`n-${p.id}`} name="updates" type="checkbox" /><span>{c.optIn}</span></label>
            <input className="wp-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <p className="wp-msg" id={`m-${p.id}`} role="status" data-name={c.noName} data-company={c.noCompany} data-bad={c.invalid} data-own={c.workOnly} data-sending={c.sending} data-done={c.done} data-failed={c.failed} data-wait={c.notReady} data-nomail={c.noMail} data-preview={c.previewDone} />
            <button type="submit" className="btn"><span className="btn-lb">{c.send}</span><Arrow /></button>
            <p className="ab-note">{c.note} <a href={href('privacy')}>{c.privacy}</a></p>
          </form>
        </div>
      </div>
      </div>
    </div>
  ));
}

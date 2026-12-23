/* One dialog per paper: the short version, what the full paper covers, and the form that asks for it by email. */
import { content, papers } from '@/content/pages/white-papers';
import { href } from '@/lib/href';
import Arrow from '@/components/pages/contact/single/Arrow';
import Cover from './Cover';

const c = content.sections.paper;

export default function Papers() {
  return papers.map((p) => (
    <dialog key={p.id} className="wp-d" id={p.id} aria-labelledby={`t-${p.id}`}>
      <div className="wp-bar"><button type="button" className="wp-x" aria-label={c.close} /></div>
      <div className="wp-g">
        <div className="wp-m">
          <span className="ab-k">{p.topic}</span>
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
            <label htmlFor={`e-${p.id}`}>{c.email}</label>
            <input id={`e-${p.id}`} name="email" type="email" autoComplete="email" placeholder={c.placeholder} required aria-describedby={`m-${p.id}`} />
            <label className="wp-ck"><input id={`n-${p.id}`} name="updates" type="checkbox" /><span>{c.optIn}</span></label>
            <p className="wp-msg" id={`m-${p.id}`} role="status" data-bad={c.invalid} data-own={c.workOnly} data-ok={c.previewDone} />
            <button type="submit" className="btn"><span className="btn-lb">{c.send}</span><Arrow /></button>
            <p className="ab-note">{c.note} <a href={href('privacy')}>{c.privacy}</a></p>
          </form>
        </div>
      </div>
    </dialog>
  ));
}

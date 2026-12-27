/**
 * The way on, on phones and upright tablets: a row that rises out of the chapter bar once 60% of the page has been seen, or when someone races down
 * (docs/STYLE.md, "Next page"). It names the next page, one tap away, with More beside it. At the end of a section it asks where to go. Both open a drawer with
 * the other sections and our AI.
 * It waits in a <template>; assets/ds/st-next.js puts it into the page's bar and leaves out what this visitor has read. A page without a bar has none.
 * The AI in the drawer has files of its own: st-next-ai.js asks and shows the answers, st-next-light.js draws the light.
 * Which page leads where: src/config/next-page.ts.
 */
import { asset } from '@/lib/assets';
import { nextOf } from '@/config/next-page';
import { findPage as f } from '@/content/site/find-page';
import { fold } from '@/content/site/fold';
import { Up } from './Up';
import { nextPage as w } from '@/content/site/next-page';

const Arrow = () => <i aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" /></svg></i>;

export default function NextPage({ id, phone }: { id: string; /** A MOVE page: its drawers have the look of ds/st-phone.css. */ phone: boolean }) {
  const next = nextOf(id);
  if (!next) return null;
  return (<>
    <template id="nxpT">
      <div className="nxp" inert>
        <div>
          {next.links.map(({ path, label, name }) => <a className="nxp-w" key={path} href={path}><span><small>{label}</small> <b>{name}</b></span><Arrow /></a>)}
          {next.ask && next.links.length > 0 && <button type="button" className="nxp-m" aria-haspopup="dialog" aria-label={w.moreLong}><b>{w.more}</b><Up /></button>}
          {next.ask && <button type="button" className="nxp-w" aria-haspopup="dialog"><span><small>{w.askSmall}</small> <b>{w.ask}</b></span><Up /></button>}
        </div>
      </div>
      {next.ask && (
        <div className={`rk-pop nxp-pop ${phone ? 'pk-pop' : 'sf-pop'}`} aria-hidden="true">
          <div className="rk-pop-s" />
          <div className="rk-pop-p" role="dialog" aria-modal="true" aria-labelledby="nxpD">
            <div className="rk-pop-h"><p className="sf-t" id="nxpD">{w.ask}</p><button type="button" className="rk-pop-x" aria-label={fold.close} /></div>
            <div className="rk-pop-b">
              <form className="nxp-f" noValidate data-words={JSON.stringify(f)}>
                <label htmlFor="nxpQ">{f.label}</label>
                <div className="nxp-i"><div><input id="nxpQ" name="text" type="text" maxLength={300} placeholder={f.placeholder} autoComplete="off" enterKeyHint="go" /><button type="submit" aria-label={f.go}><Arrow /></button></div></div>
                <div className="nxp-r" aria-live="polite" />
              </form>
              {next.ask.map((a) => (
                <div className="nxp-g" key={a.name}>
                  <p>{a.name}</p>
                  <ul>
                    {a.sections.map((s) => (
                      <li key={s.name} data-own={s.own ? w.earlier : undefined} data-pages={JSON.stringify(s.pages)}>
                        <a href={s.pages[0].path}><span><b>{s.name}</b> <small>{s.line}</small></span><Arrow /></a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </template>
    {next.ask && <script src={asset('ds/st-next-light.js')} />}
    {next.ask && <script src={asset('ds/st-next-ai.js')} />}
  </>);
}

/* contact · section "contact": the message box that becomes a short form. Words live in src/content/pages/contact.ts;
   behaviour in assets/js/pages/contact/03-form.js. */
import { content, form, offices } from '@/content/pages/contact';
import { href } from '@/lib/href';
import Arrow from './Arrow';

const c = content.sections.hero;
const data = { form, offices: offices.map(({ id, country, lat, lon, hq }) => ({ id, country, lat, lon, hq })) };

export default function Hero() {
  return (
    <section className="ct-hero" id="contact">
      <canvas className="ct-sky" id="ctSky" aria-hidden="true" />
      <div className="ab-w">
        <span className="ab-k">{c.eyebrow}</span>
        <h1>{c.title}</h1>
        <p className="ab-lead">{c.lead}</p>
        <div className="ct-card" id="ctCard">
          <form className="ct-s1" id="ctS1" noValidate>
            <label className="vh" htmlFor="ctMsg">{c.label}</label>
            <div className="ct-ed">
              <div className="ct-mir" id="ctMir" aria-hidden="true" />
              <textarea id="ctMsg" name="message" rows={3} maxLength={4000} placeholder={form.examples[0]} defaultValue="" />
            </div>
            <div className="ct-got" id="ctGot" aria-live="polite" />
            <div className="ct-job" id="ctJob" hidden>
              <div>
                <b>{c.jobTitle}</b>
                <p>{c.jobText}</p>
              </div>
              <button type="button" className="ab-lk" id="ctJobNo"><span>{c.jobNo}</span></button>
            </div>
            <p className="ct-err" id="ctErr1" role="alert" />
            <div className="ct-bar">
              <div className="ct-st" id="ctSt" role="group" aria-label={c.start}>
                {form.starters.map((s) => <button key={s.label} type="button" data-t={s.text}>{s.label}</button>)}
              </div>
              <div className="ct-go">
                <label className="ct-file">
                  <svg viewBox="0 0 16 16" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 7.5L8 12.5a3.2 3.2 0 0 1-4.5-4.5l5.2-5.2a2.1 2.1 0 0 1 3 3L6.6 11a1 1 0 0 1-1.5-1.5L9.6 5" /></svg>
                  <span>{c.attach}</span>
                  <input type="file" id="ctFile" accept=".pdf,.doc,.docx,.txt" />
                </label>
                <button type="submit" className="btn" id="ctNext" data-a={c.next} data-b={c.toCareers}><span className="btn-lb">{c.next}</span><Arrow /></button>
              </div>
            </div>
          </form>
          <form className="ct-s2" id="ctS2" noValidate hidden>
            <div className="ct-br">
              <div className="ct-w">
                <span className="ct-l">{c.wrote}</span>
                <button type="button" className="ab-lk" id="ctEdit"><span>{c.edit}</span></button>
                <blockquote id="ctQuote" />
              </div>
              <div className="ct-u">
                <span className="ct-l">{c.understood}</span>
                <p className="ct-sum" id="ctSum" />
                <div className="ct-got" id="ctGot2" />
                <div className="ct-q"><label htmlFor="ctA" id="ctQ" /><input id="ctA" name="answer" maxLength={400} placeholder={form.optional} /></div>
              </div>
            </div>
            <div className="ct-me">
              <p className="ct-sen">
                <span>{c.im}</span>{' '}
                <input id="ctName" name="name" autoComplete="name" required maxLength={100} placeholder={c.name} aria-label={c.name} aria-describedby="ctErr2" />{' '}
                <span>{c.from}</span>{' '}
                <input id="ctCo" name="company" autoComplete="organization" maxLength={120} placeholder={c.company} aria-label={c.company} />{' '}
                <span>{c.reach}</span>{' '}
                <input id="ctEmail" name="email" type="email" autoComplete="email" required maxLength={200} placeholder={c.email} aria-label={c.email} aria-describedby="ctErr2" />{' '}
                <span>{c.call}</span>{' '}
                <input id="ctTel" name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder={c.phone} aria-label={c.phone} />
              </p>
              <input className="ct-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <p className="ct-err" id="ctErr2" role="alert" />
              <div className="ct-bar">
                <p className="ab-note">{c.privacyNote} <a href={href('privacy')}>{c.privacyLink}</a></p>
                <button type="submit" className="btn" id="ctSend"><span className="btn-lb">{c.send}</span><Arrow /></button>
              </div>
            </div>
          </form>
          <div className="ct-s3" id="ctS3" role="status" tabIndex={-1} hidden />
        </div>
      </div>
      <script type="application/json" id="ctData" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
    </section>
  );
}

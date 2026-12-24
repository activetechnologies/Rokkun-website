/* contact · section "contact": the site's About hero with the enquiry form beside it. Words live in src/content/pages/contact.ts;
   behaviour in assets/js/pages/contact/03-form.js. */
import { content, form } from '@/content/pages/contact';
import { href } from '@/lib/href';
import Arrow from './Arrow';

const c = content.sections.hero;
const L = form.labels;
const data = { form };

export default function Hero() {
  return (
    <section className="ab-hero ct-hero" id="contact">
      <div className="st-drift" aria-hidden="true" />
      <div className="ab-w">
        <div>
          <span className="ab-k eb">{c.eyebrow}</span>
          <h1>{c.title} <span>{c.titleEnd}</span></h1>
          <p className="ab-lead st-lead">{c.lead}</p>
        </div>
        <div className="ab-card ct-card" id="ctCard" data-step="1">
          <div className="ct-top">
            <h2 id="ctCardT">{c.card}</h2>
            <span id="ctStep" data-t={c.step}>{c.step.replace('{n}', '1')}</span>
          </div>
          <form className="ct-s" id="ctS1" noValidate aria-labelledby="ctCardT">
            <fieldset className="ct-needs" id="ctNeeds">
              <legend>{c.start}</legend>
              {form.needs.map((n, i) => (
                <label key={n.label} data-other={'other' in n ? '' : undefined}>
                  <input type="radio" name="need" value={i} />
                  <span>{n.label}{'text' in n && <small>{n.text}</small>}</span>
                </label>
              ))}
            </fieldset>
            <div className="ct-f">
              <label id="ctMsgL" htmlFor="ctMsg">{c.message}</label>
              <textarea className="ct-in" id="ctMsg" name="message" rows={4} maxLength={4000} placeholder={form.needs[0].eg} defaultValue="" aria-describedby="ctErr1" />
              <div className="ct-got" id="ctGot">
                <span>{c.hint}:</span>
                {(['industry', 'timing'] as const).map((k) => <p key={k} data-k={k}><i aria-hidden="true" /><b>{L[k].toLowerCase()}</b></p>)}
              </div>
            </div>
            <div className="ct-job" id="ctJob" role="status" hidden>
              <b>{c.jobTitle}</b>
              <p>{c.jobText}</p>
              <button type="button" className="ab-lk" id="ctJobNo"><span>{c.jobNo}</span></button>
            </div>
            <p className="ct-err" id="ctErr1" role="alert" />
            <div className="ct-bar">
              <div className="ct-fw">
                <label className="ct-file">
                  <svg viewBox="0 0 16 16" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 7.5L8 12.5a3.2 3.2 0 0 1-4.5-4.5l5.2-5.2a2.1 2.1 0 0 1 3 3L6.6 11a1 1 0 0 1-1.5-1.5L9.6 5" /></svg>
                  <span id="ctFn" data-t={c.attach}>{c.attach}</span>
                  <input type="file" id="ctFile" accept=".pdf,.doc,.docx,.txt" />
                </label>
                <button type="button" className="ct-x" id="ctFx" aria-label={c.removeFile} hidden />
              </div>
              <button type="submit" className="btn" id="ctNext" data-a={c.next} data-b={c.toCareers}><span className="btn-lb">{c.next}</span><Arrow /></button>
            </div>
            <p className="ct-alt">{c.jobAsk} <a className="ab-lk" href={href('careers', 'roles')}><span>{c.jobLink}</span><b aria-hidden="true">→</b></a></p>
          </form>
          <form className="ct-s" id="ctS2" noValidate aria-labelledby="ctCardT" hidden>
            <div className="ct-br">
              <div className="ct-bh"><span id="ctSumL">{form.summary}</span></div>
              <p className="ct-sum" id="ctSum" />
              <blockquote className="ct-sum" id="ctQuote" />
              <div className="ct-chips" id="ctGot2" />
              <div className="ct-q ct-f">
                <label htmlFor="ctA" id="ctQ" />
                <div className="ct-chips" id="ctAs" role="group" aria-labelledby="ctQ" />
                <input className="ct-in" id="ctA" name="answer" maxLength={400} placeholder={form.orType} />
              </div>
            </div>
            <h3 className="ct-h">{c.details}</h3>
            <div className="ct-fs">
              <div className="ct-f"><label htmlFor="ctName">{c.name}</label><input className="ct-in" id="ctName" name="name" autoComplete="name" required maxLength={100} aria-describedby="ctErr2" /></div>
              <div className="ct-f"><label htmlFor="ctEmail">{c.email}</label><input className="ct-in" id="ctEmail" name="email" type="email" autoComplete="email" inputMode="email" required maxLength={200} aria-describedby="ctEmailN" /><p className="ct-n" id="ctEmailN" role="status" /></div>
              <div className="ct-f"><label htmlFor="ctLandB" id="ctLandL">{c.country}</label><div className="ct-pk"><select id="ctLand" name="country" autoComplete="country" defaultValue="" tabIndex={-1} aria-hidden="true"><option value="" /></select><button type="button" className="ct-in" id="ctLandB" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="ctLandL ctLandT"><span id="ctLandT">{form.details.pick}</span></button></div></div>
              <div className="ct-f">
                <label htmlFor="ctTel">{c.tel}<small>{c.telTag}</small></label>
                <div className="ct-tel">
                  <div className="ct-pk"><select id="ctCode" defaultValue="" tabIndex={-1} aria-hidden="true"><option value="" /></select><button type="button" className="ct-code" id="ctCodeB" aria-haspopup="dialog" aria-expanded="false"><span className="ct-sr">{form.details.codeTitle} </span><b id="ctCodeT">{form.details.code}</b></button></div>
                  <input className="ct-in" id="ctTel" name="phone" type="tel" autoComplete="tel" maxLength={40} aria-describedby="ctTelN" />
                </div>
                <p className="ct-n" id="ctTelN" role="status" />
              </div>
              <div className="ct-f ct-wide"><label htmlFor="ctCo">{c.company}</label><input className="ct-in" id="ctCo" name="company" autoComplete="organization" maxLength={120} placeholder={form.optional} /></div>
            </div>
            <input className="ct-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <p className="ct-err" id="ctErr2" role="alert" />
            <div className="ct-bar">
              <button type="button" className="ab-lk ct-back" id="ctBack"><b aria-hidden="true">←</b><span>{c.back}</span></button>
              <button type="submit" className="btn" id="ctSend"><span className="btn-lb">{c.send}</span><Arrow /></button>
            </div>
            <p className="ab-note ct-pn">{c.privacyNote} <a href={href('privacy')}>{c.privacyLink}</a></p>
          </form>
          <div className="ct-s ct-s3" id="ctS3" role="status" tabIndex={-1} hidden />
        </div>
      </div>
      <dialog className="ct-pick" id="ctPick" aria-labelledby="ctPickT" tabIndex={-1}>
        <div className="ct-pt"><b id="ctPickT">{form.details.country}</b><button type="button" id="ctPickX" aria-label={form.picker.close}><i /></button></div>
        <div className="ct-ps"><input className="ct-in" id="ctPickI" type="text" role="combobox" aria-expanded="true" aria-controls="ctPickL" aria-autocomplete="list" aria-label={form.picker.searchLabel} placeholder={form.picker.search} autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="done" /></div>
        <ul id="ctPickL" role="listbox" aria-labelledby="ctPickT" tabIndex={-1} />
        <p id="ctPickN" role="status" />
      </dialog>
      <script type="application/json" id="ctData" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
    </section>
  );
}

/* life-at-rokkun · single · section "care". Words live in src/content/pages/life-at-rokkun.ts.
   Six soft panels, each with a small picture of the benefit drawn in HTML and SVG. */
import type { ReactNode } from 'react';
import { content } from '@/content/pages/life-at-rokkun';

const c = content.sections;

const tick = <svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg>;

const items: { key: string; wide?: boolean; title: string; text: string; art: ReactNode }[] = [
  { key: 'health', wide: true, title: c.care.healthInsurance, text: c.care.medicalCoverThroughThe, art: (
    <div className="la-g-card">
      <span className="la-g-h"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg></span>
      <i style={{ width: '58%' }} /><i style={{ width: '38%' }} />
      <span className="la-g-ok">{tick}</span>
    </div>
  ) },
  { key: 'leave', title: c.care.paidTimeOff, text: c.care.leaveYouAreEncouraged, art: (
    <div className="la-g-cal">{Array.from({ length: 28 }, (_, i) => <i key={i} className={i > 14 && i < 20 ? 'off' : i % 7 > 4 ? 'we' : undefined} />)}</div>
  ) },
  { key: 'home', title: c.care.workFromHome, text: c.care.onTheDaysYour, art: (
    <svg className="la-g-home" viewBox="0 0 160 110">
      <path className="p" d="M22 52 80 12l58 40v48a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4z" />
      <rect className="n" x="54" y="54" width="52" height="34" rx="4" /><path className="n" d="M46 92h68" /><path className="g" d="M64 71l6 6 14-13" />
    </svg>
  ) },
  { key: 'kit', title: c.care.rokkunKit, text: c.care.brandedMerchandiseForEveryone, art: (
    <svg className="la-g-kit" viewBox="0 0 160 110">
      <path className="p" d="M56 10 26 24l12 26 12-5v57h60V45l12 5 12-26-30-14c-4 9-13 14-24 14S60 19 56 10z" />
      <circle className="b" cx="80" cy="56" r="13" /><path className="w" d="M76 50v6h8v6M84 50v2M76 62v-2" />
    </svg>
  ) },
  { key: 'mentor', title: c.care.mentorship, text: c.care.aSeniorMentorAnd, art: (
    <svg className="la-g-men" viewBox="0 0 160 110">
      <circle className="p" cx="50" cy="52" r="15" /><path className="p" d="M22 104c0-17 12-28 28-28s28 11 28 28z" />
      <circle className="n" cx="110" cy="52" r="15" /><path className="n" d="M82 104c0-17 12-28 28-28s28 11 28 28z" />
      <path className="g" d="M62 24c10-12 26-12 36 0M98 24l-1-9M98 24l-9 0" />
    </svg>
  ) },
  { key: 'hours', wide: true, title: c.care.flexibleHours, text: c.care.startAndFinishAround, art: (
    <div className="la-g-hrs">
      <div><span>{c.care.you}</span><b><i style={{ left: '12%', width: '52%' }} /></b></div>
      <div><span>{c.care.yourTeam}</span><b><i style={{ left: '24%', width: '46%' }} /></b></div>
      <div><span>{c.care.yourClient}</span><b><i style={{ left: '48%', width: '44%' }} /></b></div>
      <em />
    </div>
  ) },
];

export default function Care() {
  return (
    <section className="ab-band ab-paper soft st-quiet" id="care">
      <div className="ab-w">
        <div className="ab-head st-head">
          <div>
            <span className="ab-k eb">{c.care.whatWeLookAfter}</span>
            <h2 className="ab-h2 h2">{c.care.theBasicsLookedAfter}</h2>
          </div>
          <p className="ab-intro st-lead">{c.care.soYourEnergyGoes}</p>
        </div>
        <ul className="la-care" data-st="">
          {items.map((it) => (
            <li key={it.key} className={`${it.key}${it.wide ? ' wide' : ''}`}>
              <div className="la-g" aria-hidden="true">{it.art}</div>
              <div className="la-care-t"><h3>{it.title}</h3><p>{it.text}</p></div>
            </li>
          ))}
        </ul>
        <p className="la-ca-f">{c.care.readyToApply}{' '}
          <a href="/careers" className="ab-lk"><span>{c.top.seeOpenRoles}</span>{' '}<b aria-hidden="true">{'→'}</b></a>
        </p>
      </div>
    </section>
  );
}

/* cybersecurity-ai-security · the two samples of Independent proof. They fill once, when they are first seen (22-ae-d-js.js, 23-m12-js.js). */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/cybersecurity-ai-security';

const e = content.sections.exposure, t = content.sections.trust;
const vars = (o: Record<string, string | number>) => o as CSSProperties;

const icons = {
  code: <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5" />,
  cloud: <path d="M4.5 12.5a3 3 0 0 1-.4-6 4 4 0 0 1 7.7-.9 3.2 3.2 0 0 1 .4 6.9Z" />,
  net: <><circle cx="8" cy="8" r="6" /><path d="M2 8h12M8 2c1.8 1.8 2.6 3.8 2.6 6S9.8 12.2 8 14M8 2C6.2 3.8 5.4 5.8 5.4 8s.8 4.2 2.6 6" /></>,
  ends: <><rect x="2" y="3" width="12" height="8" rx="1.2" /><path d="M5.5 14h5M8 11v3" /></>,
  ai: <path d="M8 2.5l1.3 3.2 3.2 1.3-3.2 1.3L8 11.5 6.7 8.3 3.5 7l3.2-1.3z" />,
};
const sources = [[e.code, icons.code], [e.cloud, icons.cloud], [e.internetFacing, icons.net], [e.endpoints, icons.ends], [e.aIModels, icons.ai]] as const;
const funnel = [[e.weaknessesFound, e.s1240, 100], [e.reachableInYourSetup, e.s86, 42], [e.exploitableNow, '9', 16]] as const;
const scores = [[t.safety, 92], [t.privacy, 88], [t.accuracy, 84], [t.robustness, 79], [t.fairness, 90], [t.transparency, 81], [t.reliability, 86], [t.explainability, 74], [t.accountability, 83], [t.compliance, 89]] as const;

export function ExposureSample() {
  return (
    <div className="tw" id="tw">
      <div className="tw-sm" role="img" aria-label={e.illustrationASampleExposure}>
        <p className="dv-h tw-sh"><span>{e.exposureViewSample}</span></p>
        <ul className="tw-src">{sources.map(([name, icon], i) => <li key={name} style={vars({ '--i': i })}><svg viewBox="0 0 16 16" aria-hidden="true">{icon}</svg><span>{name}</span></li>)}</ul>
        <ul className="tw-fn">{funnel.map(([name, n, w], i) => <li key={name} style={vars({ '--i': i, '--w': `${w}%` })}><p><span>{name}</span><b>{n}</b></p><i aria-hidden="true"><em /></i></li>)}</ul>
        <p className="tw-fx"><span className="tw-ck"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></span><span>{e.fixedAndRetestedThis}</span><b>{e.s9Of9}</b></p>
      </div>
    </div>
  );
}

export function TrustSample() {
  return (
    <div className="tm" id="tm">
      <div className="tm-sm" role="img" aria-label={t.illustrationASampleTrust}>
        <p className="dv-h tm-sh"><span>{t.supportAgentSample}</span></p>
        <div className="tm-top">
          <div className="tm-ring">
            <svg viewBox="0 0 84 84" aria-hidden="true">
              <circle cx="42" cy="42" r="34" className="tm-rt" />
              <circle cx="42" cy="42" r="34" className="tm-rf" style={vars({ '--c': 213.6, '--v': 85 })} />
              <defs><linearGradient id="tmG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#143DB2" /><stop offset=".5" stopColor="#2653D5" /><stop offset="1" stopColor="#386AF8" /></linearGradient></defs>
            </svg>
            <b>{t.s85}</b>
          </div>
          <p><b>{t.trustScore}</b><span>{t.tenDimensionsScoredIndependently}</span></p>
        </div>
        <ul className="tm-bars">{scores.map(([name, n], i) => <li key={name} style={vars({ '--i': i })}><span>{name}</span><i><em style={vars({ '--w': `${n}%` })} /></i><b>{n}</b></li>)}</ul>
      </div>
    </div>
  );
}

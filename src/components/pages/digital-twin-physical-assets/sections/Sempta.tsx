/* digital-twin-physical-assets · Rokkun SEMPTA: the full stack a twin runs on, one letter per layer, from the sensor to the decision, and what
   runs across all of them. Desktop: one card, read only, no hover. Phones and tablets: the layers are rows that open. */
import OpenRows, { OpenRow } from '@/components/shared/OpenRows';
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import { content, semptaLayers, semptaRail } from '@/content/pages/digital-twin-physical-assets';

const s = content.sections.sempta;
const [railTools, railParts] = semptaRail;

const Parts = ({ parts }: { parts: readonly (readonly [string, string])[] }) => (
  <ul>{parts.map(([name, text]) => <li key={name}><b>{name}</b><span>{text}</span></li>)}</ul>
);

function Stack() {
  return (
    <ol className="spt" aria-label={s.illustrationTheSix} data-rv="">
      {semptaLayers.map(([letter, name, tools, parts]) => (
        <li key={letter}><i aria-hidden="true">{letter}</i><div><b>{name}</b><small>{tools}</small></div><Parts parts={parts} /></li>
      ))}
      <li className="spt-r"><div><b>{s.acrossEveryLayer}</b><small>{railTools}</small></div><Parts parts={railParts} /></li>
    </ol>
  );
}

function Rows() {
  return (
    <OpenRows className="spt-m rv">
      {semptaLayers.map(([letter, name, tools, parts], i) => (
        <OpenRow key={letter} group="sempta" n={letter} title={name} tag={tools} open={i === 0}><Parts parts={parts} /></OpenRow>
      ))}
      <OpenRow group="sempta" n="+" title={s.acrossEveryLayer} tag={railTools}><Parts parts={railParts} /></OpenRow>
    </OpenRows>
  );
}

export default function Sempta({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="sempta" under chapter={s.theStack} eyebrow={s.rokkunSEMPTA} title={s.theFullStack} lead={s.runsTheWholeTwin}>
      {v === 'd' ? <Stack /> : <Rows />}
    </StudioSection>
  );
}
